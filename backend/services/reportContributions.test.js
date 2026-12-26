import test from 'node:test';
import assert from 'node:assert/strict';
import { reportOutcome, listReportsOfUser } from './reportContributions.js';

test('outcome follows the report status', () => {
    assert.deepEqual(reportOutcome({ status: 'pending' }), { outcome: 'pending', change: null });
    assert.deepEqual(reportOutcome({ status: null }), { outcome: 'pending', change: null });
    assert.deepEqual(reportOutcome({ status: 'reviewed_correct' }), { outcome: 'not_accepted', change: null });
});

test('an accepted report says what changed', () => {
    const accepted = (extra) => reportOutcome({ status: 'reviewed_corrected', question_track: 'medical', ...extra }).change;
    assert.equal(accepted({ question_track: 'hidden' }), 'removed');
    assert.equal(accepted({ old_correct_option: 'A', new_correct_option: 'B' }), 'answer_changed');
    assert.equal(accepted({ old_correct_option: null, new_correct_option: null }), 'question_fixed');
    // "Apply correction" with the same option is a wording fix, not an answer change.
    assert.equal(accepted({ old_correct_option: 'A', new_correct_option: 'A' }), 'question_fixed');
});

test('own reports: only the given account, totals add up, no note before a decision', async () => {
    const calls = [];
    const db = {
        async query(sql, params) {
            calls.push({ sql, params });
            return {
                rows: [
                    { id: 3, status: 'pending', admin_note: 'draft', question_track: 'medical' },
                    { id: 2, status: 'reviewed_correct', admin_note: 'kept', question_track: 'medical' },
                    { id: 1, status: 'reviewed_corrected', question_track: 'hidden' },
                ],
            };
        },
    };
    const { totals, reports } = await listReportsOfUser(db, 42);
    assert.deepEqual(calls[0].params, [42]);
    assert.match(calls[0].sql, /WHERE qr\.user_id = \$1/);
    assert.deepEqual(totals, { sent: 3, accepted: 1, notAccepted: 1, pending: 1 });
    assert.equal(reports[0].note, null);
    assert.equal(reports[1].note, 'kept');
    assert.equal(reports[2].change, 'removed');
});
