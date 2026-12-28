import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LayoutChangeEvent, ScrollView, TouchableOpacity, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { formatNumber, useCopy, useLang } from '@/i18n';
import analysisCopy from '@/i18n/copy/analysis.js';
import { api, errorMessage, isAborted } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { getSourceLabel } from '@/lib/labels';
import { readQuizMode } from '@/lib/quizMode';
import { accuracyTone, calculateBestWorstTopics } from '@/lib/stats';
import { pick, specialtiesOf, userTrack } from '@/lib/tracks';
import { useColors, useTones, radius } from '@/theme';
import { Button, Card, Dialog, Icon, Input, Row, Screen, Spinner, T } from '@/ui';
import { AppBar } from '@/features/common/chrome';
import { AttemptsList, FinalExams, LastQuizSummary, QuizHistory } from './sections';
import { BreakdownRow, BreakdownTable } from './parts';
import { WhatNext, WrongRow } from './WhatNext';
import reportCopy from '@/i18n/copy/reportCopy.js';

// The sentinel every quiz-start call site uses for "the unified bank": it is
// what makes the "practise this" link land on a real, answerable quiz.
const QUIZ_SOURCE_SENTINEL = 'MidgardGameBoy';
const WRONG_SAMPLE = 100;

/** A section that is folded away until asked for, as on the website. Its
 * content is only built (and fetched) once it has been opened. */
function Fold({ title, open, onToggle, onLayout, children }: { title: string; open: boolean; onToggle: () => void; onLayout?: (e: LayoutChangeEvent) => void; children: React.ReactNode }) {
  const colors = useColors();
  return (
    <View onLayout={onLayout} style={{ borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, borderRadius: radius.lg }}>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={onToggle}>
        <Row justify="space-between" gap={10} style={{ padding: 14 }}>
          <T weight="extrabold" size={16} style={{ flex: 1 }}>
            {title}
          </T>
          <Icon name={open ? 'chevron-up' : 'chevron-down'} size={20} color={colors.textMedium} />
        </Row>
      </TouchableOpacity>
      {open ? <View style={{ paddingHorizontal: 10, paddingBottom: 12, gap: 10 }}>{children}</View> : null}
    </View>
  );
}

/**
 * The performance report: one scorecard, then specialties, sources, activity,
 * mock exams and the last quiz's review. Every section opens in place.
 */
export default function AnalysisScreen() {
  const colors = useColors();
  const tones = useTones();
  const { user } = useAuth();
  const t = useCopy(analysisCopy);
  const tr = useCopy(reportCopy);
  const { lang } = useLang();
  const params = useLocalSearchParams<{ focus?: string }>();
  const id = user?.id;
  const track = userTrack(user);
  const fmt = (n: number) => formatNumber(n, lang);
  const isSubscriber = user?.accessAllowed !== false;

  const [userAnalysis, setUserAnalysis] = useState<any>(null);
  const [streakData, setStreakData] = useState<any>(null);
  const [topicAnalysis, setTopicAnalysis] = useState<any[]>([]);
  const [progress, setProgress] = useState<any>(null);
  const [lastAttempts, setLastAttempts] = useState<any[]>([]);
  const [wrong, setWrong] = useState<{ rows: WrongRow[]; total: number }>({ rows: [], total: 0 });
  const [folds, setFolds] = useState<Record<string, boolean>>({});
  const [examInfo, setExamInfo] = useState<any>(null);
  const [summaryCoverage, setSummaryCoverage] = useState<{ topicsRead: number; topicsTotal: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [bump, setBump] = useState(0); // remounts the paged panels after a reset

  const [showReset, setShowReset] = useState(false);
  const [resetConfirm, setResetConfirm] = useState('');
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState('');

  const scrollRef = useRef<ScrollView>(null);
  // Where the folded sections start, and the mock exams within them.
  const foldsY = useRef(0);
  const mocksY = useRef(0);

  const fetchAll = useCallback(
    async (signal?: AbortSignal) => {
      if (!id) return;
      try {
        const [ua, streak, topics, wrongRes, exam, sum, prog] = await Promise.all([
          api.get(`/user-analysis/${id}`, { signal }),
          api.get(`/user-streaks/${id}`, { signal }),
          api.get(`/topic-analysis/user/${id}`, { signal }),
          // The latest mistakes say which topic to suggest next.
          api.get(`/wrong-questions/user/${id}`, { params: { limit: WRONG_SAMPLE }, signal }),
          api.get('/api/exam-date', { signal }),
          // These two are not worth failing the page over.
          api.get('/api/summaries', { signal }).catch(() => null),
          api.get(`/quiz-sessions/progress/${id}`, { signal }).catch(() => null),
        ]);
        setUserAnalysis(ua);
        setStreakData(streak);
        setTopicAnalysis(topics || []);
        setWrong({ rows: wrongRes?.wrongQuestions || [], total: wrongRes?.total ?? 0 });
        setExamInfo(exam?.exam || null);
        setProgress(prog || null);

        // page_count is only known for decks somebody has opened, so the
        // denominator fills in over time.
        const decks: any[] = sum?.summaries || [];
        setSummaryCoverage(
          decks.length
            ? {
                topicsRead: decks.reduce((n, s) => n + (s.progress?.max_page_reached || 0), 0),
                topicsTotal: decks.reduce((n, s) => n + (s.page_count || 0), 0),
              }
            : null
        );

        const latestId = ua?.latest_quiz?.id;
        setLastAttempts(latestId ? (await api.get(`/question-attempts/session/${latestId}`, { signal })) || [] : []);
        setLoadError(null);
      } catch (err) {
        if (isAborted(err)) return;
        setLoadError(t.loadError);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [id, t.loadError]
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchAll(controller.signal);
    return () => controller.abort();
    // fetchAll's identity changes with the language; a toggle must not refetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchAll();
    setBump((n) => n + 1);
  }, [fetchAll]);

  // Arriving from a finished mock exam: open that section and bring it into view.
  useEffect(() => {
    if (loading || params.focus !== 'mocks') return;
    setFolds((f) => ({ ...f, mocks: true }));
    const handle = setTimeout(() => scrollRef.current?.scrollTo({ y: Math.max(0, foldsY.current + mocksY.current - 8), animated: true }), 350);
    return () => clearTimeout(handle);
  }, [loading, params.focus]);

  const { worst } = useMemo(() => calculateBestWorstTopics(topicAnalysis), [topicAnalysis]);

  const overallAccuracy = useMemo(() => {
    const answered = userAnalysis?.total_questions_answered;
    const correct = userAnalysis?.total_correct_answers;
    return answered ? (Number(correct || 0) / Number(answered)) * 100 : null;
  }, [userAnalysis]);

  const specialtyRows: BreakdownRow[] = useMemo(
    () =>
      specialtiesOf(track).map((sp) => {
        const topic = topicAnalysis.find((r) => r.question_type === sp.key);
        const answered = Number(topic?.total_answered) || 0;
        const cov = progress?.typeBreakdown?.[sp.key] || { answered: 0, total: 0 };
        return {
          key: sp.key,
          label: pick(sp.label, lang),
          icon: sp.icon,
          accuracy: answered > 0 ? (Number(topic.total_correct) / answered) * 100 : null,
          covered: cov.answered,
          total: cov.total,
        };
      }),
    [track, topicAnalysis, progress, lang]
  );

  // Only sources that still have questions in this track's bank: retired
  // collections survive in old quiz sessions but would show a permanent 0%.
  const sourceRows: BreakdownRow[] = useMemo(() => {
    const bySource = new Map<string, any>((userAnalysis?.source_breakdown || []).map((s: any) => [s.source, s]));
    return (Object.entries(progress?.sourceBreakdown || {}) as [string, any][])
      .filter(([, cov]) => cov.total > 0)
      .map(([key, cov]) => {
        const acc = bySource.get(key);
        const answered = Number(acc?.total_questions) || 0;
        return {
          key,
          label: getSourceLabel(key, lang),
          icon: 'book-open',
          accuracy: answered > 0 ? (Number(acc.total_correct) / answered) * 100 : null,
          covered: cov.answered,
          total: cov.total,
        };
      });
  }, [userAnalysis, progress, lang]);

  const practise = useCallback(async (types: string) => {
    const mode = await readQuizMode();
    router.push({ pathname: '/quiz', params: { count: '10', types, source: QUIZ_SOURCE_SENTINEL, mode } });
  }, []);

  const handleReset = async () => {
    setResetting(true);
    setResetError('');
    try {
      await api.post(`/user-analysis/${id}/reset`);
      setShowReset(false);
      setResetConfirm('');
      setResetting(false);
      setLoading(true);
      await fetchAll();
      setBump((n) => n + 1);
    } catch (err) {
      setResetError(errorMessage(err, t.reset.failed));
      setResetting(false);
    }
  };

  const header = <AppBar />;

  if (loading) {
    return (
      <Screen header={header}>
        <Spinner fullScreen label={t.loading} />
      </Screen>
    );
  }
  if (loadError && !userAnalysis) {
    return (
      <Screen header={header}>
        <Card style={{ gap: 12, alignItems: 'center' }}>
          <T color={colors.textMedium} align="center">
            {loadError}
          </T>
          <Button label={t.retry} onPress={() => void handleRefresh()} />
        </Card>
      </Screen>
    );
  }

  const sc = t.scorecard;
  const hasAnswers = (userAnalysis?.total_questions_answered || 0) > 0;
  const coveragePct = progress?.totalQuestions > 0 ? (progress.answeredQuestions / progress.totalQuestions) * 100 : null;
  const examDays = examInfo && !examInfo.passed ? examInfo.daysRemaining : null;
  const examValue =
    examInfo == null ? sc.examNone : examInfo.passed ? sc.examPassed : examDays === 0 ? sc.examToday : `${fmt(examDays)} ${sc.day}`;
  const minutes = (seconds: number) => (seconds ? (seconds / 60).toFixed(1) : '0');
  const fold = (key: string) => ({ open: !!folds[key], onToggle: () => setFolds((f) => ({ ...f, [key]: !f[key] })) });
  const figure = (key: string, value: string, label: string, color?: string) => (
    <Card key={key} flat pad={10} style={{ minWidth: '44%', flexGrow: 1, alignItems: 'center' }}>
      <T weight="extrabold" size={key === 'accuracy' ? 30 : 20} ltr color={color} align="center">
        {value}
      </T>
      <T size={12} color={colors.textLight} align="center">
        {label}
      </T>
    </Card>
  );

  return (
    <Screen
      header={header}
      scrollRef={scrollRef}
      contentStyle={{ gap: 18 }}
    >
      <Row justify="space-between">
        <T weight="extrabold" size={22}>
          {t.title}
        </T>
        <Button
          label={refreshing ? t.actions.refreshing : t.actions.refresh}
          icon="refresh"
          variant="secondary"
          size="sm"
          full={false}
          disabled={refreshing}
          onPress={() => void handleRefresh()}
        />
      </Row>

      {!hasAnswers ? (
        <Card pad={18} style={{ gap: 8, alignItems: 'center' }}>
          <T weight="extrabold" size={18} align="center">
            {sc.emptyTitle}
          </T>
          <T color={colors.textMedium} align="center">
            {sc.emptyBody}
          </T>
          <Button label={sc.emptyCta} onPress={() => void practise('mix')} />
        </Card>
      ) : (
        <>
          <WhatNext track={track} wrong={wrong.rows} wrongCount={wrong.total} worst={worst} isSubscriber={isSubscriber} onPractise={(type) => void practise(type)} />

          <View accessibilityLabel={tr.numbers} style={{ gap: 8 }}>
            <Row wrap gap={8} align="stretch">
              {figure('accuracy', overallAccuracy == null ? '—' : `${overallAccuracy.toFixed(0)}%`, sc.accuracy, tones.color[accuracyTone(overallAccuracy)])}
              {coveragePct != null ? figure('coverage', `${coveragePct > 0 && coveragePct < 1 ? '<1' : coveragePct.toFixed(0)}%`, sc.coverage) : null}
              {figure('streak', fmt(streakData?.current_streak ?? 0) as string, sc.streak)}
              {figure('exam', examValue as string, sc.exam)}
            </Row>
            {summaryCoverage != null && summaryCoverage.topicsRead > 0 ? (
              <Row gap={8}>
                <Icon name="book-open" size={17} color={colors.textMedium} />
                <T size={13} color={colors.textMedium} style={{ flex: 1 }}>
                  {summaryCoverage.topicsTotal >= summaryCoverage.topicsRead
                    ? t.nextStep.summaryCoverage(summaryCoverage.topicsRead, summaryCoverage.topicsTotal)
                    : t.nextStep.summaryRead(summaryCoverage.topicsRead)}
                </T>
              </Row>
            ) : null}
          </View>
        </>
      )}

      <View style={{ gap: 8 }}>
        <View style={{ gap: 2 }}>
          <T weight="extrabold" size={18}>
            {t.sections.specialties}
          </T>
          <T size={12} color={colors.textLight}>
            {t.sections.specialtiesHint}
          </T>
        </View>
        <BreakdownTable rows={specialtyRows} onPractise={(row) => void practise(row.key)} />
      </View>

      <View style={{ gap: 8 }} onLayout={(e) => (foldsY.current = e.nativeEvent.layout.y)}>
        {sourceRows.length > 0 ? (
          <Fold title={t.sections.sources} {...fold('sources')}>
            <BreakdownTable rows={sourceRows} />
          </Fold>
        ) : null}

        <Fold title={t.sections.activity} {...fold('activity')}>
          {hasAnswers ? (
            <Row wrap gap={10}>
              {[
                { k: 'sessions', value: fmt(userAnalysis.total_quizzes ?? 0), label: t.activity.sessions },
                { k: 'answered', value: fmt(userAnalysis.total_questions_answered ?? 0), label: t.activity.answered },
                { k: 'time', value: `${minutes(userAnalysis.total_duration)} ${t.activity.minutes}`, label: t.activity.totalTime },
                { k: 'avg', value: `${minutes(userAnalysis.avg_duration)} ${t.activity.minutes}`, label: t.activity.avgSession },
                { k: 'longest', value: `${fmt(streakData?.longest_streak ?? 0)} ${t.activity.days}`, label: t.activity.longestStreak },
              ].map((f) => (
                <Card key={f.k} flat pad={10} style={{ minWidth: '30%', flexGrow: 1, alignItems: 'center' }}>
                  <T weight="extrabold" size={15} ltr align="center">
                    {f.value}
                  </T>
                  <T size={11} color={colors.textLight} align="center">
                    {f.label}
                  </T>
                </Card>
              ))}
            </Row>
          ) : null}
          {id ? <QuizHistory key={`h${bump}`} userId={id} /> : null}
        </Fold>

        <Fold title={t.sections.mockExams} {...fold('mocks')} onLayout={(e) => (mocksY.current = e.nativeEvent.layout.y)}>
          {id ? <FinalExams key={`f${bump}`} userId={id} /> : null}
        </Fold>

        <Fold title={t.sections.lastQuiz} {...fold('last')}>
          <LastQuizSummary latest={userAnalysis?.latest_quiz} onRefresh={() => void handleRefresh()} />
          {userAnalysis?.latest_quiz?.id ? <AttemptsList attempts={lastAttempts} /> : null}
        </Fold>
      </View>

      {loadError ? (
        <Row gap={8} justify="space-between" style={{ backgroundColor: colors.errorBg, borderRadius: radius.md, padding: 12 }}>
          <T size={13} color={colors.errorInk} style={{ flex: 1 }}>
            {loadError}
          </T>
          <TouchableOpacity onPress={() => void handleRefresh()} accessibilityLabel={t.retry} accessibilityRole="button">
            <Icon name="refresh" size={18} color={colors.errorInk} />
          </TouchableOpacity>
        </Row>
      ) : null}

      <View style={{ gap: 10 }}>
        <Button label={t.actions.reviewWrong} icon="book-open" variant="secondary" onPress={() => router.push('/(tabs)/review')} />
        <Button label={t.actions.newQuiz} onPress={() => router.replace('/(tabs)')} />
      </View>

      {/* Danger zone: irreversible, so it sits apart. Subscribers only, matching the server. */}
      {isSubscriber ? (
        <Card style={{ gap: 10, borderColor: colors.error }} flat>
          <T weight="bold" size={14} color={colors.errorInk}>
            {t.reset.zoneTitle}
          </T>
          <T size={13} color={colors.textMedium}>
            {t.reset.zoneBody}
          </T>
          <Button
            label={t.reset.zoneButton}
            icon="trash"
            variant="danger"
            size="sm"
            full={false}
            onPress={() => {
              setResetError('');
              setResetConfirm('');
              setShowReset(true);
            }}
          />
        </Card>
      ) : null}

      <Dialog visible={showReset} onClose={() => !resetting && setShowReset(false)}>
        <Row gap={8}>
          <Icon name="alert-triangle" size={19} color={colors.errorInk} />
          <T weight="bold" size={17} style={{ flex: 1 }}>
            {t.reset.modalTitle}
          </T>
        </Row>
        <T color={colors.textMedium}>{t.reset.lead}</T>
        {(t.reset.items as string[]).map((item) => (
          <Row key={item} gap={8} align="flex-start">
            <T color={colors.errorInk}>•</T>
            <T size={13} style={{ flex: 1 }}>
              {item}
            </T>
          </Row>
        ))}
        <Row gap={6} align="flex-start">
          <Icon name="check-circle" size={14} color={colors.successInk} />
          <T size={13} color={colors.successInk} style={{ flex: 1 }}>
            {t.reset.keep}
          </T>
        </Row>
        <Input
          label={`${t.reset.confirmLabelBefore} "${t.reset.confirmWord}" ${t.reset.confirmLabelAfter}`}
          value={resetConfirm}
          onChangeText={setResetConfirm}
          autoCapitalize="none"
          autoCorrect={false}
          editable={!resetting}
        />
        {resetError ? <T size={13} color={colors.errorInk}>{resetError}</T> : null}
        <Row gap={10}>
          <View style={{ flex: 1 }}>
            <Button label={t.reset.cancel} variant="secondary" onPress={() => setShowReset(false)} disabled={resetting} />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              label={resetting ? t.reset.deleting : t.reset.deleteAll}
              variant="danger"
              onPress={() => void handleReset()}
              loading={resetting}
              disabled={resetConfirm.trim() !== t.reset.confirmWord || resetting}
            />
          </View>
        </Row>
      </Dialog>
    </Screen>
  );
}
