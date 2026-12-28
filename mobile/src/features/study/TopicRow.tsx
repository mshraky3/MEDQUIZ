/** One topic: its video, its summary and its questions. A port of the website's TopicRow. */
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useCopy } from '@/i18n';
import studyCopy from '@/i18n/copy/studyCopy.js';
import { PLAY_BUILD } from '@/config';
import { useColors, radius } from '@/theme';
import { Icon, ProgressBar, Row, T } from '@/ui';
import type { VideoLesson, VideoProgress } from '@/features/videos/data';
import { clock, isDone } from '@/features/videos/videoLogic';
import { PlayMark, VideoLine, openVideo } from '@/features/videos/VideoBits';
import type { LessonAnswers } from '@/features/summaries/summaryStore';
import { lessonState, shown } from './studyLogic';
import type { OutlineStep } from './useStudy';

/** The video to open for a lesson: the one half-way, else the first not watched, else the first. */
export const videoToOpen = <V extends { id: string }>(ready: V[], progress: VideoProgress): V =>
  ready.find((v) => (progress[v.id]?.t ?? 0) > 5 && !isDone(progress, v)) || ready.find((v) => !isDone(progress, v)) || ready[0];

type Props = {
  step: OutlineStep;
  lesson?: VideoLesson;
  study: { done: Record<string, boolean>; answers: LessonAnswers };
  progress: VideoProgress;
  locked: boolean;
  isSubscriber: boolean;
  showVideo: boolean;
  onOpen: (step: OutlineStep, tab: 'summary' | 'questions') => void;
};

export function TopicRow({ step, lesson, study, progress, locked, isSubscriber, showVideo, onOpen }: Props) {
  const colors = useColors();
  const t = useCopy(studyCopy);
  const [all, setAll] = useState(false);
  const s = lessonState(step, lesson, study, progress) as { video: number | null; summary: number; questions: number | null; ready: VideoLesson['videos']; pct: number };
  const video = s.ready.length ? videoToOpen(s.ready, progress) : null;
  const seen = video ? progress[video.id] : undefined;
  const resuming = !locked && !!video && (seen?.t ?? 0) > 5 && !isDone(progress, video);
  const finished = s.pct >= 100;

  // The Play build never words a locked lesson as something to buy.
  const tag = locked ? (PLAY_BUILD ? '' : t.locked) : finished ? t.finished : s.pct > 0 ? t.pct(shown(s.pct)) : !isSubscriber && step.free ? t.free : '';
  const ok = !locked && (finished || (!s.pct && !isSubscriber && step.free));

  const part = { flex: 1, flexBasis: 0, borderRadius: radius.lg, padding: 12, gap: 4, minHeight: 92 } as const;

  return (
    <View style={{ borderWidth: 1, borderColor: finished ? colors.success : colors.border, borderRadius: radius.lg + 4, backgroundColor: colors.surface, padding: 12, gap: 10 }}>
      <Row gap={10} align="flex-start">
        <View style={{ flex: 1 }}>
          <T ltr weight="extrabold" size={17}>
            {step.title}
          </T>
          {step.why ? (
            <T ltr size={13} color={colors.textMedium}>
              {step.why}
            </T>
          ) : null}
        </View>
        {locked || tag ? (
          <Row gap={4}>
            {locked || finished ? <Icon name={locked ? 'lock' : 'check'} size={14} color={ok ? colors.successInk : colors.textMedium} /> : null}
            {tag ? (
              <T weight="bold" size={12} color={ok ? colors.successInk : colors.textMedium} style={{ maxWidth: 120 }}>
                {tag}
              </T>
            ) : null}
          </Row>
        ) : null}
      </Row>

      {showVideo ? (
        video ? (
          <TouchableOpacity
            accessibilityRole="button"
            activeOpacity={0.85}
            onPress={() => openVideo(video.id)}
            style={{ backgroundColor: colors.deep, borderRadius: radius.lg, overflow: 'hidden' }}
          >
            <Row gap={12} style={{ padding: 12, minHeight: 74 }}>
              <View style={{ flex: 1, gap: 2 }}>
                <T weight="extrabold" size={15} color="#fff">
                  {s.video! >= 100 ? t.watched : resuming ? t.resume : t.watch}
                </T>
                <T size={12} color="#c7d2e8">
                  {t.videos(s.ready.length)} · {clock(resuming ? Math.max(0, video.seconds - (seen?.t ?? 0)) : video.seconds)}
                </T>
              </View>
              <View style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 2.5, borderColor: '#fff', backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                {locked ? <Icon name="lock" size={20} color="#fff" /> : s.video! >= 100 ? <Icon name="check" size={22} color="#fff" /> : <PlayMark size={22} />}
              </View>
            </Row>
            {s.video! > 0 ? (
              <View style={{ height: 5, backgroundColor: 'rgba(255,255,255,0.22)' }}>
                <View style={{ width: `${s.video!}%`, height: 5, backgroundColor: '#6b9bff' }} />
              </View>
            ) : null}
          </TouchableOpacity>
        ) : (
          <Row gap={8} style={{ borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.border, borderRadius: radius.lg, padding: 12 }}>
            <Icon name="hourglass" size={18} color={colors.textLight} />
            <T weight="bold" size={13} color={colors.textMedium}>
              {t.videoSoon}
            </T>
          </Row>
        )
      ) : null}

      <Row gap={8} align="stretch">
        <TouchableOpacity accessibilityRole="button" onPress={() => onOpen(step, 'summary')} style={[part, { borderWidth: 1.5, borderColor: colors.border }]}>
          <Row gap={6}>
            <Icon name="book-open" size={17} color={colors.primaryInk} />
            <T weight="extrabold" size={14}>
              {t.summary}
            </T>
            {s.summary > 0 ? <Icon name="check" size={15} color={colors.successInk} /> : null}
          </Row>
          {step.covers ? (
            <T ltr size={12} color={colors.textMedium} numberOfLines={2}>
              {step.covers}
            </T>
          ) : null}
          <T size={12} color={colors.textMedium}>
            {s.summary > 0 ? t.read : t.readFor(step.min)}
          </T>
        </TouchableOpacity>
        {step.qs > 0 ? (
          <TouchableOpacity accessibilityRole="button" onPress={() => onOpen(step, 'questions')} style={[part, { backgroundColor: colors.surfaceTint }]}>
            <Row gap={6}>
              <Icon name="clipboard" size={17} color={colors.primaryInk} />
              <T weight="extrabold" size={14} style={{ flexShrink: 1 }}>
                {t.questions}
              </T>
            </Row>
            <T size={12} color={colors.textMedium}>
              {s.questions! > 0 ? t.answered(shown(s.questions!)) : t.notStarted}
            </T>
            <View style={{ flex: 1 }} />
            <ProgressBar pct={s.questions ?? 0} height={6} />
          </TouchableOpacity>
        ) : null}
      </Row>

      {showVideo && lesson && lesson.videos.length > 1 ? (
        <View>
          <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: all }} onPress={() => setAll((v) => !v)} style={{ paddingVertical: 6 }}>
            <Row gap={6}>
              <T weight="bold" size={13} color={colors.primaryInk}>
                {t.parts} ({lesson.videos.length})
              </T>
              <Icon name={all ? 'chevron-up' : 'chevron-down'} size={17} color={colors.primaryInk} />
            </Row>
          </TouchableOpacity>
          {all ? lesson.videos.map((v) => <VideoLine key={v.id} video={v} progress={progress} locked={locked} />) : null}
        </View>
      ) : null}
    </View>
  );
}
