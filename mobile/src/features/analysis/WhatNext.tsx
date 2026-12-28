/** The top of the report: the topic behind most of the recent mistakes, with its
 * video, its summary and its questions, then the next topics after it. A port of
 * the website's WhatNext. */
import React, { useEffect, useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { formatNumber, useCopy, useLang } from '@/i18n';
import analysisCopy from '@/i18n/copy/analysis.js';
import reportCopy from '@/i18n/copy/reportCopy.js';
import studyCopy from '@/i18n/copy/studyCopy.js';
import { PLAY_BUILD } from '@/config';
import { getTypeLabel } from '@/lib/labels';
import { useColors, radius } from '@/theme';
import { Chevron, Icon, Row, T } from '@/ui';
import { countLessons } from '@/features/summaries/outline/match';
import { isStepUnlocked, loadTerms, matchable } from '@/features/summaries/outline';
import { NextStep, Step } from '@/features/study/NextStep';
import { videoToOpen } from '@/features/study/TopicRow';
import { lessonState, shown } from '@/features/study/studyLogic';
import { OutlineStep, typeOfStep, useOutline, useStudy } from '@/features/study/useStudy';
import { useVideoLibrary, useVideoProgress, VideoLesson } from '@/features/videos/data';
import { openVideo } from '@/features/videos/VideoBits';
import { clock, typeOfSection } from '@/features/videos/videoLogic';

export type WrongRow = { question_id?: number; id?: number; question_text: string; correct_option: string; question_type: string };

type Props = {
  track: string;
  wrong: WrongRow[];
  wrongCount: number;
  worst: { question_type: string; accuracy: number | string } | null;
  isSubscriber: boolean;
  onPractise: (type: string) => void;
};

export function WhatNext({ track, wrong, wrongCount, worst, isSubscriber, onPractise }: Props) {
  const colors = useColors();
  const t = useCopy(reportCopy);
  const ts = useCopy(studyCopy);
  const ta = useCopy(analysisCopy);
  const { lang } = useLang();
  const { outline, failed } = useOutline(track);
  const [terms, setTerms] = useState<Record<string, Record<string, number>> | null>(null);
  const [noTerms, setNoTerms] = useState(false);
  const library = useVideoLibrary(track);
  const { progress } = useVideoProgress();
  const study = useStudy();

  useEffect(() => {
    let alive = true;
    loadTerms(track)
      .then((x: any) => alive && setTerms(x))
      .catch(() => alive && setNoTerms(true));
    return () => {
      alive = false;
    };
  }, [track]);

  // Topics with mistakes, most first. One mistake alone says too little.
  const weak = useMemo(() => {
    if (!outline || !terms) return [];
    const byType = Object.fromEntries(Object.entries(matchable(outline as any)).map(([home, ids]) => [typeOfSection(home), ids]));
    return (countLessons(wrong, terms, (type: string) => byType[type] || []) as { id: string; ids: unknown[] }[])
      .filter((x) => x.ids.length > 1)
      .map((x) => ({ step: outline.stepById[x.id], n: x.ids.length }))
      .filter((x) => x.step);
  }, [outline, terms, wrong]);

  const link = (key: string, icon: string, title: string, note: string, onPress: () => void, ltr = false) => (
    <TouchableOpacity key={key} accessibilityRole="button" onPress={onPress}>
      <Row gap={12} style={{ borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, borderRadius: radius.lg, padding: 14 }}>
        <Icon name={icon} size={22} color={colors.primaryInk} />
        <View style={{ flex: 1 }}>
          <T ltr={ltr} weight="bold" size={15}>
            {title}
          </T>
          <T size={12} color={colors.textMedium}>
            {note}
          </T>
        </View>
        <Chevron />
      </Row>
    </TouchableOpacity>
  );
  const wrongLine = wrongCount > 0
    ? link('wrong', 'x-circle', t.wrongTitle, ta.nextStep.wrongCount(formatNumber(wrongCount, lang) as any), () => router.push('/(tabs)/review'))
    : null;

  // The card keeps its place while the lesson list arrives, so nothing jumps.
  if ((!outline && !failed) || (!terms && !noTerms) || library.status === 'loading' || !study.loaded) return <View style={{ height: 260 }} />;

  const lessonOf = (step: OutlineStep) => library.sections.flatMap((s) => s.lessons).find((l) => l.id === step.id);
  const stateOf = (step: OutlineStep) =>
    lessonState(step, lessonOf(step), study, progress) as { video: number | null; summary: number; questions: number | null; ready: VideoLesson['videos']; pct: number };
  const todo = weak.filter((x) => stateOf(x.step).pct < 100);
  const fallback =
    outline && worst
      ? outline.steps
          .filter((s) => typeOfStep(s) === worst.question_type && stateOf(s).pct < 100)
          .sort((a, b) => Number(isStepUnlocked(b, isSubscriber)) - Number(isStepUnlocked(a, isSubscriber)))[0]
      : undefined;
  const pick = todo[0] || (fallback ? { step: fallback, n: 0 } : null);

  if (!pick) {
    return (
      <View style={{ gap: 10 }}>
        {worst ? (
          <NextStep
            kicker={t.kicker(ta.nextStep.weakestLabel)}
            title={getTypeLabel(worst.question_type, lang)}
            steps={[{ kind: 'questions', title: t.practise(getTypeLabel(worst.question_type, lang)), note: t.ten, onPress: () => onPractise(worst.question_type) }]}
          />
        ) : null}
        {wrongLine}
      </View>
    );
  }

  const { step, n } = pick;
  const type = typeOfStep(step);
  const name = getTypeLabel(type, lang);
  const locked = !isStepUnlocked(step, isSubscriber);
  const s = stateOf(step);
  const video = s.ready.length ? videoToOpen(s.ready, progress) : null;
  // The Play build never words a locked lesson as something to buy.
  const lockedGo = locked && !PLAY_BUILD ? ts.locked : undefined;
  const openLesson = (tab?: string) => router.push({ pathname: '/summaries/[slug]', params: tab ? { slug: step.id, tab } : { slug: step.id } });

  const steps = [
    video
      ? { kind: 'video' as const, title: ts.stepVideo, locked, go: lockedGo, film: video.short, note: clock(video.seconds), done: (s.video ?? 0) >= 100, onPress: () => openVideo(video.id) }
      : null,
    { kind: 'summary' as const, title: ts.stepSummary, locked, go: lockedGo, note: ts.readFor(step.min), done: s.summary >= 100, onPress: () => openLesson() },
    // The bank's questions are open to a free account too.
    locked || !step.qs
      ? { kind: 'questions' as const, title: t.practise(name), note: t.ten, onPress: () => onPractise(type) }
      : {
          kind: 'questions' as const,
          title: ts.stepQuestions,
          done: (s.questions ?? 0) >= 100,
          note: (s.questions ?? 0) > 0 ? ts.answered(shown(s.questions!)) : ts.notStarted,
          onPress: () => openLesson('questions'),
        },
  ].filter(Boolean) as Step[];
  // A locked lesson must not be the first thing pushed: what they can do now is.
  if (locked) steps.reverse();

  return (
    <View style={{ gap: 10 }}>
      <NextStep kicker={t.kicker(name)} title={step.title} note={n ? t.fromWrong(n, name) : t.fromWeak(name, Math.round(Number(worst?.accuracy)))} steps={steps} />
      {todo.slice(1, 4).map((x) =>
        link(x.step.id, 'book-open', x.step.title, `${getTypeLabel(typeOfStep(x.step), lang)} · ${t.afterNote(x.n)}`, () => router.push({ pathname: '/summaries/[slug]', params: { slug: x.step.id } }), true)
      )}
      {wrongLine}
    </View>
  );
}
