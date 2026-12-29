/** The small pieces the home, study and watch screens share: the specialty tabs,
 * a video in a list and the "watch this next" card. They mirror the website's
 * SpecialtyTabs, VideoLine and VideoStage. */
import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useApp, useCopy, useLang } from '@/i18n';
import videoCopy from '@/i18n/copy/videoCopy.js';
import { useLayout } from '@/lib/layout';
import { useColors, radius, shadow } from '@/theme';
import { Button, Card, Icon, Row, T } from '@/ui';
import { VideoLesson, VideoLibrary, VideoSection, Video, VideoProgress, loadVideo } from './data';
import { clock, isDone, isLocked, seenShare, suggestIn } from './videoLogic';

export function PlayMark({ size = 18, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M7.5 4.6v14.8L19.5 12z" fill={color} />
    </Svg>
  );
}

export const openVideo = (id: string) => router.push({ pathname: '/videos/[id]', params: { id } });

export type TabItem = { id: string; icon: string; label: string; title: string; note?: string };

/** The specialties as a row of buttons; the open one is filled in. Two across on
 * a phone; a long list (dentistry has thirteen) swipes sideways. */
export function SpecialtyTabs({ items, value, onChange }: { items: TabItem[]; value?: string; onChange: (id: string) => void }) {
  const colors = useColors();
  const { size } = useLayout();
  const { isRTL } = useLang();
  const swipe = items.length > 6;
  const strip = useRef<ScrollView>(null);
  const placed = useRef('');

  const tabs = items.map((x) => {
    const on = x.id === value;
    return (
      <TouchableOpacity
        key={x.id}
        onPress={() => onChange(x.id)}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={x.title}
        activeOpacity={0.8}
        style={{
          ...(swipe ? { width: 112 } : size === 'compact' ? { flexBasis: '47%', flexGrow: 1 } : { flex: 1 }),
          alignItems: 'center',
          gap: 2,
          paddingHorizontal: 8,
          paddingVertical: 10,
          borderRadius: radius.lg,
          borderWidth: 1.5,
          borderColor: on ? colors.primary : colors.border,
          backgroundColor: on ? colors.primary : colors.surface,
        }}
      >
        <Icon name={x.icon} size={22} color={on ? colors.white : colors.primaryInk} />
        <T weight="extrabold" size={13} align="center" numberOfLines={2} color={on ? colors.white : colors.text}>
          {x.label}
        </T>
        {x.note ? (
          <T size={11} align="center" color={on ? colors.white : colors.textLight}>
            {x.note}
          </T>
        ) : null}
      </TouchableOpacity>
    );
  });

  if (swipe) {
    return (
      <ScrollView
        key={isRTL ? 'rtl' : 'ltr'}
        ref={strip}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, flexDirection: isRTL ? 'row-reverse' : 'row' }}
        // A ScrollView starts at its left end; Arabic starts at the right. Only when
        // the width or direction changes, so a swipe is never undone.
        onContentSizeChange={(w) => {
          const at = `${isRTL}:${w}`;
          if (isRTL && placed.current !== at) strip.current?.scrollToEnd({ animated: false });
          placed.current = at;
        }}
      >
        {tabs}
      </ScrollView>
    );
  }
  return (
    <Row wrap={size === 'compact'} gap={8} align="stretch" accessibilityRole="tablist">
      {tabs}
    </Row>
  );
}

/** One video in a list: a play button whose ring shows it was started, the title and its length. */
export function VideoLine({ video, progress, locked, current }: { video: Video; progress: VideoProgress; locked: boolean; current?: boolean }) {
  const colors = useColors();
  const t = useCopy(videoCopy);
  const done = isDone(progress, video);
  const seen = seenShare(progress, video);
  const ready = video.ready;

  const body = (
    <Row
      gap={10}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: radius.md,
        backgroundColor: current ? colors.infoBg : 'transparent',
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2.5,
          borderColor: done ? colors.success : seen > 0 ? colors.primary : colors.border,
        }}
      >
        {!ready ? (
          <T weight="bold" size={12} ltr color={colors.textLight}>
            {video.part}
          </T>
        ) : locked ? (
          <Icon name="lock" size={16} color={colors.textLight} />
        ) : done ? (
          <Icon name="check" size={18} color={colors.successInk} />
        ) : (
          <PlayMark size={16} color={colors.primaryInk} />
        )}
      </View>
      <View style={{ flex: 1 }}>
        <T ltr weight={current ? 'extrabold' : 'semibold'} size={14} color={ready ? colors.text : colors.textLight}>
          {video.short}
        </T>
        {video.sub && video.sub !== video.short ? (
          <T ltr size={12} color={colors.textLight} numberOfLines={2}>
            {video.sub}
          </T>
        ) : null}
      </View>
      <T size={12} ltr={ready} color={colors.textLight}>
        {ready ? clock(video.seconds) : t.soon}
      </T>
    </Row>
  );

  if (!ready) return body;
  return (
    <TouchableOpacity accessibilityRole="button" onPress={() => openVideo(video.id)} accessibilityState={{ selected: !!current }}>
      {body}
    </TouchableOpacity>
  );
}

/** In place of the videos when their list did not load: the questions still work without it. */
export function VideosFailed({ library }: { library: VideoLibrary }) {
  const colors = useColors();
  const t = useCopy(videoCopy);
  const app = useApp().videos;
  return (
    <Card style={{ gap: 10, alignItems: 'center' }}>
      <T color={colors.textMedium} align="center">
        {app.listError}
      </T>
      <Button label={t.again} icon="refresh" variant="secondary" loading={library.retrying} onPress={library.retry} />
    </Card>
  );
}

/** The video's own frame, if the server sends one. A dark tile with a play button otherwise. */
function usePoster(id?: string) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    let alive = true;
    setSrc('');
    if (id) {
      loadVideo(id)
        .then((d) => alive && setSrc(d.media?.poster || ''))
        .catch(() => {});
    }
    return () => {
      alive = false;
    };
  }, [id]);
  return src;
}

/** The video to watch next in one specialty, as a picture with a big play button. */
export function VideoStage({ section, label, progress, isSubscriber }: { section?: VideoSection; label: string; progress: VideoProgress; isSubscriber: boolean }) {
  const colors = useColors();
  const t = useCopy(videoCopy);
  const up = suggestIn(section, progress, isSubscriber) as { video: Video; lesson: VideoLesson } | null;
  const locked = !!up && isLocked(up.lesson, isSubscriber);
  // A locked video has no links to ask for.
  const poster = usePoster(up && !locked ? up.video.id : undefined);

  if (!up) {
    return (
      <View style={{ backgroundColor: colors.surfaceTint, borderRadius: radius.lg, padding: 16, gap: 4 }}>
        <T weight="bold" size={15}>
          {t.soonTitle(label)}
        </T>
        <T size={13} color={colors.textMedium}>
          {t.soonBody}
        </T>
      </View>
    );
  }

  const { video, lesson } = up;
  const seen = progress[video.id];
  const resuming = !locked && !isDone(progress, video) && (seen?.t ?? 0) > 5;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${locked ? t.videoLesson : resuming ? t.continueBtn : t.watchVideo}: ${video.short}`}
      activeOpacity={0.85}
      onPress={() => openVideo(video.id)}
      style={[{ backgroundColor: colors.deep, borderRadius: radius.lg, overflow: 'hidden' }, shadow.sm]}
    >
      <View style={{ aspectRatio: 16 / 9, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0b1220' }}>
        {poster ? <Image source={{ uri: poster }} style={{ position: 'absolute', width: '100%', height: '100%' }} resizeMode="cover" /> : null}
        <View style={{ position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(8,15,32,0.42)' }} />
        <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: colors.primary, borderWidth: 3, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
          {locked ? <Icon name="lock" size={28} color="#fff" /> : <PlayMark size={32} />}
        </View>
        <View style={{ position: 'absolute', bottom: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.75)', borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2 }}>
          <T ltr size={12} weight="bold" color="#fff">
            {clock(video.seconds)}
          </T>
        </View>
        {resuming ? (
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 5, backgroundColor: 'rgba(255,255,255,0.25)' }}>
            <View style={{ width: `${seenShare(progress, video)}%`, height: 5, backgroundColor: '#6b9bff' }} />
          </View>
        ) : null}
      </View>
      <View style={{ padding: 14, gap: 4 }}>
        <T ltr weight="extrabold" size={17} color="#fff">
          {video.short}
        </T>
        <Row gap={8} wrap>
          {lesson.title.toLowerCase() !== video.short.toLowerCase() ? (
            <T ltr size={12} color="#c7d2e8">
              {lesson.title}
            </T>
          ) : null}
          <T size={12} color="#c7d2e8">
            {t.partOf(video.part, lesson.videos.length)}
          </T>
          {resuming ? (
            <T size={12} color="#c7d2e8">
              {t.resume(clock(seen.t))}
            </T>
          ) : null}
        </Row>
      </View>
    </TouchableOpacity>
  );
}
