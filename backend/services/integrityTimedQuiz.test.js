/**
 * A timed quiz that runs out stores a total for every question but saves only the
 * answered ones. The "Quiz totals add up" check must not report that, and must
 * still report answers that were really lost.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { INTEGRITY_CHECKS, runIntegrityChecks } from './integrityChecks.js';
import { withUnansweredCount } from './quizUsage.js';

let PGlite = null;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }
const skip = PGlite ? false : 'PGlite not available (set PGLITE_PATH)';

const quiz = (answeredQuestionIds, metadata = {}) =>
    withUnansweredCount(metadata, { questionIds: [1, 2, 3, 4, 5], answeredQuestionIds, totalQuestions: 5 });

test('blank questions are counted; a full quiz adds nothing', () => {
    assert.deepEqual(quiz([1, 2]), { unanswered: 3 });
    assert.deepEqual(quiz(['1', 2, 3, 4, 5]), {});
    assert.deepEqual(quiz([1], { device: 'web' }), { device: 'web', unanswered: 4 });
});

test('the count is never taken from the client, and is left out when it cannot be known', () => {
    assert.deepEqual(quiz(undefined, { unanswered: 5 }), {});
    assert.deepEqual(quiz([1, 2, 3, 4, 5], { unanswered: 5 }), {});
    assert.deepEqual(quiz([1], 'junk'), { unanswered: 4 });
    assert.deepEqual(withUnansweredCount({}, { questionIds: [1, 2], answeredQuestionIds: [], totalQuestions: 9 }), {});
});

test('app.js wiring: the session row stores the count', () => {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const src = fs.readFileSync(path.join(here, '..', 'app.js'), 'utf8');
    assert.match(src, /JSON\.stringify\(withUnansweredCount\(session_metadata,/);
});

test('real SQL (PGlite): blanks are not a gap, lost answers still are', { skip }, async () => {
    const db = new PGlite();
    await db.exec(`
        CREATE TABLE user_quiz_sessions (id integer PRIMARY KEY, user_id integer, total_questions integer,
            correct_answers integer, start_time timestamp DEFAULT (now() - interval '1 hour'), session_metadata jsonb);
        CREATE TABLE user_question_attempts (quiz_session_id integer, is_correct boolean);
    `);
    // [id, total, correct, metadata, rows saved (all wrong except the first `correct`)]
    const cases = [
        [1, 5, 0, quiz([1, 2]), 2],        // timer ran out, both answers saved
        [2, 5, 0, quiz([1, 2]), 1],        // timer ran out AND one answer was lost
        [3, 5, 0, quiz([1, 2, 3, 4, 5]), 4], // full quiz, one answer lost
        [4, 5, 0, null, 2],                // old row or old client: reported as before
        [5, 5, 2, quiz([1, 2]), 2],        // saved. correct count checked below
        [6, 3, 1, {}, 3],                  // all fine
    ];
    for (const [id, total, correct, meta, saved] of cases) {
        await db.query('INSERT INTO user_quiz_sessions (id, user_id, total_questions, correct_answers, session_metadata) VALUES ($1, 7, $2, $3, $4)',
            [id, total, correct, meta === null ? null : JSON.stringify(meta)]);
        for (let i = 0; i < saved; i += 1) {
            await db.query('INSERT INTO user_question_attempts VALUES ($1, $2)', [id, id !== 5 && i < correct]);
        }
    }
    const check = INTEGRITY_CHECKS.filter((c) => c.name === 'session_totals_differ');
    const [found] = await runIntegrityChecks(db, check);
    assert.deepEqual(found.rows.map((r) => r.session_id).sort(), [2, 3, 4, 5]);
});
