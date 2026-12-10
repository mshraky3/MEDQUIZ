import test from 'node:test';
import assert from 'node:assert/strict';

const fakeStorage = () => {
    const map = new Map();
    const store = {
        full: false,
        blocked: false,
        map,
        get length() { return map.size; },
        key: (i) => [...map.keys()][i] ?? null,
        getItem: (k) => { if (store.blocked) throw new Error('SecurityError'); return map.has(k) ? map.get(k) : null; },
        setItem: (k, v) => { if (store.blocked || store.full) throw new Error('QuotaExceededError'); map.set(k, String(v)); },
        removeItem: (k) => { if (store.blocked) throw new Error('SecurityError'); map.delete(k); },
    };
    return store;
};
const local = fakeStorage();
const session = fakeStorage();
globalThis.window = { localStorage: local, sessionStorage: session };

const {
    RESUME_TTL_MS, claimSubmission, clearResume, isSameTab, matchesQuiz, pruneResumes, readResume,
    releaseSubmission, restoredDeadline, resumeTarget, summarizeResume, writeResume,
} = await import('./quizResume.js');

const reset = () => {
    for (const s of [local, session]) { s.map.clear(); s.full = false; s.blocked = false; }
};
const questions = Array.from({ length: 10 }, (_, i) => ({ id: i + 1, question_text: `q${i + 1}` }));
const quiz = (extra = {}) => ({
    quizKey: 'a', numQuestions: '10', types: 'mix', source: 'MidgardGameBoy', mode: 'study', timer: null,
    isFinalQuiz: false, questions, questionAnswers: { 0: 'x', 1: 'y', 2: 'z', 3: 'w' },
    currentQuestionIndex: 3, revealedIndexes: [0, 1, 2, 3], deadline: null, elapsedMs: 60000, ...extra,
});
const NOW = 1_800_000_000_000;

test('a saved quiz survives a closed tab, with what is needed to restore it', () => {
    reset();
    assert.equal(writeResume(7, quiz(), NOW), true);
    session.map.clear(); // the tab is gone
    const saved = readResume(7, NOW + 1000);
    assert.deepEqual(saved.questionAnswers, quiz().questionAnswers);
    assert.equal(saved.questions.length, 10);
    assert.equal(isSameTab(saved), false, 'a new tab does not restore by itself');
    assert.deepEqual(summarizeResume(saved, NOW), { answered: 4, total: 10, timeUp: false });
    const { pathname, state } = resumeTarget(saved, NOW);
    assert.equal(pathname, '/quiz/10');
    assert.deepEqual(state, {
        id: 7, types: 'mix', source: 'MidgardGameBoy', timer: null, mode: 'study', isFinalQuiz: false, resume: NOW,
    });
    assert.ok(matchesQuiz(saved, state && { ...state, numQuestions: '10' }));
    assert.equal(matchesQuiz(saved, { ...state, numQuestions: '20' }), false);
});

test('a reload of the same tab restores by itself', () => {
    reset();
    writeResume(7, quiz(), NOW);
    assert.equal(isSameTab(readResume(7, NOW)), true);
});

test('another account on the same device never sees or removes it', () => {
    reset();
    writeResume(7, quiz(), NOW);
    assert.equal(readResume(8, NOW), null);
    clearResume(8, 'a');
    assert.ok(readResume(7, NOW));
    // Even a value copied under the wrong key is refused.
    local.map.set('sqb_quiz_resume_8', local.map.get('sqb_quiz_resume_7'));
    assert.equal(readResume(8, NOW), null);
    assert.equal(readResume(null, NOW), null);
    assert.equal(writeResume(null, quiz(), NOW), false);
});

test('it expires after 7 days, and expired ones of any account are removed', () => {
    reset();
    writeResume(7, quiz(), NOW);
    assert.ok(readResume(7, NOW + RESUME_TTL_MS - 1));
    assert.equal(readResume(7, NOW + RESUME_TTL_MS), null);
    assert.equal(local.map.has('sqb_quiz_resume_7'), false);

    writeResume(8, quiz(), NOW);
    writeResume(9, quiz({ quizKey: 'b' }), NOW + RESUME_TTL_MS);
    local.map.set('sqb_quiz_resume_10', 'not json');
    local.map.set('user', 'untouched');
    pruneResumes(NOW + RESUME_TTL_MS + 1);
    assert.deepEqual([...local.map.keys()].sort(), ['sqb_quiz_resume_9', 'user']);
});

test('clearing removes this quiz only, not a newer one', () => {
    reset();
    writeResume(7, quiz({ quizKey: 'new' }), NOW);
    clearResume(7, 'old');
    assert.ok(readResume(7, NOW));
    clearResume(7, 'new');
    assert.equal(readResume(7, NOW), null);
});

test('a quiz is sent once: a second tab can neither send it again nor save it back', () => {
    reset();
    writeResume(7, quiz(), NOW);
    assert.equal(claimSubmission(7, 'a'), true);
    assert.equal(claimSubmission(7, 'a'), false);
    assert.equal(readResume(7, NOW), null);
    assert.equal(writeResume(7, quiz(), NOW), false);
    // A failed send gives it back.
    releaseSubmission(7, 'a');
    assert.equal(writeResume(7, quiz(), NOW), true);
    assert.ok(readResume(7, NOW));
    assert.equal(claimSubmission(7, 'a'), true);
});

test('full localStorage falls back to the tab and leaves no older state behind', () => {
    reset();
    writeResume(7, quiz({ questionAnswers: {} }), NOW);
    local.full = true;
    assert.equal(writeResume(7, quiz(), NOW), true);
    assert.equal(local.map.has('sqb_quiz_resume_7'), false);
    assert.equal(summarizeResume(readResume(7, NOW), NOW).answered, 4);
});

test('blocked storage breaks nothing', () => {
    reset();
    local.blocked = true;
    session.blocked = true;
    assert.equal(writeResume(7, quiz(), NOW), false);
    assert.equal(readResume(7, NOW), null);
    assert.equal(claimSubmission(7, 'a'), true);
    releaseSubmission(7, 'a');
    clearResume(7, 'a');
    pruneResumes(NOW);
});

test('junk in storage is dropped, not restored', () => {
    reset();
    for (const raw of ['{', 'null', '[]', JSON.stringify({ accountId: 7, savedAt: NOW, questions: [null] })]) {
        local.map.set('sqb_quiz_resume_7', raw);
        assert.equal(readResume(7, NOW), null, raw);
    }
});

test('a timed quiz that ran out: result if something was answered, a new clock if nothing was', () => {
    const late = quiz({ deadline: NOW - 1 });
    assert.equal(restoredDeadline(late, NOW), NOW - 1);
    assert.equal(summarizeResume(late, NOW).timeUp, true);
    const blank = quiz({ deadline: NOW - 1, questionAnswers: {} });
    assert.equal(restoredDeadline(blank, NOW), null);
    assert.equal(summarizeResume(blank, NOW).timeUp, false);
    assert.equal(restoredDeadline(quiz({ deadline: NOW + 5000 }), NOW), NOW + 5000);
    assert.equal(restoredDeadline(null, NOW), null);
});
