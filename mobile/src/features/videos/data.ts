/**
 * The video lessons: the catalog and one video from the server, and what this
 * student has watched (kept on the device, under the website's own key).
 * How the list is arranged and what comes next is the website's code
 * (videoLogic.js, copied by scripts/sync-summaries.mjs).
 */
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { getJson, setJson } from '@/lib/storage';
import { loadOutline } from '@/features/summaries/outline';
import { RELEASED, arrange } from './videoLogic';

export type Video = {
  id: string;
  exam: string;
  lesson: string;
  part: number;
  title: string;
  sub?: string;
  ready: boolean;
  seconds: number;
  questions?: number;
  /** Set by arrange(): the title without what its lesson already says. */
  name: string;
  short: string;
};
export type VideoLesson = { id: string; title: string; free?: boolean; videos: Video[] };
export type VideoSection = { id: string; title: string; icon: string; lessons: VideoLesson[]; videos: Video[] };

export type VideoDetail = Video & {
  locked?: boolean;
  chapters: { at: number; label: string }[];
  clues: { clue: string; answer: string }[];
  traps: { wrong: string; right: string }[];
  quiz: { stem: string; options: string[]; answer: number; clues: string[]; why: string[] }[];
  /** The subtitles as .vtt text: the storage bucket cannot serve them to a player. */
  captions?: string;
  /** Signed links, good for two hours. Empty when locked. */
  media: { mp4?: string; poster?: string };
};

/** `soon`: this track has no videos yet. `off`: video storage is not set up, so no video screens. */
export type VideoLibrary = { status: 'loading' | 'ready' | 'soon' | 'off'; sections: VideoSection[] };

// Kept for a few minutes, so newly uploaded videos turn up without a restart.
// One list per account: the server answers for whoever is signed in.
const CATALOG_MS = 5 * 60_000;
const catalogs = new Map<string, { at: number; promise: Promise<Video[]> }>();

function loadCatalog(key: string): Promise<Video[]> {
  const hit = catalogs.get(key);
  if (hit && Date.now() - hit.at < CATALOG_MS) return hit.promise;
  const promise: Promise<Video[]> = api
    .get('/api/videos/catalog')
    .then((data: any) => {
      if (!data?.enabled) throw new Error('off');
      return data.videos as Video[];
    })
    .catch((err: unknown) => {
      catalogs.delete(key);
      throw err;
    });
  catalogs.set(key, { at: Date.now(), promise });
  return promise;
}

export const loadVideo = (id: string): Promise<VideoDetail> => api.get(`/api/videos/${encodeURIComponent(id)}`);

export function useVideoLibrary(track: string): VideoLibrary {
  const { user } = useAuth();
  const who = `${user?.id ?? ''}:${track}`;
  const [library, setLibrary] = useState<VideoLibrary>({ status: 'loading', sections: [] });

  useEffect(() => {
    let alive = true;
    const exam = (RELEASED as Record<string, string>)[track];
    Promise.all([loadCatalog(who), loadOutline(track)])
      .then(([videos, path]) => {
        if (!alive) return;
        const sections = exam ? (arrange(path, videos, exam) as unknown as VideoSection[]) : [];
        setLibrary({ status: sections.length ? 'ready' : 'soon', sections });
      })
      .catch(() => {
        if (alive) setLibrary({ status: 'off', sections: [] });
      });
    return () => {
      alive = false;
    };
  }, [who, track]);

  return library;
}

export type Watched = { t: number; d: number; done: boolean; at: number };
export type VideoProgress = Record<string, Watched>;

const EMPTY: VideoProgress = {};
const stores = new Map<string, VideoProgress>();
const listeners = new Map<string, Set<() => void>>();
const loading = new Set<string>();

const keyFor = (userId: unknown) => `sqb.videos.${userId || 'guest'}`;

function write(key: string, next: VideoProgress) {
  stores.set(key, next);
  listeners.get(key)?.forEach((fn) => fn());
}

async function load(key: string) {
  if (stores.has(key) || loading.has(key)) return;
  loading.add(key);
  const saved = await getJson<VideoProgress>(key);
  loading.delete(key);
  if (!stores.has(key)) write(key, saved && typeof saved === 'object' ? saved : {});
}

/** Where a video was left. Finished at 90%, and stays finished. */
export function nextWatched(all: VideoProgress, videoId: string, seconds: number, total: number, now: number): VideoProgress {
  const done = Boolean(all[videoId]?.done) || (total > 0 && seconds / total >= 0.9);
  return { ...all, [videoId]: { t: Math.floor(seconds), d: Math.floor(total), done, at: now } };
}

export function useVideoProgress() {
  const { user } = useAuth();
  const key = keyFor(user?.id);
  const subscribe = useCallback(
    (fn: () => void) => {
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(fn);
      return () => listeners.get(key)?.delete(fn);
    },
    [key]
  );
  const progress = useSyncExternalStore(subscribe, () => stores.get(key) ?? EMPTY, () => EMPTY);
  const [, setLoaded] = useState(false);

  useEffect(() => {
    void load(key).then(() => setLoaded(true));
  }, [key]);

  const save = useCallback(
    async (videoId: string, seconds: number, total: number) => {
      await load(key);
      const next = nextWatched(stores.get(key) ?? EMPTY, videoId, seconds, total, Date.now());
      write(key, next);
      void setJson(key, next);
    },
    [key]
  );

  return { progress, save, loaded: stores.has(key) };
}
