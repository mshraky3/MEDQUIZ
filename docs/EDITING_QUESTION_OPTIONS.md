# Editing a question's option text

Saved answers store the option **text**, not its number:

- `user_question_attempts.selected_option`
- `final_quiz_attempts.user_answer` and `final_quiz_attempts.correct_answer`

Change an option without renaming them and they match nothing, which the
nightly check reports as "saved answers need a look".

## The rule

| Edit | Saved answers |
|---|---|
| Correction: spelling, wording, completing a cut-off option | renamed to the new text |
| Replacement: a different answer | **left as they are** (the student never saw the new one) |
| "didn't recall" / "Forget" replaced by a real answer, or the reverse | left as they are |
| Reorder or swap | nothing to rename |
| Only `correct_option` changes | nothing to rename; old exams keep the key they were marked with |

The admin Question Bank does this on save. Tick "Different answer" under an option
for a replacement. A replaced answer picked in the last 2 days still shows up in the
nightly check for up to 2 days; that is expected.

## Bulk edit scripts

Do the question update and the rename in **one transaction**, on one client:

```js
import { planOptionRenames, renameSavedAnswers } from '../services/optionRename.js';

await client.query('BEGIN');
const { rows: [before] } = await client.query(
    'SELECT option1, option2, option3, option4 FROM questions WHERE id = $1 FOR UPDATE', [id]);
// `replaced`: option numbers (1-4) whose new text is a different answer. You must
// list them: the code only recognises "didn't recall" placeholders by itself.
const plan = planOptionRenames(before, after, replaced);
if (plan.ambiguous) throw new Error(`question ${id}: swap and reword separately`);
// ... UPDATE questions ... (correct_option must be one of the new texts)
await renameSavedAnswers(client, id, plan.renames);
await client.query('COMMIT');
```

A dry run should print `plan.renames` and `plan.keptOld` for review. Keep the usual
backup and undo of the rows you change.

## Not covered

A student who already had the question open when it was edited submits the old text.
Case and spacing differences are matched by `services/attemptValidation.js`; other
rewordings are stored as sent and appear in the nightly check.
