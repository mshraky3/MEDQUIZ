/**
 * How many free questions the signed-in account has left: one number for the
 * whole tab, always the server's.
 *
 * `user.free_questions_remaining` is a copy taken at sign-in and never updated
 * by answering, so a screen that starts from it can say "10 left" to someone who
 * has just used all ten. This keeps the last answer the server gave (from
 * GET /api/user-subscription or a 402) and lets it win.
 *
 * No React and no axios here: the banner that reads it is in the eager bundle.
 */
import Globals from '../global.js';
import { safeGetItem, safeSetItem } from './safeStorage.js';

const KEY = 'sqb_free_left';
const MIN_REFETCH_MS = 20_000;

let known; // { id, remaining } ; undefined until read from storage
let fetched = { id: null, at: 0 }; // when the server was last asked, and for whom
let heardFor = null; // the account the server has answered about since this page loaded
let stale = false;
let latest = 0; // number of the newest answer or request: an older one is out of date
const listeners = new Set();

function readKnown() {
    if (known !== undefined) return known;
    try {
        const stored = JSON.parse(safeGetItem(KEY) || 'null');
        known = stored && typeof stored.remaining === 'number' ? stored : null;
    } catch {
        known = null;
    }
    return known;
}

/**
 * Keep what the server just said. `remaining` null means unlimited. A request
 * still in the air was sent before this, so its answer is dropped.
 */
export function recordFreeRemaining(accountId, remaining) {
    if (accountId == null) return;
    latest += 1;
    heardFor = accountId;
    known = { id: accountId, remaining: typeof remaining === 'number' ? remaining : null };
    safeSetItem(KEY, JSON.stringify(known));
    listeners.forEach((listener) => listener());
}

export function subscribeFreeRemaining(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

/**
 * What to show for this account right now. null = unlimited or not known.
 *
 * After this page load has heard from the server, that answer is used as it is.
 * Before that, the sign-in copy and the number kept from an earlier visit are
 * both old, and answering only ever lowers it, so the lower one is right. A
 * sign-in copy of null (paid) beats a number kept from before the payment.
 */
export function freeRemaining(user) {
    const atSignIn = typeof user?.free_questions_remaining === 'number' ? user.free_questions_remaining : null;
    const kept = readKnown();
    if (!user?.id || !kept || String(kept.id) !== String(user.id)) return atSignIn;
    if (String(heardFor) === String(user.id)) return kept.remaining;
    if (atSignIn === null) return null;
    return kept.remaining === null ? atSignIn : Math.min(atSignIn, kept.remaining);
}

/**
 * Ask the server again. Throttled, because the banner mounts on every
 * navigation; `force` is for the moment a quiz has been saved, when the number
 * is known to have changed. A forced request that fails is repeated on the next
 * navigation instead of waiting for the throttle.
 */
export async function refreshFreeRemaining(user, sessionToken, { force = false, fetchImpl = fetch, now = Date.now } = {}) {
    if (!user?.id || !sessionToken) return;
    if (force) stale = true;
    const sameAccount = String(fetched.id) === String(user.id);
    if (!stale && sameAccount && now() - fetched.at < MIN_REFETCH_MS) return;
    const mine = ++latest;
    fetched = { id: user.id, at: now() };
    stale = false;
    try {
        const url = new URL(`${Globals.URL}/api/user-subscription/${user.id}`);
        url.searchParams.set('username', user.username);
        const res = await fetchImpl(url, { headers: { Authorization: `Bearer ${sessionToken}` } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (mine !== latest) return;
        recordFreeRemaining(user.id, data?.enforcement ? data.user?.freeQuestionsRemaining : null);
    } catch {
        // Keep what we last knew: this is a heads-up, not a gate.
        if (mine === latest && force) stale = true;
    }
}
