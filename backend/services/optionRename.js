/**
 * Keep saved answers matching their question when an option's text is edited.
 *
 * user_question_attempts.selected_option and final_quiz_attempts.user_answer /
 * correct_answer store the option TEXT, so an edit that does not rename them leaves
 * them matching nothing.
 *
 * The rule:
 *   - a CORRECTION (same answer, better text) renames the saved answers;
 *   - a REPLACEMENT (a different answer) leaves them as they are, because renaming
 *     would show the student choosing something they never saw. A replacement is
 *     what the caller marks as one, and any change between a "didn't recall"
 *     placeholder and a real answer;
 *   - reordering or swapping renames nothing, the texts are all still options.
 * is_correct and scores are never touched here.
 *
 * Bulk edit scripts: docs/EDITING_QUESTION_OPTIONS.md
 */
import { normalizeOption } from './attemptValidation.js';

const FIELDS = ['option1', 'option2', 'option3', 'option4'];
const optionsOf = (q) => FIELDS.map((f) => q[f]);

const PLACEHOLDER = /^(?:option )?(?:not recalled|(?:i )?(?:forgot|forget)|(?:i )?(?:(?:did|do) ?n'?o?t|can(?:'?t| ?not)) (?:recall|remember)(?: (?:it|this|this one|the option))?)$/;

/** "didn't recall", "Forget", "Option not recalled": the recaller's gap, not an answer. */
export function isPlaceholderOption(text) {
    const bare = normalizeOption(text).replace(/[’‘`]/g, "'").replace(/^[([\s]+|[\s.!?)\]]+$/g, '');
    return PLACEHOLDER.test(bare);
}

/** Levenshtein distance, ignoring case and spacing. */
function distance(a, b) {
    const s = normalizeOption(a);
    const t = normalizeOption(b);
    let prev = Array.from({ length: t.length + 1 }, (_, i) => i);
    for (let i = 1; i <= s.length; i++) {
        const row = [i];
        for (let j = 1; j <= t.length; j++) {
            row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1));
        }
        prev = row;
    }
    return prev[t.length];
}

/** Every way of pairing as many `gone` options as possible with `added` ones. */
function pairings(gone, added) {
    const all = [];
    const walk = (i, used, pairs) => {
        if (i === gone.length) {
            all.push(pairs);
            return;
        }
        added.forEach((to, j) => {
            if (used.has(j) || isPlaceholderOption(gone[i].text) !== isPlaceholderOption(to.text)) return;
            walk(i + 1, new Set(used).add(j), [...pairs, [gone[i], to]]);
        });
        walk(i + 1, used, pairs);
    };
    walk(0, new Set(), []);
    const most = Math.max(...all.map((p) => p.length));
    return all.filter((p) => p.length === most);
}

/**
 * Work out what an option edit means for saved answers.
 *
 * @param {object} before  question row {option1..4} as stored now
 * @param {object} after   the edited {option1..4}
 * @param {number[]} replaced  option numbers (1-4) whose NEW text is a different answer
 * @returns {{renames: {from: string, to: string}[], keptOld: string[], ambiguous: boolean}}
 *   renames    saved answers with `from` become `to`
 *   keptOld    texts that stop being options and whose saved answers stay as they are
 *   ambiguous  it cannot be told which new text corrects which old one
 */
export function planOptionRenames(before, after, replaced = []) {
    const oldTexts = optionsOf(before);
    const newTexts = optionsOf(after);
    const different = new Set(replaced.map((n) => Number(n) - 1));

    const leaving = oldTexts.map((text, slot) => ({ text, slot }))
        .filter((o) => o.text !== null && !newTexts.includes(o.text));
    const gone = leaving.filter((o) => !different.has(o.slot));
    const added = newTexts.map((text, slot) => ({ text, slot }))
        .filter((o) => !oldTexts.includes(o.text) && !different.has(o.slot));

    // Closest texts win. When the slots point to another answer than the texts do
    // (two options swapped AND reworded in one save), do not guess.
    const ranked = pairings(gone, added)
        .map((pairs) => ({
            pairs,
            cost: pairs.reduce((sum, [a, b]) => sum + distance(a.text, b.text), 0),
            sameSlot: pairs.filter(([a, b]) => a.slot === b.slot).length,
        }))
        .sort((a, b) => a.cost - b.cost || b.sameSlot - a.sameSlot);
    const [best] = ranked;
    const meaning = ({ pairs }) => JSON.stringify(pairs.map(([a, b]) => [a.text, b.text]).sort());
    const ambiguous = ranked.some((r) => r.sameSlot > best.sameSlot
        || (r.cost === best.cost && r.sameSlot === best.sameSlot && meaning(r) !== meaning(best)));
    if (ambiguous) return { renames: [], keptOld: [], ambiguous };

    // One old text that sat in two slots and became two different texts cannot be renamed.
    const targets = new Map();
    for (const [from, to] of best.pairs) {
        targets.set(from.text, (targets.get(from.text) || new Set()).add(to.text));
    }
    const renames = [...targets]
        .filter(([, to]) => to.size === 1)
        .map(([from, to]) => ({ from, to: [...to][0] }));
    const renamed = new Set(renames.map((r) => r.from));
    const keptOld = [...new Set(leaving.map((o) => o.text))].filter((text) => !renamed.has(text));
    return { renames, keptOld, ambiguous };
}

/**
 * Rename one question's saved answers. Call it inside the SAME transaction as the
 * question update. Each row is rewritten once, from the text it holds now, so two
 * renames can never chain.
 *
 * @param {{query: Function}} client  pg client with an open transaction
 * @returns {Promise<number>}  rows changed
 */
export async function renameSavedAnswers(client, questionId, renames) {
    if (!renames.length) return 0;
    const params = [questionId, renames.map((r) => r.from), renames.map((r) => r.to)];
    const quiz = await client.query(
        `UPDATE user_question_attempts a SET selected_option = m.new_text
           FROM unnest($2::text[], $3::text[]) AS m(old_text, new_text)
          WHERE a.question_id = $1 AND a.selected_option = m.old_text
      RETURNING a.id`,
        params
    );
    const final = await client.query(
        `UPDATE final_quiz_attempts f SET
                user_answer = COALESCE((SELECT m.new_text FROM unnest($2::text[], $3::text[]) AS m(old_text, new_text)
                                         WHERE m.old_text = f.user_answer), f.user_answer),
                correct_answer = COALESCE((SELECT m.new_text FROM unnest($2::text[], $3::text[]) AS m(old_text, new_text)
                                            WHERE m.old_text = f.correct_answer), f.correct_answer)
          WHERE f.question_id = $1 AND (f.user_answer = ANY($2::text[]) OR f.correct_answer = ANY($2::text[]))
      RETURNING f.id`,
        params
    );
    return quiz.rows.length + final.rows.length;
}

/** Saved answers that stay on a text which is no longer an option. */
export async function countSavedAnswers(client, questionId, texts) {
    if (!texts.length) return 0;
    const { rows } = await client.query(
        `SELECT (SELECT COUNT(*) FROM user_question_attempts WHERE question_id = $1 AND selected_option = ANY($2::text[]))::int
              + (SELECT COUNT(*) FROM final_quiz_attempts WHERE question_id = $1 AND user_answer = ANY($2::text[]))::int AS n`,
        [questionId, texts]
    );
    return rows[0].n;
}
