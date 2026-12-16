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
export const ONE_LINE =
  'Engjell Rraklli is an Albanian entrepreneur and investor, and the founder of division5 and divisionAI, two companies built in Tirana for clients abroad.';

// The three bios from the press kit (docs/redesign-2026-12/pages/press.html).
// Each opens with ONE_LINE. Rewritten 15 Dec 2026 without the AI-integration
// positioning; profiles that carry the old text need the new one pasted in.
export const BIOS = {
  short: `${ONE_LINE} He backs founders in Albania and Kosovo and hosts the podcast Scaling the Unscalable.`,
  medium: `${ONE_LINE} He founded division5 in 2015, at 23, and grew it into a profitable software engineering company that has employed more than 500 people and served more than 100 clients; more than 50 people work there today. His work is about building companies that last, backing founders, and giving more people in Albania the choice to build their careers at home. He hosts the podcast Scaling the Unscalable.`,
  long: `${ONE_LINE} He was 23 when he founded division5, with no outside money and no connections, and the company began as a game development studio. When the little money he had ran out, division5 sold software development services to stay alive, and became profitable within two years. Since then it has employed more than 500 people and served more than 100 clients; more than 50 people work there today. Along the way he learned to stop chasing new products and to build systems so the company no longer depended on him. In 2025 he founded divisionAI, his R&D company for AI. From 2027, division5 will back three companies built in Albania or Kosovo to sell abroad. He hosts the podcast Scaling the Unscalable and has spoken at BNA Tirana Conference, LEAPin Albania, the Albanian Developers Conference and KosICT.`,
};

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}
