import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { studyEmailDueSql } from './studyEmailCap.js';

// PGlite is not a repo dependency: set PGLITE_PATH (see androidTesters.test.js), else the SQL test is skipped.
let PGlite;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }

const src = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('a student is due only when no study reminder went out in 7 days', { skip: !PGlite && 'PGlite not available (set PGLITE_PATH)' }, async () => {
    const db = new PGlite();
    await db.exec(`CREATE TABLE accounts (id int, last_study_email_at timestamptz);
        INSERT INTO accounts VALUES (1, NULL), (2, NOW() - INTERVAL '8 days'), (3, NOW() - INTERVAL '6 days'), (4, NOW())`);
    for (const [from, alias] of [['accounts', ''], ['accounts a', 'a']]) {
        const { rows } = await db.query(`SELECT id FROM ${from} WHERE ${studyEmailDueSql(alias)} ORDER BY id`);
        assert.deepEqual(rows.map((r) => r.id), [1, 2]);
    }
    await db.close();
});

test('every held-back job asks the cap, and every study reminder starts the 7 days', () => {
    const jobs = src('./lifecycleJobs.js');
    const route = src('../routes/email-campaigns.js');
    const count = (s, re) => (s.match(re) || []).length;
    assert.equal(count(jobs, /\$\{studyEmailDueSql\('a'\)\}/g), 3); // comeback, never_started, progress_digest
    assert.equal(count(route, /\$\{studyEmailDueSql\((?:'a')?\)\}/g), 3); // inactivity, streak, feedback
    assert.equal(count(jobs, /last_study_email_at = NOW\(\)/g), 5); // the three above + trial_ended, exam_reminder
    assert.equal(count(route, /last_study_email_at = NOW\(\)/g), 3);
});
