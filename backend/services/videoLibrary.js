/**
 * What can be watched right now.
 *
 * The lesson text is not in this repository (it is public): it sits in the B2
 * bucket under `_site/`, put there by a publish script kept with the private
 * video files. A video is offered only when its .mp4 and .vtt are really in a
 * bucket, so new uploads appear within a few minutes, with no redeploy.
 */
import { listKeys, presign, readText, videoStores } from './videoStorage.js';
import { logger } from '../utils/observability.js';

const PRIMARY = { SMLE: 'oci', SNLE: 'r2', SDLE: 'r2', SPHLE: 'r2', SRTLE: 'oci' };
const STANDBY = 'b2';
const CACHE_MS = 5 * 60_000;
const CACHE_MAX = 300;
/** How long a playing link lasts: a lesson plus pauses, not a link worth sharing. */
export const MEDIA_SECONDS = 2 * 60 * 60;

export function createVideoLibrary({ env = process.env, fetchImpl = fetch, now = Date.now } = {}) {
    const cache = new Map(); // name -> { until, promise, last }

    /** One load shared by everyone for a few minutes; an outage serves the last good copy. */
    const cached = (name, load) => {
        const hit = cache.get(name);
        if (hit && hit.until > now()) return hit.promise;
        const entry = { until: now() + CACHE_MS, last: hit?.last };
        entry.promise = load().then(
            (value) => { entry.last = { value }; return value; },
            (error) => {
                entry.until = 0;
                if (!entry.last) throw error;
                logger.warn('Video storage unavailable, serving the cached copy', { name, message: error.message });
                return entry.last.value;
            },
        );
        cache.delete(name);
        cache.set(name, entry);
        if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
        return entry.promise;
    };

    const json = (store, key) => cached(key, async () => {
        const text = await readText(store, key, fetchImpl);
        return text === null ? null : JSON.parse(text);
    });

    /** Object name -> the store to serve it from: the exam's own first, then the standby. */
    const uploaded = (stores, exam) => cached(`list:${exam}`, async () => {
        const names = [...new Set([PRIMARY[exam], STANDBY])].filter((name) => stores[name]);
        const lists = await Promise.allSettled(names.map((name) => listKeys(stores[name], `${exam}/`, fetchImpl)));
        const failed = lists.filter((list) => list.status === 'rejected');
        if (failed.length === lists.length) throw failed[0].reason;
        const where = new Map();
        lists.forEach((list, i) => {
            if (list.status === 'rejected') {
                logger.warn('Video store listing failed', { store: names[i], message: list.reason.message });
                return;
            }
            list.value.forEach((key) => { if (!where.has(key)) where.set(key, names[i]); });
        });
        return where;
    });

    /** null = video screens are off (no B2 variables, or nothing published yet). */
    async function open(exam) {
        const stores = videoStores(env);
        if (!stores[STANDBY]) return null;
        const index = await json(stores[STANDBY], '_site/catalog.json');
        if (!index) return null;
        const where = exam ? await uploaded(stores, exam) : new Map();
        const videos = index.videos.filter((v) => v.exam === exam
            && where.has(`${exam}/${v.id}.mp4`) && where.has(`${exam}/${v.id}.vtt`));
        // "Part 2 of 3" counts what can be watched, so number the parts that are here.
        const parts = new Map();
        const numbered = [...videos].sort((a, b) => a.part - b.part).map((v) => {
            parts.set(v.lesson, (parts.get(v.lesson) || 0) + 1);
            return { ...v, part: parts.get(v.lesson), ready: true };
        });
        return { stores, where, videos: numbered };
    }

    return {
        /** The account's own videos, or null when the screens are off. */
        async catalog(exam) {
            const library = await open(exam);
            return library && library.videos;
        },

        /** One uploaded video of this exam, without any of its content. */
        async find(exam, id) {
            const library = await open(exam);
            return library?.videos.find((v) => v.id === id) || null;
        },

        /** Questions, recap, captions and playing links. Only call after the lock check. */
        async content(video) {
            const { stores, where } = await open(video.exam);
            const file = (ext) => `${video.exam}/${video.id}.${ext}`;
            const link = (name, key) => presign(stores[name], key, { expires: MEDIA_SECONDS, now: new Date(now()) });
            const vttStore = stores[where.get(file('vtt'))];
            const [body, captions] = await Promise.all([
                json(stores[STANDBY], `_site/video/${video.id}.json`),
                cached(file('vtt'), () => readText(vttStore, file('vtt'), fetchImpl)),
            ]);
            if (!body) return null;
            const media = { mp4: link(where.get(file('mp4')), file('mp4')) };
            if (video.poster) media.poster = link(STANDBY, `_site/poster/${video.id}.jpg`);
            return { ...body, captions, media };
        },
    };
}
