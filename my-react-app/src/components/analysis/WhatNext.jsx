// The top of the report: the topic behind most of the recent mistakes, with its
// video, its summary and its questions, then the next topics after it.
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { useCopy, useLang, formatNumber } from '../../i18n';
import analysisCopy from '../../i18n/copy/analysis.js';
import { getTypeLabel } from '../../utils/typeLabels';
import NextStep from '../study/NextStep.jsx';
import studyCopy from '../study/studyCopy.js';
import { videoToOpen } from '../study/TopicRow.jsx';
import { lessonState, shown, useStudy } from '../study/useStudy.js';
import { countLessons } from '../summaries/outline/match.js';
import { homeOf, isStepUnlocked, loadOutline, loadTerms, matchable } from '../summaries/outline/index.js';
import { clock, typeOfSection, useProgress, useVideoLibrary } from '../videos/videoData.js';
import reportCopy from './reportCopy.js';

/**
 * wrong       the most recent wrong answers
 * wrongCount  how many there are in all
 * worst       the weakest specialty { question_type, accuracy }, or null
 */
export default function WhatNext({ user, track, wrong, wrongCount, worst, isSubscriber, onPractise }) {
  const t = useCopy(reportCopy);
  const ts = useCopy(studyCopy);
  const ta = useCopy(analysisCopy);
  const { lang, dir } = useLang();
  const [guide, setGuide] = useState(null); // { outline, terms } or 'failed'
  const library = useVideoLibrary(track);
  const { progress } = useProgress(user?.id);
  const study = useStudy(user);

  useEffect(() => {
    let alive = true;
    Promise.all([loadOutline(track), loadTerms(track)])
      .then(([outline, terms]) => alive && setGuide({ outline, terms }))
      .catch(() => alive && setGuide('failed'));
    return () => { alive = false; };
  }, [track]);

  const typeOf = (step) => typeOfSection(homeOf(step.milestoneId));

  // Topics with mistakes, most first. One mistake alone says too little.
  const weak = useMemo(() => {
    if (!guide || guide === 'failed') return [];
    const { outline, terms } = guide;
    const byType = Object.fromEntries(Object.entries(matchable(outline)).map(([home, ids]) => [typeOfSection(home), ids]));
    return countLessons(wrong, terms, (type) => byType[type] || []).filter((x) => x.ids.length > 1).map((x) => ({ step: outline.stepById[x.id], n: x.ids.length }));
  }, [guide, wrong]);

  const arrow = <Icon name={dir === 'rtl' ? 'chevron-left' : 'chevron-right'} size={18} aria-hidden="true" />;
  const wrongLine = wrongCount > 0 && (
    <Link className="wn-line" to="/wrong-questions">
      <Icon name="x-circle" size={22} aria-hidden="true" />
      <span><strong>{t.wrongTitle}</strong><small>{ta.nextStep.wrongCount(formatNumber(wrongCount, lang))}</small></span>
      {arrow}
    </Link>
  );

  // The card keeps its place while the lesson list arrives, so nothing jumps.
  if (!guide || library.status === 'loading') return <div className="wn-wait" aria-hidden="true" />;

  const lessonOf = (step) => library.sections.flatMap((s) => s.lessons).find((l) => l.id === step.id);
  const stateOf = (step) => lessonState(step, lessonOf(step), study, progress);
  const todo = weak.filter((x) => stateOf(x.step).pct < 100);
  const fallback = guide !== 'failed' && worst
    ? guide.outline.steps.filter((s) => typeOf(s) === worst.question_type && stateOf(s).pct < 100)
      .sort((a, b) => isStepUnlocked(b, isSubscriber) - isStepUnlocked(a, isSubscriber))[0]
    : null;
  const pick = todo[0] || (fallback && { step: fallback, n: 0 });

  if (!pick) {
    return (
      <div className="wn">
        {worst && (
          <NextStep
            kicker={t.kicker(ta.nextStep.weakestLabel)}
            title={getTypeLabel(worst.question_type, lang)}
            steps={[{ kind: 'questions', title: t.practise(getTypeLabel(worst.question_type, lang)), note: t.ten, onClick: () => onPractise(worst.question_type) }]}
          />
        )}
        {wrongLine && <div className="wn-more">{wrongLine}</div>}
      </div>
    );
  }

  const { step, n } = pick;
  const type = typeOf(step);
  const name = getTypeLabel(type, lang);
  const locked = !isStepUnlocked(step, isSubscriber);
  const s = stateOf(step);
  const video = s.ready.length ? videoToOpen(s.ready, progress) : null;
  const steps = [
    video && {
      kind: 'video', title: ts.stepVideo, locked, to: locked ? '/subscribe' : `/videos/${video.id}`, done: s.video >= 100, go: locked ? ts.locked : undefined,
      note: <><span className="ns-film"><bdi dir="ltr">{video.short}</bdi></span> <bdi className="ns-time">{clock(video.seconds)}</bdi></>,
    },
    { kind: 'summary', title: ts.stepSummary, locked, to: locked ? '/subscribe' : `/summaries/${step.id}`, done: s.summary >= 100, note: ts.readFor(step.min), go: locked ? ts.locked : undefined },
    // The bank's questions are open to a free account too.
    locked || !step.qs
      ? { kind: 'questions', title: t.practise(name), note: t.ten, onClick: () => onPractise(type) }
      : { kind: 'questions', title: ts.stepQuestions, to: `/summaries/${step.id}?tab=questions`, done: s.questions >= 100, note: s.questions > 0 ? ts.answered(shown(s.questions)) : ts.notStarted },
  ].filter(Boolean);
  // A locked lesson must not be the first thing pushed: what they can do now is.
  if (locked) steps.reverse();

  return (
    <div className="wn">
      <NextStep
        kicker={t.kicker(name)}
        title={step.title}
        note={n ? t.fromWrong(n, name) : t.fromWeak(name, Math.round(worst.accuracy))}
        steps={steps}
      />
      <div className="wn-more">
        {todo.slice(1, 4).map((x) => (
          <Link className="wn-line" key={x.step.id} to={`/summaries/${x.step.id}`}>
            <Icon name="book-open" size={22} aria-hidden="true" />
            <span><strong><bdi dir="ltr">{x.step.title}</bdi></strong><small>{getTypeLabel(typeOf(x.step), lang)} · {t.afterNote(x.n)}</small></span>
            {arrow}
          </Link>
        ))}
        {wrongLine}
      </div>
    </div>
  );
}
