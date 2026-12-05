/**
 * Sign-ins last, and logout, password reset and blocking still end them.
 *
 * The SQL runs against PGlite (no local Postgres): it is not a repo dependency,
 * install it outside the repo and set PGLITE_PATH to node_modules/@electric-sql/pglite
 * (those tests are skipped otherwise).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { SESSION_USABLE_SQL, isSessionValid, revokeSession, setPasswordAndEndSession } from './sessionLifecycle.js';

const here = path.dirname(fileURLToPath(import.meta.url));

let PGlite;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }
const skip = PGlite ? false : 'PGlite not available (set PGLITE_PATH)';

const EMAIL = 'student@example.test';

/** Column types as in production: logged_date is a DATE. */
async function accountsDb({ loggedDate = '2020-01-01' } = {}) {
    const db = new PGlite();
    await db.query(`CREATE TABLE accounts (
        id SERIAL PRIMARY KEY, username TEXT, email TEXT, password TEXT,
        isactive BOOLEAN DEFAULT TRUE, logged BOOLEAN DEFAULT FALSE,
        logged_date DATE, session_token TEXT)`);
    await db.query(
        `INSERT INTO accounts (username, email, password, logged, logged_date, session_token)
         VALUES ($1, $1, 'old-password', TRUE, $2, 'token-1')`,
        [EMAIL, loggedDate]
    );
    return db;
}

test('a sign-in from long ago is still valid', { skip }, async () => {
    const db = await accountsDb();
    assert.equal(await isSessionValid(db, EMAIL, 'token-1'), true);
});

test('a wrong, missing or replaced token is not valid', { skip }, async () => {
    const db = await accountsDb();
    assert.equal(await isSessionValid(db, EMAIL, 'token-0'), false);
    assert.equal(await isSessionValid(db, EMAIL, ''), false);
    assert.equal(await isSessionValid(db, 'nobody@example.test', 'token-1'), false);
    await db.query("UPDATE accounts SET session_token = 'token-2'");
    assert.equal(await isSessionValid(db, EMAIL, 'token-1'), false);
});

test('logout revokes the token, and only for its holder', { skip }, async () => {
    const db = await accountsDb();
    await revokeSession(db, EMAIL, 'guess');
    assert.equal(await isSessionValid(db, EMAIL, 'token-1'), true);
    await revokeSession(db, EMAIL, 'token-1');
    assert.equal(await isSessionValid(db, EMAIL, 'token-1'), false);
    const { rows } = await db.query('SELECT session_token, logged FROM accounts');
    assert.deepEqual(rows[0], { session_token: null, logged: false });
});

test('a password reset ends the session', { skip }, async () => {
    const db = await accountsDb();
    await setPasswordAndEndSession(db, EMAIL, 'new-password');
    assert.equal(await isSessionValid(db, EMAIL, 'token-1'), false);
    const { rows } = await db.query('SELECT password FROM accounts');
    assert.equal(rows[0].password, 'new-password');
});

test('a blocked account has no valid session', { skip }, async () => {
    const db = await accountsDb();
    await db.query('UPDATE accounts SET isactive = FALSE');
    assert.equal(await isSessionValid(db, EMAIL, 'token-1'), false);
    const { rows } = await db.query(`SELECT id FROM accounts WHERE username = $1 AND ${SESSION_USABLE_SQL}`, [EMAIL]);
    assert.equal(rows.length, 0);
});

test('every session guard refuses blocked accounts, and the routes use the helpers', () => {
    const read = (rel) => fs.readFileSync(path.join(here, '..', rel), 'utf8');
    for (const rel of ['app.js', 'routes/payment.js', 'routes/groups.js', 'routes/summaries.js', 'routes/success-stories.js']) {
        assert.match(read(rel), /FROM accounts WHERE username = \$1 AND \$\{SESSION_USABLE_SQL\}/, rel);
    }
    const app = read('app.js');
    assert.match(app, /isSessionValid\(db, username, sessionToken\)/);
    assert.match(app, /revokeSession\(db, username, sessionToken\)/);
    assert.match(app, /setPasswordAndEndSession\(db, lowerEmail, lowerPassword\)/);
});
