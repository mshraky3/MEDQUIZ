/**
 * Build-time side of the free mock exam pages: URLs, metadata, crawler HTML,
 * the price lines both renderers show, and the links to these pages from the
 * exam and past-papers pages.
 *
 * React-free and browser-free: scripts/postbuild-seo.mjs runs it under Node.
 */
import mockExamCopy from '../i18n/copy/mockExam.js';
import landingCopy from '../i18n/copy/landing.js';
import { SHOW_GROUP_PLANS } from '../config/features.js';
import { TRACKS } from '../utils/tracks.js';
import { MOCKS, MOCK_EXAM_KEYS, mockKeyForTrack, mockSize } from '../utils/mockExam.js';
import { trackForPath } from '../utils/telegramChannels.js';
import { absoluteUrl, alternatesFor, dirFor, localizedPath, ogLocale, schemaLang, stripLocale } from './locales.js';
import { capDescription, capTitle } from './fitText.js';

export const MOCK_ROOT = '/mock-exam';
export const mockPath = (key) => `${MOCK_ROOT}/${key}`;

const copyFor = (lang) => mockExamCopy[lang] || mockExamCopy.ar;

const escapeHtml = (value = '') =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

/**
 * The prices, read from the landing page's own price card so there is no second
 * place to edit. Group plans are left out while they are hidden site-wide.
 */
export function priceLines(lang = 'ar') {
    const value = (landingCopy[lang] || landingCopy.ar).value;
    const longer = value.perMonth
        .split('·')
        .map((part) => part.trim())
        .filter((part) => SHOW_GROUP_PLANS || !/group|جماعي/i.test(part));
    return {
        lines: [`${value.amount} ${value.currency}`, ...longer],
        note: value.note,
    };
}

/** Section labels and sizes, in the mock's order. */
export function mockSections(key, lang = 'ar') {
    const mock = MOCKS[key];
    return mock.sections.map((section) => {
        const label = TRACKS[mock.track].specialties.find((s) => s.key === section)?.label;
        return { section, label: label?.[lang] || label?.ar || section, count: mock.perSection };
    });
}

export function mockExamSeo(key, lang = 'ar') {
    const t = copyFor(lang);
    const { exam, minutes } = MOCKS[key];
    const path = mockPath(key);
    const title = capTitle(t.metaTitle(exam));
    const description = capDescription(t.metaDescription(exam, mockSize(key), minutes));
    const url = absoluteUrl(localizedPath(path, lang));
    return {
        title,
        description,
        keywords: t.keywords(exam),
        image: absoluteUrl('/og-image.png'),
        imageAlt: title,
        url,
        type: 'website',
        siteName: 'SQB',
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        lang,
        locale: ogLocale(lang),
        alternates: alternatesFor(path),
        structuredData: [
            { '@context': 'https://schema.org', '@type': 'WebPage', name: t.title(exam), description, url, inLanguage: schemaLang(lang) },
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: t.home, item: absoluteUrl(localizedPath('/', lang)) },
                    { '@type': 'ListItem', position: 2, name: t.title(exam), item: url },
                ],
            },
        ],
    };
}

export function mockExamHtml(key, lang = 'ar') {
    const t = copyFor(lang);
    const { exam, minutes, track } = MOCKS[key];
    const href = (p) => localizedPath(p, lang);
    const prices = priceLines(lang);
    return `
    <main class="mock-page" dir="${dirFor(lang)}">
      <header class="mock-hero">
        <p>${escapeHtml(t.kicker)}</p>
        <h1>${escapeHtml(t.title(exam))}</h1>
        <p>${escapeHtml(t.intro(exam, mockSize(key), minutes))}</p>
        <p>${escapeHtml(t.shortNote)}</p>
      </header>
      <section>
        <h2>${escapeHtml(t.sectionsTitle)}</h2>
        <ul>
${mockSections(key, lang).map((s) => `          <li>${escapeHtml(s.label)}: ${escapeHtml(t.sectionCount(s.count))}</li>`).join('\n')}
        </ul>
      </section>
      <section>
        <h2>${escapeHtml(t.priceTitle)}</h2>
        <ul>
${prices.lines.map((line) => `          <li>${escapeHtml(line)}</li>`).join('\n')}
        </ul>
        <p>${escapeHtml(prices.note)}</p>
        <p><a href="${href('/signup')}?track=${track}&amp;from=mock">${escapeHtml(t.ctaButton)}</a></p>
      </section>
      <nav aria-label="${escapeHtml(t.linksTitle)}">
        <a href="${href(`/exams/${key}`)}">${escapeHtml(t.examLink(exam))}</a>
        <a href="${href('/past-papers')}">${escapeHtml(t.papersLink)}</a>
        <a href="${href('/questions')}">${escapeHtml(t.questionsLink)}</a>
      </nav>
    </main>
  `;
}

export function buildMockExamRoutes({ lang = 'ar', footerNav = '' } = {}) {
    return MOCK_EXAM_KEYS.map((key) => ({
        path: localizedPath(mockPath(key), lang),
        html: `${mockExamHtml(key, lang)}${footerNav}`,
        seo: mockExamSeo(key, lang),
    }));
}

/**
 * Which mocks a page should link to: an exam's own pages and its collections
 * get theirs, the two hubs get both, everything else (dental included) none.
 */
export function mockKeysForPath(pathname = '/') {
    const { path } = stripLocale(pathname);
    if (path === '/exams' || path === '/past-papers') return MOCK_EXAM_KEYS;
    if (!path.startsWith('/exams/') && !path.startsWith('/past-papers/')) return [];
    const key = mockKeyForTrack(trackForPath(path));
    return key ? [key] : [];
}

/** The same links in the prerendered HTML as MockExamLinks.jsx draws. */
export function appendMockExamLinks(routes) {
    return routes.map((route) => {
        const keys = mockKeysForPath(route.path);
        if (!keys.length) return route;
        const { lang } = stripLocale(route.path);
        const t = copyFor(lang);
        const items = keys.map((key) => {
            const { exam, minutes } = MOCKS[key];
            return `<p><a href="${localizedPath(mockPath(key), lang)}">${escapeHtml(t.promoTitle(exam))}</a> ${escapeHtml(t.promoBody(mockSize(key), minutes))}</p>`;
        }).join('');
        return { ...route, html: `${route.html}\n    <aside class="mock-links" dir="${dirFor(lang)}">${items}</aside>\n` };
    });
}
