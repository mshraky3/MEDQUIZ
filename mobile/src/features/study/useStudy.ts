/**
 * What a student has read and answered in the lessons, and the lesson list the
 * study page and the report share. How far along a lesson is comes from the
 * website's own code (studyLogic.js, copied by scripts/sync-summaries.mjs).
 */
import { useEffect, useState } from 'react';
import { loadOutline, homeOf } from '@/features/summaries/outline';
import { useSummaryProgress } from '@/features/summaries/summaryStore';
import { getTypeLabel } from '@/lib/labels';
import type { Lang } from '@/lib/tracks';
import { typeOfSection } from '@/features/videos/videoLogic';

export type OutlineStep = { id: string; title: string; covers?: string; why?: string; min: number; qs: number; free: boolean; milestoneId: string };
export type Milestone = { id: string; title: string; icon: string; steps: OutlineStep[] };
export type Outline = { milestones: Milestone[]; steps: OutlineStep[]; stepById: Record<string, OutlineStep> };

export function useOutline(track: string) {
  const [outline, setOutline] = useState<Outline | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let alive = true;
    setFailed(false);
    loadOutline(track)
      .then((o: unknown) => alive && setOutline(o as Outline))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [track, attempt]);
  return { outline, failed, retry: () => setAttempt((n) => n + 1) };
}

export const useStudy = useSummaryProgress;

/** The specialty a lesson belongs to, as a question type ("medicine"...). */
export const typeOfStep = (step: OutlineStep): string => typeOfSection(homeOf(step.milestoneId)) as string;
export const nameOfSection = (id: string, lang: Lang) => getTypeLabel(typeOfSection(id) as string, lang);
