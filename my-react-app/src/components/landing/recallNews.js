// The "December 2026 recall set" news (the card and the hero line) hides itself
// after this date (Riyadh time). Removal steps: i18n/copy/recallAnnouncement.js.
const SHOW_UNTIL = new Date('2027-01-10T00:00:00+03:00');

export const recallNewsLive = () => Date.now() < SHOW_UNTIL.getTime();
