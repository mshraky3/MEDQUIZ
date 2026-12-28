// AUTO-COPIED from my-react-app/src/utils/telegramChannels.js (the channels only). Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
export const TELEGRAM_CHANNELS = {
    medical: 'sqb_exam',
    nursing: 'sqb_snle',
    dental: 'sqb_sdle',
};

export const CHANNEL_ORDER = ['medical', 'nursing', 'dental'];

/** The channel link for a track; anything unknown gets the main (medicine) channel. */
export function telegramUrl(track) {
    return `https://t.me/${TELEGRAM_CHANNELS[track] || TELEGRAM_CHANNELS.medical}`;
}

const EXAM = { medical: 'SMLE', nursing: 'SNLE', dental: 'SDLE' };

export const trackExamName = (track) => (CHANNEL_ORDER.includes(track) ? EXAM[track] : '');
