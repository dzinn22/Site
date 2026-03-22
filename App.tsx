import { useState, useEffect, useRef, useCallback } from 'react';
import { ANIME_DB, ALL_GENRES, searchAnimeLocal, getAnimesByGenre, getTopAnimes, getRecentAnimes, getRandomAnime, type Anime } from './data/animes';
import { useHistory, useFavorites } from './hooks/useStore';
import { getVideoSources } from './api/animeApi';
import { VideoPlayer } from './components/VideoPlayer';

/* ============ ICONS ============ */
const Svg = ({ children, size = 20, fill = 'none', className = '' }: {
  children: React.ReactNode; size?: number; fill?: string; className?: string;
}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
    fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
);
const PlayIcon = ({ size = 20, fill = 'none' }: { size?: number; fill?: string }) => <Svg size={size} fill={fill}><polygon points="6 3 20 12 6 21 6 3" fill={fill} /></Svg>;
const SearchIcon = ({ size = 20 }: { size?: number }) => <Svg size={size}><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></Svg>;
const HeartIcon = ({ size = 20, fill = 'none' }: { size?: number; fill?: string }) => <Svg size={size} fill={fill}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></Svg>;
const StarIcon = ({ size = 14 }: { size?: number }) => <Svg size={size} fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></Svg>;
const HomeIcon = () => <Svg><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></Svg>;
const ClockIcon = () => <Svg><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></Svg>;
const ArrowLeftIcon = () => <Svg><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></Svg>;
const MenuIcon = () => <Svg><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></Svg>;
const XIcon = () => <Svg><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></Svg>;
const ShuffleIcon = () => <Svg><polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" /><polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" /><line x1="4" y1="4" x2="9" y2="9" /></Svg>;
const TrendingIcon = () => <Svg><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></Svg>;
const TrashIcon = () => <Svg><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></Svg>;
const SkipFwdIcon = () => <Svg><polygon points="5 4 15 12 5 20 5 4" /><line x1="19" y1="5" x2="19" y2="19" /></Svg>;
const SkipBackIcon = () => <Svg><polygon points="19 20 9 12 19 4 19 20" /><line x1="5" y1="19" x2="5" y2="5" /></Svg>;
const FlameIcon = () => <Svg><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" /></Svg>;
const GridIcon = () => <Svg><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></Svg>;
const ChevronLeftIcon = () => <Svg><polyline points="15 18 9 12 15 6" /></Svg>;
const ChevronRightIcon = () => <Svg><polyline points="9 18 15 12 9 6" /></Svg>;
const FilterIcon = () => <Svg><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></Svg>;
const AlertIcon = () => <Svg><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></Svg>;
const RefreshIcon = () => <Svg><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" /></Svg>;

type Page = 'home' | 'search' | 'genre' | 'anime' | 'watch' | 'favorites' | 'history' | 'top';

interface StreamState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  sources: { url: string; quality: string; isM3U8: boolean }[];
  errorMsg: string;
  attempts: number;
}

export function App() {
  const [page, setPage] = useState<Page>('home');
  const [sidebar, setSidebar] = useState(false);
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Anime[]>([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [genreResults, setGenreResults] = useState<Anime[]>([]);
  const [animeDetail, setAnimeDetail] = useState<Anime | null>(null);
  const [watchAnime, setWatchAnime] = useState<Anime | null>(null);
  const [watchEp, setWatchEp] = useState(1);
  const [watchMode, setWatchMode] = useState<'sub' | 'dub'>('sub');
  const [epSidebar, setEpSidebar] = useState(false);
  const [stream, setStream] = useState<StreamState>({ status: 'idle', sources: [], errorMsg: '', attempts: 0 });

  const hist = useHistory();
  const favs = useFavorites();
  const topAnimes = getTopAnimes();
  const recentAnimes = getRecentAnimes();

  const doSearch = useCallback((q: string) => {
    if (!q.trim()) return;
    setSearchResults(searchAnimeLocal(q));
    setPage('search');
    setSidebar(false);
  }, []);

  const openGenre = useCallback((genre: string) => {
    setSelectedGenre(genre);
    setGenreResults(getAnimesByGenre(genre));
    setPage('genre');
    setSidebar(false);
  }, []);

  const openAnime = useCallback((id: number) => {
    const a = ANIME_DB.find(x => x.id === id);
    if (a) { setAnimeDetail(a); setPage('anime'); setSidebar(false); }
  }, []);

  const openRandom = useCallback(() => {
    const a = getRandomAnime();
    setAnimeDetail(a);
    setPage('anime');
    setSidebar(false);
  }, []);

  // Load video stream
  const loadStream = useCallback(async (anime: Anime, ep: number, mode: 'sub' | 'dub', attempt = 1) => {
    setStream({ status: 'loading', sources: [], errorMsg: '', attempts: attempt });

    try {
      // Try multiple title variations
      const titles = [anime.titleEn, anime.title, anime.slug.replace(/-/g, ' ')];
      
      for (const title of titles) {
        const data = await getVideoSources(title, anime.slug, ep, mode);
        if (data && data.sources && data.sources.length > 0) {
          setStream({
            status: 'ready',
            sources: data.sources.map(s => ({
              url: s.url,
              quality: s.quality || 'default',
              isM3U8: s.isM3U8 ?? s.url.includes('.m3u8'),
            })),
            errorMsg: '',
            attempts: attempt,
          });
          return;
        }
      }

      setStream({
        status: 'error',
        sources: [],
        errorMsg: `Não foi possível encontrar o episódio ${ep} de "${anime.title}" ${mode === 'dub' ? '(Dublado)' : '(Legendado)'}. Os servidores podem estar temporariamente indisponíveis.`,
        attempts: attempt,
      });
    } catch {
      setStream({
        status: 'error',
        sources: [],
        errorMsg: 'Erro de conexão com os servidores de streaming.',
        attempts: attempt,
      });
    }
  }, []);

  const watch = useCallback((anime: Anime, ep: number, mode: 'sub' | 'dub') => {
    setWatchAnime(anime);
    setWatchEp(ep);
    setWatchMode(mode);
    setPage('watch');
    setSidebar(false);
    setEpSidebar(false);
    hist.add({
      animeId: anime.id, animeTitle: anime.title, animeImage: anime.image,
      episode: ep, mode, timestamp: Date.now(),
    });
    loadStream(anime, ep, mode);
  }, [hist, loadStream]);

  const goHome = useCallback(() => { setPage('home'); setSidebar(false); }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [page, animeDetail?.id, watchEp]);

  // ===================== WATCH PAGE =====================
  if (page === 'watch' && watchAnime) {
    const totalEps = watchAnime.episodes;
    const hasNext = watchEp < totalEps;
    const hasPrev = watchEp > 1;

    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white">
        {/* Top bar */}
        <div className="bg-[#111119] border-b border-white/5 px-4 py-3 flex items-center gap-3">
          <button onClick={() => openAnime(watchAnime.id)} className="text-gray-400 hover:text-white transition shrink-0"><ArrowLeftIcon /></button>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-sm truncate">{watchAnime.title}</h2>
            <p className="text-xs text-gray-500">EP {watchEp} • {watchMode === 'dub' ? '🎙️ DUB' : '📝 LEG'}</p>
          </div>
          <div className="flex bg-white/5 rounded-lg p-0.5 shrink-0">
            <button onClick={() => watch(watchAnime, watchEp, 'sub')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${watchMode === 'sub' ? 'bg-violet-600' : 'text-gray-400 hover:text-white'}`}>LEG</button>
            <button onClick={() => watch(watchAnime, watchEp, 'dub')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${watchMode === 'dub' ? 'bg-orange-600' : 'text-gray-400 hover:text-white'}`}>DUB</button>
          </div>
          <button onClick={() => setEpSidebar(!epSidebar)} className="lg:hidden text-gray-400 hover:text-white"><FilterIcon /></button>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
          <div className="flex-1 min-w-0">
            <div className="p-4 sm:p-6">
              {/* Loading */}
              {stream.status === 'loading' && (
                <div className="aspect-video bg-black rounded-2xl flex flex-col items-center justify-center gap-4">
                  <div className="w-14 h-14 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                  <p className="text-white font-bold">Buscando episódio...</p>
                  <p className="text-gray-500 text-sm text-center max-w-sm">
                    Conectando aos servidores de streaming. Isso pode levar alguns segundos.
                  </p>
                  <div className="flex gap-1 mt-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className={`w-2 h-2 rounded-full ${stream.attempts >= i ? 'bg-violet-500' : 'bg-white/10'} transition`} />
                    ))}
                  </div>
                </div>
              )}

              {/* Error */}
              {stream.status === 'error' && (
                <div className="aspect-video bg-[#0d0d15] rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-4 px-6 text-center">
                  <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-400">
                    <AlertIcon />
                  </div>
                  <p className="text-white font-bold text-lg">Episódio não encontrado</p>
                  <p className="text-gray-400 text-sm max-w-md">{stream.errorMsg}</p>

                  <div className="flex flex-wrap gap-2 justify-center mt-2">
                    <button onClick={() => loadStream(watchAnime, watchEp, watchMode)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 rounded-xl text-sm font-bold hover:bg-violet-500 transition">
                      <RefreshIcon /> Tentar Novamente
                    </button>
                    <button onClick={() => watch(watchAnime, watchEp, watchMode === 'sub' ? 'dub' : 'sub')}
                      className="px-5 py-2.5 bg-white/10 rounded-xl text-sm font-bold hover:bg-white/20 transition">
                      Tentar {watchMode === 'sub' ? '🎙️ Dublado' : '📝 Legendado'}
                    </button>
                  </div>

                  {/* Trailer as fallback */}
                  {watchAnime.trailer && (
                    <div className="mt-6 w-full max-w-lg">
                      <p className="text-xs text-gray-500 mb-3">Enquanto isso, assista o trailer:</p>
                      <div className="aspect-video rounded-xl overflow-hidden border border-white/10">
                        <iframe
                          src={`https://www.youtube.com/embed/${watchAnime.trailer}?rel=0`}
                          className="w-full h-full" allowFullScreen allow="autoplay; fullscreen" title="Trailer" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Player */}
              {stream.status === 'ready' && stream.sources.length > 0 && (
                <VideoPlayer
                  sources={stream.sources}
                  title={watchAnime.title}
                  episode={watchEp}
                  hasPrev={hasPrev}
                  hasNext={hasNext}
                  onPrev={() => watch(watchAnime, watchEp - 1, watchMode)}
                  onNext={() => watch(watchAnime, watchEp + 1, watchMode)}
                />
              )}

              {/* Episode Navigation */}
              <div className="flex items-center justify-between mt-4 mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  {hasPrev && (
                    <button onClick={() => watch(watchAnime, watchEp - 1, watchMode)}
                      className="flex items-center gap-1.5 px-4 py-2.5 bg-white/5 rounded-xl text-sm hover:bg-white/10 transition font-medium border border-white/5">
                      <SkipBackIcon /> Anterior
                    </button>
                  )}
                  {hasNext && (
                    <button onClick={() => watch(watchAnime, watchEp + 1, watchMode)}
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl text-sm font-bold hover:opacity-90 transition shadow-lg shadow-violet-600/20">
                      Próximo <SkipFwdIcon />
                    </button>
                  )}
                </div>
                <span className="text-sm text-gray-500 font-mono bg-white/5 px-3 py-1.5 rounded-lg">EP {watchEp} / {totalEps}</span>
              </div>

              {/* Anime info */}
              <div className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5 mb-4">
                <img src={watchAnime.image} alt="" className="w-16 h-22 object-cover rounded-xl border border-white/10 shrink-0"
                  onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/200x280/1a1a2e/7c3aed?text=${encodeURIComponent(watchAnime.title.slice(0,4))}`; }} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm mb-1">{watchAnime.title}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2">{watchAnime.synopsis}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {watchAnime.genres.slice(0, 4).map(g => (
                      <span key={g} className="text-[10px] px-2 py-0.5 bg-violet-500/15 text-violet-300 rounded-full">{g}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Episode sidebar */}
          <div className={`lg:w-72 xl:w-80 border-t lg:border-t-0 lg:border-l border-white/5 bg-[#0c0c14] ${epSidebar ? '' : 'hidden lg:block'}`}>
            <div className="sticky top-0 bg-[#0c0c14] border-b border-white/5 p-4 flex items-center justify-between z-10">
              <h3 className="font-bold text-sm">Episódios ({totalEps})</h3>
              <button onClick={() => setEpSidebar(false)} className="lg:hidden text-gray-400"><XIcon /></button>
            </div>
            <div className="max-h-[50vh] lg:max-h-[calc(100vh-120px)] overflow-y-auto">
              {Array.from({ length: totalEps }, (_, i) => i + 1).map(ep => (
                <button key={ep} onClick={() => watch(watchAnime, ep, watchMode)}
                  className={`w-full text-left px-4 py-3 text-sm transition flex items-center gap-3 border-b border-white/[0.03] ${
                    watchEp === ep ? 'bg-violet-600/20 text-violet-300' :
                    hist.watched(watchAnime.id, ep) ? 'text-gray-600 hover:bg-white/5' : 'hover:bg-white/5 text-gray-400'
                  }`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                    watchEp === ep ? 'bg-violet-600 text-white' : 'bg-white/5'
                  }`}>
                    {watchEp === ep ? <PlayIcon size={12} fill="white" /> : ep}
                  </div>
                  <span className="flex-1 truncate">Episódio {ep}</span>
                  {hist.watched(watchAnime.id, ep) && <div className="w-2 h-2 bg-green-400 rounded-full shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===================== MAIN LAYOUT =====================
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex">
      {sidebar && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebar(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-60 bg-[#0c0c14] border-r border-white/5 z-50 flex flex-col transition-transform duration-300 ${
        sidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <button onClick={goHome} className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/25">
              <PlayIcon size={16} fill="white" />
            </div>
            <div>
              <h1 className="text-base font-black bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent leading-tight">AniVerse</h1>
              <p className="text-[8px] text-gray-600 uppercase tracking-widest font-bold">Streaming</p>
            </div>
          </button>
          <button onClick={() => setSidebar(false)} className="lg:hidden text-gray-400"><XIcon /></button>
        </div>

        <nav className="flex-1 p-2.5 overflow-y-auto">
          <p className="text-[9px] text-gray-600 uppercase tracking-wider px-3 mb-1.5 font-bold">Menu</p>
          {[
            { k: 'home' as Page, icon: <HomeIcon />, label: 'Início' },
            { k: 'top' as Page, icon: <TrendingIcon />, label: 'Top Animes' },
            { k: 'favorites' as Page, icon: <HeartIcon size={18} />, label: `Favoritos (${favs.favs.length})` },
            { k: 'history' as Page, icon: <ClockIcon />, label: 'Histórico' },
          ].map(item => (
            <button key={item.k} onClick={() => { setPage(item.k); setSidebar(false); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition mb-0.5 ${
                page === item.k ? 'bg-violet-600/20 text-violet-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}>
              {item.icon}{item.label}
            </button>
          ))}
          <button onClick={openRandom}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition mb-0.5 text-gray-400 hover:bg-white/5 hover:text-white">
            <ShuffleIcon /> Aleatório 🎲
          </button>

          <p className="text-[9px] text-gray-600 uppercase tracking-wider px-3 mb-1.5 mt-5 font-bold">Gêneros</p>
          {ALL_GENRES.map(g => (
            <button key={g} onClick={() => openGenre(g)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition truncate ${
                page === 'genre' && selectedGenre === g ? 'bg-violet-600/20 text-violet-400 font-medium' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
              }`}>{g}</button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/5">
          <div className="px-4 sm:px-6 h-14 flex items-center gap-3">
            <button onClick={() => setSidebar(true)} className="lg:hidden text-gray-400 hover:text-white shrink-0"><MenuIcon /></button>
            <form className="flex-1 max-w-lg" onSubmit={e => { e.preventDefault(); doSearch(query); }}>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><SearchIcon size={16} /></div>
                <input type="text" value={query} onChange={e => setQuery(e.target.value)}
                  placeholder="Buscar animes..."
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-violet-500/50 transition placeholder-gray-600" />
              </div>
            </form>
            <span className="hidden sm:block text-xs text-gray-600 px-2 py-1 bg-white/5 rounded-lg font-mono">{ANIME_DB.length} animes</span>
          </div>
        </header>

        {/* HOME */}
        {page === 'home' && (
          <div className="pb-12">
            <HeroBanner anime={topAnimes[0]} onWatch={() => watch(topAnimes[0], 1, 'sub')} onDetails={() => openAnime(topAnimes[0].id)} />

            {hist.history.length > 0 && (
              <Section title="Continuar Assistindo" icon={<ClockIcon />}>
                <HScroll>
                  {hist.history.slice(0, 12).map(h => {
                    const a = ANIME_DB.find(x => x.id === h.animeId);
                    if (!a) return null;
                    return (
                      <div key={`${h.animeId}-${h.episode}-${h.timestamp}`}
                        onClick={() => watch(a, h.episode, h.mode)}
                        className="shrink-0 w-32 sm:w-36 cursor-pointer group">
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-2 border border-white/5">
                          <img src={h.animeImage} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
                            onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/200x280/1a1a2e/7c3aed?text=${encodeURIComponent(h.animeTitle.slice(0,4))}`; }} />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                            <div className="w-10 h-10 bg-violet-600/90 rounded-full flex items-center justify-center"><PlayIcon size={16} fill="white" /></div>
                          </div>
                          <div className="absolute bottom-2 left-2 right-2 flex gap-1">
                            <span className="bg-black/70 rounded-md px-1.5 py-0.5 text-[10px] text-violet-300 font-bold">EP {h.episode}</span>
                            <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${h.mode === 'dub' ? 'bg-orange-600/70 text-white' : 'bg-blue-600/70 text-white'}`}>
                              {h.mode === 'dub' ? 'DUB' : 'LEG'}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs font-medium truncate group-hover:text-violet-400 transition">{h.animeTitle}</p>
                      </div>
                    );
                  })}
                </HScroll>
              </Section>
            )}

            <Section title="Top Animes" icon={<TrendingIcon />} sub="Melhores avaliados" action={{ label: 'Ver todos', onClick: () => setPage('top') }}>
              <HScroll>
                {topAnimes.slice(0, 15).map((a, i) => (
                  <AnimeCard key={a.id} anime={a} rank={i + 1} onClick={() => openAnime(a.id)}
                    isFav={favs.isFav(a.id)} onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} />
                ))}
              </HScroll>
            </Section>

            <Section title="Lançamentos Recentes" icon={<FlameIcon />} sub="Novos animes">
              <HScroll>
                {recentAnimes.slice(0, 15).map(a => (
                  <AnimeCard key={a.id} anime={a} onClick={() => openAnime(a.id)}
                    isFav={favs.isFav(a.id)} onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} />
                ))}
              </HScroll>
            </Section>

            <Section title="Explorar por Gênero" icon={<GridIcon />}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 px-4 sm:px-6">
                {ALL_GENRES.map((g, i) => {
                  const colors = [
                    'from-red-600 to-pink-700', 'from-blue-600 to-indigo-700', 'from-green-600 to-emerald-700',
                    'from-yellow-600 to-orange-700', 'from-purple-600 to-violet-700', 'from-cyan-600 to-teal-700',
                    'from-rose-600 to-red-700', 'from-amber-600 to-yellow-700', 'from-indigo-600 to-blue-700',
                    'from-teal-600 to-green-700', 'from-fuchsia-600 to-purple-700', 'from-orange-600 to-amber-700',
                    'from-sky-600 to-cyan-700', 'from-lime-600 to-green-700', 'from-pink-600 to-rose-700',
                    'from-violet-600 to-indigo-700', 'from-emerald-600 to-teal-700',
                  ];
                  return (
                    <button key={g} onClick={() => openGenre(g)}
                      className={`bg-gradient-to-br ${colors[i % colors.length]} p-3.5 rounded-xl text-left hover:scale-[1.03] active:scale-[0.98] transition-transform border border-white/10`}>
                      <p className="font-bold text-sm">{g}</p>
                      <p className="text-[10px] text-white/50 mt-0.5">{getAnimesByGenre(g).length} animes</p>
                    </button>
                  );
                })}
              </div>
            </Section>

            <Section title="Catálogo Completo" icon={<GridIcon />} sub={`${ANIME_DB.length} animes`}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 px-4 sm:px-6">
                {ANIME_DB.map(a => (
                  <AnimeGridCard key={a.id} anime={a} onClick={() => openAnime(a.id)}
                    isFav={favs.isFav(a.id)} onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} />
                ))}
              </div>
            </Section>
          </div>
        )}

        {page === 'search' && (
          <div className="p-4 sm:p-6 pb-12">
            <PageHeader title="Resultados" sub={`"${query}" — ${searchResults.length} encontrados`} onBack={goHome} />
            {searchResults.length === 0 ? <EmptyState text="Nenhum anime encontrado" sub="Tente outro termo" /> : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {searchResults.map(a => (
                  <AnimeGridCard key={a.id} anime={a} onClick={() => openAnime(a.id)}
                    isFav={favs.isFav(a.id)} onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} />
                ))}
              </div>
            )}
          </div>
        )}

        {page === 'top' && (
          <div className="p-4 sm:p-6 pb-12">
            <PageHeader title="Top Animes" sub="Ranking por nota" onBack={goHome} />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {topAnimes.map((a, i) => (
                <AnimeGridCard key={a.id} anime={a} rank={i + 1} onClick={() => openAnime(a.id)}
                  isFav={favs.isFav(a.id)} onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} />
              ))}
            </div>
          </div>
        )}

        {page === 'genre' && (
          <div className="p-4 sm:p-6 pb-12">
            <PageHeader title={selectedGenre} sub={`${genreResults.length} animes`} onBack={goHome} />
            {genreResults.length === 0 ? <EmptyState text="Nenhum anime neste gênero" /> : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {genreResults.map(a => (
                  <AnimeGridCard key={a.id} anime={a} onClick={() => openAnime(a.id)}
                    isFav={favs.isFav(a.id)} onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} />
                ))}
              </div>
            )}
          </div>
        )}

        {page === 'anime' && animeDetail && (
          <AnimeDetailView anime={animeDetail} goHome={goHome} watch={watch} favs={favs} hist={hist} openAnime={openAnime} />
        )}

        {page === 'favorites' && (
          <div className="p-4 sm:p-6 pb-12">
            <PageHeader title="Meus Favoritos" sub={`${favs.favs.length} salvos`} onBack={goHome} />
            {favs.favs.length === 0 ? <EmptyState text="Nenhum favorito" sub="Clique no ❤️ para salvar" /> : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {favs.favs.map(f => {
                  const a = ANIME_DB.find(x => x.id === f.id);
                  return a ? <AnimeGridCard key={a.id} anime={a} onClick={() => openAnime(a.id)}
                    isFav onFav={() => favs.toggle({ id: a.id, title: a.title, image: a.image })} /> : null;
                })}
              </div>
            )}
          </div>
        )}

        {page === 'history' && (
          <div className="p-4 sm:p-6 pb-12">
            <div className="flex items-center justify-between mb-6">
              <PageHeader title="Histórico" sub={`${hist.history.length} entradas`} onBack={goHome} inline />
              {hist.history.length > 0 && (
                <button onClick={hist.clear} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 px-3 py-1.5 bg-red-500/10 rounded-lg border border-red-500/20"><TrashIcon /> Limpar</button>
              )}
            </div>
            {hist.history.length === 0 ? <EmptyState text="Nenhum histórico" sub="Comece assistindo!" /> : (
              <div className="space-y-2">
                {hist.history.map(h => (
                  <div key={`${h.animeId}-${h.episode}-${h.timestamp}`} onClick={() => {
                    const a = ANIME_DB.find(x => x.id === h.animeId);
                    if (a) watch(a, h.episode, h.mode);
                  }}
                    className="flex items-center gap-4 p-3 bg-white/[0.02] rounded-xl border border-white/5 hover:border-violet-500/20 cursor-pointer transition group">
                    <img src={h.animeImage} alt="" className="w-12 h-16 rounded-lg object-cover shrink-0 group-hover:scale-105 transition-transform" loading="lazy"
                      onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/100x140/1a1a2e/7c3aed?text=?`; }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate group-hover:text-violet-400 transition">{h.animeTitle}</p>
                      <div className="flex gap-2 mt-1">
                        <span className="text-xs text-gray-500">EP {h.episode}</span>
                        <span className={`text-xs font-bold ${h.mode === 'dub' ? 'text-orange-400' : 'text-blue-400'}`}>
                          {h.mode === 'dub' ? '🎙️ DUB' : '📝 LEG'}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-600 mt-0.5">{new Date(h.timestamp).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <PlayIcon size={16} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

// ===================== ANIME DETAIL =====================
function AnimeDetailView({ anime: a, goHome, watch, favs, hist, openAnime }: {
  anime: Anime; goHome: () => void;
  watch: (a: Anime, ep: number, mode: 'sub' | 'dub') => void;
  favs: ReturnType<typeof useFavorites>; hist: ReturnType<typeof useHistory>;
  openAnime: (id: number) => void;
}) {
  const [epPage, setEpPage] = useState(0);
  const EPS = 50;
  const pages = Math.ceil(a.episodes / EPS);
  const start = epPage * EPS + 1;
  const end = Math.min((epPage + 1) * EPS, a.episodes);
  const related = ANIME_DB.filter(x => x.id !== a.id && x.genres.some(g => a.genres.includes(g))).slice(0, 6);

  return (
    <div className="pb-12">
      <div className="relative h-48 sm:h-64 lg:h-72">
        <img src={a.image} alt="" className="w-full h-full object-cover blur-sm scale-110 opacity-40" loading="lazy"
          onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-[#0a0a0f]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/90 to-transparent" />
        <button onClick={goHome} className="absolute top-4 left-4 w-9 h-9 bg-black/40 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-black/60 transition z-10"><ArrowLeftIcon /></button>
      </div>

      <div className="px-4 sm:px-6 -mt-32 sm:-mt-36 relative z-10">
        <div className="flex gap-4 sm:gap-5 items-end mb-6">
          <img src={a.image} alt="" className="w-28 sm:w-40 aspect-[3/4] object-cover rounded-2xl border-2 border-white/10 shadow-2xl shrink-0"
            loading="lazy" onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/300x400/1a1a2e/7c3aed?text=${encodeURIComponent(a.title.slice(0,6))}`; }} />
          <div className="flex-1 min-w-0 pb-1">
            <p className="text-xs text-gray-500 mb-0.5 font-medium">{a.titleJp}</p>
            <h1 className="text-lg sm:text-2xl font-black mb-0.5 leading-tight">{a.title}</h1>
            {a.titleEn !== a.title && <p className="text-sm text-gray-400 mb-2">{a.titleEn}</p>}

            <div className="flex flex-wrap gap-1.5 mb-2">
              <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-300 rounded-full font-bold"><StarIcon size={10} /> {a.score}</span>
              <span className="text-xs px-2 py-0.5 bg-white/10 rounded-full">{a.type}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${a.status === 'Em Exibição' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                {a.status === 'Em Exibição' ? '🟢 Em Exibição' : '✅ Finalizado'}
              </span>
              <span className="text-xs px-2 py-0.5 bg-violet-500/20 text-violet-300 rounded-full font-bold">{a.episodes} eps</span>
              <span className="text-xs px-2 py-0.5 bg-white/10 rounded-full">{a.year}</span>
            </div>

            <div className="flex flex-wrap gap-1 mb-2">
              {a.genres.map(g => (
                <span key={g} className="text-[10px] px-2 py-0.5 bg-violet-500/15 text-violet-300 rounded-full">{g}</span>
              ))}
            </div>

            <p className="text-xs text-gray-500">Estúdio: <span className="text-gray-300 font-medium">{a.studio}</span></p>

            <div className="flex gap-2 flex-wrap mt-3">
              <button onClick={() => watch(a, 1, 'sub')}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl font-bold text-sm hover:opacity-90 transition shadow-lg shadow-violet-600/20">
                📝 Assistir Legendado
              </button>
              <button onClick={() => watch(a, 1, 'dub')}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl font-bold text-sm hover:opacity-90 transition shadow-lg shadow-orange-600/20">
                🎙️ Assistir Dublado
              </button>
              <button onClick={() => favs.toggle({ id: a.id, title: a.title, image: a.image })}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-sm transition border ${
                  favs.isFav(a.id) ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}>
                <HeartIcon size={14} fill={favs.isFav(a.id) ? 'currentColor' : 'none'} />
                {favs.isFav(a.id) ? 'Favoritado' : 'Favoritar'}
              </button>
            </div>
          </div>
        </div>

        {a.trailer && (
          <div className="mb-6">
            <h3 className="font-bold mb-3">🎬 Trailer</h3>
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 max-w-2xl">
              <iframe src={`https://www.youtube.com/embed/${a.trailer}?rel=0`} className="w-full h-full" allowFullScreen allow="autoplay; fullscreen" title="Trailer" />
            </div>
          </div>
        )}

        <div className="mb-6">
          <h3 className="font-bold mb-2">Sinopse</h3>
          <p className="text-sm text-gray-400 leading-relaxed max-w-3xl">{a.synopsis}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-lg mb-3">Episódios ({a.episodes})</h3>

          {pages > 1 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} onClick={() => setEpPage(i)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                    epPage === i ? 'bg-violet-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}>{i * EPS + 1}-{Math.min((i + 1) * EPS, a.episodes)}</button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {Array.from({ length: end - start + 1 }, (_, i) => start + i).map(ep => {
              const w = hist.watched(a.id, ep);
              return (
                <div key={ep} className={`flex items-center gap-3 p-3 rounded-xl transition group border ${
                  w ? 'bg-violet-600/10 border-violet-500/20' : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-violet-500/20'
                }`}>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${w ? 'text-violet-400' : 'text-gray-300'}`}>Episódio {ep}</p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => watch(a, ep, 'sub')}
                      className="px-2.5 py-1.5 bg-violet-600/15 text-violet-300 rounded-lg text-[11px] font-bold hover:bg-violet-600/30 transition">📝 LEG</button>
                    <button onClick={() => watch(a, ep, 'dub')}
                      className="px-2.5 py-1.5 bg-orange-600/15 text-orange-300 rounded-lg text-[11px] font-bold hover:bg-orange-600/30 transition">🎙️ DUB</button>
                  </div>
                  {w && <div className="w-2 h-2 bg-green-400 rounded-full shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h3 className="font-bold mb-3">Animes Relacionados</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {related.map(r => (
                <AnimeGridCard key={r.id} anime={r} onClick={() => openAnime(r.id)}
                  isFav={favs.isFav(r.id)} onFav={() => favs.toggle({ id: r.id, title: r.title, image: r.image })} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== COMPONENTS =====================
function HeroBanner({ anime, onWatch, onDetails }: { anime: Anime; onWatch: () => void; onDetails: () => void }) {
  return (
    <div className="relative h-64 sm:h-80 overflow-hidden">
      <img src={anime.image} alt="" className="w-full h-full object-cover blur-sm scale-110 opacity-50" loading="lazy"
        onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/95 via-[#0a0a0f]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
        <div className="flex items-end gap-4 sm:gap-5 max-w-3xl">
          <img src={anime.image} alt="" className="w-24 sm:w-32 aspect-[3/4] object-cover rounded-xl border border-white/10 shadow-2xl hidden sm:block"
            loading="lazy" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 bg-violet-500/20 border border-violet-500/30 px-2.5 py-0.5 rounded-full mb-2">
              <FlameIcon />
              <span className="text-xs font-bold text-violet-300">#1 Top Anime</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <StarIcon /> <span className="text-sm font-bold text-yellow-300">{anime.score}</span>
              <span className="text-xs text-gray-500">{anime.studio} • {anime.year} • {anime.episodes} eps</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black mb-1.5 max-w-lg leading-tight">{anime.title}</h2>
            <p className="text-sm text-gray-400 max-w-lg line-clamp-2 mb-3">{anime.synopsis}</p>
            <div className="flex gap-2.5">
              <button onClick={onWatch}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl font-bold text-sm hover:opacity-90 transition shadow-lg shadow-violet-600/25">
                <PlayIcon size={16} fill="white" /> Assistir
              </button>
              <button onClick={onDetails}
                className="flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl font-bold text-sm hover:bg-white/20 transition">
                Detalhes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, sub, icon, action, children }: {
  title: string; sub?: string; icon?: React.ReactNode; children: React.ReactNode;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <section className="py-5">
      <div className="flex items-center justify-between mb-3 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          {icon && <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-violet-400">{icon}</div>}
          <div>
            <h2 className="text-base font-bold">{title}</h2>
            {sub && <p className="text-[11px] text-gray-500">{sub}</p>}
          </div>
        </div>
        {action && (
          <button onClick={action.onClick} className="text-xs text-violet-400 hover:text-violet-300 font-medium px-2.5 py-1 bg-violet-500/10 rounded-lg transition">
            {action.label} →
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function HScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: 'l' | 'r') => ref.current?.scrollBy({ left: d === 'l' ? -300 : 300, behavior: 'smooth' });
  return (
    <div className="relative group/s">
      <button onClick={() => scroll('l')} className="absolute left-1 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-black/80 rounded-full items-center justify-center text-white opacity-0 group-hover/s:opacity-100 transition hidden sm:flex border border-white/10"><ChevronLeftIcon /></button>
      <div ref={ref} className="flex gap-3 overflow-x-auto px-4 sm:px-6 pb-2" style={{ scrollbarWidth: 'none' }}>{children}</div>
      <button onClick={() => scroll('r')} className="absolute right-1 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-black/80 rounded-full items-center justify-center text-white opacity-0 group-hover/s:opacity-100 transition hidden sm:flex border border-white/10"><ChevronRightIcon /></button>
    </div>
  );
}

function AnimeCard({ anime, onClick, isFav, onFav, rank }: { anime: Anime; onClick: () => void; isFav: boolean; onFav: () => void; rank?: number }) {
  return (
    <div className="shrink-0 w-32 sm:w-36 group">
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-1.5 border border-white/5 hover:border-violet-500/30 transition cursor-pointer" onClick={onClick}>
        <img src={anime.image} alt={anime.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
          onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/200x280/1a1a2e/7c3aed?text=${encodeURIComponent(anime.title.slice(0,4))}`; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
          <div className="w-10 h-10 bg-violet-600/90 rounded-full flex items-center justify-center shadow-xl"><PlayIcon size={16} fill="white" /></div>
        </div>
        {rank ? (
          <div className={`absolute top-1.5 left-1.5 w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black ${
            rank === 1 ? 'bg-yellow-500 text-black' : rank === 2 ? 'bg-gray-300 text-black' : rank === 3 ? 'bg-amber-700 text-white' : 'bg-black/60 text-white'
          }`}>{rank}</div>
        ) : (
          <div className="absolute top-1.5 left-1.5 flex items-center gap-0.5 px-1.5 py-0.5 bg-black/60 rounded text-[9px] text-yellow-300 font-bold"><StarIcon size={8} /> {anime.score}</div>
        )}
        <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-violet-600/80 rounded text-[8px] font-bold">{anime.type}</div>
        {anime.status === 'Em Exibição' && (
          <div className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-green-600/80 rounded text-[7px] font-bold uppercase">Em Exibição</div>
        )}
        <button onClick={e => { e.stopPropagation(); onFav(); }}
          className="absolute bottom-1.5 right-1.5 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <HeartIcon size={11} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="text-[11px] font-medium truncate group-hover:text-violet-400 transition cursor-pointer" onClick={onClick}>{anime.title}</p>
      <p className="text-[9px] text-gray-600">{anime.episodes} eps • {anime.year}</p>
    </div>
  );
}

function AnimeGridCard({ anime, onClick, isFav, onFav, rank }: { anime: Anime; onClick: () => void; isFav: boolean; onFav: () => void; rank?: number }) {
  return (
    <div className="group relative">
      <div onClick={onClick} className="cursor-pointer">
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-1.5 border border-white/5 hover:border-violet-500/30 transition">
          <img src={anime.image} alt={anime.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/200x280/1a1a2e/7c3aed?text=${encodeURIComponent(anime.title.slice(0,4))}`; }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
            <div className="w-10 h-10 bg-violet-600/90 rounded-full flex items-center justify-center shadow-xl"><PlayIcon size={16} fill="white" /></div>
          </div>
          {rank ? (
            <div className={`absolute top-1.5 left-1.5 w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black ${
              rank === 1 ? 'bg-yellow-500 text-black' : rank === 2 ? 'bg-gray-300 text-black' : rank === 3 ? 'bg-amber-700 text-white' : 'bg-black/60 text-white'
            }`}>{rank}</div>
          ) : (
            <div className="absolute top-1.5 left-1.5 flex items-center gap-0.5 px-1.5 py-0.5 bg-black/60 rounded text-[9px] text-yellow-300 font-bold"><StarIcon size={8} /> {anime.score}</div>
          )}
          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-violet-600/80 rounded text-[8px] font-bold">{anime.type}</div>
          {anime.status === 'Em Exibição' && (
            <div className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-green-600/80 rounded text-[7px] font-bold uppercase">Em Exibição</div>
          )}
        </div>
        <p className="text-xs font-medium truncate group-hover:text-violet-400 transition">{anime.title}</p>
        <p className="text-[9px] text-gray-600">{anime.episodes} eps • {anime.year} • {anime.studio}</p>
      </div>
      <button onClick={() => onFav()}
        className="absolute top-3 right-3 w-7 h-7 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-600/80">
        <HeartIcon size={12} fill={isFav ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}

function PageHeader({ title, sub, onBack, inline }: { title: string; sub?: string; onBack: () => void; inline?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${inline ? '' : 'mb-6'}`}>
      <button onClick={onBack} className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center hover:bg-white/10 transition shrink-0"><ArrowLeftIcon /></button>
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        {sub && <p className="text-xs text-gray-500">{sub}</p>}
      </div>
    </div>
  );
}

function EmptyState({ text, sub }: { text: string; sub?: string }) {
  return (
    <div className="text-center py-20">
      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-3"><SearchIcon size={28} /></div>
      <p className="text-gray-400 font-medium">{text}</p>
      {sub && <p className="text-gray-600 text-sm mt-1">{sub}</p>}
    </div>
  );
}
