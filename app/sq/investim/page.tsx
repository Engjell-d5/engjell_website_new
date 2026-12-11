import type { Metadata } from 'next';
import InvestPage from '@/components/InvestPage';
import { createMetadata } from '@/lib/metadata';
import { INVEST_PATHS } from '@/lib/invest';
import { INVEST_COPY } from '@/lib/invest-copy';

// The Albanian counterpart of /invest. See lib/invest-copy.tsx.
export const metadata: Metadata = createMetadata({
  title: INVEST_COPY.sq.metaTitle,
  description: INVEST_COPY.sq.metaDescription,
  path: INVEST_PATHS.sq,
  locale: 'sq_AL',
  languages: { en: INVEST_PATHS.en, sq: INVEST_PATHS.sq },
});

export default function InvestSq() {
  return <InvestPage locale="sq" />;
}
