/**
 * The one idea the whole site is about, and every bio built on it.
 *
 * Before this file the site described him five different ways (header
 * descriptor, default and homepage meta, WebSite schema, Person schema, the
 * three speaker bios), each a list of activities: founded this, builds that,
 * hosts a podcast. Lists don't stick. One idea does, and every part of the
 * work answers it: division5 is the people, divisionAI the systems, the
 * Sprint and playbook the method, the podcast and talks where it is told.
 *
 * Header, metadata, Person schema, /speaking and /llms.txt all read from
 * here. Paste the same text into LinkedIn, X, YouTube, podcast and conference
 * profiles: identical wording everywhere is how people and AI assistants
 * learn it is one person.
 *
 * Every claim traces to copy already on the site (about chapters, homepage
 * receipts, lib/ventures.ts, lib/speaking.ts). Add one only once it is public.
 */

/** Header descriptor and WebSite schema description. */
// Picked by him 2026-12-15, replacing "Building companies that don't need
// their founder". Matches the first line of the homepage headline.
export const TAGLINE = 'Entrepreneur. Investor. Founder of division5.';

/** First sentence of every bio, and the default page description (under 160 characters). */
// AI integration first since 2026-11-12, when he named it his core offer.
// The 85%+ figure is from his own BNA 2026 deck and /ai-guide.
export const ONE_LINE =
  'Engjell Rraklli helps businesses integrate AI, from Tirana. At his own company, division5, more than 85% of processes now run on AI agents and workflows.';

// The medium and long bios after ONE_LINE were rewritten 2026-12-14 in plain
// words, like his LinkedIn posts. ONE_LINE and the short bio are unchanged,
// because ONE_LINE is also the Google description. Profiles that carry the
// old medium or long bio need the new text pasted in.
export const BIOS = {
  short: `${ONE_LINE} He founded division5 and divisionAI, and hosts the podcast Scaling the Unscalable.`,
  medium: `${ONE_LINE} He founded division5 in 2015, a marketplace that places vetted AI-native engineers from the Balkans with companies across Europe, and divisionAI, which makes business software with AI agents built in. He works with companies through a fixed-price AI sprint, speaks about running AI agents inside division5, and hosts the podcast Scaling the Unscalable.`,
  long: `${ONE_LINE} He became an entrepreneur at 21 and founded division5 in 2015, at 23, with no money and no network. Nine other businesses he started along the way failed. He spent eight years as the bottleneck in his own company before he learned to get out of the way. Today division5 is a staffing marketplace that connects vetted AI-native engineers across the Balkans with companies in Europe and beyond. AI agents do most of the legwork there, and a person signs off on everything that goes out. divisionAI builds the same kind of systems for other companies. He works with other businesses through the AI Integration Sprint and a free guide, and for service businesses that starts with productizing what they sell. He writes about the limits founders set for themselves, hosts the podcast Scaling the Unscalable, and speaks about AI in operations, bootstrapping, and the tech scene in Albania and the Balkans.`,
};

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}
