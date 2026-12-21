/**
 * Related-reading links for the prerendered pages.
 *
 * Why this exists: on 6 Dec 2026 Search Console listed 111 pages as
 * "Discovered, currently not indexed". Measured on the built dist, the whole
 * English tree (/en/*, about half of the sitemap) had NO incoming <a> link from
 * the Arabic tree (only hreflang tags, which crawlers treat as hints), the
 * /exams subpages sat three clicks from the home page, /delete-account had no
 * incoming link at all, and about a fifth of the question pages were linked
 * from nothing but their specialty hub.
 *
 * This module is pure and runs at build time under plain Node (no React, no
 * browser globals). `appendRelatedLinks(routes)` takes the prerender route list
 * and returns the same list with one extra `<nav class="seo-related">` appended
 * to each page's HTML:
 *
 *   - a link to the same page in the other language (the missing bridge);
 *   - guides <-> exams <-> question hubs <-> past papers, so the sections are
 *     one connected site rather than four islands;
 *   - on the specialty hubs, a compact list of the other hubs;
 *   - on every question page, the previous and next question of its specialty.
 *
 * Anchor text is always the destination page's own title (never "click here"),
 * and a link is skipped when the page already carries it, so nothing is
 * repeated. It deliberately does not touch the shared footer nav.
 */
import { dirFor, localizedPath, stripLocale } from './locales.js';
import { QUESTIONS_ROOT } from './publicQuestions.js';
import { PAST_PAPERS_ROOT } from './pastPapers.js';

const EXAMS = '/exams';
const GUIDES = '/guides';

const LABELS = {
    ar: {
        heading: 'روابط ذات صلة',
        label: 'روابط ذات صلة',
        twin: 'This page in English',
        twinLang: 'en',
    },
    en: {
        heading: 'Related reading',
        label: 'Related reading',
        twin: 'هذه الصفحة بالعربية',
        twinLang: 'ar',
    },
};

const escapeHtml = (value = '') =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

/** The exam a specialty hub or a collection belongs to, from its slug. */
export const examOfSlug = (slug = '') => {
    if (slug.startsWith('snle') || slug.includes('nursing')) return 'snle';
    if (slug.startsWith('sdle')) return null;
    return 'smle';
};

const segments = (p) => p.split('/').filter(Boolean);

/** Split the language-neutral path list into the groups the rules use. */
export function indexPaths(paths) {
    const all = new Set(paths);
    const specialtyHubs = paths.filter((p) => {
        const s = segments(p);
        return s.length === 2 && `/${s[0]}` === QUESTIONS_ROOT;
    });
    const collections = paths.filter((p) => {
        const s = segments(p);
        return s.length === 2 && `/${s[0]}` === PAST_PAPERS_ROOT;
    });
    const guides = paths.filter((p) => segments(p).length === 2 && p.startsWith(`${GUIDES}/`));
    // Question pages per specialty, in the order the prerenderer emitted them.
    const leavesBySpecialty = new Map();
    for (const p of paths) {
        const s = segments(p);
        if (s.length === 3 && `/${s[0]}` === QUESTIONS_ROOT) {
            const key = s[1];
            if (!leavesBySpecialty.has(key)) leavesBySpecialty.set(key, []);
            leavesBySpecialty.get(key).push(p);
        }
    }
    return { all, specialtyHubs, collections, guides, leavesBySpecialty };
}

/**
 * The language-neutral paths a page should carry as related reading, in order.
 * Pure: depends only on the path and the index. Callers filter to pages that
 * exist and drop self-links and links the page already has.
 */
export function relatedTargets(p, idx) {
    const s = segments(p);
    const hubsOf = (exam) => idx.specialtyHubs.filter((h) => examOfSlug(h.split('/')[2]) === exam);
    const firstHub = (exam) => hubsOf(exam)[0];
    const studyGuide = `${GUIDES}/how-to-use-a-question-bank`;
    const studyPlan = `${GUIDES}/smle-study-plan`;

    if (p === '/') return [`${EXAMS}/smle`, `${EXAMS}/snle`, `${EXAMS}/sphle`, `${EXAMS}/srtle`, `${EXAMS}/dates`, `${EXAMS}/format`, `${EXAMS}/test-day`];

    if (p === GUIDES) return [EXAMS, `${EXAMS}/dates`, QUESTIONS_ROOT, PAST_PAPERS_ROOT];
    if (p.startsWith(`${GUIDES}/`)) {
        return [GUIDES, `${EXAMS}/smle/blueprint`, `${EXAMS}/snle/blueprint`, `${EXAMS}/dates`,
            QUESTIONS_ROOT, firstHub('smle'), firstHub('snle'), PAST_PAPERS_ROOT];
    }

    if (p === EXAMS) return [GUIDES, studyGuide, studyPlan, QUESTIONS_ROOT, PAST_PAPERS_ROOT];
    if (p.startsWith(`${EXAMS}/`)) {
        const [, exam, page] = s;
        if (exam === 'smle' || exam === 'snle') {
            const other = exam === 'smle' ? 'snle' : 'smle';
            return [EXAMS, page ? `${EXAMS}/${other}/${page}` : `${EXAMS}/${other}`, GUIDES, studyPlan,
                QUESTIONS_ROOT, firstHub(exam), PAST_PAPERS_ROOT];
        }
        // format, test-day, dates: shared by both exams.
        return [EXAMS, `${EXAMS}/smle`, `${EXAMS}/snle`, GUIDES, studyGuide, QUESTIONS_ROOT, PAST_PAPERS_ROOT];
    }

    if (p === QUESTIONS_ROOT) return [EXAMS, `${EXAMS}/dates`, GUIDES, PAST_PAPERS_ROOT];
    if (s.length === 2 && `/${s[0]}` === QUESTIONS_ROOT) {
        const exam = examOfSlug(s[1]);
        // The compact hub list: every other specialty hub, own track first.
        const own = hubsOf(exam);
        const rest = idx.specialtyHubs.filter((h) => !own.includes(h));
        return [QUESTIONS_ROOT, ...own, `${EXAMS}/${exam}`, studyGuide, PAST_PAPERS_ROOT, ...rest];
    }
    if (s.length === 3 && `/${s[0]}` === QUESTIONS_ROOT) {
        const list = idx.leavesBySpecialty.get(s[1]) || [];
        const i = list.indexOf(p);
        if (i === -1 || list.length < 2) return [`/${s[0]}/${s[1]}`];
        return [`/${s[0]}/${s[1]}`, list[(i + 1) % list.length], list[(i - 1 + list.length) % list.length]];
    }

    if (p === PAST_PAPERS_ROOT) return [EXAMS, `${EXAMS}/dates`, QUESTIONS_ROOT, GUIDES];
    if (s.length === 2 && `/${s[0]}` === PAST_PAPERS_ROOT) {
        const exam = examOfSlug(s[1]);
        const track = s[1].split('-')[0];
        const siblings = idx.collections.filter((c) => c !== p && c.split('/')[2].split('-')[0] === track);
        return [PAST_PAPERS_ROOT, ...siblings, exam ? `${EXAMS}/${exam}` : `${EXAMS}/dates`,
            QUESTIONS_ROOT, studyGuide];
    }

    if (p === '/about' || p === '/faq') return [GUIDES, EXAMS, QUESTIONS_ROOT, PAST_PAPERS_ROOT];
    if (p === '/privacy' || p === '/terms') return ['/delete-account'];
    if (p === '/delete-account') return ['/privacy', '/terms'];
    return [];
}

/** `Title | SQB` -> `Title`. */
const bareTitle = (title = '') => String(title).replace(/\s*\|\s*SQB\s*$/, '').trim();

/**
 * Render one page's related-reading block, or '' when there is nothing to add.
 * `titleOf(neutralPath)` returns the destination's title in this language, or
 * undefined when that page does not exist.
 */
export function relatedLinksHtml({ path: neutralPath, lang = 'ar', targets = [], titleOf, existingHtml = '', hasTwin = true }) {
    const t = LABELS[lang] || LABELS.ar;
    const seen = new Set();
    const items = [];
    for (const target of targets) {
        if (!target || target === neutralPath || seen.has(target)) continue;
        seen.add(target);
        const title = titleOf(target);
        if (!title) continue;
        const href = localizedPath(target, lang);
        if (existingHtml.includes(`href="${href}"`)) continue;
        items.push(`        <li><a href="${escapeHtml(href)}">${escapeHtml(bareTitle(title))}</a></li>`);
    }

    const otherLang = lang === 'en' ? 'ar' : 'en';
    const twin = hasTwin
        ? `      <p class="seo-lang-switch"><a href="${escapeHtml(localizedPath(neutralPath, otherLang))}" hreflang="${t.twinLang}" lang="${t.twinLang}">${escapeHtml(t.twin)}</a></p>\n`
        : '';
    if (!items.length && !twin) return '';

    const list = items.length
        ? `      <h2>${escapeHtml(t.heading)}</h2>\n      <ul>\n${items.join('\n')}\n      </ul>\n`
        : '';
    return `
    <nav class="seo-related" aria-label="${escapeHtml(t.label)}" dir="${dirFor(lang)}">
${list}${twin}    </nav>
  `;
}

/**
 * Append the related-reading block to every route. `routes` is the full
 * prerender list across languages ({ path, html, seo }); a route's language and
 * neutral path come from its (possibly /en-prefixed) path.
 */
export function appendRelatedLinks(routes) {
    const info = routes.map((r) => ({ route: r, ...stripLocale(r.path) }));
    const titles = new Map(info.map(({ route, lang, path }) => [`${lang}:${path}`, route.seo?.title]));
    const noindex = (r) => (r.seo?.robots || '').includes('noindex');
    const neutralByLang = (lang) => info.filter((i) => i.lang === lang && !noindex(i.route)).map((i) => i.path);
    const indexes = { ar: indexPaths(neutralByLang('ar')), en: indexPaths(neutralByLang('en')) };

    return info.map(({ route, lang, path }) => {
        if (noindex(route)) return route;
        const idx = indexes[lang] || indexes.ar;
        const titleOf = (target) => (idx.all.has(target) ? titles.get(`${lang}:${target}`) : undefined);
        const twinLang = lang === 'en' ? 'ar' : 'en';
        const block = relatedLinksHtml({
            path,
            lang,
            targets: relatedTargets(path, idx),
            titleOf,
            existingHtml: route.html,
            hasTwin: titles.has(`${twinLang}:${path}`) && !noindex(
                info.find((i) => i.lang === twinLang && i.path === path).route
            ),
        });
        return block ? { ...route, html: `${route.html}${block}` } : route;
    });
}
