/**
 * The one idea the whole site is about, and every bio built on it.
 *
 * Before this file the site described him five different ways (header
 * descriptor, default and homepage meta, WebSite schema, Person schema, the
 * three speaker bios), each a list of activities: founded this, builds that,
 * hosts a podcast. Lists don't stick. One idea does, and every part of the
 * work answers it: division5 is the people, divisionAI the systems, the
 * guides and playbook the method, the podcast and talks where it is told.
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
// The brand platform's one identical first sentence (docs/redesign-2026-12,
// 15 Dec 2026): the same words on the site, LinkedIn, X, YouTube, the
// podcast, speaker bios and Crunchbase, so people and AI answers file him
// under "Albanian entrepreneur". Was "Engjell Rraklli is an entrepreneur and
// investor from Tirana...".
// Broadened 16 Dec 2026 after the brand review: the whole person, not one
// company. Paste the new line into the profiles too.
// Layout and copy master (16 Dec 2026): one line and three bios, shared by
// the press kit, /speaking and /llms.txt. Paste the same words into the
// profiles. No "no money" claim: the money he had ran out.
// Final copy master Edition 06 (17 Dec 2026), as written: the one line and
// the three bios shared by the press kit, /speaking and /llms.txt.
export const ONE_LINE =
  'Engjell Rraklli is an Albanian entrepreneur and investor based in Tirana, founder of division5 and divisionAI, and host of Scaling the Unscalable.';

export const BIOS = {
  short: ONE_LINE,
  medium:
    'Engjell Rraklli is an Albanian entrepreneur and investor based in Tirana and founder of division5 and divisionAI. He started division5 in 2015, aged 23. It became profitable within two years, has employed more than 500 people and served more than 100 clients. His companies connect businesses with talent across the Balkans and build AI-powered systems clients own. He hosts Scaling the Unscalable.',
  long: 'Engjell Rraklli is an Albanian entrepreneur and investor based in Tirana. He founded division5 in 2015 at the age of 23, initially as a game development studio before building a profitable service business. Today, division5 connects businesses with developers, marketers and other specialists across the Balkans. In 2025, he founded divisionAI to bring companies’ data, tools and workflows together in systems they own, with AI built in. His guiding belief is Build what lasts. He wants to help more people in Albania build world-class careers without having to leave and plans to back founders building for international markets. He hosts Scaling the Unscalable and speaks about building, growing and improving businesses.',
};

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}
