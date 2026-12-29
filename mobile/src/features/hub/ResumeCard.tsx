/** "Continue your quiz (4/10)", as on the website's home. Renders nothing without a saved quiz. */
import React, { useCallback, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { formatNumber, useApp, useLang } from '@/i18n';
import { trackFunnel } from '@/lib/analytics';
import { KEYS, getEntries, removeItem } from '@/lib/storage';
import { useColors, radius } from '@/theme';
import { Chevron, Icon, Row, T } from '@/ui';
import { SavedQuiz, pickSavedQuiz, resumeRouteParams } from '@/features/quiz/quizLogic';

export function ResumeCard({ userId }: { userId?: number }) {
  const colors = useColors();
  const app = useApp().quizApp;
  const { lang } = useLang();
  const [saved, setSaved] = useState<SavedQuiz | null>(null);

  // Read again on every visit: the quiz may have been finished, or left, since.
  useFocusEffect(
    useCallback(() => {
      if (!userId) return undefined;
      let alive = true;
      void getEntries(KEYS.quizSave(`${userId}_`)).then((entries) => {
        if (!alive) return;
        const found = pickSavedQuiz(entries);
        setSaved(found.saved);
        found.stale.forEach((key) => void removeItem(key));
      });
      return () => {
        alive = false;
      };
    }, [userId])
  );

  if (!saved) return null;
  const { answered, total, timeUp } = saved;

  const resume = () => {
    trackFunnel('quiz_resume_click', { placement: 'hub', answered, total });
    router.push({ pathname: '/quiz', params: resumeRouteParams(saved.params) });
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.85}
      onPress={resume}
      style={{ backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.primary, borderRadius: radius.lg, paddingHorizontal: 16, paddingVertical: 14 }}
    >
      <Row gap={12}>
        <View style={{ width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceTint }}>
          <Icon name="refresh" size={20} color={colors.primaryInk} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <T weight="extrabold" size={16}>
            {app.cardTitle(formatNumber(answered, lang), formatNumber(total, lang))}
          </T>
          <T size={12} color={colors.textMedium}>
            {timeUp ? app.cardTimeUp : app.cardBody}
          </T>
        </View>
        <Chevron color={colors.primaryInk} />
      </Row>
    </TouchableOpacity>
  );
}
