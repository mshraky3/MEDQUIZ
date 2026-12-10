/**
 * Remembers that this browser pressed a sign-up button on a free mock exam, so
 * the account created afterwards can be counted (props.from_mock on the funnel
 * events). Kept apart from the utm_* touch on purpose: it must not overwrite
 * the campaign that brought the visitor in. Holds the track only.
 */
import { safeGetItem, safeSetItem } from './safeStorage.js';

const KEY = 'sqb_from_mock';
export const MOCK_TAG_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function rememberMockSignup(track, now = Date.now()) {
    safeSetItem(KEY, JSON.stringify({ track, ts: now }));
}

/** `{ from_mock: <track> }` while fresh, otherwise `{}`. */
export function readMockTag(now = Date.now()) {
    try {
        const stored = JSON.parse(safeGetItem(KEY) || 'null');
        if (!stored?.track || !stored.ts || now - stored.ts > MOCK_TAG_TTL_MS) return {};
        return { from_mock: String(stored.track).slice(0, 20) };
    } catch (_) {
        return {};
    }
}
