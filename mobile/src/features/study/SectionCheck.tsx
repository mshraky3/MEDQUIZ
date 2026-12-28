/** A section's test: three questions spread over its lessons, opened in place. */
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useCopy } from '@/i18n';
import studyCopy from '@/i18n/copy/studyCopy.js';
import { checkQuestions, loadSection } from '@/features/summaries/outline';
import { PathCheckpoint } from '@/features/summaries/PathCheckpoint';
import { useColors, radius } from '@/theme';
import { Chevron, Icon, Row, Spinner, T } from '@/ui';
import type { Milestone } from './useStudy';

export function SectionCheck({
  milestone,
  next,
  passed,
  doneCount,
  onPass,
  onRedo,
}: {
  milestone: Milestone;
  next: Milestone | null;
  passed: boolean;
  doneCount: number;
  onPass: () => void;
  onRedo: () => void;
}) {
  const colors = useColors();
  const t = useCopy(studyCopy);
  const [open, setOpen] = useState(false);
  const [questions, setQuestions] = useState<any[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || questions) return undefined;
    let alive = true;
    setFailed(false);
    loadSection(milestone.id)
      .then((section: unknown) => alive && setQuestions(checkQuestions(section as any)))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [open, milestone.id, questions]);

  return (
    <View style={{ gap: 10 }}>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen((v) => !v)}>
        <Row gap={10} style={{ borderWidth: 1.5, borderStyle: passed ? 'solid' : 'dashed', borderColor: passed ? colors.success : colors.border, borderRadius: radius.lg, padding: 14 }}>
          <Icon name={passed ? 'check-circle' : 'flag'} size={20} color={passed ? colors.successInk : colors.primaryInk} />
          <T weight="bold" size={14} style={{ flex: 1 }}>
            {passed ? t.checkpointDone : t.checkpoint}: {milestone.title}
          </T>
          {open ? <Icon name="chevron-up" size={18} color={colors.textLight} /> : <Chevron />}
        </Row>
      </TouchableOpacity>
      {open ? (
        questions ? (
          <PathCheckpoint
            milestone={{ ...milestone, checkpoint: { questions, prompt: '' } }}
            nextMilestone={next}
            passed={passed}
            doneCount={doneCount}
            onPass={onPass}
            onRedo={onRedo}
          />
        ) : failed ? (
          <T color={colors.textMedium}>{t.lessonError}</T>
        ) : (
          <Spinner />
        )
      ) : null}
    </View>
  );
}
