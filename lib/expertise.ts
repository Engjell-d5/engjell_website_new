/**
 * The four things he wants to be found for, each with the evidence the site
 * already publishes. Rendered on /about, listed in /llms.txt, and folded into
 * the Person schema's knowsAbout, so the claim reads the same to a visitor, a
 * search engine and an assistant.
 *
 * Every sentence traces to copy that already exists: the Home and Story
 * copy (division5 as a talent network, 16 Dec 2026), lib/speaking.ts,
 * lib/ventures.ts and the "Why I build in Albania" section of /about. The
 * 85% automation figure stays out until he says what it counts.
 * Add a claim here only once it is true and public somewhere else on the site.
 */
export interface ExpertiseArea {
  /** Short heading, also used as a knowsAbout entry. */
  name: string;
  body: string;
  /** Where the proof lives, on this site or a venture's. */
  link: { href: string; label: string };
}

export const EXPERTISE: ExpertiseArea[] = [
  // Business first (his call, 15 Dec 2026): teams lead, and automation is
  // one area among four, not the headline. division5 is a talent network
  // now (his words, 16 Dec 2026); the software years are its history.
  {
    name: 'Building teams in Albania and Kosovo',
    body: 'I’ve been building teams in Albania since 2015. Today division5 is a talent network: we help companies hire developers and specialists from more than 4,000 professionals across the Balkans.',
    link: { href: 'https://division5.co', label: 'division5' },
  },
  {
    name: 'Automating a service business',
    body: 'At division5 we use agents and workflows across our own operations, and a person still approves everything we send out. divisionAI builds AI systems for other businesses.',
    link: { href: '/speaking', label: 'Talks and topics' },
  },
  {
    name: 'Scaling service businesses',
    body: 'I spent eight years as the bottleneck in my own service business before I learned how to get out of the way. The playbook came out of that.',
    link: { href: '/playbook', label: 'The free playbook' },
  },
  {
    name: 'The Albanian tech ecosystem',
    body: 'Too many of Albania’s best people leave. I want to build companies in Tirana that can compete with anyone, so young engineers can grow into senior roles without leaving the country.',
    link: { href: '/journal/the-silicon-valley-illusion', label: 'The Silicon Valley Illusion' },
  },
];
