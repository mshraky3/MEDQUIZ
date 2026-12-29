/** The number of free questions left never goes back up to the sign-in copy. */
import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const store = new Map();
globalThis.window = {
    location: { hostname: 'www.example.test' },
    localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => { store.set(k, String(v)); },
        removeItem: (k) => { store.delete(k); },
    },
};

// A fresh copy of the module is a page load; the storage stays.
let load = 0;
const pageLoad = () => import(`./freeAllowance.js?load=${load += 1}`);
const user = { id: 7, username: 'a@example.test', free_questions_remaining: 10 };
const answer = (left, enforcement = true) => async () => ({
    ok: true, json: async () => ({ enforcement, user: { freeQuestionsRemaining: left } }),
});

beforeEach(() => store.clear());

test('a saved quiz asks again at once, inside the 20 seconds', async () => {
    const m = await pageLoad();
    assert.equal(m.freeRemaining(user), 10);
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: answer(10) });
    let asked = 0;
    const spent = async () => { asked += 1; return answer(0)(); };
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: spent });
    assert.equal(asked, 0, 'an ordinary navigation is throttled');
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: spent, force: true });
    assert.equal(asked, 1);
    assert.equal(m.freeRemaining(user), 0);
});

test('moving between pages, or reloading, does not bring the old number back', async () => {
    const first = await pageLoad();
    await first.refreshFreeRemaining(user, 'tok', { fetchImpl: answer(0) });
    assert.equal(first.freeRemaining(user), 0);
    const reloaded = await pageLoad();
    assert.equal(reloaded.freeRemaining(user), 0, 'before the server has answered this page');
});

test('an answer that was already on its way when the quiz was saved is ignored', async () => {
    const m = await pageLoad();
    let release;
    const slow = m.refreshFreeRemaining(user, 'tok', { fetchImpl: () => new Promise((r) => { release = r; }) });
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: answer(0), force: true });
    release(await answer(10)());
    await slow;
    assert.equal(m.freeRemaining(user), 0);
});

test('a failed refresh after a quiz is repeated on the next navigation', async () => {
    const m = await pageLoad();
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: async () => { throw new Error('offline'); }, force: true });
    assert.equal(m.freeRemaining(user), 10);
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: answer(0) });
    assert.equal(m.freeRemaining(user), 0);
});

test('paying removes the count, and another account starts from its own', async () => {
    const m = await pageLoad();
    m.recordFreeRemaining(7, 0);
    assert.equal(m.freeRemaining({ ...user, id: 8, free_questions_remaining: 4 }), 4);
    m.recordFreeRemaining(7, null);
    assert.equal(m.freeRemaining({ ...user, free_questions_remaining: null }), null);
    const later = await pageLoad();
    assert.equal(later.freeRemaining({ ...user, free_questions_remaining: null }), null);
});

test('the server can raise it again, and enforcement off means no count', async () => {
    const m = await pageLoad();
    m.recordFreeRemaining(7, 0);
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: answer(10), force: true });
    assert.equal(m.freeRemaining(user), 10);
    await m.refreshFreeRemaining(user, 'tok', { fetchImpl: answer(5, false), force: true });
    assert.equal(m.freeRemaining(user), null);
});

test('screens that show it are told when it changes', async () => {
    const m = await pageLoad();
    let told = 0;
    const stop = m.subscribeFreeRemaining(() => { told += 1; });
    m.recordFreeRemaining(7, 3);
    stop();
    m.recordFreeRemaining(7, 2);
    assert.equal(told, 1);
});
