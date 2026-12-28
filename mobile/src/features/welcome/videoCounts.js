// AUTO-COPIED from my-react-app/src/config/videoCounts.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
/**
 * How many video lessons each exam has, as the landing page states it. Only count videos a student can open today: change these when a
 * new batch is released. 0 (or no entry) reads as "questions only for now".
 */
import { MEDICAL, NURSING, DENTAL, PUBLIC_HEALTH, RADIOLOGY } from '@/lib/tracks';

export const VIDEO_COUNTS = {
    [MEDICAL]: 477,
    [NURSING]: 182,
    [DENTAL]: 168,
    [PUBLIC_HEALTH]: 44,
    [RADIOLOGY]: 33,
};
