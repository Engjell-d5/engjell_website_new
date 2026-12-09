import type { Metadata } from 'next';
import FounderQuestionsPage from '@/components/FounderQuestionsPage';
import { createMetadata } from '@/lib/metadata';
import { FOUNDER_QUESTIONS_COPY, FOUNDER_QUESTIONS_PATHS } from '@/lib/founder-questions';

// See lib/founder-questions.ts. The Albanian page is /sq/pyetje-per-themeluesit.
export const metadata: Metadata = createMetadata({
  title: FOUNDER_QUESTIONS_COPY.en.metaTitle,
  description: FOUNDER_QUESTIONS_COPY.en.metaDescription,
  path: FOUNDER_QUESTIONS_PATHS.en,
  languages: { en: FOUNDER_QUESTIONS_PATHS.en, sq: FOUNDER_QUESTIONS_PATHS.sq },
});

export default function FounderQuestions() {
  return <FounderQuestionsPage locale="en" />;
}
