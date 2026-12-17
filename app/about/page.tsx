import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PRESS } from '@/lib/press';
import { JURY_AND_MENTORING, SPEAKING_CREDITS } from '@/lib/speaking';
import { FOUNDER_QUOTE, PROOF, RING_MILESTONES } from '@/lib/proof';
import { yearsInBusiness, yearsInBusinessWord } from '@/lib/site';
import { VALUES } from '@/lib/values';
import { Rule } from '@/components/site/Frame';
import ChapterIndex from '@/components/site/ChapterIndex';
import RingCard, { type CardMilestone } from '@/components/site/RingCard';
import Motion from '@/components/site/Motion';
import './story.css';

/*
 * The story page, built to the Story Open Spread draft (16 Dec 2026), copy
 * from the final copy master Edition 06 (17 Dec 2026): an opening with a
 * stage photo and a pine note, four chapters in a book layout with the index
 * beside them, the years (rings card, track record, quote), why I build,
 * values, beyond business, stages and press, questions, and where to go
 * next. Layout styles: ./story.css.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

export const metadata: Metadata = createMetadata({
  title: 'My Story',
  description:
    'The story of Engjell Rraklli, from starting division5 in Tirana to building divisionAI, helping companies grow and backing founders in Albania and Kosovo.',
  path: '/about',
});

/** The first FAQ answer. */
const SUMMARY =
  'Engjell Rraklli is an Albanian entrepreneur, investor and founder of division5 and divisionAI. Based in Tirana, he builds companies that help businesses find talent and build AI-powered systems they own. He shares practical lessons from his entrepreneurial journey.';

const CHAPTERS = [
  { id: 'chapter-one', title: 'The money ran out', when: `${PROOF.founded} · at ${PROOF.foundedAt}` },
  { id: 'chapter-two', title: 'Cheating on the business', when: 'Once we could pay salaries' },
  { id: 'chapter-three', title: 'Getting out of the way', when: 'Eight years in' },
  { id: 'chapter-four', title: 'Building beyond the first company', when: 'Today' },
];

const FIRST_RING = PROOF.founded - (PROOF.foundedAt - PROOF.startedAt); // 2013

// The rings card's milestones, with the short names the year list shows.
const SHORT: Record<string, string> = {
  [FIRST_RING]: 'First business ideas',
  [PROOF.founded]: 'Founded division5',
  [PROOF.founded + PROOF.profitableWithinYears]: 'Became profitable',
  2019: 'International brand',
  2025: 'Founded divisionAI',
};
const STORY_MILESTONES: CardMilestone[] = RING_MILESTONES.map((m) =>
  m.when === 'Today'
    ? { ...m, what: 'Building companies, sharing lessons and preparing to back other founders.', short: 'Today' }
    : { ...m, short: SHORT[m.year] ?? m.when },
);

const PROOF_STATS = [
  { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitable' },
  { n: PROOF.employedAlongTheWay, t: 'People employed along the way' },
  { n: PROOF.peopleToday, t: 'People at division5 today' },
  { n: PROOF.network, t: 'Professionals in our network across the Balkans' },
  { n: PROOF.clients, t: 'Clients served' },
];

// Visible copy and FAQPage schema come from this one list.
const FAQ: { q: string; a: string; link?: { href: string; label: string } }[] = [
  { q: 'Who is Engjell Rraklli?', a: SUMMARY },
  {
    q: 'What does division5 do?',
    a: 'division5 is a talent network based in Tirana. It connects businesses with developers, marketers and other specialists across the Balkans and has served more than 100 clients since 2015.',
  },
  {
    q: 'How did he start?',
    a: 'division5 began as a game development studio in 2015. When the money ran out, it sold software development services to stay alive, and became profitable within two years.',
  },
  {
    q: 'Does he invest in other founders?',
    a: 'division5 plans to back three companies in 2027, with capital and support including office space, introductions, sales and mentoring.',
  },
  {
    q: 'Where is he based?',
    a: 'Tirana, Albania. He speaks at events across Albania and Kosovo and hosts the podcast Scaling the Unscalable.',
  },
];

// Only the two roles the draft shows. The BLOconomy entry in lib/speaking.ts
// is a candidacy and is never presented as a listing.
const JURY = JURY_AND_MENTORING.filter((j) => j.event === 'Albanian Skills' || j.event === 'Pirate Summit');

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/engjell-rraklli-a8b20a68/' },
  { label: 'X', href: 'https://x.com/RraklliEngjell' },
  { label: 'YouTube', href: 'https://www.youtube.com/@engjellrraklli' },
  { label: 'Podcast', href: '/podcast' },
];

const STAGES = [...SPEAKING_CREDITS].sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`));

export default function About() {
  const years = yearsInBusiness();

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
            <p className="eyebrow">The story · Albanian entrepreneur</p>
            <h1 id="story-title">Building on my own&nbsp;terms.</h1>
            <p className="st-hero-body">
              I wanted to build a company on my own terms. For years, the hardest part was learning how to build one that didn’t
              depend on me. This is the story of how a small game studio in Tirana became a profitable business, what I learned from
              the companies that failed and why my ambitions today extend beyond my first company.
            </p>
          </div>
          <dl className="st-hero-info">
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd>Tirana, Albania</dd>
            </div>
            <div>
              <dt className="eyebrow">Founded</dt>
              <dd>division5 ({PROOF.founded}), divisionAI (2025)</dd>
            </div>
            <div>
              <dt className="eyebrow">Hosts</dt>
              <dd>Scaling the Unscalable</dd>
            </div>
          </dl>
          <figure className="st-hero-photo">
            <div className="st-photo">
              <Image
                src="/photos/stage-adc-crowd.jpg"
                alt="Engjell Rraklli speaking to a full room at the Albanian Developers Conference 2023 in Pristina"
                width={1600}
                height={2000}
                quality={85}
                priority
                sizes="(min-width: 1440px) 560px, (min-width: 680px) 40vw, 75vw"
                style={{ objectPosition: '50% 45%' }}
              />
            </div>
            <figcaption className="st-caption">Albanian Developers Conference, Pristina, 2023.</figcaption>
          </figure>
          <div className="st-hero-note">
            <p>{yearsInBusinessWord()} years of building, one lesson at a time.</p>
            <a href="#chapters">
              In four chapters <span aria-hidden="true">↓</span>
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
                <p className="eyebrow">Chapter 01 · {PROOF.founded} · At {PROOF.foundedAt}</p>
                <h2 id="chapter-one-title" data-m="lines">The money ran out</h2>
              </div>
              <div className="st-chapter-copy">
                <p>I founded division5 at {PROOF.foundedAt} as a game development company. I had no connections, no references and no experience.</p>
                <p>
                  The plan lasted until the money ran out, which didn’t take long. The only way to keep the company alive was to sell
                  software development services, so that’s what we did.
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
                <p className="eyebrow">Chapter 02 · Once we could pay salaries</p>
                <h2 id="chapter-two-title" data-m="lines">Cheating on the business</h2>
              </div>
              <div className="st-chapter-copy">
                <p>
                  Once we could pay salaries, I kept trying to pivot into a product. Every attempt took my attention away from the business
                  that was paying those salaries, and none of the products got far enough to matter.
                </p>
                <p>I call it cheating on your business, and looking back, that’s exactly what I was doing.</p>
                <p>Nine other businesses I started along the way failed. division5 survived because it kept doing the one thing clients paid for.</p>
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
                <p className="eyebrow">Chapter 03 · Eight years in</p>
                <h2 id="chapter-three-title" data-m="lines">Getting out of the way</h2>
              </div>
              <figure>
                <div className="st-photo" data-m="photo">
                  <Image
                    src="/photos/quote-conversation.jpg"
                    alt="Engjell Rraklli in conversation at an event"
                    width={1600}
                    height={1200}
                    quality={85}
                    sizes="(min-width: 1440px) 820px, (min-width: 680px) 60vw, 75vw"
                  />
                </div>
              </figure>
              <div className="st-chapter-copy">
                <p>
                  Clients were attached to me, not to the company. Every proposal and every difficult call waited for me, and I took that as a
                  sign I was essential. It was the opposite.
                </p>
                <p>We wrote down how the work gets done and used it to train new people. After that, losing someone slowed us down, but it didn’t stop us.</p>
              </div>
            </div>
          </section>

          <section id="chapter-four" className="st-chapter st-ch4" aria-labelledby="chapter-four-title">
            <div className="st-chapter-grid">
              <div className="st-heading">
                <p className="eyebrow">Chapter 04 · Today</p>
                <h2 id="chapter-four-title" data-m="lines">Building beyond the first company</h2>
              </div>
              <div className="st-chapter-copy">
                <p>Today, division5 connects businesses with developers, marketers and other specialists across the Balkans.</p>
                <p>
                  In 2025, I started divisionAI. We began by bringing division5’s own data, workflows and tools together in one system we
                  own. That experience reinforced something I learned the hard way: lasting value comes from the way a business operates,
                  not the latest tool.
                </p>
                <p>
                  Through both companies, we now help other businesses find the people and build the systems they need to grow. I’m also
                  sharing what I’ve learned through writing, speaking and conversations with founders.
                </p>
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
            <h2 id="journey-title" data-m="lines">The years that shaped me.</h2>
            <p>Each ring represents a year since I started exploring business ideas in {FIRST_RING}.</p>
          </div>
          <RingCard milestones={STORY_MILESTONES} keyLabel={`${PROOF.founded} · the year division5 began`} />
          <aside className="st-proof" aria-labelledby="proof-heading">
            <p className="eyebrow">
              <span className="normal-case tracking-normal">division5</span> track record
            </p>
            <h3 id="proof-heading">
              <span className="num st-headline-number">{years}</span>
              Years in the market since founding division5 in {PROOF.founded}
            </h3>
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
            <figcaption className="st-caption">Engjell Rraklli</figcaption>
          </figure>
        </div>
      </section>

      {/* Why I build */}
      <section id="why" className="st-purpose scroll-mt-24" aria-labelledby="purpose-title">
        <div className="wrap st-grid">
          <div className="st-purpose-head">
            <p className="eyebrow">Why I build</p>
            <h2 id="purpose-title" data-m="lines">A career shouldn’t mean leaving home.</h2>
          </div>
          <div className="st-purpose-body">
            <p>
              I wanted the freedom to shape my own future. Today, I want the next generation in Albania to have that same freedom: to
              build world-class careers without having to leave. Building companies and backing founders is my way of making that
              possible.
            </p>
            <div className="st-actions">
              <Link href="/building-in-albania" className="st-arrow">
                Explore Building in Albania <span aria-hidden="true">→</span>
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
            <h2 id="values-title" data-m="lines">What I believe.</h2>
          </div>
          <ul className="st-values">
            {VALUES.map((v) => (
              <li key={v.name} className="st-value">
                <h3>{v.name}</h3>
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
                      {j.role} · {j.years}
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
                  {p.title}
                  <span className="st-press-read">
                    Read the article <span aria-hidden="true">↗</span>
                  </span>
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

      {/* Follow along, then where to go next. */}
      <section className="st-next" aria-labelledby="next-title">
        <div className="wrap st-grid">
          <div className="st-next-head">
            <h2 id="next-title" data-m="lines">Build what lasts.</h2>
            <div className="st-follow">
              <p>Follow along.</p>
              <ul>
                {SOCIAL.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('/') ? (
                      <Link href={l.href} className="st-arrow">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="st-arrow">
                        {l.label} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="st-next-actions">
            <div className="st-actions">
              <Link href="/work" className="btn btn-primary">
                Work with me <span aria-hidden="true">→</span>
              </Link>
              <Link href="/ventures" className="st-arrow">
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
