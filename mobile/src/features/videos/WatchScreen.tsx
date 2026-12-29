/** One video lesson: the player, its questions, recap, chapters and transcript,
 * then the other videos of the same lesson. A port of the website's WatchPage. */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, ScrollView, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams, useNavigation } from 'expo-router';
import { useApp, useCopy, useLang } from '@/i18n';
import videoCopy from '@/i18n/copy/videoCopy.js';
import { PLAY_BUILD } from '@/config';
import { ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { getTypeLabel } from '@/lib/labels';
import { getJson, setJson } from '@/lib/storage';
import { userTrack } from '@/lib/tracks';
import { useColors, radius } from '@/theme';
import { Button, Card, EmptyState, Icon, Row, Screen, ScreenHeader, Spinner, T, goBack } from '@/ui';
import { startTen } from '@/features/common/startQuiz';
import { AccountStatusButton } from '@/features/subscribe/AccountStatusButton';
import { VideoDetail, VideoLesson, VideoSection, freshLink, loadVideo, mayRefreshAlone, useVideoLibrary, useVideoProgress } from './data';
import { Player, PlayerCommands } from './Player';
import { CAPTION_STRIP, DEFAULT_PREFS, PlayerLabels, PlayerMessage, PlayerPrefs, playerHtml } from './playerHtml';
import { VideoLine } from './VideoBits';
import { VideoQuiz } from './VideoQuiz';
import { cueAt, parseVtt, shortCues } from './captions';
import { clock, isLocked, typeOfSection } from './videoLogic';

type Tab = 'quiz' | 'recap' | 'chapters' | 'script';
const PREFS_KEY = 'sqb.videos.player';
type Cue = { start: number; end: number; text: string };

export default function WatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // A new video starts from a clean screen.
  return <Watch key={String(id)} videoId={String(id)} />;
}

function Watch({ videoId }: { videoId: string }) {
  const colors = useColors();
  const t = useCopy(videoCopy);
  const app = useApp().videos;
  const navigation = useNavigation();
  const { lang, isRTL } = useLang();
  const { user } = useAuth();
  const { width, height } = useWindowDimensions();
  const isSubscriber = user?.accessAllowed !== false;
  const { status, sections, retry, retrying } = useVideoLibrary(userTrack(user));
  const { progress, save, loaded } = useVideoProgress();
  const [detail, setDetail] = useState<VideoDetail | null>(null);
  const [failed, setFailed] = useState<false | 'missing' | 'network'>(false);
  const [attempt, setAttempt] = useState(0);
  const [asking, setAsking] = useState(false);
  const [prefs, setPrefs] = useState<PlayerPrefs | null>(null);
  const [tab, setTab] = useState<Tab>('quiz');
  const [now, setNow] = useState(0);
  const [full, setFull] = useState(false);
  const player = useRef<PlayerCommands>(null);
  const scroll = useRef<ScrollView>(null);
  const tabsY = useRef(0);
  const resumeAt = useRef<number | null>(null);
  const link = useRef<string | null>(null); // replaces detail's link once that has died
  const linkAskedAt = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    loadVideo(videoId)
      .then((d) => {
        if (!alive) return;
        setDetail(d);
        setFailed(false);
      })
      .catch((err) => alive && setFailed(err instanceof ApiError && err.status === 404 ? 'missing' : 'network'))
      .finally(() => alive && setAsking(false));
    return () => {
      alive = false;
    };
  }, [videoId, attempt]);

  useEffect(() => {
    void getJson<Partial<PlayerPrefs>>(PREFS_KEY).then((saved) => setPrefs({ ...DEFAULT_PREFS, ...(saved || {}) }));
  }, []);

  // Back leaves full screen first; leaving the screen stops the sound.
  useEffect(() => {
    if (!full) return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      player.current?.exitFull();
      return true;
    });
    return () => sub.remove();
  }, [full]);
  useFocusEffect(useCallback(() => () => player.current?.pause(), []));

  const section = (sections as VideoSection[]).find((s) => s.videos.some((v) => v.id === videoId));
  const lesson: VideoLesson | undefined = section?.lessons.find((l) => l.videos.some((v) => v.id === videoId));
  const index = lesson ? lesson.videos.findIndex((v) => v.id === videoId) : -1;
  const next = lesson ? lesson.videos.slice(index + 1).find((v) => v.ready) : undefined;

  const cues = useMemo<Cue[]>(() => (detail?.captions ? (parseVtt(detail.captions) as Cue[]) : []), [detail?.captions]);

  // Read once: the player resumes there, then saving must not reload it.
  if (resumeAt.current === null && loaded) {
    const seen = progress[videoId];
    resumeAt.current = seen && !seen.done ? seen.t : 0;
  }

  const ready = !!detail?.ready && !!detail.media?.mp4 && !!prefs && resumeAt.current !== null && !!lesson;
  const html = useMemo(() => {
    if (!ready) return '';
    const labels: PlayerLabels = {
      play: t.playBtn,
      pause: t.pause,
      captions: t.captions,
      settings: t.settings,
      speed: t.speed,
      captionSize: t.captionSize,
      captionPlace: t.captionPlace,
      small: t.small,
      medium: t.medium,
      large: t.large,
      onVideo: t.onVideo,
      underVideo: t.underVideo,
      fullscreen: t.fullscreen,
      exitFullscreen: t.exitFullscreen,
      startOver: t.startOver,
      replay: t.replay,
      answer: t.answerBtn,
      next: t.next,
      error: t.playError,
      again: t.again,
      timeline: t.timeline,
      seconds: [10, 20, 30, 40, 50, 60].map((n) => t.seconds(n)),
    };
    return playerHtml({
      src: link.current ?? detail!.media.mp4!,
      poster: detail!.media.poster || '',
      cues: shortCues(cues) as Cue[],
      chapters: detail!.chapters,
      resumeAt: resumeAt.current!,
      hasQuiz: detail!.quiz.length > 0,
      hasNext: !!next,
      prefs: prefs!,
      rtl: isRTL,
      labels,
    });
    // Built once per video and language: a later change of prefs comes from the player itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, lang, detail]);

  const openQuiz = () => {
    setTab('quiz');
    scroll.current?.scrollTo({ y: Math.max(0, tabsY.current - 8), animated: true });
  };

  // The player page keeps its place and its full screen: only the link changes.
  const renewLink = async (asked: boolean) => {
    if (!asked && !mayRefreshAlone(linkAskedAt.current, Date.now())) {
      player.current?.fail();
      return;
    }
    linkAskedAt.current = Date.now();
    try {
      link.current = await freshLink(videoId);
      player.current?.reload(link.current);
    } catch {
      player.current?.fail();
    }
  };

  const onFull = (on: boolean) => {
    setFull(on);
    // The page cannot turn an Android phone (a WebView has no orientation lock),
    // the screen that holds it can. 'default' gives the choice back to the phone.
    navigation.setOptions({ orientation: on ? 'landscape' : 'default' });
  };

  const onMessage = (m: PlayerMessage) => {
    if (m.type === 'progress') {
      setNow(m.t);
      void save(videoId, m.t, m.d);
    } else if (m.type === 'prefs') {
      setPrefs(m.prefs);
      void setJson(PREFS_KEY, m.prefs);
    } else if (m.type === 'full') onFull(m.on);
    else if (m.type === 'error') void renewLink(m.asked);
    else if (m.type === 'quiz') openQuiz();
    else if (m.type === 'next' && next) router.replace({ pathname: '/videos/[id]', params: { id: next.id } });
  };

  const back = () => goBack(true);
  const locked = !!detail?.locked || (!!lesson && isLocked(lesson, isSubscriber));

  // Worth another try: the connection, not the video.
  if (failed === 'network' || status === 'error') {
    const again = () => {
      if (status === 'error') retry();
      if (failed) {
        setAsking(true);
        setAttempt((n) => n + 1);
      }
    };
    return (
      <Screen header={<ScreenHeader title={t.videoLesson} />}>
        <EmptyState icon="alert-triangle" tone="error" title={app.openError}>
          <Button label={t.again} icon="refresh" loading={asking || retrying} onPress={again} />
          <Button label={t.back} variant="secondary" onPress={back} />
        </EmptyState>
      </Screen>
    );
  }

  if (failed || (detail && !detail.ready) || status === 'off' || status === 'soon' || (status === 'ready' && !lesson)) {
    return (
      <Screen header={<ScreenHeader title={t.videoLesson} />}>
        <Card style={{ gap: 12, alignItems: 'center' }}>
          <T align="center" color={colors.textMedium}>
            {t.notFound}
          </T>
          <Button label={t.back} variant="secondary" onPress={back} />
        </Card>
      </Screen>
    );
  }

  if (!detail || !lesson || !section) {
    return (
      <Screen header={<ScreenHeader title={t.videoLesson} />}>
        <Spinner fullScreen label={t.loading} />
      </Screen>
    );
  }

  const video = lesson.videos[index];

  // The Play build offers nothing to buy: the video is simply not in this account.
  if (locked) {
    return (
      <Screen header={<ScreenHeader title={t.videoLesson} />}>
        <Card pad={20} style={{ gap: 12, alignItems: 'center' }}>
          <Icon name="lock" size={36} color={colors.warningInk} />
          <T ltr weight="extrabold" size={19} align="center">
            {video.short}
          </T>
          <T ltr color={colors.textMedium} align="center">
            {lesson.title}
          </T>
          {PLAY_BUILD ? <AccountStatusButton /> : <Button label={t.unlock} onPress={() => router.push('/subscribe')} />}
          <Button label={t.back} variant="ghost" onPress={back} />
        </Card>
      </Screen>
    );
  }

  const type = typeOfSection(section.id) as string;
  const specialty = getTypeLabel(type, lang);
  const current = [...detail.chapters].reverse().find((c) => now >= c.at);
  const spoken = now > 0 ? cueAt(cues, now) : -1;
  const videoWidth = Math.min(width, 760);
  // 16:9, plus the line under it when subtitles sit there; never taller than the screen allows.
  const stage = Math.min(Math.round((videoWidth * 9) / 16), Math.round(height * 0.6));
  const playerHeight = stage + (prefs?.captions && prefs.place === 'below' && cues.length ? CAPTION_STRIP : 0);

  const after = (
    <View style={{ gap: 8 }}>
      {next ? <Button label={t.next} onPress={() => router.replace({ pathname: '/videos/[id]', params: { id: next.id } })} /> : null}
      <Button label={t.practise(specialty)} icon="target" variant={next ? 'secondary' : 'primary'} onPress={() => void startTen({ types: type })} />
    </View>
  );

  const tabs: [Tab, string][] = [
    ['quiz', t.tabQuiz],
    ['recap', t.tabRecap],
    ['chapters', t.tabChapters],
    ['script', t.tabScript],
  ];

  const timeRow = (at: number, label: string, on: boolean) => (
    <TouchableOpacity key={at} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => player.current?.jump(at)}>
      <Row ltr gap={12} align="flex-start" style={{ paddingVertical: 10, paddingHorizontal: 8, borderRadius: radius.md, backgroundColor: on ? colors.infoBg : 'transparent' }}>
        <T ltr weight="bold" size={12} color={colors.primaryInk} style={{ minWidth: 36 }}>
          {clock(at)}
        </T>
        <T ltr size={14} style={{ flex: 1 }}>
          {label}
        </T>
      </Row>
    </TouchableOpacity>
  );

  return (
    <Screen header={<ScreenHeader title={specialty} />} scroll={false} padded={false} maxWidth={0}>
      <View style={{ alignSelf: 'center', width: '100%', maxWidth: 760 }}>
        {html ? (
          <Player ref={player} html={html} height={playerHeight} onMessage={onMessage} />
        ) : (
          <View style={{ height: playerHeight, backgroundColor: '#000', justifyContent: 'center' }}>
            <Spinner />
          </View>
        )}
      </View>
      <ScrollView ref={scroll} contentContainerStyle={{ padding: 16, gap: 14, alignSelf: 'center', width: '100%', maxWidth: 760, paddingBottom: 40 }}>
        <View style={{ gap: 2 }}>
          <T ltr weight="extrabold" size={19}>
            {video.short}
          </T>
          <Row gap={8} wrap>
            {lesson.title.toLowerCase() !== video.short.toLowerCase() ? (
              <T ltr size={13} color={colors.textMedium}>
                {lesson.title}
              </T>
            ) : null}
            <T size={13} color={colors.textLight}>
              {t.partOf(detail.part, lesson.videos.length)}
            </T>
          </Row>
        </View>

        <Card pad={12} style={{ gap: 12 }} onLayout={(e) => (tabsY.current = e.nativeEvent.layout.y)}>
          <Row gap={4} accessibilityRole="tablist">
            {tabs.map(([key, label]) => {
              const on = tab === key;
              return (
                <TouchableOpacity
                  key={key}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: on }}
                  onPress={() => setTab(key)}
                  style={{ flex: 1, paddingVertical: 8, borderBottomWidth: 3, borderBottomColor: on ? colors.primary : 'transparent' }}
                >
                  <T align="center" weight="bold" size={13} color={on ? colors.primaryInk : colors.textMedium} numberOfLines={1}>
                    {label}
                  </T>
                </TouchableOpacity>
              );
            })}
          </Row>

          {/* Kept on the page while another tab is open, so answers are not lost. */}
          <View style={{ display: tab === 'quiz' ? 'flex' : 'none' }}>
            <VideoQuiz quiz={detail.quiz} after={after} />
          </View>

          {tab === 'recap' ? (
            <View style={{ gap: 14 }}>
              {detail.clues.length ? (
                <View style={{ gap: 8 }}>
                  <T weight="extrabold" size={15}>
                    {t.clueHead}
                  </T>
                  {detail.clues.map((c) => (
                    <View key={c.clue} style={{ gap: 2 }}>
                      <T ltr weight="bold" size={14} color={colors.markInk} style={{ alignSelf: 'flex-start', backgroundColor: colors.mark, paddingHorizontal: 6, borderRadius: 4 }}>
                        {c.clue}
                      </T>
                      <T ltr size={14} color={colors.textMedium}>
                        {c.answer}
                      </T>
                    </View>
                  ))}
                </View>
              ) : null}
              {detail.traps.length ? (
                <View style={{ gap: 8 }}>
                  <T weight="extrabold" size={15}>
                    {t.trapsHead}
                  </T>
                  {detail.traps.map((x) => (
                    <View key={x.wrong} style={{ gap: 4 }}>
                      <Row ltr gap={8} align="flex-start">
                        <Icon name="x" size={16} color={colors.errorInk} />
                        <T ltr size={14} style={{ flex: 1 }}>
                          {x.wrong}
                        </T>
                      </Row>
                      <Row ltr gap={8} align="flex-start">
                        <Icon name="check" size={16} color={colors.successInk} />
                        <T ltr size={14} weight="semibold" style={{ flex: 1 }}>
                          {x.right}
                        </T>
                      </Row>
                    </View>
                  ))}
                </View>
              ) : null}
              {!detail.clues.length && !detail.traps.length ? <T color={colors.textMedium}>{t.empty}</T> : null}
            </View>
          ) : null}

          {tab === 'chapters' ? (
            detail.chapters.length ? (
              <View>{detail.chapters.map((c) => timeRow(c.at, c.label, current?.at === c.at))}</View>
            ) : (
              <T color={colors.textMedium}>{t.empty}</T>
            )
          ) : null}

          {tab === 'script' ? (
            cues.length ? (
              <View>{cues.map((c, i) => timeRow(c.start, c.text, i === spoken))}</View>
            ) : (
              <T color={colors.textMedium}>{t.empty}</T>
            )
          ) : null}
        </Card>

        <Card pad={8} style={{ gap: 2 }}>
          <T weight="extrabold" size={15} style={{ paddingHorizontal: 10, paddingVertical: 6 }}>
            {t.inLesson}
          </T>
          {lesson.videos.map((v) => (
            <VideoLine key={v.id} video={v} progress={progress} current={v.id === videoId} locked={isLocked(lesson, isSubscriber)} />
          ))}
        </Card>

        <Button label={t.readSummary} icon="book-open" variant="secondary" onPress={() => router.push({ pathname: '/summaries/[slug]', params: { slug: lesson.id } })} />
        <Button label={t.report} icon="flag" variant="ghost" onPress={() => router.push('/contact')} />
      </ScrollView>
    </Screen>
  );
}
