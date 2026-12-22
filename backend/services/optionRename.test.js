/**
 * Editing an option's text must keep saved answers matching it (services/optionRename.js).
 *
 * The planning rules are tested on their own. The route tests run the real
 * PUT /questions/:id, cut out of app.js (importing app.js would open a real pool
 * and listen on a port), against a PGlite database. PGlite is not a repo
 * dependency: install it outside the repo and point PGLITE_PATH at
 * node_modules/@electric-sql/pglite, otherwise those tests are skipped.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { planOptionRenames, renameSavedAnswers, countSavedAnswers, isPlaceholderOption } from './optionRename.js';
import { INTEGRITY_CHECKS, runIntegrityChecks } from './integrityChecks.js';

const q = (option1, option2, option3, option4) => ({ option1, option2, option3, option4 });
const base = q('Aspirin', 'Heparin', 'Warfarin', 'Clopidogrel');
const plan = (before, after, replaced) => planOptionRenames(before, after, replaced);

test('a spelling fix renames that option only', () => {
    const got = plan(base, q('Aspirin', 'Heparin', 'Warfarin sodium', 'Clopidogrel'));
    assert.deepEqual(got, { renames: [{ from: 'Warfarin', to: 'Warfarin sodium' }], keptOld: [], ambiguous: false });
});

test('a change of case only is still a rename', () => {
    const got = plan(q('kernig', 'b', 'c', 'd'), q('Kernig', 'b', 'c', 'd'));
    assert.deepEqual(got.renames, [{ from: 'kernig', to: 'Kernig' }]);
});

test('swapping or reordering renames nothing', () => {
    for (const after of [q('Heparin', 'Aspirin', 'Warfarin', 'Clopidogrel'), q('Clopidogrel', 'Aspirin', 'Heparin', 'Warfarin')]) {
        assert.deepEqual(plan(base, after), { renames: [], keptOld: [], ambiguous: false });
    }
});

test('reorder plus one reword pairs the reworded text wherever it moved', () => {
    const got = plan(base, q('Heparin', 'Aspirin 81 mg', 'Warfarin', 'Clopidogrel'));
    assert.deepEqual(got.renames, [{ from: 'Aspirin', to: 'Aspirin 81 mg' }]);
});

test('several in-place fixes each keep their own slot', () => {
    const got = plan(q('300 mg', '1000 mg', 'c', 'd'), q('300 mcg', '1000 mcg', 'c', 'd'));
    assert.deepEqual(got.renames, [{ from: '300 mg', to: '300 mcg' }, { from: '1000 mg', to: '1000 mcg' }]);
});

test('two options swapped AND reworded in one save is not guessed', () => {
    const got = plan(base, q('Heparin sodium', 'Aspirin EC', 'Warfarin', 'Clopidogrel'));
    assert.equal(got.ambiguous, true);
    assert.deepEqual(got.renames, []);
});

test('an option marked as a different answer is not renamed', () => {
    const got = plan(base, q('Aspirin', 'Enoxaparin', 'Warfarin sodium', 'Clopidogrel'), [2]);
    assert.deepEqual(got.renames, [{ from: 'Warfarin', to: 'Warfarin sodium' }]);
    assert.deepEqual(got.keptOld, ['Heparin']);
});

test('a "didn\'t recall" option replaced by a real answer is never renamed', () => {
    const got = plan(q('a', "didn't recall", 'Forget', 'd'), q('a', 'Sepsis', 'Shock', 'd'));
    assert.deepEqual(got.renames, []);
    assert.deepEqual(got.keptOld, ["didn't recall", 'Forget']);
});

test('a real answer removed in favour of a placeholder is not renamed either', () => {
    const got = plan(base, q('Aspirin', 'Heparin', "didn't recall", 'Clopidogrel'));
    assert.deepEqual(got.renames, []);
    assert.deepEqual(got.keptOld, ['Warfarin']);
});

test('fixing the spelling of a placeholder renames it', () => {
    const got = plan(q('a', 'Didnt recall', 'c', 'd'), q('a', "didn't recall", 'c', 'd'));
    assert.deepEqual(got.renames, [{ from: 'Didnt recall', to: "didn't recall" }]);
});

test('one text that sat in two slots and splits into two is kept', () => {
    const got = plan(q('Same', 'Same', 'c', 'd'), q('Same one', 'Same two', 'c', 'd'));
    assert.deepEqual(got.renames, []);
    assert.deepEqual(got.keptOld, ['Same']);
});

test('placeholder wordings', () => {
    for (const s of ["didn't recall", 'Didn’t recall.', 'Forget', 'Option not recalled', "(can't remember)", "I don't remember it"]) {
        assert.equal(isPlaceholderOption(s), true, s);
    }
    for (const s of ['Forgetfulness', "Patient didn't recall the event", 'Recall the drug', 'Aspirin']) {
        assert.equal(isPlaceholderOption(s), false, s);
    }
});

// ---- the real route -----------------------------------------------------------------

let PGlite = null;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }
const skip = PGlite ? false : 'PGlite not available (set PGLITE_PATH)';

const here = path.dirname(fileURLToPath(import.meta.url));
const appSource = fs.readFileSync(path.join(here, '..', 'app.js'), 'utf8').replace(/\r\n/g, '\n');
const routeFrom = appSource.indexOf("app.put('/questions/:id'");
const routeTo = appSource.indexOf('// Free trial endpoints removed', routeFrom);

/** The handler of the real route, bound to `db`. */
function editRoute(db) {
    assert.ok(routeFrom !== -1 && routeTo > routeFrom, 'the route was found in app.js');
    let handler = null;
    const deps = {
        app: { put: (...args) => { handler = args.at(-1); } },
        adminAuth: (req, res, next) => next(),
        db,
        console: { error() {} },
        trackForSpecialty: () => null,
        questionsCache: new Map(),
        planOptionRenames,
        renameSavedAnswers,
        countSavedAnswers,
    };
    new Function(...Object.keys(deps), appSource.slice(routeFrom, routeTo))(...Object.values(deps));
    return async (id, body) => {
        const res = { code: 200, body: null, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
        await handler({ params: { id: String(id) }, body: JSON.parse(JSON.stringify(body)) }, res);
        return res;
    };
}

/** Two questions with the same options, so an edit of one must leave the other's answers alone. */
async function setup() {
    const pg = new PGlite();
    await pg.exec(`
        CREATE TABLE questions (id SERIAL PRIMARY KEY, question_text text, option1 text, option2 text, option3 text,
            option4 text, question_type text, correct_option text, source text, track text, explanation text);
        CREATE TABLE user_question_attempts (id SERIAL PRIMARY KEY, user_id int, question_id int, selected_option text,
            is_correct boolean, quiz_session_id int, attempted_at timestamptz DEFAULT now());
        CREATE TABLE final_quiz_attempts (id SERIAL PRIMARY KEY, session_id int, question_id int,
            user_answer varchar(255) NOT NULL, correct_answer varchar(255) NOT NULL, is_correct boolean,
            created_at timestamp DEFAULT CURRENT_TIMESTAMP);
        INSERT INTO questions (question_text, option1, option2, option3, option4, correct_option)
        SELECT 'Q', 'Aspirin', 'Heparin', 'Warfarin', 'Clopidogrel', 'Heparin' FROM generate_series(1, 2);
        INSERT INTO user_question_attempts (user_id, question_id, selected_option, is_correct)
        SELECT 7, q, o, o = 'Heparin' FROM generate_series(1, 2) q,
               unnest(ARRAY['Aspirin', 'Heparin', 'Warfarin', 'Clopidogrel']) o;
        INSERT INTO final_quiz_attempts (session_id, question_id, user_answer, correct_answer, is_correct)
        SELECT 1, q, o, 'Heparin', o = 'Heparin' FROM generate_series(1, 2) q,
               unnest(ARRAY['Aspirin', 'Heparin', '']) o;
    `);
    const failing = { when: null };
    const query = async (sql, params) => {
        if (failing.when?.(sql)) throw new Error('boom');
        return pg.query(sql, params);
    };
    const db = { connect: async () => ({ query, release() {} }) };
    const saved = async (id) => ({
        quiz: (await pg.query('SELECT selected_option AS a FROM user_question_attempts WHERE question_id = $1 ORDER BY id', [id])).rows.map((r) => r.a),
        final: (await pg.query('SELECT user_answer, correct_answer FROM final_quiz_attempts WHERE question_id = $1 ORDER BY id', [id])).rows.map((r) => [r.user_answer, r.correct_answer]),
    });
    const question = async (id) => (await pg.query('SELECT * FROM questions WHERE id = $1', [id])).rows[0];
    return { pg, failing, saved, question, edit: editRoute(db) };
}

const body = (over = {}) => ({
    question_text: 'Q',
    option1: 'Aspirin',
    option2: 'Heparin',
    option3: 'Warfarin',
    option4: 'Clopidogrel',
    correct_option: 'Heparin',
    question_type: 'x',
    source: 'general',
    ...over,
});

const mismatches = async (pg) => {
    const checks = INTEGRITY_CHECKS.filter((c) => c.name.includes('not_an_option'));
    return (await runIntegrityChecks(pg, checks)).map((f) => f.name);
};

test('route: a reworded correct option renames both tables and carries a stale key', { skip }, async () => {
    const { pg, saved, question, edit } = await setup();
    // The admin form still holds the old text as the key.
    const res = await edit(1, body({ option2: 'Heparin IV' }));

    assert.equal(res.code, 200);
    assert.deepEqual(res.body.savedAnswers, { renamed: 4, keptOldText: 0 });
    assert.equal((await question(1)).correct_option, 'Heparin IV');
    assert.deepEqual(await saved(1), {
        quiz: ['Aspirin', 'Heparin IV', 'Warfarin', 'Clopidogrel'],
        final: [['Aspirin', 'Heparin IV'], ['Heparin IV', 'Heparin IV'], ['', 'Heparin IV']],
    });
    assert.deepEqual((await saved(2)).quiz, ['Aspirin', 'Heparin', 'Warfarin', 'Clopidogrel'], 'other question untouched');
    assert.deepEqual(await mismatches(pg), []);
});

test('route: swapping and a key change leave saved answers and history alone', { skip }, async () => {
    const { saved, edit } = await setup();
    const before = await saved(1);
    const res = await edit(1, body({ option1: 'Heparin', option2: 'Aspirin', correct_option: 'Aspirin' }));
    assert.deepEqual(res.body.savedAnswers, { renamed: 0, keptOldText: 0 });
    assert.deepEqual(await saved(1), before);
});

test('route: a different answer keeps what the student chose', { skip }, async () => {
    const { saved, edit } = await setup();
    const res = await edit(1, body({ option1: 'Enoxaparin', option3: 'Warfarin sodium', replaced_options: [1] }));
    assert.deepEqual(res.body.savedAnswers, { renamed: 1, keptOldText: 2 });
    assert.deepEqual((await saved(1)).quiz, ['Aspirin', 'Heparin', 'Warfarin sodium', 'Clopidogrel']);
});

test('route: a failed rename rolls the question edit back', { skip }, async () => {
    const { failing, saved, question, edit } = await setup();
    const before = await saved(1);
    failing.when = (sql) => sql.includes('UPDATE final_quiz_attempts');
    const res = await edit(1, body({ option2: 'Heparin IV' }));
    assert.equal(res.code, 500);
    assert.equal((await question(1)).option2, 'Heparin');
    assert.deepEqual(await saved(1), before);
});

test('route: an ambiguous edit, a bad mark and a missing question write nothing', { skip }, async () => {
    const { question, edit } = await setup();
    assert.equal((await edit(1, body({ option1: 'Heparin sodium', option2: 'Aspirin EC' }))).code, 400);
    assert.equal((await edit(1, body({ option1: 'X', replaced_options: '1' }))).code, 400);
    assert.equal((await edit(999, body())).code, 404);
    assert.equal((await question(1)).option1, 'Aspirin');
});
