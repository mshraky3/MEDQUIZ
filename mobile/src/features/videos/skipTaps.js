// AUTO-COPIED from my-react-app/src/components/videos/skipTaps.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Double-click or double-tap on the picture, as on YouTube: the right side goes
// forward, the left side goes back, and every further tap in a row adds ten more.
// Sides are the screen's own left and right, never mirrored in Arabic.
export const SKIP = 10;
export const TAP_GAP = 300;

/** -1 for the left side, 1 for the right side, 0 for the middle. */
export const sideOf = (x, width) => {
    const share = width ? x / width : 0.5;
    if (share < 0.4) return -1;
    return share > 0.6 ? 1 : 0;
};

/**
 * One tap after another. `last` is what this returned for the tap before.
 * `count` is how many taps in a row landed on this side: 2 or more is a skip.
 */
export const nextTap = (last, side, now) => ({
    side,
    at: now,
    count: last && last.side === side && now - last.at < TAP_GAP ? last.count + 1 : 1,
});
