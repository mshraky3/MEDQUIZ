/**
 * Every way to start questions, in one box: the newest recalls, a quick quiz, a
 * custom one, the wrong answers, the other collections. On the home and, in its
 * compact form, on the study page. A port of the website's BankBox.
 */
import React, { useState } from 'react';
import { Linking, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { formatNumber, useCopy, useLang } from '@/i18n';
import quizCopy from '@/i18n/copy/quiz.js';
import studyCopy from '@/i18n/copy/studyCopy.js';
import { getSourceLabel } from '@/lib/labels';
import { featuredSourceFor } from '@/lib/tracks';
import { useColors, radius } from '@/theme';
import { Chevron, Icon, ProgressBar, Row, T } from '@/ui';
import { bankPct, clampPct } from './bankProgress';
import { startTen } from './startQuiz';
import { telegramUrl, trackExamName } from './telegramChannels';

export type SourceInfo = { key: string; total?: number; completedPct?: number };
export type ContentStatus = {
  hasQuestions?: boolean;
  hasSummaries?: boolean;
  track?: string;
  totalQuestions?: number;
  questionsByType?: Record<string, number>;
  selectableSources?: SourceInfo[];
  progressByType?: Record<string, number>;
};

export function BankBox({ content, wrongCount, track, compact = false }: { content: ContentStatus | null; wrongCount: number | null; track: string; compact?: boolean }) {
  const colors = useColors();
  const t = useCopy(quizCopy).hub;
  const ts = useCopy(studyCopy);
  const { lang } = useLang();
  const [showMore, setShowMore] = useState(false);
  const fmt = (n: number) => formatNumber(n, lang);

  const bankEmpty = content ? !content.hasQuestions : false;
  // The collections this track can practise from, straight from the server.
  const sources = Array.isArray(content?.selectableSources) ? content!.selectableSources! : [];
  const featured = bankEmpty ? null : sources.find((x) => x.key === featuredSourceFor(track)) || null;
  const others = bankEmpty || sources.length < 2 ? [] : sources.filter((x) => x !== featured);
  // "December 2026 Recalls (1–20 Dec)": the dates go on the second line.
  const [recallName, recallDates] = featured ? getSourceLabel(featured.key, lang).replace(/\)$/, '').split(' (') : [];
  // Percentages wait for the server's numbers rather than flashing 0%.
  const doneNote = (pct: number) => (content ? t.doneShort(fmt(pct)) : ' ');
  const wrongNote = wrongCount == null ? ' ' : wrongCount > 0 ? t.wrongWaiting(fmt(wrongCount)) : t.wrongNone;

  const tile = (key: string, icon: string, title: string, note: string, onPress: () => void, disabled = false) => (
    <TouchableOpacity
      key={key}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${note}`}
      disabled={disabled}
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        flex: 1,
        flexBasis: 0,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        minHeight: 78,
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderRadius: radius.md,
        borderWidth: 1.5,
        borderColor: colors.border,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Icon name={icon} size={22} color={colors.primaryInk} />
      <T weight="bold" size={13} align="center">
        {title}
      </T>
      {compact ? null : (
        <T size={11} align="center" color={colors.textLight} numberOfLines={2}>
          {note}
        </T>
      )}
    </TouchableOpacity>
  );

  const quickTile = (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={bankEmpty}
      onPress={() => void startTen()}
      activeOpacity={0.85}
      style={{ borderRadius: radius.md, backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 12, minHeight: 72, justifyContent: 'center', opacity: bankEmpty ? 0.5 : 1 }}
    >
      <Row gap={12}>
        <Icon name="zap" size={26} color={colors.white} />
        <View style={{ flex: 1 }}>
          <T weight="extrabold" size={18} color={colors.white}>
            {t.quickShort}
          </T>
          <T size={12} color={colors.white}>
            {bankEmpty ? t.unavailable : t.quickStartHint}
          </T>
        </View>
        <Chevron size={20} color={colors.white} />
      </Row>
    </TouchableOpacity>
  );
  const custom = tile('custom', 'settings', t.customShort, t.customHint, () => router.push('/launcher'), bankEmpty);
  const wrong = tile('wrong', 'x-circle', t.wrongShort, wrongNote, () => router.push('/(tabs)/review'));

  const sourceRow = (s: SourceInfo) => {
    const pct = clampPct(s.completedPct);
    return (
      <TouchableOpacity
        key={s.key}
        accessibilityRole="button"
        onPress={() => void startTen({ source: s.key })}
        style={{ borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 12, paddingVertical: 10, gap: 8 }}
      >
        <Row gap={10} justify="space-between">
          <T weight="semibold" size={14} style={{ flex: 1 }}>
            {getSourceLabel(s.key, lang)}
          </T>
          <T size={12} color={colors.textMedium}>
            {doneNote(pct)}
          </T>
        </Row>
        <ProgressBar pct={pct} height={6} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ borderWidth: 2, borderColor: colors.primary, borderRadius: radius.lg + 4, backgroundColor: colors.surface, padding: 14, gap: 10 }}>
      <Row justify="space-between" gap={10} wrap>
        <T weight="extrabold" size={18}>
          {t.bankTitle}
        </T>
        {content && !bankEmpty ? (
          <T weight="semibold" size={13} color={colors.textMedium}>
            {t.bankDone(fmt(bankPct(content)))}
          </T>
        ) : null}
      </Row>

      {/* The newest recalls: the exam's own words, so marker yellow. */}
      {featured ? (
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => void startTen({ source: featured.key })}
          activeOpacity={0.85}
          style={{ backgroundColor: colors.mark, borderRadius: radius.md, padding: 14, gap: 8 }}
        >
          <Row gap={10} justify="space-between">
            <View style={{ flex: 1, gap: 2 }}>
              <T weight="extrabold" size={17} color={colors.markInk}>
                {recallName}
              </T>
              <Row gap={10} wrap>
                <T weight="extrabold" size={13} color={colors.markInk}>
                  {doneNote(clampPct(featured.completedPct))}
                </T>
                {recallDates ? (
                  <T weight="semibold" size={13} color={colors.markInk}>
                    {recallDates}
                  </T>
                ) : null}
              </Row>
            </View>
            <Row gap={4} style={{ backgroundColor: colors.markInk, borderRadius: radius.md, paddingHorizontal: 14, minHeight: 44 }}>
              <T weight="extrabold" size={14} color={colors.white}>
                {t.recallStart}
              </T>
              <Chevron size={16} color={colors.white} />
            </Row>
          </Row>
          <ProgressBar pct={clampPct(featured.completedPct)} height={6} color={colors.markInk} track="rgba(35,27,0,0.2)" />
        </TouchableOpacity>
      ) : null}

      {compact ? (
        <Row gap={8} align="stretch">
          {tile('quick', 'zap', t.quickShort, t.quickStartHint, () => void startTen(), bankEmpty)}
          {custom}
          {wrong}
        </Row>
      ) : (
        <>
          {quickTile}
          <Row gap={10} align="stretch">
            {custom}
            {wrong}
          </Row>
        </>
      )}

      {/* Every other collection, with how much of it is finished. One tap starts ten from it. */}
      {others.length ? (
        compact ? (
          <View style={{ gap: 8 }}>
            <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: showMore }} onPress={() => setShowMore((v) => !v)} style={{ paddingVertical: 8 }}>
              <Row gap={6}>
                <T weight="bold" size={14} color={colors.primaryInk}>
                  {ts.more} ({fmt(others.length)})
                </T>
                <Icon name={showMore ? 'chevron-up' : 'chevron-down'} size={18} color={colors.primaryInk} />
              </Row>
            </TouchableOpacity>
            {showMore ? others.map(sourceRow) : null}
          </View>
        ) : (
          <View style={{ gap: 8, marginTop: 6 }}>
            <T weight="bold" size={13} color={colors.textMedium}>
              {t.otherCollections}
            </T>
            {others.map(sourceRow)}
          </View>
        )
      ) : null}

      {trackExamName(track) ? (
        <TouchableOpacity accessibilityRole="link" onPress={() => Linking.openURL(telegramUrl(track)).catch(() => {})}>
          <Row gap={12} style={{ borderRadius: radius.md, backgroundColor: colors.surfaceTint, padding: 12 }}>
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#229ED9', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="send" size={17} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <T weight="bold" size={14}>
                {ts.telegram} ({trackExamName(track)})
              </T>
              <T size={12} color={colors.textMedium}>
                {ts.telegramSub}
              </T>
            </View>
            <Chevron />
          </Row>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
