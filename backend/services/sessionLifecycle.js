/**
 * When a sign-in is still good, and what ends it.
 *
 * A session is `accounts.session_token`: one per account (a new sign-in replaces
 * it, which is the anti-sharing rule), with no time limit. It ends on the next
 * sign-in, on logout, on a password reset, on account deletion, and while the
 * account is blocked (isactive = false). Every session check must use
 * SESSION_USABLE_SQL so a blocked account is refused everywhere.
 */

/** Added to the WHERE of every session lookup. NULL counts as active, as the column default does. */
export const SESSION_USABLE_SQL = 'isactive IS NOT FALSE';

/**
 * "Is this stored sign-in still good?" — what the login page asks.
 *
 * It deliberately has no age check. It used to require logged_date to be under
 * 30 minutes old, but logged_date is a DATE (midnight), so it answered "expired"
 * for sessions the rest of the API still accepted, and students signed in again.
 */
export async function isSessionValid(db, email, sessionToken) {
    if (!email || !sessionToken) return false;
    const { rows } = await db.query(
        `SELECT session_token FROM accounts WHERE email = $1 AND ${SESSION_USABLE_SQL}`,
        [email]
    );
    return rows.length > 0 && rows[0].session_token === sessionToken;
}

/**
 * Logout: revoke the token itself, not only the `logged` flag. Only the holder of
 * the current token can do it, so knowing a username cannot sign anyone out.
 */
export async function revokeSession(db, username, sessionToken) {
    if (!username || !sessionToken) return;
    await db.query(
        'UPDATE accounts SET logged = false, session_token = NULL WHERE username = $1 AND session_token = $2',
        [username, sessionToken]
    );
}

/** Password reset: the new password and the end of the old sign-in, in one statement. */
export async function setPasswordAndEndSession(db, email, password) {
    await db.query(
        'UPDATE accounts SET password = $1, logged = false, session_token = NULL WHERE email = $2',
        [password, email]
    );
}
