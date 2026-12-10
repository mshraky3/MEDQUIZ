/**
 * IndexNow: tell Bing, Yandex, Seznam, Naver and the other participating search
 * engines which URLs exist or changed, instead of waiting for them to re-crawl.
 * (Google does not take part in IndexNow; it still relies on the sitemap and
 * Search Console.)
 *
 * Contract (https://www.indexnow.org/documentation):
 *   - a key of 8-128 hex characters, published at <host>/<key>.txt with the key
 *     as the file's only content. Ours lives in public/<key>.txt. It is public
 *     by design: it only proves we control the host, it is not a secret.
 *   - a POST of { host, key, keyLocation, urlList } to the endpoint, at most
 *     10,000 URLs per request.
 *
 * Safety: this must never be able to fail or slow a deploy. `submitIndexNow`
 * catches everything, uses a short timeout and returns a one-line summary. It is
 * a no-op unless the build is a Vercel PRODUCTION build (VERCEL_ENV=production),
 * so local builds, previews and CI never ping a search engine.
 *
 * Known limits (kept simple on purpose):
 *   - It submits the whole sitemap on every production build, not only what
 *     changed: the build has no record of the previous deploy's content, and
 *     IndexNow tolerates repeats. If that ever draws a 429, switch to a diff.
 *   - The build runs BEFORE the new deployment is live, so on the very first
 *     deploy the key file is not reachable yet and the engine answers 403 (or
 *     202 and re-validates later). Run `node scripts/indexnow.mjs --live` once
 *     after that deploy to resubmit against the live site.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const MAX_URLS_PER_REQUEST = 10000;
export const TIMEOUT_MS = 8000;
const KEY_FILE_RE = /^([0-9a-f]{32})\.txt$/;

/** Only a Vercel production build may submit. */
export const shouldSubmit = (env = process.env) => env.VERCEL_ENV === 'production';

/** Every <loc> in a sitemap, de-duplicated, in order. */
export function urlsFromSitemap(xml = '') {
    const out = [];
    const seen = new Set();
    for (const m of String(xml).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
        const url = m[1].replace(/&amp;/g, '&');
        if (!seen.has(url)) {
            seen.add(url);
            out.push(url);
        }
    }
    return out;
}

/** Split a list into batches of at most `size`. */
export function chunk(list, size = MAX_URLS_PER_REQUEST) {
    const out = [];
    for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
    return out;
}

/** Find the key: a public/<32 hex>.txt file whose content is its own name. */
export function findKey(publicDir) {
    let names = [];
    try {
        names = fs.readdirSync(publicDir);
    } catch {
        return null;
    }
    for (const name of names) {
        const m = KEY_FILE_RE.exec(name);
        if (!m) continue;
        const content = fs.readFileSync(path.join(publicDir, name), 'utf8').trim();
        if (content === m[1]) return m[1];
    }
    return null;
}

/** The JSON bodies to POST: only URLs on `host`, batched. */
export function buildPayloads({ host, key, urls, origin = `https://${host}` }) {
    const keyLocation = `${origin}/${key}.txt`;
    const urlList = urls.filter((u) => {
        try {
            return new URL(u).host === host;
        } catch {
            return false;
        }
    });
    return chunk(urlList).map((batch) => ({ host, key, keyLocation, urlList: batch }));
}

/**
 * Submit `urls`. Resolves to a one-line summary string, never throws.
 * `fetchImpl` is injectable for tests.
 */
export async function submitIndexNow({ host, key, urls, origin, fetchImpl = globalThis.fetch, endpoint = INDEXNOW_ENDPOINT }) {
    try {
        if (!key) return '[indexnow] no key file in public/, skipped.';
        const payloads = buildPayloads({ host, key, urls, origin });
        if (!payloads.length) return '[indexnow] no URLs to submit, skipped.';
        const statuses = [];
        for (const body of payloads) {
            const res = await fetchImpl(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
                body: JSON.stringify(body),
                signal: AbortSignal.timeout(TIMEOUT_MS),
            });
            statuses.push(res.status);
        }
        const total = payloads.reduce((n, p) => n + p.urlList.length, 0);
        return `[indexnow] submitted ${total} URL(s) in ${payloads.length} request(s), HTTP ${statuses.join(',')}.`;
    } catch (err) {
        return `[indexnow] submit failed (${err && err.message ? err.message : err}); build continues.`;
    }
}

/** Used by the postbuild: reads the freshly written sitemap. Never throws. */
export async function submitFromBuild({ distDir, publicDir, host, env = process.env }) {
    try {
        if (!shouldSubmit(env)) return null;
        const key = findKey(publicDir);
        const xml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
        return await submitIndexNow({ host, key, urls: urlsFromSitemap(xml) });
    } catch (err) {
        return `[indexnow] skipped (${err && err.message ? err.message : err}).`;
    }
}

// Manual use after a deploy: `node scripts/indexnow.mjs --live`
// fetches the live sitemap and submits it.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    if (process.argv.includes('--live')) {
        const host = 'www.smle-question-bank.com';
        const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
        const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
        console.log(await submitIndexNow({ host, key: findKey(publicDir), urls: urlsFromSitemap(xml) }));
    } else {
        console.log('usage: node scripts/indexnow.mjs --live   (submits the live sitemap to IndexNow)');
    }
}
