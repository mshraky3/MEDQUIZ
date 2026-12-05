/**
 * Should this 401 sign the student out?
 *
 * Not every 401 is about their session: a wrong password, a refused Google
 * credential or a wrong account-deletion code answer 401 too, and a request sent
 * by an old tab carries a token that has since been replaced. Wiping the stored
 * sign-in for those throws away a session that still works.
 *
 * So while a session is stored, only a 401 for a request that carried THAT token
 * ends it. With nothing stored there is nothing to protect, and the caller keeps
 * its old behaviour (send the visitor to /login).
 */
export function isAboutStoredSession(headers, storedToken) {
    if (!storedToken) return true;
    const auth = headers?.Authorization || headers?.authorization || '';
    return auth === `Bearer ${storedToken}`;
}
