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

// ---------------------------------------------------------------------------
// Audit trail: who reset and when ("keep records of resets", owner, 7 Dec 2026).
//
// One row per committed reset in progress_reset_log, written by the SAME
// transaction as the reset, so a row exists if and only if the reset committed.
// The insert runs in its own SAVEPOINT: if it fails for any reason (table not
// created yet, a type error, anything) it is rolled back to the savepoint, a
// warning is logged and the reset carries on. The audit can never break a reset.
//
// No foreign key to accounts on purpose: it would take a lock on accounts at
// boot, and the account-deletion service removes these rows itself.
// ---------------------------------------------------------------------------

export const RESET_LOG_TABLE = 'progress_reset_log';

export const RESET_LOG_DDL = Object.freeze([
    `CREATE TABLE IF NOT EXISTS progress_reset_log (
        id       BIGSERIAL PRIMARY KEY,
        user_id  INTEGER NOT NULL,
        reset_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        deleted  JSONB NOT NULL DEFAULT '{}'::jsonb,
        source   TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_progress_reset_log_user_reset_at ON progress_reset_log (user_id, reset_at)`,
]);

// First (and only) key of pg_advisory_xact_lock for this DDL. Arbitrary constant.
export const RESET_LOG_DDL_LOCK_KEY = 7_731_0042;

/**
 * Creates the table and index (idempotent). Called from bootstrapAll() after a
 * SCHEMA_BOOTSTRAP_VERSION bump. Several cold instances can reach this at the
 * same moment, and concurrent CREATE ... IF NOT EXISTS can collide on the system
 * catalogs ("tuple concurrently updated", 6 Dec 2026), so the statements run in
 * one transaction behind a transaction-scoped advisory lock: the instances take
 * turns and the later ones find everything already there.
 *
 * @param {{connect: Function}} pool  a pg Pool (needs one dedicated connection)
 */
export async function ensureProgressResetLogTable(pool) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        await client.query('SELECT pg_advisory_xact_lock($1)', [RESET_LOG_DDL_LOCK_KEY]);
        for (const sql of RESET_LOG_DDL) await client.query(sql);
        await client.query('COMMIT');
    } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw err;
    } finally {
        client.release();
    }
}

/**
 * Writes one audit row inside the caller's open transaction. Never throws for a
 * failed insert (returns false); call it after the reset statements and before
 * COMMIT.
 *
 * @param {{query: Function}} client  a client inside an open transaction
 * @param {{userId: number|string, source: string, deleted: object, log?: {warn: Function}}} entry
 * @returns {Promise<boolean>} true if the row was written
 */
export async function recordProgressReset(client, { userId, source, deleted, log = console }) {
    const sp = 'sp_reset_log';
    try {
        await client.query(`SAVEPOINT ${sp}`);
        await client.query(
            `INSERT INTO progress_reset_log (user_id, source, deleted) VALUES ($1, $2, $3::jsonb)`,
            [userId, String(source), JSON.stringify(deleted ?? {})]
        );
        await client.query(`RELEASE SAVEPOINT ${sp}`);
        return true;
    } catch (err) {
        try {
            await client.query(`ROLLBACK TO SAVEPOINT ${sp}`);
            await client.query(`RELEASE SAVEPOINT ${sp}`);
        } catch { /* connection is gone: the caller's COMMIT will fail and roll the reset back */ }
        try {
            log.warn('Progress reset log not written (the reset itself carries on)', { userId, source, error: err?.message });
        } catch { /* logging must not throw either */ }
        return false;
    }
}
