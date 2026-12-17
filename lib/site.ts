// Single source of truth for time-based site facts so copy can't drift
// ("11+ years" vs "ten years ago" vs a 2014 timeline entry).
// 2015, not 2014: he confirmed "11 years in business" on 2026-11-12, i.e. from
// division5's founding in May 2015.
export const FOUNDING_YEAR = 2015;

export function yearsOfBuilding(): number {
  return new Date().getFullYear() - FOUNDING_YEAR;
}

// division5, the venture that actually employs people, was founded in May
// 2015 ("In May 2015, I finally took the first step and founded division5",
// /journal/challenges-running-a-service-based-business). The building story
// starts a year earlier, so the impact claim is deliberately one year behind
// yearsOfBuilding(): 11 years of jobs, 12+ years of building.
export const HIRING_SINCE_YEAR = 2015;

/** Full years since division5 was founded in May 2015: 11 until May 2027, then 12. */
export function yearsInBusiness(now: Date = new Date()): number {
  const years = now.getFullYear() - FOUNDING_YEAR;
  return now.getMonth() < 4 ? years - 1 : years; // May is month 4
}

/** yearsInBusiness() as a word, for prose ("Eleven years later"). */
export function yearsInBusinessWord(now: Date = new Date()): string {
  const n = yearsInBusiness(now);
  const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
  return words[n] ?? String(n);
}

/** The same in Albanian ("Njëmbëdhjetë vjet më vonë"). */
export function yearsInBusinessWordSq(now: Date = new Date()): string {
  const n = yearsInBusiness(now);
  const words: Record<number, string> = { 10: 'Dhjetë', 11: 'Njëmbëdhjetë', 12: 'Dymbëdhjetë', 13: 'Trembëdhjetë', 14: 'Katërmbëdhjetë', 15: 'Pesëmbëdhjetë', 16: 'Gjashtëmbëdhjetë', 17: 'Shtatëmbëdhjetë', 18: 'Tetëmbëdhjetë', 19: 'Nëntëmbëdhjetë', 20: 'Njëzet' };
  return words[n] ?? String(n);
}

export function yearsOfHiring(): number {
  return new Date().getFullYear() - HIRING_SINCE_YEAR;
}

// Journal listing config, shared by app/journal/page.tsx and app/sitemap.ts so
// the two can never disagree about how many pages exist.
export const POSTS_PER_PAGE = 10;

// One post pinned to a "Start here" slot above the date-sorted feed. It is
// removed from the feed itself, so it also shifts the pagination maths, which
// is exactly why the sitemap has to read the same constant.
// Set to null to turn the slot off.
export const START_HERE_SLUG: string | null = 'service-vs-product';

/**
 * Number of /journal pages for the sitemap. Every essay is listed on /journal
 * itself since the Notes Open Spread layout (16 Dec 2026), and old ?page= URLs
 * redirect there, so this is always 1. Kept so the sitemap needs no change.
 */
export function journalPageCount(_publishedSlugs: string[]): number {
  return 1;
}

/**
 * The subjects this person should be findable for, used in every Person schema
 * on the site.
 *
 * Kept here because it previously lived inline in three files and drifted: two
 * were updated and the sitewide one in app/layout.tsx was missed, so the
 * generic list kept rendering on every page while the specific one appeared on
 * two. One export, imported everywhere, makes that impossible.
 *
 * Specific on purpose. "Technology" and "Startups" are true of several million
 * people and so match nobody's query. This is the field search engines and
 * assistants use to decide who can speak to a subject, so it should name the
 * things worth being asked about.
 */
export const KNOWS_ABOUT = [
  'Scaling service businesses',
  'AI agents in business operations',
  'Agentic workflows',
  'Bootstrapped companies',
  'Talent networks in the Balkans',
  'Albanian tech ecosystem',
  'Founder-led growth',
  'B2B productized services',
  // division5 as it is today, a talent network (16 Dec 2026): the business
  // that pays the salaries.
  'Building teams in Albania and Kosovo',
  'Hiring and vetting developers and specialists',
  'Artificial intelligence in business',
  'Albanian entrepreneurship',
  // Kept, but last: investing is the least important of his positions.
  'Angel investing in Albania and Kosovo',
] as const;
