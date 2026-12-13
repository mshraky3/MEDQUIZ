/**
 * What each student has contributed through question reports, read straight from question_reports (no new columns).
 *
 *   pending             -> still waiting for review
 *   reviewed_corrected  -> accepted: something about the question was changed because of the report
 *   reviewed_correct    -> not accepted: the question stays as it was
 *
 * What changed, for an accepted report: the question was taken out (questions.track = HIDDEN_TRACK), the answer was
 * changed (old/new stored on the report), or the question itself was fixed (neither of the two).
 */
import { HIDDEN_TRACK } from '../config/tracks.js';

export function reportOutcome(row) {
    if (row.status === 'reviewed_correct') return { outcome: 'not_accepted', change: null };
    if (row.status !== 'reviewed_corrected') return { outcome: 'pending', change: null };
    if (row.question_track === HIDDEN_TRACK) return { outcome: 'accepted', change: 'removed' };
    const answerChanged = Boolean(row.new_correct_option) && row.new_correct_option !== row.old_correct_option;
    return { outcome: 'accepted', change: answerChanged ? 'answer_changed' : 'question_fixed' };
}

/** One student's own reports, newest first, with totals. `userId` must come from the session, never from the request. */
export async function listReportsOfUser(db, userId) {
    const { rows } = await db.query(
        `SELECT qr.id, qr.status, qr.reason, qr.admin_note, qr.old_correct_option, qr.new_correct_option,
                qr.created_at, qr.resolved_at, q.question_text, q.track AS question_track
           FROM question_reports qr
           JOIN questions q ON q.id = qr.question_id
          WHERE qr.user_id = $1
          ORDER BY qr.created_at DESC, qr.id DESC`,
        [userId]
    );
    const totals = { sent: rows.length, accepted: 0, notAccepted: 0, pending: 0 };
    const reports = rows.map((r) => {
        const { outcome, change } = reportOutcome(r);
        totals[outcome === 'not_accepted' ? 'notAccepted' : outcome] += 1;
        const answerChanged = change === 'answer_changed';
        return {
            id: r.id,
            questionText: r.question_text,
            reason: r.reason,
            outcome,
            change,
            oldAnswer: answerChanged ? r.old_correct_option : null,
            newAnswer: answerChanged ? r.new_correct_option : null,
            // The note is written for the reporter (the resolve mail carries it too); nothing to show before a decision.
            note: outcome === 'pending' ? null : r.admin_note,
            createdAt: r.created_at,
            resolvedAt: r.resolved_at,
        };
    });
    return { totals, reports };
}

/** One row per reporter for the admin panel, most accepted first. */
export async function listContributors(db) {
    const { rows } = await db.query(
        `SELECT user_id,
                (ARRAY_AGG(user_email ORDER BY created_at DESC, id DESC))[1] AS user_email,
                COUNT(*)::int AS sent,
                (COUNT(*) FILTER (WHERE status = 'reviewed_corrected'))::int AS accepted,
                (COUNT(*) FILTER (WHERE status = 'reviewed_correct'))::int AS not_accepted,
                (COUNT(*) FILTER (WHERE status NOT IN ('reviewed_corrected', 'reviewed_correct') OR status IS NULL))::int AS pending,
                MAX(created_at) AS last_report_at
           FROM question_reports
          GROUP BY user_id
          ORDER BY accepted DESC, sent DESC, last_report_at DESC`
    );
    return rows;
}
