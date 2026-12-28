import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { formatNumber, useCopy, useLang } from '@/i18n';
import landingCopy from '@/i18n/copy/landing.js';
import { api } from '@/lib/api';
import { DENTAL, MEDICAL, NURSING, PUBLIC_HEALTH, RADIOLOGY, TRACKS, TrackKey, pick } from '@/lib/tracks';
import { useColors, radius } from '@/theme';
import { useLayout } from '@/lib/layout';
import { Button, Card, Columns, Icon, Row, Screen, T } from '@/ui';
import { LanguageToggle } from '@/features/common/LanguageToggle';
import { SiteFooter } from '@/features/common/SiteFooter';
import { PLAY_BUILD } from '@/config';
import { BrandBook, BrandSurface, Wordmark } from '@/ui/Brand';
import { VIDEO_COUNTS } from './videoCounts';

/**
 * The worked example inside the explanations section: a shortened but faithful
 * copy of a real entry from the bank. It is NOT translated: explanations are
 * study content and render in English in both UI languages.
 */
const EXPLANATION_SAMPLE = {
  stem: 'Primary dysmenorrhea — why is this the answer?',
  blocks: [
    {
      label: 'Core Concept:',
      lines: ['Excess endometrial prostaglandin (PGF2α) drives uterine hypercontractility and ischaemia, with no underlying pelvic pathology.'],
    },
    {
      label: 'Clinical Presentation:',
      lines: ['Crampy suprapubic pain starting with the flow, settling within 48–72 hours.', 'Regular cycles, onset within a few years of menarche.'],
    },
    {
      label: 'Diagnosis:',
      lines: [
        'Clinical, from the history and a normal examination.',
        'A normal pelvic ultrasound supports the diagnosis rather than making it — it is what separates this from endometriosis and adenomyosis.',
      ],
    },
    {
      label: 'Management:',
      lines: ['NSAIDs started at or just before the onset of flow, plus local heat.', 'Combined hormonal contraception when ongoing suppression is needed.'],
    },
  ],
};

type LiveStats = { questionsTotal: number; summaryDecks?: number };

const EXAMS: TrackKey[] = [MEDICAL, NURSING, DENTAL, PUBLIC_HEALTH, RADIOLOGY];

function SectionHead({ pill, title, body }: { pill?: string; title: string; body?: string }) {
  const colors = useColors();
  return (
    <View style={{ gap: 6 }}>
      {pill ? (
        <View style={{ alignSelf: 'flex-start', backgroundColor: colors.infoBg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
          <T weight="bold" size={12} color={colors.primaryInk}>
            {pill}
          </T>
        </View>
      ) : null}
      <T weight="extrabold" size={21} style={{ lineHeight: 32 }}>
        {title}
      </T>
      {body ? <T color={colors.textMedium}>{body}</T> : null}
    </View>
  );
}

/** The signed-out front door: what SQB is, what it costs, and how to start. */
export default function WelcomeScreen() {
  const colors = useColors();
  const t = useCopy(landingCopy);
  const { lang } = useLang();
  const { isTablet, size, columns } = useLayout();
  // Phone: one column, full-width buttons (unchanged). Tablet: hero beside its facts card,
  // track and feature cards in columns, buttons as compact pills in a row.
  const split = size === 'expanded';
  const trackCols = columns(340, 2);
  const compareCols = columns(300, 3);
  // Three short points do not fit two columns without an orphan: stack them instead.
  const pointCols = split ? 1 : columns(330, 2) === 2 && t.explain.points.length % 2 === 1 ? 1 : columns(330, 2);
  const stepCols = columns(230, 3);
  const [stats, setStats] = useState<LiveStats | null>(null);

  // Bank size and deck count, counted from the database on request. Failure is
  // silent: the static trust list carries the page, and a broken number would
  // undo exactly the credibility this line is meant to build.
  useEffect(() => {
    const controller = new AbortController();
    api
      .get('/api/public/stats', { auth: false, signal: controller.signal, timeoutMs: 10_000 })
      .then((data) => {
        if (data?.success && data.questionsTotal > 0) setStats(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const goSignup = (track?: string) => router.push(track ? { pathname: '/signup', params: { track } } : '/signup');

  const videoCounts = VIDEO_COUNTS as Record<string, number>;
  const videoTotal = EXAMS.reduce((sum, key) => sum + (videoCounts[key] || 0), 0);
  const descriptions: Partial<Record<TrackKey, string>> = {
    [MEDICAL]: t.tracks.medicalDesc,
    [NURSING]: t.tracks.nursingDesc,
    [DENTAL]: t.tracks.dentalDesc,
  };
  const exams = EXAMS.map((key) => ({
    key,
    icon: TRACKS[key].icon,
    title: pick(TRACKS[key].label, lang),
    exam: pick(TRACKS[key].exam, lang),
    desc: descriptions[key] || pick(TRACKS[key].blurb, lang),
    videos: videoCounts[key] || 0,
    specialties: TRACKS[key].specialties.map((sp) => pick(sp.label, lang)),
  }));
  // Row 0 is the cost row in both languages; the videos come right after it.
  const compareRows: Record<string, string>[] = [t.compare.rows[0], t.compare.videoRow, ...t.compare.rows.slice(1)];

  const compareColumns = [
    { key: 'sqb', label: t.compare.colSqb, icon: 'sparkles', badge: t.compare.badge },
    { key: 'files', label: t.compare.colFiles, icon: 'folder' },
    { key: 'courses', label: t.compare.colCourses, icon: 'users' },
  ];

  const explainPoints = (
    <Columns count={pointCols} gap={18}>
        {t.explain.points.map((point: { icon: string; title: string; desc: string }) => (
          <Row key={point.title} gap={12} align="flex-start">
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: radius.md,
                backgroundColor: colors.surfaceTint,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={point.icon} size={21} color={colors.primaryInk} />
            </View>
            <View style={{ flex: 1 }}>
              <T weight="bold" size={15}>
                {point.title}
              </T>
              <T size={13} color={colors.textMedium}>
                {point.desc}
              </T>
            </View>
          </Row>
        ))}
        </Columns>
  );
  const explainSample = (
    <Card style={{ gap: 8 }}>
          <Row gap={8}>
            <Icon name="lightbulb" size={16} color={colors.primaryInk} />
            <T weight="bold" size={14} color={colors.primaryInk}>
              {t.explain.sampleTitle}
            </T>
          </Row>
          <T ltr weight="bold" size={14}>
            {EXPLANATION_SAMPLE.stem}
          </T>
          {EXPLANATION_SAMPLE.blocks.map((block) => (
            <View key={block.label} style={{ gap: 2 }}>
              <T ltr weight="bold" size={13}>
                {block.label}
              </T>
              {block.lines.map((line) => (
                <Row key={line} gap={6} align="flex-start" ltr>
                  <T ltr size={13} color={colors.textMedium}>
                    •
                  </T>
                  <T ltr size={13} color={colors.textMedium} style={{ flex: 1 }}>
                    {line}
                  </T>
                </Row>
              ))}
            </View>
          ))}
        </Card>
  );

  // The figures under the hero. The bank and deck counts are live: without them
  // those two tiles are simply not drawn, never a typed number.
  const scores = [
    stats ? { key: 'bank', icon: 'clipboard', value: formatNumber(stats.questionsTotal, lang), ...t.score.bank } : null,
    { key: 'videos', icon: 'monitor', value: formatNumber(videoTotal, lang), ...t.score.videos },
    stats?.summaryDecks ? { key: 'decks', icon: 'book-open', value: formatNumber(stats.summaryDecks, lang), ...t.score.decks } : null,
    { key: 'free', icon: 'zap', value: formatNumber(10, lang), ...t.score.free },
  ].filter(Boolean) as { key: string; icon: string; value: string; label: string; sub: string }[];

  const heroButton = (label: string, onPress: () => void, filled: boolean) => (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.85}
      onPress={onPress}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
        borderRadius: radius.lg,
        paddingHorizontal: 22,
        backgroundColor: filled ? '#ffffff' : 'rgba(255,255,255,0.13)',
      }}
    >
      <T weight="extrabold" size={16} color={filled ? '#1b3cc9' : '#ffffff'} align="center">
        {label}
      </T>
    </TouchableOpacity>
  );

  const hero = (
    <BrandSurface pad={isTablet ? 32 : 20}>
      <View style={{ gap: 14, alignItems: 'flex-start' }}>
        <BrandBook width={isTablet ? 120 : 92} />
        <View>
          {t.hero.nameTitle.map((line: string) => (
            <T key={line} weight="extrabold" size={isTablet ? 40 : 30} color={colors.white} style={{ lineHeight: isTablet ? 60 : 46 }}>
              {line}
            </T>
          ))}
        </View>
        <T size={16} color={colors.brandInk} style={isTablet ? { maxWidth: 640 } : undefined}>
          {t.hero.videoBody}
        </T>
        <View style={isTablet ? { flexDirection: 'row', gap: 12, flexWrap: 'wrap' } : { alignSelf: 'stretch', gap: 10 }}>
          {heroButton(t.hero.primary, () => goSignup(), true)}
          {heroButton(t.hero.secondary, () => router.push('/login'), false)}
        </View>
        <T size={13} color={colors.brandInk}>
          {t.hero.note}
        </T>
      </View>
    </BrandSurface>
  );

  return (
    <Screen
      width="wide"
      header={
        <Row justify="space-between" style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
          <Wordmark height={24} />
          <Row gap={8}>
            <LanguageToggle compact />
            <TouchableOpacity onPress={() => router.push('/login')} hitSlop={8} accessibilityRole="button">
              <T weight="bold" size={14} color={colors.primaryInk}>
                {t.topbar.login}
              </T>
            </TouchableOpacity>
          </Row>
        </Row>
      }
      contentStyle={{ gap: isTablet ? 40 : 28, paddingTop: isTablet ? 12 : 0 }}
    >
      {hero}

      <Row wrap gap={10} align="stretch">
        {scores.map((item) => (
          <Card key={item.key} pad={12} style={{ flexGrow: 1, flexBasis: split ? 0 : '44%', gap: 2 }}>
            <Icon name={item.icon} size={20} color={colors.primaryInk} />
            <T weight="extrabold" size={24} color={colors.primaryInk}>
              {item.value}
            </T>
            <T weight="bold" size={13}>
              {item.label}
            </T>
            <T size={12} color={colors.textLight}>
              {item.sub}
            </T>
          </Card>
        ))}
      </Row>

      {/* Exams */}
      <View style={{ gap: 14 }}>
        <SectionHead title={t.tracks.title} body={t.tracks.body} />
        <Columns count={trackCols}>
          {exams.map((st) => (
            <Card key={st.key} style={[{ gap: 10 }, trackCols > 1 ? { flex: 1 } : null]}>
              <Row gap={12}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: radius.md,
                    backgroundColor: colors.surfaceTint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name={st.icon} size={24} color={colors.primaryInk} />
                </View>
                <View style={{ flex: 1 }}>
                  <T weight="extrabold" size={17}>
                    {st.title}
                  </T>
                  <T size={12} color={colors.textLight}>
                    {st.exam}
                  </T>
                </View>
                <View style={{ backgroundColor: st.videos ? colors.mark : colors.surface2, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 }}>
                  <T weight="bold" size={11} color={st.videos ? colors.markInk : colors.textMedium}>
                    {st.videos ? t.tracks.videos(formatNumber(st.videos, lang)) : t.tracks.noVideos}
                  </T>
                </View>
              </Row>
              <T color={colors.textMedium} size={14}>
                {st.desc}
              </T>
              <Row wrap gap={6}>
                {st.specialties.map((sp) => (
                  <View key={sp} style={{ backgroundColor: colors.surface2, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
                    <T size={12} color={colors.textMedium}>
                      {sp}
                    </T>
                  </View>
                ))}
              </Row>
              {trackCols > 1 ? <View style={{ flex: 1 }} /> : null}
              <Button label={t.tracks.cardCta(st.title)} onPress={() => goSignup(st.key)} />
            </Card>
          ))}
        </Columns>
      </View>

      {/* How it works */}
      <Card style={{ gap: 12 }}>
        <SectionHead title={t.how.title} />
        <Columns count={stepCols} gap={18}>
          {t.how.steps.map((step: { title: string; desc: string }, index: number) => (
            <Row key={step.title} gap={12} align="flex-start">
              <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                <T weight="extrabold" size={14} color={colors.white} ltr>
                  {String(index + 1)}
                </T>
              </View>
              <View style={{ flex: 1 }}>
                <T weight="bold" size={15}>
                  {step.title}
                </T>
                <T size={13} color={colors.textMedium}>
                  {step.desc}
                </T>
              </View>
            </Row>
          ))}
        </Columns>
      </Card>

      {/* The bank and the rest */}
      <View style={{ gap: 10 }}>
        <SectionHead title={t.inside.title} />
        {[
          { icon: 'clipboard', title: t.inside.bank, desc: t.inside.bankDesc },
          { icon: 'sparkles', title: t.inside.recalls, desc: t.inside.recallsDesc },
          { icon: 'book-open', title: t.inside.decks, desc: t.inside.decksDesc },
          { icon: 'target', title: t.inside.mocks, desc: t.inside.mocksDesc },
        ].map((item) => (
          <Card key={item.title} pad={14}>
            <Row gap={12} align="flex-start">
              <Icon name={item.icon} size={22} color={colors.primaryInk} />
              <View style={{ flex: 1 }}>
                <T weight="bold" size={15}>
                  {item.title}
                </T>
                <T size={13} color={colors.textMedium}>
                  {item.desc}
                </T>
              </View>
            </Row>
          </Card>
        ))}
      </View>

      {/* Explanations */}
      <View style={{ gap: 14 }}>
        <SectionHead title={t.explain.title} body={t.explain.body} />
        {split ? (
          <Row gap={28} align="flex-start">
            <View style={{ flex: 1 }}>{explainPoints}</View>
            <View style={{ flex: 1.3 }}>{explainSample}</View>
          </Row>
        ) : (
          <>
            {explainPoints}
            {explainSample}
          </>
        )}
        <Button label={t.explain.cta} onPress={() => goSignup()} />
      </View>

      {/* Compare (has a cost row: not in the Play build) */}
      {PLAY_BUILD ? null : (
      <View style={{ gap: 14 }}>
        <SectionHead pill={t.compare.pill} title={t.compare.title} body={t.compare.body} />
        <Columns count={compareCols}>
        {compareColumns.map((col) => (
          <Card
            key={col.key}
            style={[{ gap: 10 }, compareCols > 1 ? { flex: 1 } : null, col.key === 'sqb' ? { borderColor: colors.primary, borderWidth: 2 } : null]}
          >
            <Row gap={10}>
              <Icon name={col.icon} size={20} color={col.key === 'sqb' ? colors.primaryInk : colors.textMedium} />
              <T weight="extrabold" size={16} style={{ flex: 1 }}>
                {col.label}
              </T>
              {col.badge ? (
                <View style={{ backgroundColor: colors.primary, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 }}>
                  <T weight="bold" size={11} color={colors.white}>
                    {col.badge}
                  </T>
                </View>
              ) : null}
            </Row>
            {compareRows.map((row) => (
              <View key={row.label} style={{ gap: 1 }}>
                <T size={12} color={colors.textLight} weight="semibold">
                  {row.label}
                </T>
                <T size={14}>{row[col.key]}</T>
              </View>
            ))}
          </Card>
        ))}
        </Columns>
        <Button label={t.compare.cta} onPress={() => goSignup()} />
        <T size={12} color={colors.textLight} align="center">
          {t.compare.ctaNote}
        </T>
      </View>
      )}

      {/* Explanations */}
      <View style={{ gap: 14 }}>
        <SectionHead pill={t.explain.pill} title={t.explain.title} body={t.explain.body} />
        {split ? (
          <Row gap={28} align="flex-start">
            <View style={{ flex: 1 }}>{explainPoints}</View>
            <View style={{ flex: 1.3 }}>{explainSample}</View>
          </Row>
        ) : (
          <>
            {explainPoints}
            {explainSample}
          </>
        )}
        <Button label={t.explain.cta} onPress={() => goSignup()} />
        <T size={12} color={colors.textLight} align="center">
          {t.explain.ctaNote}
        </T>
      </View>

      {/* Flow */}
      <Card style={{ gap: 12 }}>
        <SectionHead pill={t.flow.pill} title={t.flow.title} body={t.flow.body} />
        <Columns count={stepCols} gap={18}>
        {t.flow.steps.map((step: { label: string; hint: string }, index: number) => (
          <Row key={step.label} gap={12} align="flex-start">
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <T weight="extrabold" size={14} color={colors.white} ltr>
                {`0${index + 1}`}
              </T>
            </View>
            <View style={{ flex: 1 }}>
              <T weight="bold" size={15}>
                {step.label}
              </T>
              <T size={13} color={colors.textMedium}>
                {step.hint}
              </T>
            </View>
          </Row>
        ))}
        </Columns>
        <Button label={t.flow.cta} onPress={() => goSignup()} />
        <T size={12} color={colors.textLight} align="center">
          {t.flow.ctaNote}
        </T>
      </Card>

      {/* Value and pricing (not in the Play build) */}
      {PLAY_BUILD ? null : (
      <View style={{ gap: 14 }}>
        <SectionHead pill={t.value.pill} title={t.value.title} body={t.value.body} />
        <Row wrap gap={8}>
          {t.value.points.map((point: { icon: string; title: string }) => (
            <Row
              key={point.title}
              gap={6}
              style={{ backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 }}
            >
              <Icon name={point.icon} size={15} color={colors.primaryInk} />
              <T size={12} weight="semibold" style={{ flexShrink: 1 }}>
                {point.title}
              </T>
            </Row>
          ))}
        </Row>

        {PLAY_BUILD ? null : (
          <Columns count={columns(340, 2)}>
        <Card style={{ gap: 8 }}>
          <T size={13} color={colors.textLight} weight="semibold">
            {t.value.plan}
          </T>
          <Row gap={6} align="flex-end">
            <T weight="extrabold" size={40} color={colors.primaryInk} ltr style={{ lineHeight: 48 }}>
              {t.value.amount}
            </T>
            <T weight="bold" size={14} color={colors.textMedium} style={{ marginBottom: 8 }}>
              {t.value.currency}
            </T>
          </Row>
          <T size={13} color={colors.textMedium}>
            {t.value.perMonth}
          </T>
          {t.value.included.map((item: string) => (
            <Row key={item} gap={8} align="flex-start">
              <Icon name="check" size={16} color={colors.successInk} strokeWidth={3} />
              <T size={13} style={{ flex: 1 }}>
                {item}
              </T>
            </Row>
          ))}
          <Button label={t.value.cta} onPress={() => goSignup()} />
          <T size={12} color={colors.textLight}>
            {t.value.note}
          </T>
        </Card>

        <Card style={{ gap: 10, borderColor: colors.primary, borderWidth: 2 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: colors.successBg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
            <T weight="bold" size={12} color={colors.successInk}>
              {t.value.group.badge}
            </T>
          </View>
          <T weight="extrabold" size={17}>
            {t.value.group.title}
          </T>
          <T size={13} color={colors.textMedium}>
            {t.value.group.body}
          </T>
          {t.value.group.tiers.map((tier: { label: string; price: string; each: string }) => (
            <Row key={tier.label} justify="space-between" style={{ backgroundColor: colors.surface2, borderRadius: radius.md, padding: 12 }}>
              <View style={{ flex: 1 }}>
                <T weight="bold" size={14}>
                  {tier.label}
                </T>
                <T size={12} color={colors.textLight}>
                  {tier.each}
                </T>
              </View>
              <T weight="extrabold" size={16} color={colors.primaryInk}>
                {tier.price}
              </T>
            </Row>
          ))}
          <Button label={t.value.group.cta} variant="secondary" onPress={() => router.push('/groups')} />
        </Card>
          </Columns>
        )}
      </View>
      )}

      {/* Final call to action */}
      <BrandSurface pad={22} style={{ gap: 12 }}>
        <T weight="bold" size={12} color={colors.brandInk}>
          {t.ctaBand.visitor.pill}
        </T>
        <T weight="extrabold" size={21} color={colors.white} style={{ lineHeight: 32 }}>
          {t.ctaBand.visitor.title}
        </T>
        <T size={14} color={colors.brandInk}>
          {t.ctaBand.visitor.body}
        </T>
        {isTablet ? (
          <Row gap={12} wrap>
            <Button label={t.ctaBand.visitor.primary} onPress={() => goSignup()} size="lg" full={false} />
            <Button label={t.ctaBand.visitor.secondary} variant="secondary" onPress={() => router.push('/login')} size="lg" full={false} />
          </Row>
        ) : (
          <>
            <Button label={t.ctaBand.visitor.primary} onPress={() => goSignup()} size="lg" />
            <Button label={t.ctaBand.visitor.secondary} variant="secondary" onPress={() => router.push('/login')} size="lg" />
          </>
        )}
        {PLAY_BUILD ? null : (
          <T size={12} color={colors.brandInk}>
            {t.ctaBand.visitor.note}
          </T>
        )}
      </BrandSurface>

      <SiteFooter />
    </Screen>
  );
}
