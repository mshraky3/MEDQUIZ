// AUTO-COPIED from my-react-app/src/components/summaries/outline/match.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Which lesson is a question about? The bank tags a question with its specialty
// only, so this compares the question's words with the words each lesson uses
// more than the others do (built by scripts/buildOutline.mjs). It is a close
// guess, not a label: when no lesson stands out it says so, with null.
const STOP = new Set(('a an and are as at be been being but by can could did do does for from had has have he her hers him his how if in into is it its may might most must no nor not of on or our she should so some such than that the their them then there these they this those to was we were what when where which who whom why will with would you your '
    + 'patient patients year years old man woman boy girl male female child presents presented presenting presentation history examination exam shows show showed showing following next best step likely diagnosis management appropriate treatment test normal day days week weeks month months hour hours ago after before during left right also given all one two three first other more each any about up down over under between both same very well known case common cause causes sign signs symptom symptoms clinical using used use only high low mg ml per than question answer true false').split(' '));

/** Lower-case words, plural "s" dropped, without the ones every question has. */
export const words = (text) => String(text || '').toLowerCase()
    .replace(/&[a-z#0-9]+;/g, ' ')
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !/^\d+$/.test(w) && !STOP.has(w))
    .map((w) => (w.length > 4 && w.endsWith('s') && !/(ss|us|is)$/.test(w) ? w.slice(0, -1) : w));

/**
 * @param text   the question, with its right answer
 * @param terms  { lessonId: { word: weight } }
 * @param within only these lesson ids, when the specialty is known
 */
export function matchLesson(text, terms, within) {
    const seen = new Set(words(text));
    let best = null;
    let second = 0;
    for (const id of within || Object.keys(terms)) {
        let score = 0;
        let hits = 0;
        const own = terms[id] || {};
        for (const w of seen) if (own[w]) { score += own[w]; hits += 1; }
        if (!best || score > best.score) { second = best?.score || 0; best = { id, score, hits }; } else if (score > second) second = score;
    }
    // One shared word, or a near tie, is not a match.
    return best && best.hits >= 2 && best.score > second * 1.25 ? best.id : null;
}

/** Lessons ordered by how many of these wrong questions they cover. */
export function countLessons(questions, terms, lessonsOf) {
    const counts = new Map();
    for (const q of questions) {
        const id = matchLesson(`${q.question_text} ${q.correct_option}`, terms, lessonsOf(q.question_type));
        if (id) counts.set(id, [...(counts.get(id) || []), q.question_id ?? q.id]);
    }
    return [...counts].map(([id, ids]) => ({ id, ids: [...new Set(ids)] })).sort((a, b) => b.ids.length - a.ids.length);
}
