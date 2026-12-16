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

// Rewritten 16 Dec 2026 after the brand review: his principles (fair,
// independent, persistent, good to people) rather than business lessons.
// The words come from his own brand-brief answers ("doing what's right is
// not negotiable, even if it backfires", "I don't owe anyone anything",
// "business must be just to its people"). Discipline and patience now live
// in the essays.
export const VALUES: readonly PersonalValue[] = [
  {
    name: 'Do what’s right.',
    icon: 'ShieldCheck',
    description:
      'Doing what’s right is not negotiable, even when it backfires. Success means little if I have to give up what I believe in to get it.',
  },
  {
    name: 'Stay independent.',
    icon: 'Mountain',
    description:
      'division5 grew without outside money, and I don’t owe anyone anything. I want the people around me to have more of that freedom too.',
  },
  {
    name: 'Stay persistent.',
    icon: 'Hourglass',
    description:
      'I’ve failed more often than I’ve succeeded. Nine businesses didn’t make it, and I tried game development more than once. What lasted was what I kept working on.',
  },
  {
    name: 'Treat people well.',
    icon: 'Heart',
    description:
      'A business has to be fair to the people who build it. How we treat them says more about us than anything we achieve.',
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
