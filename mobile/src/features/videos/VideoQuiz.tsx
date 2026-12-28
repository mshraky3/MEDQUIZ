/** The questions from the video, one at a time: tap an option, then see the clue
 * in the question and why each option is right or wrong. The score comes last.
 * A port of the website's VideoQuiz. Questions stay in English. */
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useCopy } from '@/i18n';
import videoCopy from '@/i18n/copy/videoCopy.js';
import { useColors, radius } from '@/theme';
import { Button, Icon, Row, Span, T } from '@/ui';
import type { VideoDetail } from './data';

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The stem cut where its clue words are: odd pieces are the clues. */
export const splitClues = (stem: string, clues: string[]) =>
  clues.length ? stem.split(new RegExp(`(${clues.map(escape).join('|')})`, 'gi')) : [stem];

export function VideoQuiz({ quiz, after }: { quiz: VideoDetail['quiz']; after: React.ReactNode }) {
  const colors = useColors();
  const t = useCopy(videoCopy);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [at, setAt] = useState(0);

  if (!quiz.length) {
    return (
      <View style={{ gap: 12 }}>
        <T color={colors.textMedium}>{t.empty}</T>
        {after}
      </View>
    );
  }

  const isRight = (i: number) => picked[i] === quiz[i].answer;

  const steps = (
    <Row gap={6} wrap ltr>
      {quiz.map((q, i) => {
        const answered = picked[i] !== undefined;
        const tone = !answered ? colors.border : isRight(i) ? colors.success : colors.error;
        return (
          <TouchableOpacity
            key={q.stem}
            onPress={() => setAt(i)}
            accessibilityRole="button"
            accessibilityLabel={t.question(i + 1, quiz.length)}
            accessibilityState={{ selected: i === at }}
            hitSlop={4}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: i === at ? 2.5 : 1.5,
              borderColor: i === at && !answered ? colors.primary : tone,
              backgroundColor: !answered ? colors.surface : isRight(i) ? colors.successBg : colors.errorBg,
            }}
          >
            {answered ? (
              <Icon name={isRight(i) ? 'check' : 'x'} size={15} color={isRight(i) ? colors.successInk : colors.errorInk} />
            ) : (
              <T ltr weight="bold" size={12}>
                {i + 1}
              </T>
            )}
          </TouchableOpacity>
        );
      })}
    </Row>
  );

  if (at >= quiz.length) {
    const right = quiz.filter((_, i) => isRight(i)).length;
    return (
      <View style={{ gap: 14 }}>
        <View style={{ gap: 10, alignItems: 'center' }}>
          <T weight="extrabold" size={20} align="center">
            {t.score(right, quiz.length)}
          </T>
          {steps}
        </View>
        {after}
        <Button
          label={t.again}
          icon="refresh"
          variant="ghost"
          onPress={() => {
            setPicked({});
            setAt(0);
          }}
        />
      </View>
    );
  }

  const q = quiz[at];
  const choice = picked[at];
  const open = choice !== undefined;
  // Answered questions may be out of order: "next" is the first one still blank.
  const blank = quiz.findIndex((_, i) => picked[i] === undefined);

  return (
    <View style={{ gap: 12 }}>
      <T weight="bold" size={12} color={colors.textLight}>
        {t.question(at + 1, quiz.length)}
      </T>
      {steps}
      <T ltr size={15} weight="semibold">
        {open
          ? splitClues(q.stem, q.clues).map((piece, i) =>
              i % 2 ? (
                <Span key={i} ltr size={15} weight="extrabold" color={colors.markInk} style={{ backgroundColor: colors.mark }}>
                  {piece}
                </Span>
              ) : (
                piece
              )
            )
          : q.stem}
      </T>
      <View style={{ gap: 8 }}>
        {q.options.map((option, n) => {
          const right = open && n === q.answer;
          const wrong = open && n === choice && n !== q.answer;
          return (
            <TouchableOpacity
              key={option}
              disabled={open}
              onPress={() => setPicked((p) => ({ ...p, [at]: n }))}
              accessibilityRole="button"
              style={{
                borderWidth: 1.5,
                borderColor: right ? colors.success : wrong ? colors.error : colors.border,
                backgroundColor: right ? colors.successBg : wrong ? colors.errorBg : colors.surface,
                borderRadius: radius.md,
                padding: 12,
              }}
            >
              <Row ltr gap={10} align="flex-start">
                <View style={{ width: 22, alignItems: 'center' }}>
                  {right ? (
                    <Icon name="check" size={17} color={colors.successInk} />
                  ) : wrong ? (
                    <Icon name="x" size={17} color={colors.errorInk} />
                  ) : (
                    <T ltr weight="extrabold" size={14} color={colors.primaryInk}>
                      {String.fromCharCode(65 + n)}
                    </T>
                  )}
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <T ltr size={14}>
                    {option}
                  </T>
                  {open && q.why[n] ? (
                    <T ltr size={12} color={colors.textMedium}>
                      {q.why[n]}
                    </T>
                  ) : null}
                </View>
              </Row>
            </TouchableOpacity>
          );
        })}
      </View>
      {open ? (
        <Row justify="space-between" gap={10}>
          <T weight="extrabold" size={15} color={isRight(at) ? colors.successInk : colors.errorInk}>
            {isRight(at) ? t.correct : t.wrong}
          </T>
          <Button label={blank < 0 ? t.seeScore : t.nextQuestion} full={false} size="sm" onPress={() => setAt(blank < 0 ? quiz.length : blank)} />
        </Row>
      ) : null}
    </View>
  );
}
