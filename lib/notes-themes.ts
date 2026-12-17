/**
 * The four themes on /journal (Notes Open Spread draft, 16 Dec 2026; copy
 * master Edition 06, 17 Dec 2026). Each
 * has a short label for the filters, a one-line description and a few essays
 * picked by hand. ESSAY_THEME files every published essay under one theme so
 * the archive can be filtered; an essay missing from it is still listed
 * under All, with its category as the label. Slugs from the published
 * sitemap; the build has no database, so they are written out.
 */

export type ThemeKey = 'services' | 'ai' | 'people' | 'albania';

export const NOTE_THEMES: {
  key: ThemeKey;
  /** Its page: /journal/category/[slug]. */
  slug: string;
  title: string;
  label: string;
  line: string;
  essays: { slug: string; title: string; line: string }[];
}[] = [
  {
    key: 'services',
    slug: 'running-a-service-business',
    title: 'Running a service business',
    label: 'Service business',
    line: 'What eleven years of selling services taught me about scaling them.',
    essays: [
      {
        slug: 'provide-a-service-people-love-to-share',
        title: 'Provide a service people love to share',
        line: 'Four years of growth on referrals alone, without marketing or sales spend.',
      },
      { slug: 'your-service-is-your-brand', title: 'Your service is your brand', line: 'Your brand isn’t your logo, name or font. It’s what clients experience.' },
      { slug: 'challenges-running-a-service-based-business', title: 'Challenges running a service-based business', line: 'Starting at 23 without a network or experience.' },
      { slug: 'service-vs-product', title: 'Service vs Product', line: 'Why I tried to pivot away from services, and why each reason was really about me.' },
      { slug: 'control-the-growth', title: 'Control the Growth', line: 'What happens when relying on referrals is no longer enough.' },
    ],
  },
  {
    key: 'ai',
    slug: 'ai',
    title: 'AI & systems',
    label: 'AI & systems',
    line: 'What changes when intelligence becomes part of the way a business works.',
    essays: [
      {
        slug: 'how-to-scale-a-service-business-in-the-ai-era',
        title: 'How to Scale a Service Business in the AI Era',
        line: 'What a decade of running division5 taught me about scaling, and what AI changes.',
      },
      { slug: 'ai-just-flipped-the-script-on-scaling', title: 'AI just flipped the script on scaling', line: 'How AI changes the relationship between capacity and growth.' },
      {
        slug: 'put-yourself-out-of-business-with-ai',
        title: 'Put yourself out of business with AI',
        line: 'Rethinking the work a company sells when technology changes how it gets done.',
      },
      {
        slug: 'when-intelligence-becomes-a-commodity',
        title: 'When Intelligence Becomes a Commodity',
        line: 'What happens when access to intelligence is no longer the scarce resource.',
      },
    ],
  },
  {
    key: 'people',
    slug: 'leading-people',
    title: 'Leading people',
    label: 'Leading people',
    line: 'Culture, kindness and staying steady while the company grows.',
    essays: [
      {
        slug: 'kindness-as-the-ultimate-business-hack',
        title: 'Kindness as the ultimate business hack',
        line: 'Business gets called a shark tank. After eleven years, I disagree.',
      },
      { slug: 'culture-starts-at-the-top', title: 'Culture starts at the top', line: 'Past 15 people, I wrote our values down and got them wrong.' },
      { slug: 'entrepreneurship-is-a-rollercoaster', title: 'Entrepreneurship is a rollercoaster', line: 'Be humble in the highs, and don’t despair in the lows.' },
    ],
  },
  {
    key: 'albania',
    slug: 'building-in-albania',
    title: 'Building in Albania',
    label: 'Building in Albania',
    line: 'Why the Silicon Valley playbook doesn’t fit here, and what does.',
    essays: [
      {
        slug: 'the-silicon-valley-illusion',
        title: 'The Silicon Valley Illusion',
        line: 'We keep importing a culture built for unlimited venture capital. We don’t need it.',
      },
      {
        slug: 'mirror-mirror-on-the-wall-who-is-the-most-successful-of-them-all',
        title: 'Mirror mirror on the wall, who is the most successful of them all?',
        line: 'Why impact beats vanity metrics, and what to ask instead of comparing.',
      },
      {
        slug: 'make-your-journey-purposeful',
        title: 'Make your journey purposeful',
        line: 'Careers that let young Albanians build their future at home are purpose enough.',
      },
    ],
  },
];

/** Every published essay's theme (the draft's archive, 16 Dec 2026). */
export const ESSAY_THEME: Record<string, ThemeKey> = {
  'how-to-scale-a-service-business-in-the-ai-era': 'ai',
  'ai-just-flipped-the-script-on-scaling': 'ai',
  'the-silicon-valley-illusion': 'albania',
  'put-yourself-out-of-business-with-ai': 'ai',
  'when-intelligence-becomes-a-commodity': 'ai',
  'kindness-as-the-ultimate-business-hack': 'people',
  'mirror-mirror-on-the-wall-who-is-the-most-successful-of-them-all': 'albania',
  'make-your-journey-purposeful': 'albania',
  'culture-starts-at-the-top': 'people',
  'provide-a-service-people-love-to-share': 'services',
  'your-service-is-your-brand': 'services',
  'challenges-running-a-service-based-business': 'services',
  'entrepreneurship-is-a-rollercoaster': 'people',
  'service-vs-product': 'services',
  'control-the-growth': 'services',
};

/** The long-form essay offered beside "Start here". */
export const FURTHER_READING = {
  slug: 'how-to-scale-a-service-business-in-the-ai-era',
  title: 'How to Scale a Service Business in the AI Era',
  text: 'What a decade of running division5 taught me about scaling, and what AI changes.',
};

/** The event a theme card's "All ... essays" link sends to the archive. */
export const NOTES_THEME_EVENT = 'notes-theme';
/** The event the masthead search sends to the archive, with the query. */
export const NOTES_SEARCH_EVENT = 'notes-search';

/** The theme an essay is filed under, if any. */
export function themeOf(essaySlug: string) {
  const key = ESSAY_THEME[essaySlug];
  return key ? NOTE_THEMES.find((t) => t.key === key) : undefined;
}

/** The theme whose page lives at /journal/category/[slug], if any. */
export function themeBySlug(slug: string) {
  return NOTE_THEMES.find((t) => t.slug === slug);
}
