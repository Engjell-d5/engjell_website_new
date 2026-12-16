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
export const ONE_LINE =
  'Engjell Rraklli is an Albanian entrepreneur and investor based in Tirana, founder of division5 and divisionAI, and host of Scaling the Unscalable. His companies help businesses find the people they need and build AI-powered systems.';

export const BIOS = {
  short:
    'Engjell Rraklli is an Albanian entrepreneur and investor based in Tirana. He founded division5, a talent network across the Balkans, and divisionAI, which builds AI-powered business systems. He hosts Scaling the Unscalable.',
  medium:
    'Engjell Rraklli is an Albanian entrepreneur, investor and founder of division5 and divisionAI. He founded division5 in Tirana in 2015, aged 23. It became profitable within two years, has employed more than 500 people and served more than 100 clients. Today division5 is a talent network across the Balkans, and divisionAI builds AI-powered business systems. He supports founders and hosts Scaling the Unscalable.',
  long: 'Engjell Rraklli is an Albanian entrepreneur and investor based in Tirana. He founded division5 in 2015 at the age of 23, originally as a game development studio, before turning it into a profitable software services company. Since then, division5 has employed more than 500 people and served more than 100 clients, and it is now a talent network of developers and specialists across the Balkans. In 2025 he founded divisionAI to build AI-powered business systems around how companies work. Together, his companies help clients find the people they need and build systems they can keep improving. He focuses on sustainable service businesses and creating opportunities for people in Albania and the wider Balkans. He hosts Scaling the Unscalable and has spoken at BNA Tirana Conference, LEAPin Albania, the Albanian Developers Conference and KosICT.',
};

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}
