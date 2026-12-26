import test from 'node:test';
import assert from 'node:assert/strict';
import { outlineFiles, readOutlineFile } from '../../../../scripts/buildOutline.mjs';
import { loadPath } from '../pathMeta.js';
import { checkQuestions, homeOf, loadOutline, loadSection, loadTerms, matchable } from './index.js';
import { countLessons, matchLesson } from './match.js';

const TRACKS = ['medical', 'nursing', 'dental', 'public_health', 'radiology'];

test('the generated files are up to date (run: node scripts/buildOutline.mjs)', async () => {
    for (const [name, body] of Object.entries(await outlineFiles())) assert.ok(readOutlineFile(name) === body, `${name} is stale`);
});

test('the outline has the same lessons, in the same order, with the same free ones', async () => {
    for (const track of TRACKS) {
        const full = await loadPath(track);
        const light = await loadOutline(track);
        const pick = (p) => p.steps.map((s) => [s.id, s.title, s.milestoneId, s.free]);
        assert.deepEqual(pick(light), pick(full));
        for (const m of light.milestones) {
            const section = await loadSection(m.id);
            assert.deepEqual(section.subtopics.map((x) => x.id), m.steps.map((x) => x.id));
            assert.deepEqual(checkQuestions(section).map((q) => q.q), full.milestoneById[m.id].checkpoint.questions.map((q) => q.q));
        }
    }
});

test('a question is matched to its own lesson, within its specialty', async () => {
    // Nursing's bar is lower because its answer key is: many of its lessons carry
    // practice questions about another topic (a delegation question under "Vital
    // signs"), and there the match is the better label. Its own examples are below.
    const FLOOR = { medical: 0.75, nursing: 0.55, dental: 0.9, public_health: 0.9, radiology: 0.9 };
    for (const track of TRACKS) {
        const { steps } = await loadPath(track);
        const terms = await loadTerms(track);
        const lessons = matchable(await loadOutline(track));
        let right = 0;
        let named = 0;
        let all = 0;
        for (const s of steps) {
            const near = lessons[homeOf(s.milestoneId)];
            if (!near.includes(s.id)) continue;
            for (const q of s.subtopic.questions || []) {
                const id = matchLesson(`${q.q} ${q.options[q.answer]}`, terms, near);
                all += 1;
                if (id) named += 1;
                if (id === s.id) right += 1;
            }
        }
        assert.ok(right / named > FLOOR[track], `${track}: ${right} right of ${named} named`);
        assert.ok(named / all > 0.55, `${track}: only ${named} of ${all} named`);
    }
});

test('nursing questions, checked by hand', async () => {
    const terms = await loadTerms('nursing');
    const near = Object.keys(terms).filter((id) => id.startsWith('nf-'));
    const { subtopics } = await loadSection('nursing-fundamentals');
    // As the app asks: the question with its right answer.
    const lesson = (start) => {
        const q = subtopics.flatMap((x) => x.questions).find((x) => x.q.startsWith(start));
        return matchLesson(`${q.q} ${q.options[q.answer]}`, terms, near);
    };
    assert.equal(lesson('A nurse wants to delegate a post op patient'), 'nf-delegation');
    assert.equal(lesson('Nurse administer medication to wrong patient'), 'nf-doc');
    assert.equal(lesson('Nurse was documenting, and she documented wrongly'), 'nf-doc');
});

test('a valve question is about Valves, not the Cardiology overview', async () => {
    const terms = await loadTerms('medical');
    const near = matchable(await loadOutline('medical')).medicine;
    assert.equal(matchLesson('A 60-year-old with exertional syncope has an ejection systolic murmur radiating to the carotids. Diagnosis? Aortic stenosis', terms, near), 'crd-valves');
    assert.equal(matchLesson('A mid-diastolic rumbling murmur with an opening snap at the apex. Diagnosis? Mitral stenosis', terms, near), 'crd-valves');
});

test('no lesson is named when nothing stands out', () => {
    const terms = { a: { murmur: 10, mitral: 9 }, b: { murmur: 10, mitral: 9 }, c: { asthma: 20, wheeze: 12 } };
    assert.equal(matchLesson('A patient with a murmur and mitral disease', terms), null);
    assert.equal(matchLesson('A child with asthma', terms), null);
    assert.equal(matchLesson('Asthma with wheezes', terms), 'c');
    assert.deepEqual(
        countLessons([
            { question_id: 1, question_text: 'asthma, wheeze', correct_option: '', question_type: 'x' },
            { question_id: 1, question_text: 'asthma, wheeze', correct_option: '', question_type: 'x' },
            { question_id: 2, question_text: 'asthma', correct_option: 'wheeze', question_type: 'x' },
        ], terms, () => ['a', 'c']),
        [{ id: 'c', ids: [1, 2] }],
    );
});
