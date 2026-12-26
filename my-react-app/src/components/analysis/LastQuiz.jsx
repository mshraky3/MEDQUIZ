import React, { useEffect, useState } from 'react';
import apiClient from '../../utils/apiClient.js';
import LastQuizSummary from './LastQuizSummary';
import QuestionAttemptsTable from './QuestionAttemptsTable';

/** The last quiz: its numbers, then every question of it. */
export default function LastQuiz({ quiz, onRefresh }) {
  const [attempts, setAttempts] = useState([]);
  const id = quiz?.id;
  useEffect(() => {
    if (!id) return undefined;
    const controller = new AbortController();
    apiClient.get(`/question-attempts/session/${id}`, { signal: controller.signal }).then((r) => setAttempts(r.data || [])).catch(() => {});
    return () => controller.abort();
  }, [id]);
  return (
    <>
      <LastQuizSummary latest_quiz={quiz} onRefresh={onRefresh} />
      {id && <div className="an-last-reviews"><QuestionAttemptsTable questionAttempts={attempts} /></div>}
    </>
  );
}
