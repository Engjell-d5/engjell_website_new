/**
 * The proof, as numbers (brand platform, docs/redesign-2026-12). Repeated
 * everywhere: homepage, story, companies, press, bios. One list so they
 * never disagree. Change a number only on his word.
 *
 * The 2016 client relationship belongs in the homepage proof row only, never
 * in a timeline list (his call, 15 Dec 2026).
 */
export const PROOF = {
  /** Age he started testing business ideas. */
  startedAt: 21,
  /** division5 founded in Tirana, at 23. */
  founded: 2015,
  foundedAt: 23,
  /** Profitable within this many years of founding (at 25). */
  profitableWithinYears: 2,
  profitableAt: 25,
  employedAlongTheWay: '500+',
  /** People at division5 today: '50+' in stats, peopleTodayWords in sentences (his word, 16 Dec 2026). */
  peopleToday: '50+',
  peopleTodayWords: 'more than 50',
  /** division5's network of professionals in the Balkans (his word, 16 Dec 2026). */
  network: '4,000+',
  networkSq: '4.000+',
  networkWords: 'more than 4,000',
  clients: '100+',
  /** Homepage proof row only. */
  longestClientSince: 2016,
} as const;

/**
 * Who he is, in one line: the homepage's second screen. Replaced the origin
 * line there after the brand review (16 Dec 2026): the origin story lives on
 * /about, the homepage introduces the whole person.
 */
export const INTRO_LINE =
  'I build companies from Albania that help businesses build what lasts. Through division5 and divisionAI, we help them find the people they need and build AI-powered business systems. I also back founders and share what I learn along the way.';

/** The origin line, for the story page and long bios only. */
export const ORIGIN_LINE =
  'I started in Tirana with no connections, and built division5 one happy client at a time.';

/** The founder quote, signed. Homepage and story page. */
export const FOUNDER_QUOTE =
  'One happy client at a time started as the only way I could build. Eleven years later, it’s the only way I want to.';

/** Timeline from 21 to today (copy master Edition 06, 17 Dec 2026). */
export const TIMELINE = [
  { when: `At ${PROOF.startedAt} · 2013`, what: 'Started exploring business ideas.' },
  { when: `At ${PROOF.foundedAt} · ${PROOF.founded}`, what: 'Founded division5 in Tirana.' },
  { when: `${PROOF.founded + PROOF.profitableWithinYears}`, what: 'division5 became profitable.' },
  { when: '2019', what: 'Began building division5 as an international brand.' },
  { when: '2025', what: 'Founded divisionAI.' },
  { when: 'Today', what: 'Building companies, sharing lessons and preparing to back other founders.' },
];

/**
 * The same timeline with years, for the rings (RingPicker on Home, the story
 * page): the milestone shows when its ring is picked. Words from the final
 * copy master, Edition 06 (17 Dec 2026).
 */
export const RING_MILESTONES = [
  { year: PROOF.founded - (PROOF.foundedAt - PROOF.startedAt), when: `At ${PROOF.startedAt}`, what: 'Started exploring business ideas.' },
  { year: PROOF.founded, when: `At ${PROOF.foundedAt}`, what: 'Founded division5 in Tirana.' },
  { year: PROOF.founded + PROOF.profitableWithinYears, when: '', what: 'division5 became profitable.' },
  { year: 2019, when: '', what: 'Began building division5 as an international brand.' },
  { year: 2025, when: '', what: 'Founded divisionAI.' },
  { year: new Date().getFullYear(), when: 'Today', what: 'Building companies, sharing lessons and preparing to back other founders.' },
];

/** Some of the companies division5 works with (logos from division5.co). */
export const CLIENT_LOGOS = [
  { src: '/clients/logo-kpmg.png', alt: 'KPMG Advisory', h: 34 },
  { src: '/clients/logo-esprinet.png', alt: 'Esprinet', h: 30 },
  { src: '/clients/logo-digited.png', alt: 'Digit’Ed', h: 30 },
  { src: '/clients/logo-chargecloud.png', alt: 'Chargecloud', h: 26 },
  { src: '/clients/logo-circle-garage.png', alt: 'Circle Garage', h: 34 },
  { src: '/clients/logo-rausgegangen.png', alt: 'Rausgegangen', h: 44 },
  { src: '/clients/logo-synapsia.png', alt: 'Synapsia', h: 26 },
  { src: '/clients/logo-tonsturm.png', alt: 'Tonsturm', h: 28 },
];
