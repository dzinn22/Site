import { useState, useEffect, useCallback } from 'react';

export interface HistoryItem {
  animeId: number;
  animeTitle: string;
  animeImage: string;
  episode: number;
  mode: 'sub' | 'dub';
  timestamp: number;
}

export interface FavItem {
  id: number;
  title: string;
  image: string;
}

function load<T>(key: string, def: T): T {
  try {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(d) : def;
  } catch { return def; }
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>(() => load('aniverse_hist', []));
  useEffect(() => { localStorage.setItem('aniverse_hist', JSON.stringify(history)); }, [history]);

  const add = useCallback((item: HistoryItem) => {
    setHistory(prev => {
      const f = prev.filter(h => !(h.animeId === item.animeId && h.episode === item.episode && h.mode === item.mode));
      return [item, ...f].slice(0, 100);
    });
  }, []);

  const watched = useCallback((aid: number, ep: number) => {
    return history.some(h => h.animeId === aid && h.episode === ep);
  }, [history]);

  const clear = useCallback(() => setHistory([]), []);
  return { history, add, watched, clear };
}

export function useFavorites() {
  const [favs, setFavs] = useState<FavItem[]>(() => load('aniverse_favs', []));
  useEffect(() => { localStorage.setItem('aniverse_favs', JSON.stringify(favs)); }, [favs]);

  const toggle = useCallback((item: FavItem) => {
    setFavs(prev => prev.some(f => f.id === item.id) ? prev.filter(f => f.id !== item.id) : [...prev, item]);
  }, []);

  const isFav = useCallback((id: number) => favs.some(f => f.id === id), [favs]);
  return { favs, toggle, isFav };
}
