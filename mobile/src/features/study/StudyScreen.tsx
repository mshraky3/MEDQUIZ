/**
 * The study page: every topic of the track with its video, its summary and its
 * questions side by side, and every way to start questions from the bank. A port
 * of the website's StudyPage. On a wide window the lesson opens beside the list.
 *
 * The page chrome follows the UI language; the study material is English in both.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { formatNumber, useApp, useCopy, useLang } from '@/i18n';
import studyCopy from '@/i18n/copy/studyCopy.js';
import summariesCopy from '@/i18n/copy/summaries.js';
import videoCopy from '@/i18n/copy/videoCopy.js';
import { PLAY_BUILD } from '@/config';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { LIST_PANE_WIDTH, useLayout } from '@/lib/layout';
import { examLabel, specialtiesOf, trackLabel, userTrack } from '@/lib/tracks';
import { useColors, radius } from '@/theme';
import { Button, Card, Chevron, EmptyState, Icon, Input, Row, Screen, Spinner, T } from '@/ui';
import { BankBox, ContentStatus } from '@/features/common/BankBox';
import { AppBar, FreeAllowanceBanner } from '@/features/common/chrome';
import { startTen } from '@/features/common/startQuiz';
import { isStepUnlocked, homeOf } from '@/features/summaries/outline';
import { LessonView } from '@/features/summaries/LessonScreen';
import { useVideoLibrary, useVideoProgress, VideoLesson } from '@/features/videos/data';
import { SpecialtyTabs, VideosFailed, openVideo } from '@/features/videos/VideoBits';
import { VIDEO_SECTION, clock, isDone, typeOfSection } from '@/features/videos/videoLogic';
import { NextStep, Step } from './NextStep';
import { SectionCheck } from './SectionCheck';
import { TopicRow, videoToOpen } from './TopicRow';
import { lessonState, shown } from './studyLogic';
import { OutlineStep, nameOfSection, useOutline, useStudy } from './useStudy';

const mean = (list: number[]) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);
/** A search can match hundreds of lessons: draw the first ones only. */
const FOUND_LIMIT = 40;

export default function StudyScreen() {
  const colors = useColors();
  const t = useCopy(studyCopy);
  const tv = useCopy(videoCopy);
  const ts = useCopy(summariesCopy);
  const app = useApp();
  const { lang, isRTL } = useLang();
  const { twoPane } = useLayout();
  const { user } = useAuth();
  const params = useLocalSearchParams<{ s?: string }>();
  const fmt = (n: number) => formatNumber(n, lang);
  const track = userTrack(user);
  const isSubscriber = user?.accessAllowed !== false;
  const id = user?.id;

  const library = useVideoLibrary(track);
  const { progress } = useVideoProgress();
  const study = useStudy();
  const { outline, failed, retry } = useOutline(track);
  const [content, setContent] = useState<ContentStatus | null>(null);
  const [wrongCount, setWrongCount] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const [groups, setGroups] = useState<Record<string, boolean>>({}); // section id -> opened or closed by hand
  const [selected, setSelected] = useState<{ id: string; tab: 'summary' | 'questions' } | null>(null);

  // The home's "All the videos" link arrives with its specialty.
  useEffect(() => {
    if (params.s) {
      setPicked(params.s);
      setQuery('');
    }
  }, [params.s]);

  // What the bank box needs. It is an extra here: a failure leaves the box without numbers.
  useFocusEffect(
    useCallback(() => {
      if (!id) return undefined;
      let alive = true;
      void Promise.allSettled([api.get<ContentStatus>('/api/track-content-status'), api.get(`/wrong-questions/user/${id}`, { params: { limit: 1 } })]).then(([c, w]) => {
        if (!alive) return;
        if (c.status === 'fulfilled') setContent(c.value);
        if (w.status === 'fulfilled') setWrongCount(w.value?.total ?? null);
      });
      return () => {
        alive = false;
      };
    }, [id])
  );

  const lessonById = useMemo(
    () => new Map<string, VideoLesson>(library.sections.flatMap((s) => s.lessons.map((l) => [l.id, l] as [string, VideoLesson]))),
    [library]
  );
  // The exam's specialties, each with its sections: Medicine also holds Cardiology, Nephrology...
  const tabs = useMemo(() => {
    if (!outline) return [];
    const order = Object.values(VIDEO_SECTION) as string[];
    const homes = [...new Set(outline.milestones.map((m) => homeOf(m.id) as string))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    return homes.map((home) => {
      const sections = outline.milestones.filter((m) => homeOf(m.id) === home);
      return { id: home, sections, steps: sections.flatMap((m) => m.steps) };
    });
  }, [outline]);

  const header = (
    <View>
      <AppBar />
      <FreeAllowanceBanner />
    </View>
  );

  if (failed) {
    return (
      <Screen header={header}>
        <EmptyState icon="alert-triangle" tone="error" title={t.loadError}>
          <Button label={t.retry} onPress={retry} />
        </EmptyState>
      </Screen>
    );
  }
  if (!outline || library.status === 'loading' || !study.loaded) {
    return (
      <Screen header={header}>
        <Spinner fullScreen label={ts.loading} />
      </Screen>
    );
  }

  const bank = <BankBox compact content={content} wrongCount={wrongCount} track={track} />;

  if (!outline.steps.length) {
    return (
      <Screen header={header} contentStyle={{ gap: 14 }}>
        <Card style={{ gap: 6 }}>
          <T weight="extrabold" size={18}>
            {ts.comingSoonTitle(trackLabel(track, lang))}
          </T>
          <T color={colors.textMedium}>{ts.comingSoonBody(examLabel(track, lang))}</T>
        </Card>
        {bank}
      </Screen>
    );
  }

  const hasVideos = library.status === 'ready';
  const state = (step: OutlineStep) => lessonState(step, lessonById.get(step.id), study, progress) as { video: number | null; summary: number; questions: number | null; ready: VideoLesson['videos']; pct: number };
  const pctOf = (steps: OutlineStep[]) => shown(mean(steps.map((s) => state(s).pct)));
  const unlocked = (step: OutlineStep) => isStepUnlocked(step, isSubscriber) as boolean;
  const usable = outline.steps.filter(unlocked);

  // The lesson to go on with: the last one touched, video or summary, if it is
  // not finished; otherwise the first unfinished one, in path order.
  const touched = usable
    .map((step) => {
      const videos = lessonById.get(step.id)?.videos || [];
      return { step, at: Math.max(study.path.lastStepId === step.id ? study.path.lastAt : 0, ...videos.map((v) => progress[v.id]?.at || 0)) };
    })
    .filter((x) => x.at > 0 && state(x.step).pct < 100)
    .sort((a, b) => b.at - a.at)[0]?.step;
  const inTab = (tabId?: string | null) => tabs.find((x) => x.id === tabId);
  const first = touched || usable.find((s) => state(s).pct < 100) || null;
  const tab = inTab(picked) || inTab(first && (homeOf(first.milestoneId) as string)) || tabs[0];
  const nameOf = (sectionId: string) => nameOfSection(sectionId, lang);
  const iconOf = (x: (typeof tabs)[number]) => specialtiesOf(track).find((s) => s.key === typeOfSection(x.id))?.icon || x.sections[0].icon;
  const shortNames = tv.shortNames as Record<string, string>;

  const open = (step: OutlineStep, at: 'summary' | 'questions' = 'summary') => {
    // Side by side on a wide window: the lesson opens in the other pane.
    if (twoPane) setSelected({ id: step.id, tab: at });
    else router.push({ pathname: '/summaries/[slug]', params: { slug: step.id, tab: at } });
  };

  const nextSteps = (step: OutlineStep): Step[] => {
    const s = state(step);
    const v = s.ready.length ? videoToOpen(s.ready, progress) : null;
    const resuming = !!v && (progress[v.id]?.t ?? 0) > 5 && !isDone(progress, v);
    return [
      v ? { kind: 'video' as const, title: resuming ? t.resume : t.stepVideo, film: v.short, note: clock(v.seconds), onPress: () => openVideo(v.id), done: (s.video ?? 0) >= 100 } : null,
      { kind: 'summary' as const, title: t.stepSummary, note: t.readFor(step.min), onPress: () => open(step), done: s.summary >= 100 },
      step.qs > 0
        ? {
            kind: 'questions' as const,
            title: t.stepQuestions,
            note: (s.questions ?? 0) > 0 ? t.answered(shown(s.questions!)) : t.notStarted,
            onPress: () => open(step, 'questions'),
            done: (s.questions ?? 0) >= 100,
          }
        : null,
    ].filter(Boolean) as Step[];
  };

  const row = (step: OutlineStep) => (
    <TopicRow
      key={step.id}
      step={step}
      lesson={lessonById.get(step.id)}
      study={study}
      progress={progress}
      locked={!unlocked(step)}
      isSubscriber={isSubscriber}
      showVideo={hasVideos}
      onOpen={open}
    />
  );

  const q = query.trim().toLowerCase();
  const found = q ? outline.steps.filter((s) => `${s.title} ${s.covers} ${outline.milestones.find((m) => m.id === s.milestoneId)!.title}`.toLowerCase().includes(q)) : null;

  // With several sections in a specialty, one is open: where the student is.
  const here = tab.sections.find((m) => m.id === first?.milestoneId)?.id || tab.sections[0].id;
  const isOpen = (sectionId: string) => tab.sections.length === 1 || (groups[sectionId] ?? sectionId === here);
  const overall = pctOf(outline.steps);
  const bankType = typeOfSection(tab.id) as string;

  const list = (
    <Screen header={header} contentStyle={{ gap: 14 }}>
      <View style={{ gap: 2 }}>
        <T weight="extrabold" size={26}>
          {t.title}
        </T>
        <T size={14} color={colors.textMedium}>
          {hasVideos || library.status === 'error' ? t.sub : t.subNoVideo}
        </T>
        {overall > 0 ? (
          <T weight="bold" size={13} color={colors.primaryInk}>
            {t.pathDone(fmt(overall))}
          </T>
        ) : null}
      </View>

      {library.status === 'error' ? <VideosFailed library={library} /> : null}

      {first ? (
        <NextStep
          kicker={`${touched ? t.nextKicker : usable.some((s) => state(s).pct > 0) ? t.thenKicker : t.startKicker} · ${nameOf(homeOf(first.milestoneId) as string)}`}
          title={first.title}
          note={first.why}
          noteLtr
          steps={nextSteps(first)}
        />
      ) : isSubscriber ? (
        <Card style={{ gap: 6, borderColor: colors.success }}>
          <T weight="extrabold" size={17}>
            {t.allDone}
          </T>
          <T color={colors.textMedium}>{t.allDoneBody}</T>
        </Card>
      ) : null}

      {/* The Play build offers nothing to buy here. */}
      {!isSubscriber && !PLAY_BUILD ? (
        <TouchableOpacity accessibilityRole="button" onPress={() => router.push('/subscribe')}>
          <Row gap={12} style={{ backgroundColor: colors.mark, borderRadius: radius.lg, padding: 14 }}>
            <Icon name="lock" size={19} color={colors.markInk} />
            <T weight="bold" size={14} color={colors.markInk} style={{ flex: 1 }}>
              {t.unlock}
            </T>
            <Chevron color={colors.markInk} />
          </Row>
        </TouchableOpacity>
      ) : null}

      {bank}

      <Input label={t.searchLabel} value={query} onChangeText={setQuery} placeholder={t.search} autoCorrect={false} autoCapitalize="none" />

      {found ? (
        <View style={{ gap: 10 }}>
          <Row justify="space-between">
            <T weight="bold" size={13} color={colors.textMedium}>
              {found.length ? t.found(found.length) : t.none}
            </T>
            <Button label={t.clear} size="sm" variant="ghost" full={false} onPress={() => setQuery('')} />
          </Row>
          {found.slice(0, FOUND_LIMIT).map(row)}
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <SpecialtyTabs
            value={tab.id}
            onChange={setPicked}
            items={tabs.map((x) => ({ id: x.id, icon: iconOf(x), label: shortNames[x.id] || nameOf(x.id), title: nameOf(x.id), note: t.pct(fmt(pctOf(x.steps))) }))}
          />
          {tab.sections.map((m, i) => {
            const passed = Boolean(study.path.checkpoints?.[m.id]);
            const body = isOpen(m.id) ? (
              <>
                {m.steps.map(row)}
                {/* A section's test covers lessons a free account has not been shown. */}
                {isSubscriber ? (
                  <SectionCheck
                    milestone={m}
                    next={tab.sections[i + 1] || null}
                    passed={passed}
                    doneCount={m.steps.filter((s) => study.done[s.id]).length}
                    onPass={() => study.updatePath((p) => ({ ...p, checkpoints: { ...p.checkpoints, [m.id]: true } }))}
                    onRedo={() =>
                      study.updatePath((p) => {
                        const checkpoints = { ...p.checkpoints };
                        delete checkpoints[m.id];
                        return { ...p, checkpoints };
                      })
                    }
                  />
                ) : null}
              </>
            ) : null;
            return (
              <View key={m.id} style={{ gap: 10 }}>
                {tab.sections.length > 1 ? (
                  <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: isOpen(m.id) }} onPress={() => setGroups((g) => ({ ...g, [m.id]: !isOpen(m.id) }))}>
                    <Row gap={12} style={{ backgroundColor: colors.surfaceTint, borderRadius: radius.lg, padding: 14 }}>
                      <Icon name={m.icon} size={22} color={colors.primaryInk} />
                      <View style={{ flex: 1 }}>
                        <T ltr weight="extrabold" size={16}>
                          {m.title}
                        </T>
                        <T size={12} color={colors.textMedium}>
                          {t.pct(fmt(pctOf(m.steps)))}
                        </T>
                      </View>
                      <Icon name={isOpen(m.id) ? 'chevron-up' : 'chevron-down'} size={20} color={colors.textMedium} />
                    </Row>
                  </TouchableOpacity>
                ) : null}
                {body}
              </View>
            );
          })}
          <TouchableOpacity
            accessibilityRole="button"
            disabled={content?.questionsByType?.[bankType] === 0}
            onPress={() => void startTen({ types: bankType })}
            style={{ opacity: content?.questionsByType?.[bankType] === 0 ? 0.5 : 1 }}
          >
            <Row gap={12} style={{ backgroundColor: colors.primary, borderRadius: radius.lg, padding: 14 }}>
              <Icon name="zap" size={24} color={colors.white} />
              <View style={{ flex: 1 }}>
                <T weight="extrabold" size={15} color={colors.white}>
                  {t.bank(nameOf(tab.id))}
                </T>
                {content ? (
                  <T size={12} color={colors.white}>
                    {t.pct(fmt(shown(Number(content.progressByType?.[bankType]) || 0)))}
                  </T>
                ) : null}
              </View>
              <T weight="extrabold" size={13} color={colors.white}>
                {t.bankGo}
              </T>
            </Row>
          </TouchableOpacity>
        </View>
      )}
    </Screen>
  );

  if (!twoPane) return list;

  // Wide window: the topics on one side, the lesson on the other (list on the right in Arabic).
  return (
    <View style={{ flex: 1, flexDirection: isRTL ? 'row-reverse' : 'row', backgroundColor: colors.bg }}>
      <View style={{ width: LIST_PANE_WIDTH, borderColor: colors.border, borderStartWidth: isRTL ? 1 : 0, borderEndWidth: isRTL ? 0 : 1 }}>{list}</View>
      <View style={{ flex: 1 }}>
        {selected ? (
          <LessonView key={`${selected.id}-${selected.tab}`} slug={selected.id} initialTab={selected.tab} onClose={() => setSelected(null)} />
        ) : (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 }}>
            <Icon name="book-open" size={44} color={colors.textLight} />
            <T color={colors.textMedium} align="center">
              {app.pickLesson}
            </T>
          </View>
        )}
      </View>
    </View>
  );
}
