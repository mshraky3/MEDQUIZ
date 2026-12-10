import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPublicQuestionRoutes } from './publicQuestions.js';
import { buildExamRoutes } from './examGuides.js';
import { siteFooterNavHtml } from './prerenderHtml.js';

// Search fixes of 8 Dec 2026 (Search Console, 8 Nov to 5 Dec): the Arabic
// nursing-fundamentals page, the SNLE hub snippet and the SNLE hub link.

const here = path.dirname(fileURLToPath(import.meta.url));
const payload = JSON.parse(fs.readFileSync(path.join(here, 'data/publicQuestions.json'), 'utf8'));

const nursing = (lang) => buildPublicQuestionRoutes(payload, { lang })
  .find((r) => r.path.endsWith('/questions/nursing-fundamentals'));
const other = (lang) => buildPublicQuestionRoutes(payload, { lang })
  .find((r) => r.path.endsWith('/questions/medical-surgical-nursing'));

test('nursing-fundamentals Arabic page leads with the searched wording, honestly', () => {
  const r = nursing('ar');
  assert.match(r.seo.title, /^أسئلة أساسيات التمريض مع الإجابات/);
  assert.ok(r.seo.title.endsWith('| SQB') && r.seo.title.length <= 70);
  assert.match(r.seo.description, /بالعربي/);
  assert.match(r.seo.description, /بالإنجليزية/, 'must say the questions are English');
  assert.ok(r.seo.description.length <= 160);
  assert.match(r.html, /<h1>أسئلة أساسيات التمريض مع الإجابات/);
  for (const bad of [/pdf/i, /تجميع/, /recall/i, /ريال|SAR|\d+\s*%/, /نسبة النجاح/]) {
    assert.doesNotMatch(`${r.seo.title} ${r.seo.description} ${r.html.match(/<h1>[\s\S]*?<\/p>/)[0]}`, bad);
  }
});

test('nursing-fundamentals English twin is paired and has its own copy', () => {
  const r = nursing('en');
  assert.match(r.seo.title, /^Nursing Fundamentals questions with answers/);
  assert.ok(r.seo.description.length <= 160);
  assert.match(r.html, /<h1>Nursing Fundamentals questions with answers/);
  assert.equal(r.seo.alternates.length >= 2, true);
});

test('other specialty pages keep the generic templates', () => {
  assert.match(other('ar').seo.title, /^أسئلة التمريض الباطني والجراحي مجانية/);
  assert.match(other('en').seo.title, /^Free .* practice questions/);
});

test('the SNLE hub has a hand-written snippet and stays indexable and canonical', () => {
  for (const lang of ['ar', 'en']) {
    const hub = buildExamRoutes({ lang }).find((r) => r.path === (lang === 'en' ? '/en/exams/snle' : '/exams/snle'));
    assert.ok(hub, `${lang} hub route exists (so it is in the sitemap)`);
    assert.ok(hub.seo.description.length <= 160);
    assert.match(hub.seo.description, /SNLE/);
    assert.match(hub.seo.description, /500/);
    assert.ok(!hub.seo.robots.includes('noindex'));
    assert.equal(hub.seo.url, `https://www.smle-question-bank.com${hub.path}`);
  }
});

test('/exams/snle/attempts is a real guide: it stays indexable with its own canonical', () => {
  for (const lang of ['ar', 'en']) {
    const page = buildExamRoutes({ lang, footerNav: siteFooterNavHtml(lang) }).find((r) => r.path.endsWith('/exams/snle/attempts'));
    assert.ok(page);
    assert.ok(!page.seo.robots.includes('noindex'));
    assert.ok(page.seo.url.endsWith('/exams/snle/attempts'));
    assert.match(page.html, /href="(\/en)?\/exams\/snle"/, 'links back to the hub');
  }
});

test('every prerendered page links the SNLE hub from the site footer', () => {
  assert.match(siteFooterNavHtml('ar'), /href="\/exams\/snle"/);
  assert.match(siteFooterNavHtml('en'), /href="\/en\/exams\/snle"/);
});
