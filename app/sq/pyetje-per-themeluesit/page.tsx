import type { Metadata } from 'next';
import FounderQuestionsPage from '@/components/FounderQuestionsPage';
import { createMetadata } from '@/lib/metadata';
import { FOUNDER_QUESTIONS_COPY, FOUNDER_QUESTIONS_PATHS } from '@/lib/founder-questions';

// The Albanian founder questions. See lib/founder-questions.ts. The English
// page now redirects to /building-in-albania (noindex while its chapters are
// written), so this page names no English alternate.
export const metadata: Metadata = createMetadata({
  title: FOUNDER_QUESTIONS_COPY.sq.metaTitle,
  description: FOUNDER_QUESTIONS_COPY.sq.metaDescription,
  path: FOUNDER_QUESTIONS_PATHS.sq,
  locale: 'sq_AL',
});

export default function FounderQuestionsSq() {
  return <FounderQuestionsPage locale="sq" />;
}
