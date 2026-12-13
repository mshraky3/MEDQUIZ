import test from 'node:test';
import assert from 'node:assert/strict';
import {
    BOT_ALLOWED_SOURCES, RECALL_SOURCES, MEDICAL_SOURCES, NURSING_SOURCES, DENTAL_SOURCES,
} from '../config/sources.js';
import {
    BOT_SAFE_QUESTION, NOT_RECALL, pickChannelQuestion, pickDmQuizQuestion, pickExplainedQuestion, CHANNEL_TRACKS,
} from './telegramContentService.js';

/** A db that records every query and finds nothing, so each fallback pass runs. */
function emptyDb() {
    const seen = [];
    return { seen, query: async (sql, params) => { seen.push({ sql, params }); return { rows: [] }; } };
}

/** Every query that reads the questions table must carry the whole filter. */
function assertAllFiltered(seen, passes) {
    assert.equal(seen.length, passes);
    for (const { sql } of seen) assert.ok(sql.includes(BOT_SAFE_QUESTION), sql);
}

test('every live collection is classified once, as recall or allowed for the bot', () => {
    const live = [...MEDICAL_SOURCES, ...NURSING_SOURCES, ...DENTAL_SOURCES];
    assert.deepEqual([...BOT_ALLOWED_SOURCES, ...RECALL_SOURCES].sort(), [...live].sort());
});

test('no collection with "Recall" in its name is allowed for the bot', () => {
    for (const s of BOT_ALLOWED_SOURCES) assert.ok(!/recall/i.test(s), s);
    for (const s of [...MEDICAL_SOURCES, ...NURSING_SOURCES, ...DENTAL_SOURCES].filter((x) => /recall/i.test(x))) {
        assert.ok(RECALL_SOURCES.includes(s), s);
    }
});

test('each track keeps at least one collection the bot can post from', () => {
    for (const sources of [MEDICAL_SOURCES, NURSING_SOURCES, DENTAL_SOURCES]) {
        assert.ok(sources.some((s) => BOT_ALLOWED_SOURCES.includes(s)));
    }
});

test('the filter requires ALL of a question\'s collections to be allowed and checks same-text copies', () => {
    assert.ok(NOT_RECALL.includes('q.sources::text[] <@ ARRAY['), 'contained-by, not overlap');
    assert.ok(NOT_RECALL.includes('cardinality(q.sources) > 0'), 'a row with no collection is excluded');
    assert.ok(NOT_RECALL.includes('NOT EXISTS'), 'same text stored under a recall set is excluded');
    for (const s of BOT_ALLOWED_SOURCES) assert.ok(NOT_RECALL.includes(`'${s}'`), s);
    for (const s of RECALL_SOURCES) assert.ok(!NOT_RECALL.includes(s), s);
});

test('channel question: filtered for every track, newest upload first, label room reserved', async () => {
    for (const track of CHANNEL_TRACKS) {
        const db = emptyDb();
        assert.equal(await pickChannelQuestion(db, { track, maxLength: 260 }), null);
        assertAllFiltered(db.seen, 1);
        const [{ sql, params }] = db.seen;
        assert.deepEqual(params, [track, 260]);
        assert.ok(sql.includes('char_length(q.question_text) <= $2'));
        const order = sql.slice(sql.lastIndexOf('ORDER BY'));
        assert.ok(order.indexOf('NULLS FIRST') < order.indexOf('q.created_at::date DESC NULLS LAST'), 'never posted first, then newest');
    }
});

test('the /quiz DM and its fallback are filtered', async () => {
    const db = emptyDb();
    assert.equal(await pickDmQuizQuestion(db, 1), null);
    assertAllFiltered(db.seen, 2);
});

test('the explained post is filtered', async () => {
    const db = emptyDb();
    assert.equal(await pickExplainedQuestion(db, 'nursing'), null);
    assertAllFiltered(db.seen, 2);
});

