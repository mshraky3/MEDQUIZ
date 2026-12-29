/**
 * Every deck the site can open has a row in `summaries`, on its own track.
 *
 * The rows are seeded by ensureSummariesTables() in app.js. A track with decks
 * but no rows tells its students the summaries are "being prepared", and
 * POST /api/summaries/:slug/progress answers 404. Radiology shipped that way.
 *
 * app.js cannot be imported here (it starts the server), so its seed statements
 * are read from the source. With PGlite (see quizCharge.test.js) they also run.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import summaryContent from '../content/summaryHtml/index.js';
import { TRACKS } from '../config/tracks.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const appSource = fs.readFileSync(path.join(here, '..', 'app.js'), 'utf8').replace(/\r\n/g, '\n');
const seeds = [...appSource.matchAll(/db\.query\(`\s*(INSERT INTO summaries [\s\S]*?)`\)/g)].map((m) => m[1]);

let PGlite = null;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }
const skip = PGlite ? false : 'PGlite not available (set PGLITE_PATH)';

// The nursing decks were loaded by scripts/insertNursingContent.js and are in the live table.
const LOADED_BY_SCRIPT = new Set(['nursing-fundamentals', 'medical-surgical-nursing', 'maternal-newborn-nursing',
    'pediatric-nursing', 'mental-health-nursing', 'nursing-pharmacology']);

test('every other authored deck is named in a seed statement', () => {
    assert.ok(seeds.length > 0, 'no seed statement found: has ensureSummariesTables moved?');
    const sql = seeds.join('\n');
    const missing = Object.keys(summaryContent).filter((slug) => !LOADED_BY_SCRIPT.has(slug) && !sql.includes(`('${slug}'`));
    assert.deepEqual(missing, []);
});

test('the bootstrap version was raised with the radiology rows', () => {
    const version = Number(appSource.match(/const SCHEMA_BOOTSTRAP_VERSION = (\d+);/)[1]);
    assert.ok(version >= 23);
});

test('the seeds run twice and cover every specialty of the radiology and public health tracks', { skip }, async () => {
    const db = new PGlite();
    await db.exec(`CREATE TABLE summaries (id SERIAL PRIMARY KEY, slug VARCHAR(80) UNIQUE NOT NULL, title VARCHAR(255) NOT NULL,
        title_en VARCHAR(255), question_type VARCHAR(80) NOT NULL, description TEXT, r2_prefix VARCHAR(255) NOT NULL,
        category VARCHAR(80), is_overview BOOLEAN DEFAULT FALSE, sort_order INTEGER DEFAULT 0,
        track VARCHAR(20) NOT NULL DEFAULT 'medical', updated_at TIMESTAMP)`);
    const all = async () => (await db.query('SELECT id, slug, track, question_type FROM summaries ORDER BY id')).rows;
    for (const sql of seeds) await db.query(sql);
    const first = await all();
    for (const sql of seeds) await db.query(sql);
    assert.deepEqual(await all(), first, 'a second run adds or moves nothing');

    for (const track of ['radiology', 'public_health']) {
        assert.deepEqual(
            first.filter((r) => r.track === track).map((r) => r.question_type).sort(),
            TRACKS[track].specialties.map((s) => s.key).sort(),
            track
        );
    }
});
