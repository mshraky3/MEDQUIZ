/**
 * The post-login home, laid out as the website's (components/quizs/QUIZS.jsx):
 * the question bank first (recalls, quick quiz, custom, wrong answers), then
 * study by specialty, its questions beside its next video, then the study page.
 * Every request runs through allSettled, so a stats failure never stops anyone
 * starting a quiz.
 */
import React, { useCallback, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { formatNumber, useCopy, useLang } from '@/i18n';
import quizCopy from '@/i18n/copy/quiz.js';
import studyCopy from '@/i18n/copy/studyCopy.js';
import videoCopy from '@/i18n/copy/videoCopy.js';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { getTypeLabel } from '@/lib/labels';
import { useLayout } from '@/lib/layout';
import { examLabel, normalizeTrack, specialtiesOf, trackLabel, userTrack } from '@/lib/tracks';
import { useColors, radius } from '@/theme';
import { Button, Card, Chevron, Icon, Notice, ProgressBar, Row, T } from '@/ui';
import { BrandSurface } from '@/ui/Brand';
import { BankBox, ContentStatus } from '@/features/common/BankBox';
import { clampPct } from '@/features/common/bankProgress';
import { startTen } from '@/features/common/startQuiz';
import { TabScreen } from '@/features/common/TabScreen';
import { ResumeCard } from './ResumeCard';
import { useVideoLibrary, useVideoProgress } from '@/features/videos/data';
import { SpecialtyTabs, VideoStage, VideosFailed } from '@/features/videos/VideoBits';
import { VIDEO_SECTION, isDone, nextUp, typeOfSection } from '@/features/videos/videoLogic';

// Below this many answers an accuracy figure is noise: shown, but never
// nominated as the weakest specialty.
const MIN_ACCURACY_SAMPLE = 10;

type Stats = { total_quizzes: number; total_questions_answered: number; avg_accuracy: number };
type TopicRow = { question_type: string; total_answered: number | string; accuracy: number | string };

export default function HubScreen() {
  const colors = useColors();
  const { user, updateUser } = useAuth();
  const t = useCopy(quizCopy).hub;
  const ts = useCopy(studyCopy);
  const tv = useCopy(videoCopy);
  const { lang } = useLang();
  const id = user?.id;
  const myTrack = userTrack(user);
  const specialties = specialtiesOf(myTrack);
  const fmt = (n: number) => formatNumber(n, lang);
  // Tablet: the bank in one column, the specialties beside it.
  const { columns } = useLayout();
  const twoCol = columns(360, 2) > 1;

  const library = useVideoLibrary(myTrack);
  const { progress } = useVideoProgress();
  const [stats, setStats] = useState<Stats | null>(null);
  const [topics, setTopics] = useState<TopicRow[]>([]);
  const [wrongCount, setWrongCount] = useState<number | null>(null);
  const [content, setContent] = useState<ContentStatus | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [refreshing, setRefreshing] = useState(false);
  // The specialty the student opened; until then the page picks one.
  const [picked, setPicked] = useState<string | null>(null);
  const loadedOnce = useRef(false);

  const load = useCallback(async () => {
    if (!id) {
      setState('error');
      return;
    }
    if (!loadedOnce.current) setState('loading');
    const [analysisRes, topicRes, contentRes, wrongRes] = await Promise.allSettled([
      api.get(`/user-analysis/${id}`),
      api.get(`/topic-analysis/user/${id}`),
      api.get<ContentStatus>('/api/track-content-status'),
      // limit=1: this only wants the total the endpoint reports.
      api.get(`/wrong-questions/user/${id}`, { params: { limit: 1 } }),
    ]);
    if (contentRes.status === 'fulfilled') {
      setContent(contentRes.value);
      // The server is the authority on which track this account is on: an admin
      // can move an account at any time, and the stored session would otherwise
      // keep labelling the UI with the old track.
      const serverTrack = contentRes.value.track;
      if (serverTrack && normalizeTrack(user?.track) !== serverTrack) updateUser({ track: serverTrack });
    }
    if (analysisRes.status === 'fulfilled') {
      const d = analysisRes.value;
      setStats({
        total_quizzes: d.total_quizzes || 0,
        total_questions_answered: d.total_questions_answered || 0,
        avg_accuracy: d.avg_accuracy || 0,
      });
    }
    if (topicRes.status === 'fulfilled' && Array.isArray(topicRes.value)) setTopics(topicRes.value);
    if (wrongRes.status === 'fulfilled') setWrongCount(wrongRes.value?.total ?? null);
    setState(analysisRes.status === 'fulfilled' ? 'ready' : 'error');
    loadedOnce.current = true;
  }, [id, user?.track, updateUser]);

  // Reload whenever the tab is focused, so a finished quiz shows up straight away.
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  // When the stats and the videos both failed, one button asks for both.
  const reload = () => {
    if (library.status === 'error') library.retry();
    return load();
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  };

  // Usernames are often full email addresses: greet with the local part.
  const firstName = user?.username ? String(user.username).split('@')[0].split(/[ _.]/).filter(Boolean)[0] || '' : '';
  const hasHistory = !!stats && stats.total_quizzes > 0;
  const loading = state === 'loading';

  const rows = specialties.map(({ key, icon }) => {
    const hit = topics.find((x) => x.question_type === key);
    const answered = hit ? parseInt(String(hit.total_answered), 10) || 0 : 0;
    const accuracy = hit ? Math.round(parseFloat(String(hit.accuracy)) || 0) : 0;
    const total = content?.questionsByType?.[key] || 0;
    return {
      key,
      icon,
      label: getTypeLabel(key, lang),
      answered,
      accuracy,
      available: !content || total > 0,
      total,
      // How much of the specialty is finished: distinct questions, counted by the server.
      done: clampPct(content?.progressByType?.[key]),
      solidSample: answered >= MIN_ACCURACY_SAMPLE,
    };
  });
  const bankEmpty = content ? !content.hasQuestions : false;
  const summariesEmpty = content ? !content.hasSummaries : false;

  // Accuracy only nominates a weakest specialty once at least two carry a real
  // sample; otherwise the least-covered one is suggested, which is always true.
  const rated = rows.filter((r) => r.solidSample);
  const weakestKey = rated.length >= 2 ? rated.reduce((a, b) => (a.accuracy <= b.accuracy ? a : b)).key : null;
  const startable = rows.filter((r) => r.available && r.total > 0);
  const leastCoveredKey = !weakestKey && startable.length > 0 ? startable.reduce((a, b) => (a.done <= b.done ? a : b)).key : null;
  const suggestKey = weakestKey || leastCoveredKey;

  // Percentages wait for the server's numbers rather than flashing 0%.
  const doneNote = (pct: number) => (content ? t.doneShort(fmt(pct)) : ' ');

  const hasVideos = library.status === 'ready';
  const isSubscriber = user?.accessAllowed !== false;
  const sectionOf = VIDEO_SECTION as Record<string, string>;
  const upNext = hasVideos ? nextUp(library.sections, progress, isSubscriber) : null;
  const withVideos = upNext?.section || library.sections.find((x) => x.videos.some((v) => v.ready));
  const openKey = picked || (withVideos && typeOfSection(withVideos.id)) || suggestKey || rows[0]?.key;
  const open = rows.find((r) => r.key === openKey) || rows[0];
  const films = open ? library.sections.find((s) => s.id === sectionOf[open.key]) : undefined;
  const anyReady = films ? films.videos.some((v) => v.ready) : false;
  const watched = films ? films.videos.filter((v) => isDone(progress, v)).length : 0;
  const shortNames = tv.shortNames as Record<string, string>;

  const header = (
    <Row justify="space-between" gap={12}>
      <View style={{ flex: 1, gap: 2 }}>
        <T weight="extrabold" size={22}>
          {firstName ? (
            <>
              {t.greetingNamePrefix}
              {firstName}
              {t.greetingNameSuffix}
            </>
          ) : (
            t.greeting
          )}
        </T>
        {loading || hasHistory ? (
          <T size={13} color={colors.textMedium}>
            {hasHistory ? t.homeStat(fmt(stats!.total_questions_answered), fmt(Math.round(stats!.avg_accuracy))) : ' '}
          </T>
        ) : null}
      </View>
      <Button label={t.analyticsShort} icon="bar-chart" variant="secondary" size="sm" full={false} onPress={() => router.push('/(tabs)/analysis')} />
    </Row>
  );

  const bank = <BankBox content={content} wrongCount={wrongCount} track={myTrack} />;

  const practice = open ? (
    <Card flat pad={14} style={{ gap: 10 }}>
      <T weight="extrabold" size={16}>
        {t.specialtyQuestions(open.label)}
      </T>
      {!open.available ? (
        <T size={13} color={colors.textMedium}>
          {t.unavailable}
        </T>
      ) : (
        <Row justify="space-between" gap={10} wrap>
          <T weight="bold" size={13}>
            {doneNote(open.done)}
          </T>
          {open.answered > 0 ? (
            <T size={13} color={colors.textMedium}>
              {t.rightShort(fmt(open.accuracy))}
            </T>
          ) : null}
        </Row>
      )}
      <ProgressBar pct={open.done} />
      {!loading && open.key === suggestKey ? (
        <T size={12} color={colors.primaryInk} weight="semibold">
          {open.key === weakestKey ? t.weakestNote : t.leastNote}
        </T>
      ) : null}
      <Button label={t.startTen} disabled={!open.available || bankEmpty} onPress={() => void startTen({ types: open.key })} />
    </Card>
  ) : null;

  const study = (
    <View style={{ gap: 12 }}>
      <T weight="extrabold" size={18}>
        {t.specialtyTitle}
      </T>
      {library.status === 'soon' ? (
        // No videos on this track yet, and up to 13 specialties: a plain list, one tap to start.
        <View style={{ gap: 8 }}>
          {[...rows]
            .sort((a, b) => Number(b.key === suggestKey) - Number(a.key === suggestKey))
            .map((r) => (
              <TouchableOpacity key={r.key} accessibilityRole="button" disabled={!r.available || bankEmpty} onPress={() => void startTen({ types: r.key })}>
                <Row
                  gap={12}
                  style={{
                    padding: 12,
                    borderRadius: radius.lg,
                    borderWidth: r.key === suggestKey ? 2 : 1,
                    borderColor: r.key === suggestKey ? colors.primary : colors.border,
                    backgroundColor: colors.surface,
                    opacity: !r.available || bankEmpty ? 0.5 : 1,
                  }}
                >
                  <Icon name={r.icon} size={22} color={colors.primaryInk} />
                  <View style={{ flex: 1 }}>
                    <T weight="bold" size={15}>
                      {r.key === suggestKey ? t.practiseName(r.label) : r.label}
                    </T>
                    <T size={12} color={colors.textMedium}>
                      {!r.available ? t.unavailable : `${doneNote(r.done)}${r.answered > 0 ? ` · ${t.rightShort(fmt(r.accuracy))}` : ''}`}
                    </T>
                  </View>
                  <Chevron />
                </Row>
              </TouchableOpacity>
            ))}
          <T size={13} color={colors.textMedium}>
            <T size={13} weight="bold">
              {tv.comingTitle}.
            </T>{' '}
            {tv.comingBody}
          </T>
        </View>
      ) : (
        <>
          <SpecialtyTabs
            value={open?.key}
            onChange={setPicked}
            items={rows.map((r) => ({
              id: r.key,
              icon: r.icon,
              label: (hasVideos && shortNames[sectionOf[r.key]]) || r.label,
              title: r.label,
              note: content ? doneNote(r.done) : '',
            }))}
          />
          {open && hasVideos ? (
            <>
              <VideoStage key={open.key} section={films} label={open.label} progress={progress} isSubscriber={isSubscriber} />
              {films ? (
                <TouchableOpacity accessibilityRole="button" onPress={() => router.push({ pathname: '/(tabs)/summaries', params: { s: films.id } })}>
                  <Row gap={10} style={{ paddingVertical: 8 }}>
                    <T weight="bold" size={14} color={colors.primaryInk} style={{ flex: 1 }}>
                      {anyReady ? tv.allOf(fmt(films.videos.length), shortNames[films.id]) : tv.seeComing}
                    </T>
                    {anyReady ? (
                      <T size={12} color={colors.textMedium}>
                        {tv.seenShort(fmt(watched))}
                      </T>
                    ) : null}
                    <Chevron />
                  </Row>
                </TouchableOpacity>
              ) : null}
            </>
          ) : null}
          {library.status === 'error' && state !== 'error' ? <VideosFailed library={library} /> : null}
          {practice}
        </>
      )}
    </View>
  );

  const studyBanner = (
    <TouchableOpacity accessibilityRole="button" activeOpacity={0.85} onPress={() => router.push('/(tabs)/summaries')}>
      <BrandSurface pad={18}>
        <Row gap={14}>
          <Icon name="book-open" size={26} color={colors.white} />
          <View style={{ flex: 1 }}>
            <T weight="extrabold" size={20} color={colors.white}>
              {ts.title}
            </T>
            <T size={13} color={colors.brandInk}>
              {hasVideos || library.status === 'error' ? ts.sub : ts.subNoVideo}
            </T>
          </View>
          <Chevron size={22} color={colors.white} />
        </Row>
      </BrandSurface>
    </TouchableOpacity>
  );

  return (
    <TabScreen onRefresh={onRefresh} refreshing={refreshing} width="wide">
      {header}

      {/* A quiz left half-way comes before anything new. */}
      <ResumeCard key={`resume-${id}`} userId={id} />

      {bankEmpty || summariesEmpty ? (
        <Notice kind="info">
          <T weight="bold" size={14} color={colors.primaryInk}>
            {bankEmpty && summariesEmpty ? t.noticeBoth(trackLabel(myTrack, lang)) : bankEmpty ? t.noticeBank(trackLabel(myTrack, lang)) : t.noticeSummaries(trackLabel(myTrack, lang))}
          </T>
          <T size={13} color={colors.primaryInk}>
            {t.noticeBody(examLabel(myTrack, lang))}
            {!bankEmpty && t.noticeQuestionsReady}
            {!summariesEmpty && t.noticeSummariesReady}
            {bankEmpty && summariesEmpty && t.noticeWillEmail}
          </T>
        </Notice>
      ) : null}

      {state === 'error' ? (
        <Card style={{ gap: 10, alignItems: 'center' }}>
          <T color={colors.textMedium} align="center">
            {t.loadError}
          </T>
          <Button label={t.retry} icon="refresh" variant="secondary" full={false} onPress={() => void reload()} />
        </Card>
      ) : null}

      {twoCol ? (
        <Row gap={18} align="flex-start">
          <View style={{ flex: 1, gap: 16 }}>
            {bank}
            {studyBanner}
          </View>
          <View style={{ flex: 1, gap: 16 }}>{study}</View>
        </Row>
      ) : (
        <>
          {bank}
          {study}
          {studyBanner}
        </>
      )}
    </TabScreen>
  );
}
