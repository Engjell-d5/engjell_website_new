import type { Metadata } from 'next';
import InvestPage from '@/components/InvestPage';
import { createMetadata } from '@/lib/metadata';
import { INVEST_PATHS } from '@/lib/invest';
import { INVEST_COPY } from '@/lib/invest-copy';

/**
 * Angel investing, Albania and Kosovo. Layout in components/InvestPage.tsx,
 * copy and the rules for it in lib/invest-copy.tsx. The Albanian page is
 * /sq/investim.
 */
export const metadata: Metadata = createMetadata({
  title: INVEST_COPY.en.metaTitle,
  description: INVEST_COPY.en.metaDescription,
  path: INVEST_PATHS.en,
  languages: { en: INVEST_PATHS.en, sq: INVEST_PATHS.sq },
});

export default function Invest() {
  return <InvestPage locale="en" />;
}
