/**
 * "Start over": wipe one student's study history (quizzes, mock/final exams,
 * answers, statistics, question progress, streak) and nothing else.
 *
 * Written against any pg-style client so tests can drive it with a fake. It
 * does NOT commit: the caller owns BEGIN/COMMIT/ROLLBACK, so everything here
 * lands or nothing does.
 *
 * Deliberately NOT touched (do not add them here):
 *   accounts (subscription, plan, expiry, free_questions_used and the other
 *   free-allowance counters), payment_events, subscription_groups/group_seats,
 *   user_achievements, user_goals, summary_progress, login_history.
 *   The free-allowance counters must stay outside every wiped table or a reset
 *   would refill the free tier.
 *
 * Every statement is scoped to one account id, taken from the session by the
 * caller, never from the request body or URL.
 *
 * A table missing on a deployment must not abort the reset. Inside a
 * transaction a failed statement poisons it (25P02 on every later statement),
 * so each table runs in its own SAVEPOINT.
 */

// Order matters: children before parents. final_quiz_attempts has no user_id of
// its own, it hangs off final_review_sessions.
export const RESET_STEPS = Object.freeze([
    ['final_quiz_attempts',
        'DELETE FROM final_quiz_attempts WHERE session_id IN (SELECT id FROM final_review_sessions WHERE user_id = $1)'],
    ['final_review_sessions', 'DELETE FROM final_review_sessions WHERE user_id = $1'],
    ['user_question_attempts', 'DELETE FROM user_question_attempts WHERE user_id = $1'],
    ['user_quiz_sessions', 'DELETE FROM user_quiz_sessions WHERE user_id = $1'],
    ['user_topic_analysis', 'DELETE FROM user_topic_analysis WHERE user_id = $1'],
    ['user_question_progress', 'DELETE FROM user_question_progress WHERE user_id = $1'],
    ['user_streaks', 'DELETE FROM user_streaks WHERE user_id = $1'],
    ['user_analysis', 'DELETE FROM user_analysis WHERE user_id = $1'],
]);

const UNDEFINED_TABLE = '42P01';

/**
 * @param {{query: Function}} client  a client inside an open transaction
 * @param {number|string} accountId
 * @returns {Promise<Record<string, number|null>>} rows deleted per table (null = table absent)
 */
export async function resetUserProgress(client, accountId) {
    if (accountId == null || accountId === '') throw new TypeError('accountId is required');
    const deleted = {};
    for (const [i, [table, sql]] of RESET_STEPS.entries()) {
        const sp = `sp_reset_${i}`;
        await client.query(`SAVEPOINT ${sp}`);
        try {
            const r = await client.query(sql, [accountId]);
            await client.query(`RELEASE SAVEPOINT ${sp}`);
            deleted[table] = r.rowCount;
        } catch (e) {
            await client.query(`ROLLBACK TO SAVEPOINT ${sp}`);
            await client.query(`RELEASE SAVEPOINT ${sp}`);
            if (e?.code === UNDEFINED_TABLE) { deleted[table] = null; continue; }
            throw e;
        }
    }
    return deleted;
}
