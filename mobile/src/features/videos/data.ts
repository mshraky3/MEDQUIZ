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

/**
 * `soon`: this track has no videos yet. `off`: video storage is not set up, so no
 * video screens. `error`: the list could not be loaded; `retry` asks again.
 */
export type VideoLibrary = { status: 'loading' | 'ready' | 'soon' | 'off' | 'error'; sections: VideoSection[]; retry: () => void; retrying: boolean };
type Loaded = Pick<VideoLibrary, 'status' | 'sections'>;

// Kept for a few minutes, so newly uploaded videos turn up without a restart.
// One list per account: the server answers for whoever is signed in.
const CATALOG_MS = 5 * 60_000;
const catalogs = new Map<string, { at: number; promise: Promise<Video[]> }>();

class VideosOff extends Error {}

/** What to show when the list did not arrive: switched off on the server, or a failure worth retrying. */
export const failedStatus = (err: unknown): 'off' | 'error' => (err instanceof VideosOff ? 'off' : 'error');

export function loadCatalog(key: string): Promise<Video[]> {
  const hit = catalogs.get(key);
  if (hit && Date.now() - hit.at < CATALOG_MS) return hit.promise;
  const promise: Promise<Video[]> = api
    .get('/api/videos/catalog')
    .then((data: any) => {
      if (!data?.enabled) throw new VideosOff();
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

/** A new playing link for a video whose link has died (they last two hours). */
export async function freshLink(id: string): Promise<string> {
  const link = (await loadVideo(id)).media?.mp4;
  if (!link) throw new Error('no link');
  return link;
}

/** One automatic new link, then the student decides: a video that is really broken must not loop. */
export const AUTO_LINK_GAP_MS = 10 * 60_000;
export const mayRefreshAlone = (lastAt: number | null, now: number) => lastAt === null || now - lastAt >= AUTO_LINK_GAP_MS;

// A retry on one screen reloads the list on every open screen (the tabs stay mounted).
let retries = 0;
const retryListeners = new Set<() => void>();
const onRetry = (fn: () => void) => {
  retryListeners.add(fn);
  return () => {
    retryListeners.delete(fn);
  };
};
const retryAll = () => {
  retries += 1;
  retryListeners.forEach((fn) => fn());
};

export function useVideoLibrary(track: string): VideoLibrary {
  const { user } = useAuth();
  const who = `${user?.id ?? ''}:${track}`;
  const asked = useSyncExternalStore(onRetry, () => retries, () => retries);
  const [library, setLibrary] = useState<Loaded & { who: string; asked: number }>({ status: 'loading', sections: [], who, asked });

  useEffect(() => {
    let alive = true;
    const exam = (RELEASED as Record<string, string>)[track];
    Promise.all([loadCatalog(who), loadOutline(track)])
      .then(([videos, path]) => {
        if (!alive) return;
        const sections = exam ? (arrange(path, videos, exam) as unknown as VideoSection[]) : [];
        setLibrary({ status: sections.length ? 'ready' : 'soon', sections, who, asked });
      })
      .catch((err: unknown) => {
        // A list already on screen stays there when a later request fails.
        if (alive) setLibrary((old) => (old.status === 'ready' && old.who === who ? old : { status: failedStatus(err), sections: [], who, asked }));
      });
    return () => {
      alive = false;
    };
  }, [who, track, asked]);

  return { status: library.status, sections: library.sections, retry: retryAll, retrying: library.status === 'error' && library.asked !== asked };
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
