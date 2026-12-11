/**
 * Closing date for the first batch of applications. Stated as a fixed date
 * rather than computed against today, because the page is statically built:
 * a date check here would freeze at build time. After the date the copy stays
 * true, since late applications are read and roll into the next batch. Update
 * or remove this when the second batch gets its own date.
 */
export const FIRST_BATCH_DEADLINE = '31 January 2027';
/** The same date in Albanian, for /sq/investim. Change both together. */
export const FIRST_BATCH_DEADLINE_SQ = '31 janar 2027';

/**
 * The investment page in both languages (added in Albanian 2026-12-11, the
 * day Business Mag covered the call in Albanian and linked to the page).
 * Kept free of copy so the client form and apply bar can import it cheaply;
 * the page copy lives in lib/invest-copy.tsx.
 */
export const INVEST_PATHS = {
  en: '/invest',
  sq: '/sq/investim',
} as const;

export type InvestLocale = keyof typeof INVEST_PATHS;

export const deadlineFor = (locale: InvestLocale) =>
  locale === 'sq' ? FIRST_BATCH_DEADLINE_SQ : FIRST_BATCH_DEADLINE;
