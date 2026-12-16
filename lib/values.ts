/**
 * The four personal values, defined once.
 *
 * They were previously hardcoded as JSX in app/about/page.tsx and restated as a
 * prose sentence in components/Footer.tsx, which is the same drift risk that
 * KNOWS_ABOUT had before it moved to lib/site.ts. Values are load-bearing for
 * the brand rather than decorative, so every surface reads them from here.
 *
 * The descriptions are his own ideas from the pillar essay rather than
 * definitions. "Motivation gets you started; discipline keeps you going" could
 * be on anyone's site; "the thing blocking it was something only I knew" could
 * only be on this one. Rewritten 2026-12-14 in the plain voice of his LinkedIn
 * posts: same ideas, without the "X is not Y, it is Z" one-liners.
 *
 * `icon` is the lucide export name, kept so this module stays free of React
 * imports; the current About page does not render icons.
 */
export type PersonalValue = {
  name: string;
  icon: 'Heart' | 'Mountain' | 'ShieldCheck' | 'Hourglass';
  description: string;
};

// Rewritten 16 Dec 2026 from the layout and copy master: four principles
// with one-word names. The words are his own from the brand brief where we
// have them ("doing what's right is not negotiable, even if it backfires",
// "free and in control, I don't owe anyone anything").
export const VALUES: readonly PersonalValue[] = [
  {
    name: 'Fairness',
    icon: 'ShieldCheck',
    description:
      'Doing what’s right is not negotiable, even when it backfires. I don’t want success to come at the expense of the way I treat people.',
  },
  {
    name: 'Independence',
    icon: 'Mountain',
    description:
      'For me, independence is the freedom to choose what to build, how to build it and who to build it with. I don’t owe anyone anything.',
  },
  {
    name: 'Persistence',
    icon: 'Hourglass',
    description:
      'Nine other businesses failed along the way. I learned to stay with the work long enough to understand what actually needed to change.',
  },
  {
    name: 'Kindness',
    icon: 'Heart',
    description:
      'Treat people well because it’s the right thing to do. Trust is something you earn over time.',
  },
] as const;

/**
 * Lowercased, comma-joined for running prose, e.g.
 * "discipline, persistence, kindness, and patience".
 * Takes the names in the order given so a reordering of VALUES cannot leave a
 * sentence quietly listing them differently to the About page.
 */
export function valuesSentence(order?: readonly string[]): string {
  const names = order
    ? order.map((n) => n.toLowerCase())
    : VALUES.map((v) => v.name.toLowerCase());
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}
