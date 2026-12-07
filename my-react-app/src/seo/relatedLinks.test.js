import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPrerenderRoutes, SITE_ORIGIN } from './siteMetadata.js';
import { buildPublicQuestionRoutes } from './publicQuestions.js';
import { buildPastPaperRoutes } from './pastPapers.js';
import { buildExamRoutes } from './examGuides.js';
import { siteFooterNavHtml } from './prerenderHtml.js';
import { appendRelatedLinks, examOfSlug, indexPaths, relatedLinksHtml, relatedTargets } from './relatedLinks.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const payload = JSON.parse(fs.readFileSync(path.join(here, 'data/publicQuestions.json'), 'utf8'));

const allRoutes = () =>
    ['ar', 'en'].flatMap((lang) => {
        const footerNav = siteFooterNavHtml(lang);
        return [
            ...getPrerenderRoutes(lang),
            ...buildExamRoutes({ lang, footerNav }),
            ...buildPublicQuestionRoutes(payload, { footerNav, lang }),
            ...buildPastPaperRoutes(payload, { footerNav, lang }),
        ];
    });

const indexable = (routes) => routes.filter((r) => !(r.seo.robots || '').includes('noindex'));

/** Incoming links and click depth from the home page, over prerendered <a href>. */
function graph(routes) {
    const pages = indexable(routes);
    const paths = new Set(pages.map((r) => r.path));
    const out = new Map();
    const incoming = new Map([...paths].map((p) => [p, new Set()]));
    for (const r of pages) {
        const set = new Set();
        for (const m of r.html.matchAll(/<a\s[^>]*href="([^"#?]+)/g)) {
            const h = m[1].length > 1 && m[1].endsWith('/') ? m[1].slice(0, -1) : m[1];
            if (paths.has(h) && h !== r.path) {
                set.add(h);
                incoming.get(h).add(r.path);
            }
        }
        out.set(r.path, set);
    }
    const depth = new Map([['/', 0]]);
    const queue = ['/'];
    while (queue.length) {
        const cur = queue.shift();
        for (const n of out.get(cur) || []) {
            if (!depth.has(n)) {
                depth.set(n, depth.get(cur) + 1);
                queue.push(n);
            }
        }
    }
    return { paths, incoming, depth };
}

test('examOfSlug maps specialties and collections to an exam', () => {
    assert.equal(examOfSlug('nursing-fundamentals'), 'snle');
    assert.equal(examOfSlug('snle-recall'), 'snle');
    assert.equal(examOfSlug('medicine'), 'smle');
    assert.equal(examOfSlug('smle-confirmed'), 'smle');
    assert.equal(examOfSlug('sdle-core'), null);
});

test('relatedTargets: pure rules for each page type', () => {
    const idx = indexPaths([
        '/questions/medicine', '/questions/nursing-fundamentals',
        '/questions/medicine/q1', '/questions/medicine/q2', '/questions/medicine/q3',
        '/past-papers/smle-a', '/past-papers/smle-b', '/past-papers/snle-a',
        '/guides/one',
    ]);
    // leaf: its hub, then next and previous, wrapping round
    assert.deepEqual(relatedTargets('/questions/medicine/q3', idx),
        ['/questions/medicine', '/questions/medicine/q1', '/questions/medicine/q2']);
    // hub: own track first, the other track's hubs after
    const hub = relatedTargets('/questions/medicine', idx);
    assert.ok(hub.indexOf('/questions/nursing-fundamentals') > hub.indexOf('/exams/smle'));
    // collection: same-track siblings only
    const col = relatedTargets('/past-papers/smle-a', idx);
    assert.ok(col.includes('/past-papers/smle-b') && !col.includes('/past-papers/snle-a'));
    // exam page links its counterpart in the other exam
    assert.ok(relatedTargets('/exams/smle/blueprint', idx).includes('/exams/snle/blueprint'));
    assert.deepEqual(relatedTargets('/contact', idx), []);
});

test('relatedLinksHtml skips self, repeats, missing pages and links already on the page', () => {
    const titles = { '/a': 'A | SQB', '/b': 'B <b>', '/c': 'C' };
    const html = relatedLinksHtml({
        path: '/a',
        lang: 'ar',
        targets: ['/a', '/b', '/b', '/c', '/missing'],
        titleOf: (p) => titles[p],
        existingHtml: '<a href="/c">C</a>',
    });
    assert.ok(!html.includes('href="/a"'));
    assert.equal((html.match(/href="\/b"/g) || []).length, 1);
    assert.ok(!html.includes('href="/c"') && !html.includes('missing'));
    assert.ok(html.includes('B &lt;b&gt;'));
    assert.ok(html.includes('href="/en/a" hreflang="en"'));
    assert.ok(relatedLinksHtml({ path: '/x', lang: 'en', targets: [], titleOf: () => null, hasTwin: false }) === '');
});

test('after appendRelatedLinks every indexable page has an incoming link and is within 3 clicks of home', () => {
    const routes = appendRelatedLinks(allRoutes());
    const { paths, incoming, depth } = graph(routes);
    assert.ok(paths.size > 500, `expected a full route set, got ${paths.size}`);
    const orphans = [...paths].filter((p) => p !== '/' && incoming.get(p).size === 0);
    assert.deepEqual(orphans, [], 'pages with no incoming link');
    const far = [...paths].filter((p) => !depth.has(p) || depth.get(p) > 3);
    assert.deepEqual(far, [], 'pages more than 3 clicks from home');
    // The English tree is reachable through real links, not only hreflang.
    assert.ok(depth.has('/en') && depth.get('/en') <= 1);
    // The exam subpages are two clicks from home.
    assert.ok(depth.get('/exams/smle/blueprint') <= 2);
    // Question pages are linked from more than the hub alone.
    const leaf = [...paths].find((p) => p.split('/').length === 4 && p.startsWith('/questions/'));
    assert.ok(incoming.get(leaf).size >= 3);
});

test('the IndexNow key file is not a route and never appears in the sitemap inputs', () => {
    const routes = allRoutes();
    assert.ok(!routes.some((r) => /\/[0-9a-f]{32}\.txt$/.test(r.path)));
    assert.ok(routes.every((r) => r.seo.url.startsWith(SITE_ORIGIN)));
});

test('related block stays in the page language and direction', () => {
    const routes = appendRelatedLinks(allRoutes());
    const en = routes.find((r) => r.path === '/en/guides/smle-study-plan');
    const ar = routes.find((r) => r.path === '/guides/smle-study-plan');
    assert.ok(en.html.includes('class="seo-related"') && en.html.includes('dir="ltr"'));
    assert.ok(en.html.includes('href="/guides/smle-study-plan" hreflang="ar"'));
    assert.ok(ar.html.includes('dir="rtl"') && ar.html.includes('href="/en/guides/smle-study-plan" hreflang="en"'));
    assert.ok(!/href="\/en\//.test(ar.html.split('class="seo-related"')[1].replace(/<p class="seo-lang-switch">[\s\S]*$/, '')));
});
