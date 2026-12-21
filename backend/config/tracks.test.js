/**
 * The three study tracks (medical, nursing, dental) must stay cleanly partitioned.
 * Run with `npm test`. A specialty key that two tracks share would let a mislabelled
 * row straddle two banks; a dental source that leaked into another track's
 * selectable list would let a quiz draw from the wrong bank.
 */
import { examForTrack } from './exams.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    MEDICAL, NURSING, DENTAL, TRACK_KEYS, TRACKS, normalizeTrack, isValidTrack, specialtyKeys,
    trackForSpecialty, trackLabelAr,
} from './tracks.js';
import {
    DENTAL_SOURCES, MEDICAL_SOURCES, NURSING_SOURCES, SELECTABLE_SOURCES, ALL_SESSION_SOURCES, resolveSources,
} from './sources.js';
import { validateQuestion } from '../services/recallImportService.js';

test('dental is a real track with its own thirteen specialties', () => {
    assert.ok(TRACK_KEYS.includes(DENTAL));
    assert.ok(isValidTrack('dental'));
    assert.equal(normalizeTrack('Dental'), DENTAL);
    assert.equal(specialtyKeys(DENTAL).length, 13);
    assert.equal(trackLabelAr(DENTAL), 'طب الأسنان');
    assert.equal(TRACKS[DENTAL].labelEn, 'Dentistry');
});

test('no specialty key is shared between tracks', () => {
    const seen = new Map();
    for (const t of TRACK_KEYS) {
        for (const k of specialtyKeys(t)) {
            assert.ok(!seen.has(k), `"${k}" is in both ${seen.get(k)} and ${t}`);
            seen.set(k, t);
        }
    }
    assert.equal(trackForSpecialty('endodontics'), DENTAL);
    assert.equal(trackForSpecialty('oral surgery'), DENTAL);
    assert.equal(trackForSpecialty('surgery'), MEDICAL);
});

test('dental sources are selectable only for the dental track and are valid session sources', () => {
    assert.deepEqual(SELECTABLE_SOURCES[DENTAL], DENTAL_SOURCES);
    for (const s of DENTAL_SOURCES) {
        assert.ok(ALL_SESSION_SOURCES.includes(s), s);
        assert.ok(!MEDICAL_SOURCES.includes(s) && !NURSING_SOURCES.includes(s), s);
        assert.deepEqual(resolveSources(s, DENTAL), [s]);
        assert.notDeepEqual(resolveSources(s, MEDICAL), [s]);
        assert.notDeepEqual(resolveSources(s, NURSING), [s]);
    }
    // the dental track never falls back to an open (unconstrained) bank
    assert.deepEqual(resolveSources(undefined, DENTAL), DENTAL_SOURCES);
    assert.deepEqual(resolveSources('MedicalGameBoy', DENTAL), DENTAL_SOURCES);
});

test('the recall importer accepts a dental question and rejects another track\'s specialty', () => {
    const q = {
        question_text: 'Which irrigant dissolves organic tissue in the root canal?',
        option1: 'NaOCl', option2: 'EDTA', option3: 'Saline', option4: "didn't recall",
        correct_option: 'NaOCl', question_type: 'endodontics',
    };
    assert.equal(validateQuestion(q, specialtyKeys(DENTAL)), null);
    assert.match(validateQuestion({ ...q, question_type: 'surgery' }, specialtyKeys(DENTAL)), /not valid for the track/);
    assert.match(validateQuestion(q, specialtyKeys(MEDICAL)), /not valid for the track/);
});

test('radiology (SRTLE) is a full track: four blueprint sections, its own bank, its own exam', () => {
    assert.equal(normalizeTrack('Radiology'), 'radiology');
    assert.equal(specialtyKeys('radiology').length, 4);
    for (const key of specialtyKeys('radiology')) assert.equal(trackForSpecialty(key), 'radiology');
    assert.deepEqual(resolveSources(undefined, 'radiology'), ['RadiologyRecall']);
    assert.deepEqual(resolveSources('MedicalGameBoy', 'radiology'), ['RadiologyRecall']);
    assert.ok(ALL_SESSION_SOURCES.includes('RadiologyRecall'));
    const exam = examForTrack('radiology');
    assert.equal(exam.track, 'radiology');
    assert.equal(exam.passMark.pass, 530);
    assert.equal(exam.blueprint.reduce((sum, d) => sum + d.pct, 0), 100);
    assert.deepEqual(exam.blueprint.flatMap((d) => d.specialties), specialtyKeys('radiology'));
});

test('public health (SPHLE) is a full track: seven blueprint sections, its own bank, its own exam', () => {
    assert.equal(normalizeTrack('Public_Health'), 'public_health');
    const keys = [
        'biological and life sciences', 'public health fundamentals', 'biostatistics',
        'environmental and occupational health', 'epidemiology', 'health policy and management',
        'social and behavioral health',
    ];
    assert.deepEqual(specialtyKeys('public_health'), keys);
    for (const key of keys) assert.equal(trackForSpecialty(key), 'public_health');
    const sources = resolveSources(undefined, 'public_health');
    assert.equal(sources[0], 'PublicHealthConfirmed');
    assert.equal(sources.length, 7);
    for (const s of sources) assert.ok(ALL_SESSION_SOURCES.includes(s) && s.length <= 50, s);
    assert.deepEqual(resolveSources('PublicHealthBank', 'public_health'), ['PublicHealthBank']);
    assert.deepEqual(resolveSources('MedicalGameBoy', 'public_health'), sources);
    const exam = examForTrack('public_health');
    assert.equal(exam.track, 'public_health');
    assert.equal(exam.questions, 200);
    assert.equal(exam.passMark.pass, 500);
    assert.deepEqual(exam.blueprint.map((d) => d.pct), [5, 20, 10, 15, 20, 15, 15]);
    assert.deepEqual(exam.blueprint.flatMap((d) => d.specialties), keys);
});
