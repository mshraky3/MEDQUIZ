/** The one thing to do next: a lesson to watch, read and answer. The first card
 * of the study page and of the report. A port of the website's NextStep. */
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useCopy } from '@/i18n';
import studyCopy from '@/i18n/copy/studyCopy.js';
import { useColors, radius } from '@/theme';
import { Chevron, Icon, Row, T } from '@/ui';
import { BrandSurface } from '@/ui/Brand';
import { PlayMark } from '@/features/videos/VideoBits';

export type Step = {
  kind: 'video' | 'summary' | 'questions';
  title: string;
  note?: string;
  /** The video's name, shown above its length. */
  film?: string;
  go?: string;
  onPress: () => void;
  done?: boolean;
  locked?: boolean;
};

const ICONS = { video: 'play', summary: 'book-open', questions: 'clipboard' } as const;

/** The first step not done is the white one, with the filled button. */
type Props = {
  kicker: string;
  title: string;
  note?: string;
  /** The note is study material, which is English in both languages. */
  noteLtr?: boolean;
  steps: Step[];
};

export function NextStep({ kicker, title, note, noteLtr, steps }: Props) {
  const colors = useColors();
  const t = useCopy(studyCopy);
  const first = steps.find((s) => !s.done) || steps[0];
  const ink = '#0f1e3d';

  return (
    <BrandSurface pad={16}>
      <T weight="bold" size={14} color={colors.white}>
        {kicker}
      </T>
      <T ltr weight="extrabold" size={25} color={colors.white} style={{ marginTop: 2 }}>
        {title}
      </T>
      {note ? (
        <T ltr={noteLtr} size={14} color={colors.brandInk} style={{ marginTop: 6 }}>
          {note}
        </T>
      ) : null}
      <View style={{ gap: 10, marginTop: 14 }}>
        {steps.map((s) => {
          const on = s === first;
          const text = on ? ink : colors.white;
          return (
            <TouchableOpacity
              key={s.kind}
              accessibilityRole="button"
              accessibilityLabel={`${s.title}. ${[s.film, s.note].filter(Boolean).join(' ')}`}
              activeOpacity={0.85}
              onPress={s.onPress}
              style={{ borderRadius: radius.lg, padding: 12, gap: 8, backgroundColor: on ? '#ffffff' : 'rgba(255,255,255,0.13)' }}
            >
              <Row gap={10}>
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 19,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: on ? '#1b3cc9' : 'rgba(255,255,255,0.18)',
                  }}
                >
                  {s.locked ? (
                    <Icon name="lock" size={18} color="#fff" />
                  ) : s.done ? (
                    <Icon name="check" size={19} color="#fff" />
                  ) : s.kind === 'video' ? (
                    <PlayMark size={18} />
                  ) : (
                    <Icon name={ICONS[s.kind]} size={19} color="#fff" />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <T weight="extrabold" size={16} color={text}>
                    {s.title}
                  </T>
                  {s.film ? (
                    <T ltr size={13} color={text}>
                      {s.film}
                    </T>
                  ) : null}
                  {s.note ? (
                    <T size={13} color={text}>
                      {s.note}
                    </T>
                  ) : null}
                </View>
                {on ? null : <Chevron size={18} color="#fff" />}
              </Row>
              {on && !s.locked ? (
                <Row justify="center" gap={4} style={{ backgroundColor: '#1b3cc9', borderRadius: radius.md, minHeight: 46 }}>
                  <T weight="extrabold" size={15} color="#fff">
                    {s.go || t.go[s.kind]}
                  </T>
                  <Chevron size={17} color="#fff" />
                </Row>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </BrandSurface>
  );
}
