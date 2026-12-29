/** /past-papers claims nothing it does not show, and names all five exams. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPastPaperRoutes } from './pastPapers.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const payload = JSON.parse(fs.readFileSync(path.join(here, 'data/publicQuestions.json'), 'utf8'));

for (const lang of ['ar', 'en']) {
    const routes = buildPastPaperRoutes(payload, { lang });

    test(`${lang}: no page or search preview quotes the whole bank`, () => {
        const total = new RegExp(String(payload.bankTotal));
        for (const route of routes) assert.doesNotMatch(route.html + JSON.stringify(route.seo), total, route.path);
    });

    test(`${lang}: the hub links to the SPHLE and SRTLE guides`, () => {
        const prefix = lang === 'en' ? '/en' : '';
        for (const exam of ['sphle', 'srtle']) assert.ok(routes[0].html.includes(`href="${prefix}/exams/${exam}"`), exam);
    });

}

test('the footer line names every exam in both languages', () => {
    // Read as text: common.js pulls in React.
    const source = fs.readFileSync(path.join(here, '../i18n/common.js'), 'utf8');
    const lines = source.match(/tagline: '.*'/g);
    assert.equal(lines.length, 2);
    for (const line of lines) {
        for (const exam of ['SMLE', 'SNLE', 'SDLE', 'SPHLE', 'SRTLE']) assert.ok(line.includes(exam), exam);
    }
});
