import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PRESS } from '@/lib/press';
import { JURY_AND_MENTORING, SPEAKING_CREDITS } from '@/lib/speaking';
import { FOUNDER_QUOTE, PROOF, RING_MILESTONES } from '@/lib/proof';
import { yearsInBusiness } from '@/lib/site';
import { VALUES } from '@/lib/values';
import { VENTURES } from '@/lib/ventures';
import { Rule } from '@/components/site/Frame';
import ChapterIndex from '@/components/site/ChapterIndex';
import RingCard, { type CardMilestone } from '@/components/site/RingCard';
import Motion from '@/components/site/Motion';
import './story.css';

/*
 * The story page, the memoir to the homepage's manifesto (Story refinement,
 * 17 Dec 2026, on the Story Open Spread layout and the Edition 06 copy):
 * a warm stone opening with the first lines in graphite and a candid photo,
 * a compact chapter index that stays in view, four chapters that each get
 * their own composition (text-led; his words on stone; a wide documentary
 * photo; the companies as an uneven spread), the rings on pine, the track
 * record on stone, why I build, values set as type, community and stages on
 * stone, questions, and where to go next. No ER and no graphics behind text.
 * Layout styles: ./story.css.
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

// Three numbers only (design audit, 17 Dec 2026): today's team and network
// are already on Home and Companies, so the Story keeps the ones about the journey.
const PROOF_STATS = [
  { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitable' },
  { n: PROOF.employedAlongTheWay, t: 'People employed along the way' },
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

      {/* Opening, on warm stone (Story refinement, 17 Dec 2026): the memoir's first lines in graphite, so the pine
          stays the brand statement's, three facts, and a candid photo that is not the homepage portrait. */}
      <section className="st-hero" aria-labelledby="story-title">
        <div className="wrap st-hero-grid">
          <div className="st-hero-copy">
            <p className="eyebrow">The story</p>
            <h1 id="story-title">Building on my own&nbsp;terms.</h1>
            <p className="st-hero-body">
              I wanted to build a company on my own terms. For years, the hardest part was learning how to build one that didn’t
              depend on me.
            </p>
            <a href="#chapters" className="st-arrow">
              Explore the four chapters <span aria-hidden="true">↓</span>
            </a>
            <dl className="st-hero-info">
              <div>
                <dt className="eyebrow">Based in</dt>
                <dd>Tirana, Albania</dd>
              </div>
              <div>
                <dt className="eyebrow">Founded</dt>
                <dd>
                  division5 <span aria-hidden="true">·</span> divisionAI
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Hosts</dt>
                <dd>Scaling the Unscalable</dd>
              </div>
            </dl>
          </div>
          <figure className="st-hero-photo">
            <div className="st-photo">
              <Image
                src="/photos/kosict-listening.jpg"
                alt="Engjell Rraklli listening to another attendee between sessions at KosICT"
                width={2000}
                height={1500}
                quality={85}
                priority
                sizes="(min-width: 1440px) 520px, (min-width: 768px) 38vw, 100vw"
                style={{ objectPosition: '74% 40%' }}
              />
            </div>
            <figcaption className="st-caption">Between sessions at KosICT, Pristina, 2023.</figcaption>
          </figure>
        </div>
      </section>

      {/* The four chapters, each in its own composition, under a compact index that stays in view while they are read. */}
      <div className="st-chapters" id="chapters">
        <nav className="st-chapter-nav" aria-label="Story chapters">
          <div className="wrap st-chapter-nav-inner">
            <p className="st-chapter-nav-label" aria-hidden="true">
              In four chapters
            </p>
            <ChapterIndex chapters={CHAPTERS} />
          </div>
        </nav>

        {/* 01, the beginning: quiet and text-led. The year carries it; early photos can join it when there are some. */}
        <section id="chapter-one" className="st-chapter st-ch1" aria-labelledby="chapter-one-title">
          <div className="wrap st-ch1-grid">
            <p className="st-ch1-year num" aria-hidden="true">
              {PROOF.founded}
              <small>At {PROOF.foundedAt} · Tirana</small>
            </p>
            <div className="st-ch1-text">
              <p className="eyebrow st-chapter-eyebrow">Chapter 01 · The beginning</p>
              <h2 id="chapter-one-title" data-m="lines">
                The money ran out.
              </h2>
              <div className="st-read">
                <p>
                  I founded division5 at {PROOF.foundedAt} as a game development company. I had no connections, no references and no
                  experience.
                </p>
                <p>
                  The plan lasted until the money ran out, which didn’t take long. The only way to keep the company alive was to sell
                  software development services, so that’s what we did.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02, the turning point, on stone: his own words are the picture. */}
        <section id="chapter-two" className="st-chapter st-ch2" aria-labelledby="chapter-two-title">
          <div className="wrap st-ch2-grid">
            <div className="st-ch2-head">
              <p className="eyebrow st-chapter-eyebrow">Chapter 02 · The turning point</p>
              <h2 id="chapter-two-title" data-m="lines">
                Cheating on the business.
              </h2>
            </div>
            <figure className="st-ch2-quote">
              <blockquote>
                <p>“I call it cheating on your business.”</p>
              </blockquote>
            </figure>
            <div className="st-read st-ch2-copy">
              <p>
                Once we could pay salaries, I kept trying to pivot into a product. Every attempt took my attention away from the business
                that was paying those salaries, and none of the products got far enough to matter.
              </p>
              <p>I call it cheating on your business, and looking back, that’s exactly what I was doing.</p>
              <p>Nine other businesses I started along the way failed. division5 survived because it kept doing the one thing clients paid for.</p>
            </div>
          </div>
        </section>

        {/* 03, the lesson: people first, in a wide documentary picture, then the text. */}
        <section id="chapter-three" className="st-chapter st-ch3" aria-labelledby="chapter-three-title">
          <div className="wrap">
            <figure className="st-ch3-photo">
              <div className="st-photo" data-m="photo">
                <Image
                  src="/photos/quote-conversation.jpg"
                  alt="Engjell Rraklli in conversation with another attendee at KosICT"
                  width={1600}
                  height={1200}
                  quality={85}
                  sizes="(min-width: 1440px) 1312px, 100vw"
                />
              </div>
              <figcaption className="st-caption">In conversation at KosICT, Pristina, 2023.</figcaption>
            </figure>
            <div className="st-ch3-grid">
              <div className="st-ch3-head">
                <p className="eyebrow st-chapter-eyebrow">Chapter 03 · The lesson · Eight years in</p>
                <h2 id="chapter-three-title" data-m="lines">
                  Getting out of the way.
                </h2>
              </div>
              <div className="st-read">
                <p>
                  Clients were attached to me, not to the company. Every proposal and every difficult call waited for me, and I took that as a
                  sign I was essential. It was the opposite.
                </p>
                <p>We wrote down how the work gets done and used it to train new people. After that, losing someone slowed us down, but it didn’t stop us.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 04, the evolution: the text, then the two companies as an uneven spread. */}
        <section id="chapter-four" className="st-chapter st-ch4" aria-labelledby="chapter-four-title">
          <div className="wrap">
            <div className="st-ch4-grid">
              <div className="st-ch4-head">
                <p className="eyebrow st-chapter-eyebrow">Chapter 04 · The evolution</p>
                <h2 id="chapter-four-title" data-m="lines">
                  Building beyond the first company.
                </h2>
              </div>
              <div className="st-read">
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
            <div className="st-spread">
              {VENTURES.map((v) => (
                <Link key={v.name} href={`/ventures#${v.name.toLowerCase()}`} className={`st-co st-co-${v.name.toLowerCase()}`}>
                  <span className="st-co-since">Since {v.since}</span>
                  <span className="st-co-name">{v.name}</span>
                  <span className="st-co-line">{v.line}</span>
                  <span className="st-co-more">
                    About {v.name} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* The journey, the page's one pine moment: the rings, read at your own pace. */}
      <section id="journey" className="st-journey sec-forest scroll-mt-24" aria-labelledby="journey-title">
        <div className="wrap st-grid">
          <div className="st-journey-intro">
            <Rule />
            <p className="eyebrow">The journey</p>
            <h2 id="journey-title" data-m="lines">
              The years that shaped me.
            </h2>
            <p>Each ring represents a year since I started exploring business ideas in {FIRST_RING}.</p>
          </div>
          <RingCard milestones={STORY_MILESTONES} keyLabel={`${PROOF.founded} · the year division5 began`} />
        </div>
      </section>

      {/* Track record, on stone and compact: the founder quote beside the numbers it rests on. */}
      <section className="st-record" aria-labelledby="proof-heading">
        <div className="wrap st-grid">
          <figure className="st-record-quote">
            <blockquote>“{FOUNDER_QUOTE}”</blockquote>
            <figcaption className="st-caption">Engjell Rraklli</figcaption>
          </figure>
          <div className="st-record-stats">
            <p className="eyebrow" id="proof-heading">
              <span className="normal-case tracking-normal">division5</span> track record
            </p>
            <dl>
              {[{ n: String(years), t: `Years in the market since ${PROOF.founded}` }, ...PROOF_STATS].map((s) => (
                <div key={s.t} className="st-stat">
                  <dd className="num">{s.n}</dd>
                  <dt>{s.t}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Why I build: people, not a portrait. */}
      <section id="why" className="st-purpose scroll-mt-24" aria-labelledby="purpose-title">
        <div className="wrap st-grid">
          <figure className="st-purpose-photo">
            <div className="st-photo" data-m="photo">
              <Image
                src="/photos/adc-audience.jpg"
                alt="Young developers in the audience at the Albanian Developers Conference"
                width={2000}
                height={1333}
                quality={85}
                sizes="(min-width: 1440px) 700px, (min-width: 960px) 50vw, 100vw"
              />
            </div>
            <figcaption className="st-caption">In the audience at the Albanian Developers Conference, Pristina, 2023.</figcaption>
          </figure>
          <div className="st-purpose-copy">
            <p className="eyebrow">Why I build</p>
            <h2 id="purpose-title" data-m="lines">
              A career shouldn’t mean leaving home.
            </h2>
            <p>
              I wanted the freedom to shape my own future. Today, I want the next generation in Albania to have that same freedom: to
              build world-class careers without having to leave. Building companies and backing founders is my way of making that
              possible.
            </p>
            <Link href="/building-in-albania" className="st-arrow">
              Explore Building in Albania <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* What I believe: set as type, one value to a line. */}
      <section className="st-values-sec" aria-labelledby="values-title">
        <div className="wrap">
          <div className="st-values-title">
            <p className="eyebrow">Values</p>
            <h2 id="values-title" data-m="lines">
              What I believe.
            </h2>
          </div>
          <ol className="st-values">
            {VALUES.map((v, i) => (
              <li key={v.name} className="st-value">
                <span className="st-value-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{v.name}</h3>
                <p>{v.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Community and speaking, on stone: the jury photo, what he does beyond business, stages and press. */}
      <div className="st-stone">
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
                  sizes="(min-width: 1440px) 700px, (min-width: 680px) 50vw, 100vw"
                  style={{ objectPosition: '48% 48%' }}
                />
              </div>
              <figcaption className="st-caption">On the jury, Albanian Skills, 2024.</figcaption>
            </figure>
            <div className="st-community-copy">
              <p className="eyebrow">Beyond business</p>
              <h2 id="community-title" data-m="lines">
                Sharing what I’ve learned.
              </h2>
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

        <section className="st-library" aria-label="Speaking and press">
          <div className="wrap st-grid">
            <div className="st-events">
              <p className="eyebrow">On stage</p>
              <h2>Where I’ve spoken.</h2>
              <ul className="st-event-list">
                {STAGES.slice(0, 6).map((s) => (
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
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 4)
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
      </div>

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
