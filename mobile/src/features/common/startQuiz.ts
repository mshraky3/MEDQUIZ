import { router } from 'expo-router';
import { readQuizMode } from '@/lib/quizMode';

/** The single unified bank: see the website's BankBox.jsx. */
export const WHOLE_BANK = 'MidgardGameBoy';

/** Ten questions at once: from a specialty, from a collection, or mixed. */
export async function startTen({ types = 'mix', source = WHOLE_BANK }: { types?: string; source?: string } = {}) {
  const mode = await readQuizMode();
  router.push({ pathname: '/quiz', params: { count: '10', types, source, mode } });
}
