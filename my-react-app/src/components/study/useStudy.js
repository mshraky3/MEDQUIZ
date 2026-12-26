// What a student has read and answered in the lessons. It lives in this browser,
// under the same keys the study path has always used, so nobody loses progress.
import { useCallback, useMemo, useState } from 'react';
import { safeGetItem, safeSetItem } from '../../utils/safeStorage.js';
import { isDone, seenShare } from '../videos/videoData.js';

const read = (key, empty) => {
    try { return { ...empty, ...JSON.parse(safeGetItem(key) || '{}') }; } catch { return { ...empty }; }
};
const EMPTY_PATH = { lastStepId: null, lastAt: 0, checkpoints: {} };

export function useStudy(user) {
    const who = user?.username || user?.email || 'guest';
    const keys = useMemo(() => ({
        done: `summaries.progress.${who}`,
        path: `summaries.path.${who}`,
        answers: `summaries.questions.${who}`,
    }), [who]);
    const [done, setDone] = useState(() => read(keys.done, {}));
    const [path, setPath] = useState(() => read(keys.path, EMPTY_PATH));
    const [answers, setAnswers] = useState(() => read(keys.answers, {}));

    const change = useCallback((key, set, empty, edit) => {
        const next = edit(read(key, empty));
        safeSetItem(key, JSON.stringify(next));
        set(next);
    }, []);

    const toggleDone = useCallback((id) => change(keys.done, setDone, {}, (all) => {
        if (all[id]) delete all[id]; else all[id] = true;
        return all;
    }), [change, keys]);
    const visit = useCallback((id) => change(keys.path, setPath, EMPTY_PATH, (p) => ({ ...p, lastStepId: id, lastAt: Date.now() })), [change, keys]);
    const setCheckpoint = useCallback((id, passed) => change(keys.path, setPath, EMPTY_PATH, (p) => {
        const checkpoints = { ...p.checkpoints };
        if (passed) checkpoints[id] = true; else delete checkpoints[id];
        return { ...p, checkpoints };
    }), [change, keys]);
    const answer = useCallback((id, i, right) => change(keys.answers, setAnswers, {}, (all) => ({ ...all, [id]: { ...all[id], [i]: right ? 1 : 0 } })), [change, keys]);

    return { done, path, answers, toggleDone, visit, setCheckpoint, answer };
}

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
