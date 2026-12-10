/**
 * The free timed mini mock (/mock-exam/<exam>): which questions, how long, and
 * how an attempt is scored.
 *
 * The only question source is the published sample
 * (seo/data/publicQuestions.json). Nothing here talks to the API, so nothing
 * from the paid bank can reach these pages.
 *
 * There is no SDLE mock: the published sample holds no dental questions.
 *
 * Pure and React-free: the build-time prerender and the tests import it.
 */
export const MOCKS = {
    smle: {
        exam: 'SMLE',
        track: 'medical',
        perSection: 6,
        minutes: 30,
        sections: ['medicine', 'surgery', 'pediatric', 'obstetrics and gynecology'],
    },
    snle: {
        exam: 'SNLE',
        track: 'nursing',
        perSection: 5,
        minutes: 36,
        sections: [
            'nursing fundamentals',
            'medical surgical nursing',
            'maternal and newborn nursing',
            'pediatric nursing',
            'mental health nursing',
            'nursing pharmacology',
        ],
    },
};

export const MOCK_EXAM_KEYS = Object.keys(MOCKS);

export const mockSize = (key) => MOCKS[key].perSection * MOCKS[key].sections.length;

/** Which mock serves a study track, or null (dental has none). */
export const mockKeyForTrack = (track) => MOCK_EXAM_KEYS.find((key) => MOCKS[key].track === track) || null;

// Recall placeholders ("didn't recall") give the answer away in a scored set,
// and a leading "642." is a numbering left over from a source file.
const PLACEHOLDER = /didn.?t recall|did not recall|not recalled|can.?t remember|don.?t remember/i;
const LEFTOVER_NUMBER = /^\s*\d+\s*[.)]\s/;

/** Fit for a scored mock. The text itself is never edited, only left out. */
export function isUsableQuestion(q) {
    const options = q?.options;
    if (!Array.isArray(options) || options.length < 3) return false;
    const clean = options.map((o) => String(o).trim().toLowerCase());
    if (clean.some((o) => !o || PLACEHOLDER.test(o))) return false;
    if (new Set(clean).size !== clean.length) return false;
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= options.length) return false;
    if (!q.explanation || !q.stem || PLACEHOLDER.test(q.stem) || LEFTOVER_NUMBER.test(q.stem)) return false;
    return true;
}

function shuffle(list, rng) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rng() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

/** One attempt: the same number from every section, in mixed order. */
export function drawMock(questions, key, rng = Math.random) {
    const mock = MOCKS[key];
    const picked = mock.sections.flatMap((section) => shuffle(
        questions.filter((q) => q.track === mock.track && q.specialty === section && isUsableQuestion(q)),
        rng,
    ).slice(0, mock.perSection));
    return shuffle(picked, rng);
}

/** `answers` maps question id to the chosen option index. */
export function scoreMock(items, answers, key) {
    const sections = MOCKS[key].sections.map((section) => ({ section, correct: 0, total: 0 }));
    let correct = 0;
    let answered = 0;
    for (const q of items) {
        const row = sections.find((s) => s.section === q.specialty);
        const picked = answers[q.id];
        if (picked !== undefined) answered += 1;
        const right = picked === q.correctIndex;
        if (right) correct += 1;
        if (row) {
            row.total += 1;
            if (right) row.correct += 1;
        }
    }
    const total = items.length;
    return {
        correct,
        answered,
        total,
        percent: total ? Math.round((correct / total) * 100) : 0,
        sections: sections.filter((s) => s.total > 0),
    };
}

export function formatClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
