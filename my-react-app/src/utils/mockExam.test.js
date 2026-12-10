import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MOCKS, MOCK_EXAM_KEYS, drawMock, formatClock, isUsableQuestion, mockKeyForTrack, mockSize, scoreMock } from './mockExam.js';

const payload = JSON.parse(fs.readFileSync(new URL('../seo/data/publicQuestions.json', import.meta.url), 'utf8'));

// Deterministic rng so a failure can be repeated.
const seeded = (seed) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

test('every section of every mock has enough usable published questions', () => {
    for (const key of MOCK_EXAM_KEYS) {
        const { track, sections, perSection } = MOCKS[key];
        for (const section of sections) {
            const n = payload.questions.filter((q) => q.track === track && q.specialty === section && isUsableQuestion(q)).length;
            assert.ok(n >= perSection, `${key} / ${section}: ${n} usable, needs ${perSection}`);
        }
        assert.ok(mockSize(key) >= 20 && mockSize(key) <= 30);
    }
});

test('there is no dental mock, because the sample has no dental questions', () => {
    assert.equal(payload.questions.filter((q) => q.track === 'dental').length, 0,
        'dental questions are published now: consider adding an SDLE mock');
    assert.equal(mockKeyForTrack('dental'), null);
    assert.equal(mockKeyForTrack('nursing'), 'snle');
});

test('a draw is balanced, unique, from the right track and only usable items', () => {
    for (const key of MOCK_EXAM_KEYS) {
        for (const seed of [1, 7, 99]) {
            const items = drawMock(payload.questions, key, seeded(seed));
            assert.equal(items.length, mockSize(key));
            assert.equal(new Set(items.map((q) => q.id)).size, items.length);
            assert.ok(items.every((q) => q.track === MOCKS[key].track && isUsableQuestion(q)));
            for (const section of MOCKS[key].sections) {
                assert.equal(items.filter((q) => q.specialty === section).length, MOCKS[key].perSection);
            }
        }
    }
});

test('placeholder options and leftover numbering are left out', () => {
    const base = { stem: 'Which one?', options: ['a', 'b', 'c', 'd'], correctIndex: 1, explanation: 'because' };
    assert.ok(isUsableQuestion(base));
    assert.ok(!isUsableQuestion({ ...base, options: ['a', 'b', "didn't recall", 'd'] }));
    assert.ok(!isUsableQuestion({ ...base, options: ['a', 'b', 'A', 'd'] }));
    assert.ok(!isUsableQuestion({ ...base, correctIndex: 4 }));
    assert.ok(!isUsableQuestion({ ...base, stem: '642. Puerperal sepsis symptoms include:' }));
    assert.ok(!isUsableQuestion({ ...base, explanation: '' }));
});

test('scoring counts by section and treats unanswered as wrong', () => {
    const items = drawMock(payload.questions, 'smle', seeded(3));
    const answers = {};
    for (const q of items.filter((i) => i.specialty === 'surgery')) answers[q.id] = q.correctIndex;
    const first = items.find((i) => i.specialty === 'medicine');
    answers[first.id] = (first.correctIndex + 1) % first.options.length;
    const result = scoreMock(items, answers, 'smle');
    assert.equal(result.correct, 6);
    assert.equal(result.answered, 7);
    assert.equal(result.total, 24);
    assert.equal(result.percent, 25);
    assert.deepEqual(result.sections.find((s) => s.section === 'surgery'), { section: 'surgery', correct: 6, total: 6 });
    assert.deepEqual(result.sections.find((s) => s.section === 'medicine'), { section: 'medicine', correct: 0, total: 6 });
});

test('the clock', () => {
    assert.equal(formatClock(1800), '30:00');
    assert.equal(formatClock(61.2), '01:02');
    assert.equal(formatClock(-3), '00:00');
});
