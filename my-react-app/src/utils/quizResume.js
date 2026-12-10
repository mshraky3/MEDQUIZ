/**
 * The unfinished quiz, kept so it can be continued after the tab is closed.
 *
 * A free account is refused a new quiz while the last one is open
 * (`unanswered_backlog`), so a quiz that lived only in sessionStorage left the
 * student with nothing to finish and no way to get another.
 *
 * One slot per account in localStorage, for 7 days. Another account on the same
 * phone has its own key and never reads this one. sessionStorage is the
 * fallback when localStorage refuses the write (full), and also remembers which
 * quiz THIS tab is on, so a reload still restores it by itself. Anywhere else a
 * saved quiz comes back only when the student asks (hub card, backlog screen).
 */
import {
    safeGetItem, safeSetItem, safeRemoveItem,
    safeGetSessionItem, safeSetSessionItem, safeRemoveSessionItem,
} from './safeStorage.js';
import { countAnswered } from './finishEarly.js';

export const RESUME_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const PREFIX = 'sqb_quiz_resume_';
const SENT_PREFIX = 'sqb_quiz_sent_';
const TAB_KEY = 'sqb_quiz_tab';
const SENT_KEEP = 20;

const parse = (raw) => {
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
};

export const newQuizKey = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

// Quizzes already sent to the server, so a second tab holding the same saved
// quiz cannot record it (and charge for it) again.
const sentList = (accountId) => {
    const list = parse(safeGetItem(SENT_PREFIX + accountId));
    return Array.isArray(list) ? list : [];
};

/** False when this quiz was already sent. */
export function claimSubmission(accountId, quizKey) {
    if (!accountId) return true;
    const list = sentList(accountId);
    if (list.includes(quizKey)) return false;
    safeSetItem(SENT_PREFIX + accountId, JSON.stringify([...list, quizKey].slice(-SENT_KEEP)));
    return true;
}

/** The send failed: the quiz may be sent again. */
export function releaseSubmission(accountId, quizKey) {
    if (!accountId) return;
    safeSetItem(SENT_PREFIX + accountId, JSON.stringify(sentList(accountId).filter((k) => k !== quizKey)));
}

const isUsable = (entry, accountId, now) =>
    !!entry
    && String(entry.accountId) === String(accountId)
    && !!entry.quizKey
    && !!entry.numQuestions
    && Array.isArray(entry.questions)
    && entry.questions.length > 0
    && entry.questions.every((q) => !!q && typeof q.question_text === 'string')
    && now - entry.savedAt < RESUME_TTL_MS;

export function readResume(accountId, now = Date.now()) {
    if (!accountId) return null;
    const key = PREFIX + accountId;
    // The session copy exists only when localStorage refused the newest write.
    const stores = [[safeGetSessionItem, safeRemoveSessionItem], [safeGetItem, safeRemoveItem]];
    for (const [get, remove] of stores) {
        const raw = get(key);
        if (!raw) continue;
        const entry = parse(raw);
        if (isUsable(entry, accountId, now) && !sentList(accountId).includes(entry.quizKey)) return entry;
        remove(key);
    }
    return null;
}

/** Best effort: with storage blocked the quiz works as before, it just cannot be continued. */
export function writeResume(accountId, quiz, now = Date.now()) {
    if (!accountId || !quiz?.questions?.length || sentList(accountId).includes(quiz.quizKey)) return false;
    const key = PREFIX + accountId;
    const raw = JSON.stringify({ ...quiz, accountId, savedAt: now });
    safeSetSessionItem(TAB_KEY, quiz.quizKey);
    if (safeSetItem(key, raw)) {
        safeRemoveSessionItem(key);
        return true;
    }
    safeRemoveItem(key); // never leave an older state of the quiz behind
    return safeSetSessionItem(key, raw);
}

/** Removes the saved quiz only if it is this one, never another tab's newer quiz. */
export function clearResume(accountId, quizKey) {
    if (!accountId) return;
    const key = PREFIX + accountId;
    if (parse(safeGetItem(key))?.quizKey === quizKey) safeRemoveItem(key);
    if (parse(safeGetSessionItem(key))?.quizKey === quizKey) safeRemoveSessionItem(key);
}

/** Expired quizzes of any account on this device. */
export function pruneResumes(now = Date.now()) {
    try {
        const storage = window.localStorage;
        const keys = [];
        for (let i = 0; i < storage.length; i += 1) keys.push(storage.key(i));
        keys
            .filter((k) => k?.startsWith(PREFIX))
            .filter((k) => !(now - parse(safeGetItem(k))?.savedAt < RESUME_TTL_MS))
            .forEach(safeRemoveItem);
    } catch { /* storage blocked */ }
}

export const isSameTab = (entry) => safeGetSessionItem(TAB_KEY) === entry.quizKey;

export const matchesQuiz = (entry, { numQuestions, types, source, isFinalQuiz }) =>
    String(entry.numQuestions) === String(numQuestions)
    && entry.types === types
    && entry.source === source
    && !!entry.isFinalQuiz === !!isFinalQuiz;

export function summarizeResume(entry, now = Date.now()) {
    const answered = countAnswered(entry.questions, entry.questionAnswers || {});
    return {
        answered,
        total: entry.questions.length,
        // A timed quiz that ran out with answers in it goes straight to the result.
        timeUp: !!entry.deadline && entry.deadline <= now && answered > 0,
    };
}

/**
 * The timer a restored quiz starts with. One that ran out with nothing answered
 * gets a new clock: submitting a blank quiz would neither show a result worth
 * seeing nor free the student's questions.
 */
export function restoredDeadline(entry, now = Date.now()) {
    if (!entry?.deadline) return null;
    if (entry.deadline <= now && countAnswered(entry.questions, entry.questionAnswers || {}) === 0) return null;
    return entry.deadline;
}

/** Where "continue your quiz" goes. `resume` is also the screen's React key. */
export const resumeTarget = (entry, now = Date.now()) => ({
    pathname: `/quiz/${entry.numQuestions}`,
    state: {
        id: entry.accountId,
        types: entry.types,
        source: entry.source,
        timer: entry.timer || null,
        mode: entry.mode || null,
        isFinalQuiz: !!entry.isFinalQuiz,
        resume: now,
    },
});
