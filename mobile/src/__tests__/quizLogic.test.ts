import { describe, expect, it, vi } from 'vitest';
import {
  canFinishEarly,
  submittedSet,
  DEFAULT_SOURCE,
  SNAPSHOT_MAX_AGE_MS,
  buildAnswers,
  buildAttemptPayloads,
  buildSessionPayload,
  buildTopicPayloads,
  firstUnanswered,
  isValidQuestion,
  parseQuizParams,
  parseSnapshot,
  pickSavedQuiz,
  resumedClock,
  resumeRouteParams,
  scoreOf,
  settleWithRetry,
  saveAttempts,
  snapshotSlot,
  type Question,
  type QuizParams,
} from '@/features/quiz/quizLogic';

const q = (id: number, type: string, correct = 'option1', text = `Question ${id}`): Question => ({
  id,
  question_text: text,
  option1: 'a',
  option2: 'b',
  option3: 'c',
  option4: 'd',
  correct_option: correct,
  question_type: type,
  explanation: id % 2 ? `why ${id}` : null,
});

const QS = [q(1, 'surgery'), q(2, 'surgery', 'option2'), q(3, 'medicine', 'option3'), q(4, 'pediatrics', 'option4')];
const PARAMS: QuizParams = { count: 4, types: 'mix', source: 'MidgardGameBoy', timerMinutes: null, isFinalQuiz: false, mode: 'exam' };

describe('isValidQuestion', () => {
  it('accepts a question with text and rejects empty / malformed rows', () => {
    expect(isValidQuestion(q(1, 'surgery'))).toBe(true);
    expect(isValidQuestion({ ...q(1, 'surgery'), question_text: '   ' })).toBe(false);
    expect(isValidQuestion({ id: 2 })).toBe(false);
    expect(isValidQuestion(null)).toBe(false);
    expect(isValidQuestion('text')).toBe(false);
  });
});

describe('buildAnswers / scoreOf', () => {
  it('marks answers against correct_option and keeps unanswered ones unmarked', () => {
    const records = buildAnswers(QS, { 0: 'option1', 1: 'option1', 2: 'option3' });
    expect(records.map((r) => r.isCorrect)).toEqual([true, false, true, false]);
    expect(records[3].selected).toBeUndefined();
    expect(records[0]).toMatchObject({ id: 1, topic: 'surgery', explanation: 'why 1' });
    expect(records[1].explanation).toBeNull();
  });

  it('scores to two decimals and survives an empty quiz', () => {
    const records = buildAnswers(QS, { 0: 'option1', 1: 'option2', 2: 'option1' });
    expect(scoreOf(records)).toEqual({ total: 4, correct: 2, accuracy: '50.00' });
    expect(scoreOf([])).toEqual({ total: 0, correct: 0, accuracy: '0.00' });
    const third = buildAnswers(QS.slice(0, 3), { 0: 'option1' });
    expect(scoreOf(third).accuracy).toBe('33.33');
  });
});

describe('buildSessionPayload', () => {
  const answers = buildAnswers(QS, { 0: 'option1', 1: 'option2', 2: 'option1', 3: 'option4' });

  it('regular quiz: snake_case body the /quiz-sessions endpoint expects', () => {
    const body: any = buildSessionPayload({ userId: 7, params: PARAMS, validQuestions: QS, answers, durationSeconds: 90 });
    expect(body).toEqual({
      user_id: 7,
      total_questions: 4,
      correct_answers: 3,
      quiz_accuracy: 75,
      duration: 90,
      avg_time_per_question: 22.5,
      topics_covered: ['surgery', 'medicine', 'pediatrics'],
      source: 'MidgardGameBoy',
      question_ids: [1, 2, 3, 4],
      answered_question_ids: [1, 2, 3, 4],
    });
  });

  it('regular quiz: a timer that runs out sends every question for the score, and only the answered ids', () => {
    const partial = buildAnswers(QS, { 0: 'option1', 2: 'option1' });
    const body: any = buildSessionPayload({ userId: 7, params: PARAMS, validQuestions: QS, answers: partial, durationSeconds: 60 });
    expect(body).toMatchObject({ total_questions: 4, correct_answers: 1, quiz_accuracy: 25, question_ids: [1, 2, 3, 4] });
    expect(body.answered_question_ids).toEqual([1, 3]);
  });

  it('regular quiz: nothing answered is an empty list, not a missing field', () => {
    const body: any = buildSessionPayload({ userId: 7, params: PARAMS, validQuestions: QS, answers: buildAnswers(QS, {}), durationSeconds: 60 });
    expect(body.question_ids).toEqual([1, 2, 3, 4]);
    expect(body.answered_question_ids).toEqual([]);
  });

  it("stores the legacy 'mix' source as 'general' (the session check constraint)", () => {
    const body: any = buildSessionPayload({ userId: 7, params: { ...PARAMS, source: 'mix' }, validQuestions: QS, answers, durationSeconds: 40 });
    expect(body.source).toBe('general');
  });

  it('final (mock) exam: camelCase body with per-question attempts and the time limit in seconds', () => {
    const body: any = buildSessionPayload({
      userId: 7,
      params: { ...PARAMS, isFinalQuiz: true, timerMinutes: 120 },
      validQuestions: QS,
      answers,
      durationSeconds: 100,
      device: { platform: 'android', timestamp: '2026-10-07T00:00:00.000Z' },
    });
    expect(body).toMatchObject({
      userId: 7,
      totalQuestions: 4,
      correctAnswers: 3,
      timeTaken: 100,
      timeLimit: 7200,
      questionIds: [1, 2, 3, 4],
      sessionMetadata: { device: 'android', browser: 'sqb-app', timestamp: '2026-10-07T00:00:00.000Z' },
    });
    expect(body).not.toHaveProperty('answered_question_ids');
    expect(body.questionAttempts).toHaveLength(4);
    expect(body.questionAttempts[1]).toEqual({ questionId: 2, userAnswer: 'option2', correctAnswer: 'option2', isCorrect: true, timeTaken: 25 });
  });

  it('final exam without a timer sends a null limit, and a zero-length run never divides by zero', () => {
    const body: any = buildSessionPayload({ userId: 1, params: { ...PARAMS, isFinalQuiz: true }, validQuestions: [], answers: [], durationSeconds: 5 });
    expect(body.timeLimit).toBeNull();
    expect(Number.isFinite(body.timeTaken)).toBe(true);
  });
});

describe('attempt and topic payloads', () => {
  const answers = buildAnswers(QS, { 0: 'option1', 1: 'option1', 2: 'option3' });

  it('one attempt per question, tied to the session, with an even time split', () => {
    const attempts = buildAttemptPayloads({ userId: 7, sessionId: 99, validQuestions: QS, answers, durationSeconds: 83 });
    expect(attempts).toHaveLength(4);
    expect(attempts[0]).toEqual({ user_id: 7, question_id: 1, selected_option: 'option1', is_correct: true, time_taken: 20, quiz_session_id: 99 });
    expect(attempts[3].selected_option).toBeUndefined();
    expect(attempts[3].is_correct).toBe(false);
  });

  it('one topic row per specialty with accuracy over the questions asked', () => {
    const topics = buildTopicPayloads({ userId: 7, validQuestions: QS, answers, durationSeconds: 80 });
    const byType = Object.fromEntries(topics.map((t) => [t.question_type, t]));
    expect(topics).toHaveLength(3);
    expect(byType.surgery).toMatchObject({ total_answered: 2, total_correct: 1, accuracy: 50, avg_time: 20 });
    expect(byType.medicine).toMatchObject({ total_answered: 1, total_correct: 1, accuracy: 100 });
    expect(byType.pediatrics).toMatchObject({ total_answered: 1, total_correct: 0, accuracy: 0 });
  });
});

describe('settleWithRetry', () => {
  it('retries only the failures, once, and reports what is still failing', async () => {
    const flaky = vi.fn().mockRejectedValueOnce(new Error('x')).mockResolvedValue('ok');
    const fine = vi.fn().mockResolvedValue('ok');
    const broken = vi.fn().mockRejectedValue(new Error('down'));
    const result = await settleWithRetry([fine, flaky, broken]);
    expect(result).toEqual({ failures: 1 });
    expect(fine).toHaveBeenCalledTimes(1);
    expect(flaky).toHaveBeenCalledTimes(2);
    expect(broken).toHaveBeenCalledTimes(2);
  });

  it('does a single pass when nothing fails, and handles an empty batch', async () => {
    const task = vi.fn().mockResolvedValue(1);
    expect(await settleWithRetry([task, task])).toEqual({ failures: 0 });
    expect(task).toHaveBeenCalledTimes(2);
    expect(await settleWithRetry([])).toEqual({ failures: 0 });
  });
});

describe('saveAttempts', () => {
  const sleep = async () => {};
  const mk = (n: number) => Array.from({ length: n }, (_, i) => ({ user_id: 1, question_id: i + 1, selected_option: 'a', is_correct: true, time_taken: 3, quiz_session_id: 9 }));
  const err = (status: number) => Object.assign(new Error('x'), { status });

  it('sends 150 answers as ONE batch request', async () => {
    const post = vi.fn().mockResolvedValue({});
    const r = await saveAttempts(post, mk(150), { sessionId: 9, userId: 1, sleep });
    expect(post).toHaveBeenCalledTimes(1);
    expect(post.mock.calls[0][0]).toBe('/question-attempts/batch');
    expect(post.mock.calls[0][1].attempts).toHaveLength(150);
    expect(r).toEqual({ failures: 0, usedFallback: false });
  });

  it('falls back to per-answer calls, at most 5 at once, retrying 5xx but not 4xx', async () => {
    let live = 0;
    let peak = 0;
    const tries: Record<number, number> = {};
    const post = vi.fn(async (path: string, body: any) => {
      if (path.endsWith('/batch')) throw err(404);
      live += 1;
      peak = Math.max(peak, live);
      await new Promise((r) => setTimeout(r, 0));
      live -= 1;
      tries[body.question_id] = (tries[body.question_id] || 0) + 1;
      if (body.question_id === 1 && tries[1] < 3) throw err(500);
      if (body.question_id === 2) throw err(400);
    });
    const r = await saveAttempts(post, mk(30), { sessionId: 9, userId: 1, sleep });
    expect(peak).toBeLessThanOrEqual(5);
    expect(tries[1]).toBe(3);
    expect(tries[2]).toBe(1);
    expect(r).toEqual({ failures: 1, usedFallback: true });
  });
});

describe('saveAttempts after a timer expiry (unanswered questions)', () => {
  const sleep = async () => {};
  const err = (status: number) => Object.assign(new Error('x'), { status });
  // What both server routes do with the body that arrives: JSON drops an
  // undefined field, and an attempt without selected_option is a 400.
  const server = () =>
    vi.fn(async (path: string, body: unknown) => {
      const wire = JSON.parse(JSON.stringify(body));
      const sent = path.endsWith('/batch') ? wire.attempts : [wire];
      if (sent.some((a: object) => !('selected_option' in a))) throw err(400);
    });
  const attemptsFor = (picked: Record<number, string>) =>
    buildAttemptPayloads({ userId: 7, sessionId: 99, validQuestions: QS, answers: buildAnswers(QS, picked), durationSeconds: 80 });

  it('still saves the answered ones in ONE batch request', async () => {
    const post = server();
    const r = await saveAttempts(post, attemptsFor({ 0: 'option1', 2: 'option1' }), { sessionId: 99, userId: 7, sleep });
    expect(r).toEqual({ failures: 0, usedFallback: false });
    expect(post).toHaveBeenCalledTimes(1);
    expect((post.mock.calls[0][1] as any).attempts.map((a: any) => a.question_id)).toEqual([1, 3]);
  });

  it('leaves out a null selected_option as well as an undefined one', async () => {
    const post = server();
    const attempts = attemptsFor({ 0: 'option1' }).map((a, i) => (i === 1 ? { ...a, selected_option: null } : a));
    await saveAttempts(post, attempts, { sessionId: 99, userId: 7, sleep });
    expect((post.mock.calls[0][1] as any).attempts.map((a: any) => a.question_id)).toEqual([1]);
  });

  it('sends nothing at all when no question was answered', async () => {
    const post = server();
    const r = await saveAttempts(post, attemptsFor({}), { sessionId: 99, userId: 7, sleep });
    expect(post).not.toHaveBeenCalled();
    expect(r).toEqual({ failures: 0, usedFallback: false });
  });

  it('keeps the unanswered ones out of the per-answer fallback too', async () => {
    const post = vi.fn(async (path: string, _body: unknown) => {
      if (path.endsWith('/batch')) throw err(404);
    });
    const r = await saveAttempts(post, attemptsFor({ 1: 'option2', 3: 'option1' }), { sessionId: 99, userId: 7, sleep });
    const singles = post.mock.calls.filter(([path]) => path === '/question-attempts').map(([, b]: any) => b.question_id);
    expect(singles.sort()).toEqual([2, 4]);
    expect(r).toEqual({ failures: 0, usedFallback: true });
  });
});

describe('autosave snapshots', () => {
  const NOW = 1_800_000_000_000;
  const snap = (over: object = {}) =>
    JSON.stringify({ questions: QS, questionAnswers: { 0: 'option1' }, currentQuestionIndex: 1, revealedIndexes: [], deadline: null, startedAt: NOW - 1000, savedAt: NOW - 1000, ...over });

  it('is keyed by account, request shape and quiz kind so shared devices never cross over', () => {
    const a = snapshotSlot(1, PARAMS);
    expect(a).not.toBe(snapshotSlot(2, PARAMS));
    expect(a).not.toBe(snapshotSlot(1, { ...PARAMS, count: 20 }));
    expect(a).not.toBe(snapshotSlot(1, { ...PARAMS, types: 'surgery' }));
    expect(a).not.toBe(snapshotSlot(1, { ...PARAMS, source: 'MedicalMidgard' }));
    expect(a).not.toBe(snapshotSlot(1, { ...PARAMS, isFinalQuiz: true }));
    expect(snapshotSlot(undefined, PARAMS)).toContain('anon');
  });

  it('restores a fresh snapshot', () => {
    expect(parseSnapshot(snap(), NOW)?.currentQuestionIndex).toBe(1);
  });

  it('discards stale, expired-timer, empty and corrupt snapshots', () => {
    expect(parseSnapshot(null, NOW)).toBeNull();
    expect(parseSnapshot('not json', NOW)).toBeNull();
    expect(parseSnapshot(snap({ questions: [] }), NOW)).toBeNull();
    expect(parseSnapshot(snap({ savedAt: NOW - SNAPSHOT_MAX_AGE_MS - 1 }), NOW)).toBeNull();
    expect(parseSnapshot(snap({ savedAt: NOW - SNAPSHOT_MAX_AGE_MS + 1000 }), NOW)).not.toBeNull();
    expect(parseSnapshot(snap({ deadline: NOW - 1 }), NOW)).toBeNull();
    expect(parseSnapshot(snap({ deadline: NOW + 60_000 }), NOW)).not.toBeNull();
  });
});

describe('the quiz Home offers to continue', () => {
  const NOW = 1_800_000_000_000;
  const MIN = 60_000;
  const snap = (over: object = {}) => ({
    questions: QS, questionAnswers: { 0: 'option1' }, currentQuestionIndex: 1, revealedIndexes: [], deadline: null,
    startedAt: NOW - 30 * MIN, savedAt: NOW - 20 * MIN, params: PARAMS, ...over,
  });
  const entry = (key: string, over: object = {}): [string, string] => [key, JSON.stringify(snap(over))];

  it('is the one saved last, with what was answered', () => {
    const { saved, stale } = pickSavedQuiz([entry('old', { savedAt: NOW - 60 * MIN, questionAnswers: {} }), entry('new'), entry('older', { savedAt: NOW - 90 * MIN })], NOW);
    expect(saved).toEqual({ params: PARAMS, answered: 1, total: QS.length, timeUp: false });
    expect(stale).toEqual([]);
  });

  it('is nothing without a save, and expired or broken saves are listed for removal', () => {
    expect(pickSavedQuiz([], NOW)).toEqual({ saved: null, stale: [] });
    expect(pickSavedQuiz([entry('expired', { savedAt: NOW - SNAPSHOT_MAX_AGE_MS - 1 }), ['junk', '{'], ['gone', null]], NOW)).toEqual({ saved: null, stale: ['expired', 'junk', 'gone'] });
  });

  it('skips, but keeps, a save from a version that did not store what was asked for', () => {
    expect(pickSavedQuiz([entry('v2.0', { params: undefined })], NOW)).toEqual({ saved: null, stale: [] });
  });

  it('says time is up only when there is an answer to score', () => {
    expect(pickSavedQuiz([entry('a', { deadline: NOW - 1 })], NOW).saved?.timeUp).toBe(true);
    expect(pickSavedQuiz([entry('a', { deadline: NOW - 1, questionAnswers: {} })], NOW).saved?.timeUp).toBe(false);
    expect(pickSavedQuiz([entry('a', { deadline: NOW + 1 })], NOW).saved?.timeUp).toBe(false);
  });

  it('opens the very same quiz: same slot, timer and mode', () => {
    for (const p of [PARAMS, { ...PARAMS, types: 'surgery,medicine', timerMinutes: 15, mode: 'study' as const }, { ...PARAMS, isFinalQuiz: true, timerMinutes: 90, mode: 'exam' as const }]) {
      const back = parseQuizParams(resumeRouteParams(p));
      expect(back).toEqual(p);
      expect(snapshotSlot(1, back)).toBe(snapshotSlot(1, p));
    }
  });

  it('does not count the time away as quiz time', () => {
    expect(resumedClock(snap(), null, NOW)).toEqual({ startedAt: NOW - 10 * MIN, deadline: null });
  });

  it('keeps the timer running, and gives a blank quiz that ran out a new one', () => {
    expect(resumedClock(snap({ deadline: NOW + MIN }), 15, NOW).deadline).toBe(NOW + MIN);
    expect(resumedClock(snap({ deadline: NOW - 1 }), 15, NOW).deadline).toBe(NOW - 1);
    expect(resumedClock(snap({ deadline: NOW - 1, questionAnswers: {} }), 15, NOW)).toEqual({ startedAt: NOW, deadline: NOW + 15 * MIN });
  });
});

describe('firstUnanswered', () => {
  it('finds the first gap, or -1 when everything is answered', () => {
    expect(firstUnanswered(4, { 0: 'a', 1: 'b', 3: 'd' })).toBe(2);
    expect(firstUnanswered(2, { 0: 'a', 1: 'b' })).toBe(-1);
    expect(firstUnanswered(0, {})).toBe(-1);
  });
});

describe('parseQuizParams', () => {
  it('applies the defaults a bare /quiz link gets', () => {
    expect(parseQuizParams({})).toEqual({ count: 10, types: 'mix', source: DEFAULT_SOURCE, timerMinutes: null, isFinalQuiz: false, mode: 'exam' });
  });

  it('clamps the count and ignores a bad timer', () => {
    expect(parseQuizParams({ count: '9999' }).count).toBe(500);
    expect(parseQuizParams({ count: '-5' }).count).toBe(1);
    expect(parseQuizParams({ count: 'abc' }).count).toBe(10);
    expect(parseQuizParams({ timer: '0' }).timerMinutes).toBeNull();
    expect(parseQuizParams({ timer: 'x' }).timerMinutes).toBeNull();
    expect(parseQuizParams({ timer: '45' }).timerMinutes).toBe(45);
  });

  it('takes the first value of a repeated param', () => {
    expect(parseQuizParams({ types: ['surgery', 'medicine'], count: ['20', '30'] })).toMatchObject({ types: 'surgery', count: 20 });
  });

  it('study mode needs an explicit ask and is never allowed on the final exam', () => {
    expect(parseQuizParams({ mode: 'study' }).mode).toBe('study');
    expect(parseQuizParams({ mode: 'whatever' }).mode).toBe('exam');
    expect(parseQuizParams({ mode: 'study', final: '1' })).toMatchObject({ mode: 'exam', isFinalQuiz: true });
  });
});

describe('finish now', () => {
  const qs = [1, 2, 3, 4].map((id) => ({ id, question_text: `q${id}`, correct_option: 'a', question_type: 't' }));

  it('keeps only answered questions, each still paired with its own answer', () => {
    const out = submittedSet(qs, { 1: 'a', 3: 'b' }, true);
    expect(out.questions.map((q) => q.id)).toEqual([2, 4]);
    expect(out.answers).toEqual({ 0: 'a', 1: 'b' });
    expect(submittedSet(qs, { 1: 'a' }, false).questions).toBe(qs);
  });

  it('is offered only when it differs from the ordinary finish', () => {
    expect(canFinishEarly(4, {}, 0, false)).toBe(false);
    expect(canFinishEarly(4, { 0: 'a' }, 0, false)).toBe(true);
    expect(canFinishEarly(4, { 0: 'a' }, 0, true)).toBe(false);
    expect(canFinishEarly(2, { 0: 'a', 1: 'a' }, 1, false)).toBe(false);
  });
});
