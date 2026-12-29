/** The subscription card on the quiz result: who sees it, and what it says. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mostMissedTopic, plansOnSale, subscribeFrom, usesLastFreeQuestions } from './resultOffer.js';
import quizCopy from '../i18n/copy/quiz.js';
import { TRACK_KEYS } from './tracks.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (rel) => fs.readFileSync(path.join(here, rel), 'utf8');
const answers = (topics) => topics.map(([topic, isCorrect]) => ({ topic, isCorrect }));

test('only the quiz that uses the last free question counts, never a paid account', () => {
    assert.equal(usesLastFreeQuestions(10, 10), true);
    assert.equal(usesLastFreeQuestions(0, 10), true, 'the save was faster than the screen');
    assert.equal(usesLastFreeQuestions(10, 6), false, 'finished early, four left');
    assert.equal(usesLastFreeQuestions(40, 10), false);
    assert.equal(usesLastFreeQuestions(null, 10), false, 'no limit');
});

test('a specialty is named only when it clearly has the most mistakes', () => {
    assert.equal(mostMissedTopic(answers([['a', false], ['a', false], ['b', false], ['b', true]])), 'a');
    assert.equal(mostMissedTopic(answers([['a', false], ['a', false], ['b', false], ['b', false]])), null);
    assert.equal(mostMissedTopic(answers([['a', false], ['b', true]])), null);
    assert.equal(mostMissedTopic([]), null);
});

test('prices are the ones the server charges, personal plans only', () => {
    const plans = [
        { id: 'annual', kind: 'individual', months: 12, priceHalalas: 12300 },
        { id: 'group_3', kind: 'group', months: 4, priceHalalas: 500 },
        { id: 'monthly', kind: 'individual', months: 1, priceHalalas: 4550 },
    ];
    assert.deepEqual(plansOnSale({ enabled: true, plans }), [
        { id: 'monthly', months: 1, price: 45.5 }, { id: 'annual', months: 12, price: 123 },
    ]);
    assert.deepEqual(plansOnSale(null), [], 'prices not known: the card shows none');
    assert.equal(plansOnSale({ enabled: false, plans }), null, 'nothing on sale: no card');
});

test('the words carry no price, no count of the bank and no discount, in both languages', () => {
    for (const lang of ['ar', 'en']) {
        const t = quizCopy[lang].resultOffer;
        const fixed = [t.title, t.opens, ...t.features, t.cta, t.once, t.refund].join(' ');
        assert.doesNotMatch(fixed, /[\d٠-٩%]|خصم|discount/i, lang);
        assert.equal(t.features.length, 4);
        assert.match(t.result('6', '10'), /6.*10/);
    }
    assert.deepEqual(Object.keys(quizCopy.ar.resultOffer), Object.keys(quizCopy.en.resultOffer));
    const source = read('../components/Quiz/ResultSubscribeCard.jsx');
    assert.doesNotMatch(source, /\b(79|179|299)\b/);
});

test('every track has the videos and the mock exam the card lists', () => {
    const released = read('../components/videos/videoData.js').match(/export const RELEASED = \{.*\}/)[0];
    const exams = path.join(here, '../../../backend/config/exams.js');
    const examConfig = fs.existsSync(exams) ? fs.readFileSync(exams, 'utf8') : null;
    for (const track of TRACK_KEYS) {
        assert.ok(released.includes(`${track}:`), `${track} videos`);
        if (examConfig) assert.ok(examConfig.includes(`[${track.toUpperCase()}]: {`), `${track} exam`);
    }
});

test('the source in the address is a plain word or nothing', () => {
    assert.equal(subscribeFrom('?from=quiz_result'), 'quiz_result');
    assert.equal(subscribeFrom('?from=%3Cscript%3E'), null);
    assert.equal(subscribeFrom(''), null);
});
