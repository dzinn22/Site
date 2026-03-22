// Multi-provider anime streaming API
// Uses multiple working APIs to fetch real video URLs

const ANIWATCH_APIS = [
  'https://aniwatch-api-dusky.vercel.app',
  'https://aniwatch-api-production.up.railway.app',
  'https://api-aniwatch.onrender.com',
  'https://aniwatch-api.vercel.app',
];

const ANIME_API_ALTERNATIVES = [
  'https://api.amvstr.me',
  'https://animetize-api.vercel.app',
];

interface VideoSource {
  url: string;
  quality: string;
  isM3U8: boolean;
}

interface StreamResult {
  sources: VideoSource[];
  subtitles?: { url: string; lang: string }[];
}

interface SearchItem {
  id: string;
  name: string;
  poster: string;
  duration?: string;
  type?: string;
  episodes?: { sub: number; dub: number };
}

async function fetchWithTimeout(url: string, timeout = 10000): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' },
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    clearTimeout(timer);
    throw e;
  }
}

// ============ ANIWATCH/HIANIME API ============

async function aniwatchSearch(query: string): Promise<SearchItem[]> {
  for (const base of ANIWATCH_APIS) {
    try {
      const data = await fetchWithTimeout(`${base}/api/v2/hianime/search?q=${encodeURIComponent(query)}`);
      if (data?.data?.animes?.length > 0) {
        return data.data.animes.map((a: any) => ({
          id: a.id,
          name: a.name,
          poster: a.poster,
          duration: a.duration,
          type: a.type,
          episodes: a.episodes,
        }));
      }
    } catch { continue; }
  }
  return [];
}

async function aniwatchGetEpisodes(animeId: string): Promise<{ episodeId: string; number: number; title: string; isFiller: boolean }[]> {
  for (const base of ANIWATCH_APIS) {
    try {
      const data = await fetchWithTimeout(`${base}/api/v2/hianime/anime/${encodeURIComponent(animeId)}/episodes`);
      if (data?.data?.episodes?.length > 0) {
        return data.data.episodes.map((e: any) => ({
          episodeId: e.episodeId,
          number: e.number,
          title: e.title || `Episode ${e.number}`,
          isFiller: e.isFiller || false,
        }));
      }
    } catch { continue; }
  }
  return [];
}

async function aniwatchGetSources(episodeId: string, category: 'sub' | 'dub' = 'sub'): Promise<StreamResult | null> {
  for (const base of ANIWATCH_APIS) {
    try {
      const url = `${base}/api/v2/hianime/episode/sources?animeEpisodeId=${encodeURIComponent(episodeId)}&category=${category}`;
      const data = await fetchWithTimeout(url);
      if (data?.data?.sources?.length > 0) {
        return {
          sources: data.data.sources.map((s: any) => ({
            url: s.url,
            quality: s.quality || 'default',
            isM3U8: s.url?.includes('.m3u8') || s.type === 'hls',
          })),
          subtitles: data.data.subtitles?.map((s: any) => ({
            url: s.url,
            lang: s.lang,
          })),
        };
      }
    } catch { continue; }
  }
  return null;
}

// ============ ALTERNATIVE API (amvstr/animetize) ============

async function altSearch(query: string): Promise<SearchItem[]> {
  for (const base of ANIME_API_ALTERNATIVES) {
    try {
      const data = await fetchWithTimeout(`${base}/api/v1/search/${encodeURIComponent(query)}`);
      if (data?.results?.length > 0) {
        return data.results.map((a: any) => ({
          id: a.id,
          name: a.title || a.name,
          poster: a.image || a.poster,
          type: a.type,
        }));
      }
    } catch { continue; }
  }
  return [];
}

async function altGetSources(episodeId: string): Promise<StreamResult | null> {
  for (const base of ANIME_API_ALTERNATIVES) {
    try {
      const data = await fetchWithTimeout(`${base}/api/v1/stream/${encodeURIComponent(episodeId)}`);
      if (data?.plyr?.main || data?.sources?.length > 0) {
        const sources: VideoSource[] = [];
        if (data.plyr?.main) {
          sources.push({ url: data.plyr.main, quality: 'default', isM3U8: data.plyr.main.includes('.m3u8') });
        }
        if (data.plyr?.backup) {
          sources.push({ url: data.plyr.backup, quality: 'backup', isM3U8: data.plyr.backup.includes('.m3u8') });
        }
        if (data.sources) {
          data.sources.forEach((s: any) => {
            sources.push({ url: s.url, quality: s.quality || 'default', isM3U8: s.url?.includes('.m3u8') });
          });
        }
        if (sources.length > 0) return { sources };
      }
    } catch { continue; }
  }
  return null;
}

// ============ MAIN EXPORTED FUNCTIONS ============

export async function searchForAnime(query: string): Promise<SearchItem[]> {
  // Try AniWatch first
  let results = await aniwatchSearch(query);
  if (results.length > 0) return results;

  // Try alternative
  results = await altSearch(query);
  return results;
}

export async function getEpisodeList(animeId: string): Promise<{ episodeId: string; number: number; title: string; isFiller: boolean }[]> {
  return await aniwatchGetEpisodes(animeId);
}

export async function getVideoSources(
  animeTitle: string,
  animeSlug: string,
  episodeNumber: number,
  mode: 'sub' | 'dub'
): Promise<StreamResult | null> {
  // Strategy 1: Search on AniWatch, get episodes, get sources
  try {
    const searchResults = await aniwatchSearch(animeTitle);
    if (searchResults.length > 0) {
      // Find best match
      const match = searchResults.find(r =>
        r.name.toLowerCase().includes(animeTitle.toLowerCase()) ||
        animeTitle.toLowerCase().includes(r.name.toLowerCase())
      ) || searchResults[0];

      const episodes = await aniwatchGetEpisodes(match.id);
      if (episodes.length > 0) {
        const ep = episodes.find(e => e.number === episodeNumber);
        if (ep) {
          const sources = await aniwatchGetSources(ep.episodeId, mode);
          if (sources) return sources;

          // Try opposite mode if requested mode fails
          const altMode = mode === 'sub' ? 'dub' : 'sub';
          const altSources = await aniwatchGetSources(ep.episodeId, altMode);
          if (altSources) return altSources;
        }
      }
    }
  } catch (e) {
    console.warn('AniWatch strategy failed:', e);
  }

  // Strategy 2: Try with English title
  try {
    const searchResults = await aniwatchSearch(animeSlug.replace(/-/g, ' '));
    if (searchResults.length > 0) {
      const episodes = await aniwatchGetEpisodes(searchResults[0].id);
      const ep = episodes.find(e => e.number === episodeNumber);
      if (ep) {
        const sources = await aniwatchGetSources(ep.episodeId, mode);
        if (sources) return sources;
      }
    }
  } catch (e) {
    console.warn('AniWatch slug strategy failed:', e);
  }

  // Strategy 3: Try alternative APIs
  try {
    const altResults = await altSearch(animeTitle);
    if (altResults.length > 0) {
      const episodeId = `${altResults[0].id}-episode-${episodeNumber}`;
      const sources = await altGetSources(episodeId);
      if (sources) return sources;
    }
  } catch (e) {
    console.warn('Alt API strategy failed:', e);
  }

  // Strategy 4: Direct slug construction for alt API
  try {
    const directId = `${animeSlug}-episode-${episodeNumber}`;
    const sources = await altGetSources(directId);
    if (sources) return sources;
  } catch (e) {
    console.warn('Direct slug strategy failed:', e);
  }

  return null;
}
