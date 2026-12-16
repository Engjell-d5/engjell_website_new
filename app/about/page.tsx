import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PRESS } from '@/lib/press';
import { JURY_AND_MENTORING, SPEAKING_CREDITS } from '@/lib/speaking';
import { FOUNDER_QUOTE, PROOF, RING_MILESTONES } from '@/lib/proof';
import { FOUNDING_YEAR, yearsInBusiness } from '@/lib/site';
import { VALUES } from '@/lib/values';
import { Rule } from '@/components/site/Frame';
import ChapterIndex from '@/components/site/ChapterIndex';
import RingCard, { type CardMilestone } from '@/components/site/RingCard';
import Motion from '@/components/site/Motion';
import './story.css';

/*
 * The story page, built to the Story Open Spread draft (16 Dec 2026): an
 * opening with a portrait and a pine note, four chapters in a book layout
 * with the index beside them, the journey (rings card, track record, quote),
 * why I build, values, beyond business, stages and press, questions, and
 * where to go next. The draft's present-tense lines about division5 use the
 * talent-network wording (his word, 16 Dec 2026: division5 no longer does
 * software). Layout styles: ./story.css.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

export const metadata: Metadata = createMetadata({
  title: 'My Story',
  description:
    'The story of Engjell Rraklli, from starting division5 in Tirana to building divisionAI, helping companies grow and backing founders in Albania and Kosovo.',
  path: '/about',
});

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const word = (n: number) => WORDS[n] ?? String(n);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The first FAQ answer. */
const SUMMARY =
  'Engjell Rraklli is an Albanian entrepreneur, investor and founder of division5 and divisionAI. Based in Tirana, he builds companies that help clients find the people they need and build AI-powered business systems, and shares lessons from his entrepreneurial journey.';

const CHAPTERS = [
  { id: 'chapter-one', title: 'The money ran out' },
  { id: 'chapter-two', title: 'Cheating on the business' },
  { id: 'chapter-three', title: 'Getting out of the way' },
  { id: 'chapter-four', title: 'Building beyond the first company' },
];

const FIRST_RING = PROOF.founded - (PROOF.foundedAt - PROOF.startedAt); // 2013

// The rings card's milestones, with the short names the year list shows.
const SHORT: Record<string, string> = {
  [FIRST_RING]: 'First business ideas',
  [PROOF.founded]: 'Founded division5',
  [PROOF.founded + PROOF.profitableWithinYears]: 'Became profitable',
  [PROOF.founded + (27 - PROOF.foundedAt)]: 'Global brand partnership',
  2025: 'Founded divisionAI',
};
const STORY_MILESTONES: CardMilestone[] = RING_MILESTONES.map((m) =>
  m.when === 'Today'
    ? { ...m, what: 'Building companies, sharing lessons and preparing to back other founders.', short: 'Today' }
    : { ...m, short: SHORT[m.year] ?? m.when },
);

const PROOF_STATS = [
  { n: String(PROOF.profitableWithinYears), t: 'Years to profitability.' },
  { n: PROOF.employedAlongTheWay, t: 'People employed since founding.' },
  { n: PROOF.peopleToday, t: 'People at division5 today.' },
  { n: PROOF.clients, t: `Clients served since ${PROOF.founded}.` },
  { n: PROOF.network, t: 'Professionals in our Balkan network.' },
];

// Visible copy and FAQPage schema come from this one list.
const FAQ = [
  { q: 'Who is Engjell Rraklli?', a: SUMMARY },
  {
    q: 'What does division5 do?',
    a: 'division5 is a talent network based in Tirana. Companies in Europe and beyond hire developers, marketers and other specialists from across the Balkans through it. It has served more than 100 clients since 2015.',
  },
  {
    q: 'How did he start?',
    a: 'division5 began as a game development studio in 2015. When the money ran out, it sold software development services to stay alive, and became profitable within two years.',
  },
  {
    q: 'Does he invest in other founders?',
    a: 'division5 plans to back three companies in 2027, with capital and support including office space, introductions, sales and mentoring.',
    link: { href: '/invest', label: 'Investment approach →' },
  },
  {
    q: 'Where is he based?',
    a: 'Tirana, Albania. He speaks at events across Albania and Kosovo and hosts the podcast Scaling the Unscalable.',
  },
];

// Only the two roles the draft shows. The BLOconomy entry in lib/speaking.ts
// is a candidacy and is never presented as a listing.
const JURY = JURY_AND_MENTORING.filter((j) => j.event === 'Albanian Skills' || j.event === 'Pirate Summit');

const STAGES = [...SPEAKING_CREDITS].sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`));

export default function About() {
  const years = yearsInBusiness();
  const rings = new Date().getFullYear() - FIRST_RING + 1;

  const profilePageData = {
    name: 'About Engjell Rraklli',
    url: `${siteUrl}/about`,
    mainEntity: { '@type': 'Person', ...PERSON },
  };
  const faqData = {
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main id="main-content" className="st sec-paper">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Story', url: '/about' }]} />
      <StructuredData type="ProfilePage" data={profilePageData} />
      <StructuredData type="FAQPage" data={faqData} />

      {/* Opening: the story's first lines beside a portrait, and a pine note into the chapters. */}
      <section className="st-hero" aria-labelledby="story-title">
        <div className="wrap st-grid">
          <div className="st-hero-copy">
            <p className="eyebrow">My story</p>
            <h1 id="story-title">Building on my own&nbsp;terms.</h1>
            <p className="st-hero-lead">I started building companies because I wanted the freedom to shape my own future.</p>
            <p className="st-hero-body">
              At {PROOF.startedAt}, I began testing business ideas. At {PROOF.foundedAt}, I founded division5 in Tirana.{' '}
              {cap(word(years))} years later, what I want to build goes beyond a company of my own: businesses that can stand on
              their own, opportunities for people here and technology others can keep building on.
            </p>
          </div>
          <dl className="st-hero-info">
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd>Tirana, Albania</dd>
            </div>
            <div>
              <dt className="eyebrow">Founded</dt>
              <dd>
                division5 ({PROOF.founded})
                <br />
                divisionAI (2025)
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Hosts</dt>
              <dd>Scaling the Unscalable</dd>
            </div>
          </dl>
          <figure className="st-hero-photo">
            <div className="st-photo">
              <Image
                src="/photos/studio-ringlight.jpg"
                alt="Engjell Rraklli at the microphone in the Scaling the Unscalable podcast studio"
                width={1600}
                height={2000}
                quality={85}
                priority
                sizes="(min-width: 1440px) 560px, (min-width: 680px) 40vw, 75vw"
                style={{ objectPosition: '50% 40%' }}
              />
            </div>
            <figcaption className="st-caption">In the Scaling the Unscalable studio.</figcaption>
          </figure>
          <div className="st-hero-note">
            <p>How I learned to build a business that could last without depending on me.</p>
            <a href="#chapters">
              Read the story <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* The four chapters, with the index beside them. */}
      <div className="wrap st-book" id="chapters">
        <nav className="st-chapter-nav" aria-label="Story chapters">
          <p className="eyebrow">In four chapters</p>
          <ChapterIndex chapters={CHAPTERS} />
          <div className="st-shortcuts">
            <a href="#journey">
              Timeline <span aria-hidden="true">↓</span>
            </a>
            <a href="#why">
              Why I build <span aria-hidden="true">↓</span>
            </a>
          </div>
        </nav>

        <div className="st-book-content">
          <section id="chapter-one" className="st-chapter st-ch1" aria-labelledby="chapter-one-title">
            <div className="st-chapter-grid">
              <div className="st-date num" aria-label={`${PROOF.founded}, age ${PROOF.foundedAt}`}>
                {PROOF.founded}
                <small>At {PROOF.foundedAt} · Tirana</small>
              </div>
              <div className="st-heading">
                <p className="eyebrow">The beginning</p>
                <h2 id="chapter-one-title" data-m="lines">The money ran out.</h2>
              </div>
              <div className="st-chapter-copy">
                <p>I founded division5 at {PROOF.foundedAt} as a game development company. I had no connections, no references and no experience.</p>
                <p>
                  The plan lasted until the money ran out, which didn’t take long. The only way to keep the company alive was to sell
                  software development services, so that’s what we did.
                </p>
                <p>
                  It became profitable within {word(PROOF.profitableWithinYears)} years. That work, one happy client at a time, became the
                  foundation of the company.
                </p>
              </div>
              <figure>
                <div className="st-photo" data-m="photo">
                  <Image
                    src="/photos/stage-kosict-slide.jpg"
                    alt="Engjell Rraklli on stage with a slide about his background in game development"
                    width={2000}
                    height={1500}
                    quality={85}
                    sizes="(min-width: 1440px) 520px, (min-width: 680px) 40vw, 75vw"
                  />
                </div>
                <figcaption className="st-caption">Speaking about my work and my background in game development.</figcaption>
              </figure>
            </div>
          </section>

          <section id="chapter-two" className="st-chapter st-ch2" aria-labelledby="chapter-two-title">
            <div className="st-chapter-grid">
              <div className="st-heading">
                <p className="eyebrow">Once we could pay salaries</p>
                <h2 id="chapter-two-title" data-m="lines">Cheating on the business.</h2>
              </div>
              <div className="st-chapter-copy">
                <p>
                  Once we could pay salaries, I kept trying to pivot into a product. Every attempt took my attention away from the business
                  that was paying those salaries, and none of the products got far enough to matter.
                </p>
                <p>I call it cheating on your business, and looking back, that’s exactly what I was doing.</p>
                <p>Nine other businesses I started along the way failed. division5 survived because it kept doing the one thing clients paid for.</p>
                <Link href="/journal" className="st-arrow">
                  More lessons in my notes <span aria-hidden="true">→</span>
                </Link>
              </div>
              <aside className="st-pull" aria-hidden="true">
                <blockquote>“I call it cheating on your business.”</blockquote>
                <p>Engjell Rraklli</p>
              </aside>
            </div>
          </section>

          <section id="chapter-three" className="st-chapter st-ch3" aria-labelledby="chapter-three-title">
            <div className="st-chapter-grid">
              <div className="st-heading">
                <p className="eyebrow">Eight years in</p>
                <h2 id="chapter-three-title" data-m="lines">Getting out of the way.</h2>
              </div>
              <figure>
                <div className="st-photo" data-m="photo">
                  <Image
                    src="/photos/stage-adc-room.jpg"
                    alt="Engjell Rraklli speaking to a full audience at the Albanian Developers Conference"
                    width={3200}
                    height={1800}
                    quality={85}
                    sizes="(min-width: 1440px) 820px, (min-width: 680px) 60vw, 75vw"
                  />
                </div>
                <figcaption className="st-caption">Albanian Developers Conference · Pristina, 2023</figcaption>
              </figure>
              <div className="st-chapter-copy">
                <p>
                  Clients were attached to me, not to the company. Every proposal and every difficult call waited for me, and I took that as a
                  sign I was essential. It was the opposite.
                </p>
                <p>We wrote down how the work gets done and used it to train new people. After that, losing someone slowed us down, but it didn’t stop us.</p>
                <p>
                  For me, that’s part of building something that lasts: building a business that can keep going without one person holding it
                  together.
                </p>
              </div>
            </div>
          </section>

          <section id="chapter-four" className="st-chapter st-ch4" aria-labelledby="chapter-four-title">
            <div className="st-chapter-grid">
              <div className="st-heading">
                <p className="eyebrow">Today</p>
                <h2 id="chapter-four-title" data-m="lines">Building beyond the first company.</h2>
              </div>
              <div className="st-chapter-copy">
                <p>division5 is now a talent network: companies hire developers and specialists from across the Balkans through it.</p>
                <p>
                  In 2025 I started divisionAI to build software around the way we work. division5 now runs on one system of our own. That
                  experience reinforced something I learned the hard way: lasting value comes from the way a business operates, not the latest
                  tool.
                </p>
                <p>Through both companies, we now help other businesses build capabilities they can keep improving.</p>
              </div>
              <p className="st-side-statement">I build companies that help other companies build what lasts.</p>
              <div className="st-companies">
                <article className="st-company">
                  <h3>division5</h3>
                  <p>Teams built to last. A talent network across the Balkans.</p>
                  <a href="https://division5.co" target="_blank" rel="noopener noreferrer" className="st-arrow">
                    Visit division5 <span aria-hidden="true">↗</span>
                  </a>
                </article>
                <article className="st-company is-pine">
                  <h3>divisionAI</h3>
                  <p>Intelligence built to last. AI-powered business systems.</p>
                  <a href="https://divisionai.co" target="_blank" rel="noopener noreferrer" className="st-arrow">
                    Visit divisionAI <span aria-hidden="true">↗</span>
                  </a>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* The journey: the rings card, the track record beside it, the founder quote. */}
      <section id="journey" className="st-journey scroll-mt-24" aria-labelledby="journey-title">
        <div className="wrap st-grid">
          <div className="st-journey-intro">
            <Rule />
            <p className="eyebrow">The journey</p>
            <h2 id="journey-title" data-m="lines">Every year had to be earned.</h2>
            <p>
              {cap(word(rings))} rings, one for every year since I began testing business ideas in {FIRST_RING}. Choose a milestone to
              explore what changed along the way.
            </p>
          </div>
          <RingCard milestones={STORY_MILESTONES} keyLabel={`${PROOF.founded} · the year division5 began`} />
          <aside className="st-proof" aria-labelledby="proof-heading">
            <p className="eyebrow">
              <span className="normal-case tracking-normal">division5</span> track record
            </p>
            <h3 id="proof-heading">
              <span className="num st-headline-number">{years}</span>
              Years in the market.
            </h3>
            <p>
              Founded in Tirana in {FOUNDING_YEAR}. Our longest-standing client has been with us for a decade.
            </p>
            <dl>
              {PROOF_STATS.map((s) => (
                <div key={s.t} className="st-stat">
                  <dd className="num">{s.n}</dd>
                  <dt>{s.t}</dt>
                </div>
              ))}
            </dl>
          </aside>
          <figure className="st-journey-quote">
            <blockquote>“{FOUNDER_QUOTE}”</blockquote>
            <figcaption className="st-caption">
              Engjell Rraklli · Founder of <span>division5</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Why I build */}
      <section id="why" className="st-purpose scroll-mt-24" aria-labelledby="purpose-title">
        <div className="wrap st-grid">
          <div className="st-purpose-head">
            <p className="eyebrow">Why I build</p>
            <h2 id="purpose-title" data-m="lines">The freedom to build a future here.</h2>
          </div>
          <div className="st-purpose-body">
            <p>I wanted the freedom to shape my own future. I want more people in Albania to have that same choice.</p>
            <p>
              If we build companies here that meet international standards, more people can pursue the careers they want without having to
              leave home. Building companies and backing founders is how I want to expand that choice.
            </p>
            <div className="st-actions">
              <Link href="/building-in-albania" className="st-arrow">
                Building in Albania <span aria-hidden="true">→</span>
              </Link>
              <Link href="/invest" className="st-arrow">
                My investment approach <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="st-values-sec" aria-labelledby="values-title">
        <div className="wrap st-grid">
          <div className="st-values-title">
            <Rule />
            <p className="eyebrow">Values</p>
            <h2 id="values-title" data-m="lines">How I build matters.</h2>
          </div>
          <ul className="st-values">
            {VALUES.map((v) => (
              <li key={v.name} className="st-value">
                <h3>{v.name}.</h3>
                <p>{v.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Beyond business: only facts already on the site (lib/speaking.ts, the podcast). */}
      <section className="st-community" aria-labelledby="community-title">
        <div className="wrap st-grid">
          <figure className="st-community-photo">
            <div className="st-photo" data-m="photo">
              <Image
                src="/photos/jury-albanian-skills-2024.jpg"
                alt="Engjell Rraklli seated with fellow jury members at Albanian Skills"
                width={1400}
                height={1131}
                quality={85}
                sizes="(min-width: 1440px) 700px, (min-width: 680px) 50vw, 75vw"
                style={{ objectPosition: '48% 48%' }}
              />
            </div>
            <figcaption className="st-caption">On the jury, Albanian Skills, 2024.</figcaption>
          </figure>
          <div className="st-community-copy">
            <p className="eyebrow">Beyond business</p>
            <h2 id="community-title" data-m="lines">Sharing what I’ve learned.</h2>
            <ul className="st-activities">
              {JURY.map((j) => (
                <li key={j.event} className="st-activity">
                  <div>
                    {j.event === 'Pirate Summit' ? 'Pirate Summit, Cologne' : j.event}
                    <small>
                      {j.role} · {j.years.replace(' to ', '–')}
                    </small>
                  </div>
                </li>
              ))}
              <li className="st-activity">
                <div>Talks across Albania and Kosovo</div>
                <Link href="/speaking">Speaking →</Link>
              </li>
              <li className="st-activity">
                <div>
                  Scaling the Unscalable
                  <small>Podcast host</small>
                </div>
                <Link href="/podcast">Podcast →</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Library: stages and press */}
      <section className="st-library" aria-label="Speaking and press">
        <div className="wrap st-grid">
          <div className="st-events">
            <p className="eyebrow">On stage</p>
            <h2>Where I’ve spoken.</h2>
            <details>
              <summary>Speaking appearances</summary>
              <ul className="st-event-list">
                {STAGES.map((s) => (
                  <li key={`${s.event}-${s.year}`} className="st-event-row">
                    <span>{s.year}</span>
                    <span>
                      {s.event} · {s.location.split(',')[0]}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
            <Link href="/speaking" className="st-arrow">
              Book a talk <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div id="press" className="st-press">
            <p className="eyebrow">In the press</p>
            <h2>Where I’ve been featured.</h2>
            {[...PRESS]
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((p) => (
                <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="st-press-item">
                  <span className="eyebrow">
                    {p.outlet} · {p.date.slice(0, 4)}
                  </span>
                  {p.title} <span aria-hidden="true">↗</span>
                </a>
              ))}
            <Link href="/press" className="st-arrow">
              Press kit and bios <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="st-faq" aria-labelledby="faq-title">
        <div className="wrap st-grid">
          <div className="st-faq-title">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title">What people ask.</h2>
          </div>
          <div className="st-questions">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>
                  {f.a}
                  {f.link && (
                    <>
                      {' '}
                      <Link href={f.link.href} className="st-arrow">
                        {f.link.label}
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Where to go next */}
      <section className="st-next" aria-labelledby="next-title">
        <div className="wrap st-grid">
          <h2 id="next-title" data-m="lines">What are you building?</h2>
          <div className="st-next-actions">
            <p>If you’re building something you want to be proud of in ten years, let’s talk.</p>
            <div className="st-actions">
              <Link href="/ventures" className="btn btn-primary">
                Explore my companies <span aria-hidden="true">→</span>
              </Link>
              <Link href="/journal" className="st-arrow">
                Read my notes <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
