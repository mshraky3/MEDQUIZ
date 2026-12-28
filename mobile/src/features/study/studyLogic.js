// AUTO-COPIED from my-react-app/src/components/study/useStudy.js (the parts with no web code). Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
import { isDone, seenShare } from '@/features/videos/videoLogic';

const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);

/** How far along one lesson is, part by part, each 0 to 100. A part it does not have is null. */
export function lessonState(step, lesson, study, progress) {
    const ready = lesson ? lesson.videos.filter((v) => v.ready) : [];
    const video = ready.length ? mean(ready.map((v) => (isDone(progress, v) ? 100 : seenShare(progress, v)))) : null;
    const summary = study.done[step.id] ? 100 : 0;
    const questions = step.qs ? Math.min(100, (Object.keys(study.answers[step.id] || {}).length / step.qs) * 100) : null;
    const parts = [video, summary, questions].filter((x) => x !== null);
    return { video, summary, questions, ready, pct: mean(parts) };
}

/** A percentage to show: never 0 for something begun, never 100 for something unfinished. */
export const shown = (pct) => (pct <= 0 ? 0 : pct >= 100 ? 100 : Math.min(99, Math.max(1, Math.round(pct))));
