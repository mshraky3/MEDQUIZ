import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import mockExamCopy from '../i18n/copy/mockExam.js';
import landingCopy from '../i18n/copy/landing.js';
import { MOCKS, MOCK_EXAM_KEYS, mockSize } from '../utils/mockExam.js';
import { appendMockExamLinks, buildMockExamRoutes, mockKeysForPath, mockSections, priceLines } from './mockExam.js';
import { getPrerenderRoutes, getSeoConfig } from './siteMetadata.js';
import { hasEnglishTwin } from './locales.js';

test('one indexable page per exam and language, with the searched Arabic title', () => {
    const ar = buildMockExamRoutes({ lang: 'ar' });
    const en = buildMockExamRoutes({ lang: 'en' });
    assert.deepEqual(ar.map((r) => r.path), ['/mock-exam/smle', '/mock-exam/snle']);
    assert.deepEqual(en.map((r) => r.path), ['/en/mock-exam/smle', '/en/mock-exam/snle']);
    const snle = ar[1];
    assert.match(snle.html, /<h1>اختبار SNLE تجريبي مجاني<\/h1>/);
    assert.match(snle.seo.title, /اختبار SNLE تجريبي مجاني/);
    for (const r of [...ar, ...en]) {
        assert.ok(!r.seo.robots.includes('noindex'));
        assert.ok(r.seo.title.length <= 70 && r.seo.description.length <= 160, r.path);
        assert.ok(r.seo.description.endsWith('.'), `${r.path} description was cut`);
        assert.match(r.html, /from=mock/);
        assert.ok(!r.html.includes('/mock-exam/sdle'));
    }
});

test('the client-side placeholder never marks a mock page noindex', () => {
    for (const path of ['/mock-exam/smle', '/en/mock-exam/snle']) {
        assert.ok(!getSeoConfig(path).robots.includes('noindex'), path);
    }
    assert.ok(hasEnglishTwin('/mock-exam/snle'));
    assert.ok(getSeoConfig('/mock-exam/sdle').robots.includes('noindex'));
});

test('prices come from the landing price card, without the hidden group plans', () => {
    for (const lang of ['ar', 'en']) {
        const { lines, note } = priceLines(lang);
        const value = landingCopy[lang].value;
        assert.equal(lines[0], `${value.amount} ${value.currency}`);
        assert.equal(note, value.note);
        assert.equal(lines.length, 3);
        assert.ok(lines.every((l) => !/group|جماعي/i.test(l)));
        assert.ok(lines.join(' ').includes('179') && lines.join(' ').includes('299'));
    }
});

test('copy pairs match and make no promise or official claim', () => {
    assert.deepEqual(Object.keys(mockExamCopy.ar).sort(), Object.keys(mockExamCopy.en).sort());
    const flat = Object.values(mockExamCopy).flatMap((c) => Object.values(c))
        .map((v) => (typeof v === 'function' ? v('SNLE', 30, 36) : v)).join('\n');
    assert.doesNotMatch(flat, /MEDQ|pass rate|guarantee|official|doctor|affiliat|نضمن|رسمي|أطباء|تابعة/i);
});

test('section labels exist for both languages', () => {
    for (const key of MOCK_EXAM_KEYS) {
        for (const lang of ['ar', 'en']) {
            const sections = mockSections(key, lang);
            assert.equal(sections.reduce((n, s) => n + s.count, 0), mockSize(key));
            assert.ok(sections.every((s) => s.label && s.label !== s.section));
        }
    }
});

test('exam and past-papers pages link to the matching mock only', () => {
    assert.deepEqual(mockKeysForPath('/exams/snle'), ['snle']);
    assert.deepEqual(mockKeysForPath('/en/exams/smle/blueprint'), ['smle']);
    assert.deepEqual(mockKeysForPath('/past-papers/snle-confirmed'), ['snle']);
    assert.deepEqual(mockKeysForPath('/past-papers'), ['smle', 'snle']);
    assert.deepEqual(mockKeysForPath('/exams'), ['smle', 'snle']);
    assert.deepEqual(mockKeysForPath('/exams/sdle'), []);
    assert.deepEqual(mockKeysForPath('/past-papers/sdle-explained'), []);
    assert.deepEqual(mockKeysForPath('/guides'), []);
    const [out] = appendMockExamLinks([{ path: '/en/exams/snle', html: '<main></main>' }]);
    assert.match(out.html, /href="\/en\/mock-exam\/snle"/);
});

test('the prerendered home pages link to both mocks', () => {
    const home = [...getPrerenderRoutes('ar'), ...getPrerenderRoutes('en')].filter((r) => r.path === '/' || r.path === '/en');
    assert.equal(home.length, 2);
    for (const { path, html } of home) {
        const lang = path === '/en' ? 'en' : 'ar';
        for (const key of MOCK_EXAM_KEYS) {
            const link = `<a href="${lang === 'en' ? '/en' : ''}/mock-exam/${key}">${mockExamCopy[lang].promoTitle(MOCKS[key].exam)}</a>`;
            assert.ok(html.includes(link), `${path} ${key}`);
        }
    }
});

test('the mock pages never call the question API', () => {
    for (const file of ['../components/mockExam/MockExam.jsx', '../utils/mockExam.js']) {
        const source = fs.readFileSync(new URL(file, import.meta.url), 'utf8');
        assert.doesNotMatch(source, /axios|fetch\(|Globals\.URL|\/api\/(all-questions|questions|quiz)/, file);
    }
});
