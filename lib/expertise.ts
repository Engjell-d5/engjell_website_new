/**
 * The four things he wants to be found for, each with the evidence the site
 * already publishes. Rendered on /about, listed in /llms.txt, and folded into
 * the Person schema's knowsAbout, so the claim reads the same to a visitor, a
 * search engine and an assistant.
 *
 * Every sentence traces to copy that already exists: the about chapters, the
 * 85%+ figure (lib/bio.ts), lib/speaking.ts, lib/ventures.ts and the
 * "Why I build in Albania" section of /about.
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
  // Business first (his call, 15 Dec 2026): engineering teams lead, and
  // automation is one area among four, not the headline.
  {
    name: 'Building software engineering teams in Albania and Kosovo',
    body: 'I’ve been building engineering teams in Albania since 2015. First for division5’s own client projects, and now as a marketplace that vets engineers across the Balkans for companies in Europe and beyond.',
    link: { href: 'https://division5.co', label: 'division5' },
  },
  {
    name: 'Automating a service business',
    body: 'At division5 we’ve automated more than 85% of our processes with agents and workflows, and a person still approves everything we send out. divisionAI builds the same kind of systems for other companies.',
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
