import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { VENTURES } from '@/lib/ventures';
import { PROOF } from '@/lib/proof';
import { yearsInBusiness } from '@/lib/site';
import { Rule } from '@/components/site/Frame';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import Motion from '@/components/site/Motion';
import './companies.css';

/*
 * Companies, built to the Companies Open Spread draft (16 Dec 2026): an
 * opening spread with a company index, a full spread for division5, a stone
 * band for divisionAI, then investing beside the story. The draft's
 * present-tense division5 lines use the talent-network wording (his word,
 * 16 Dec 2026); software stays in how it started. The client list stays the
 * logo carousel he asked for. Layout styles: ./companies.css.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';
const FOUNDER = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Engjell Rraklli',
  url: siteUrl,
} as const;

export const metadata: Metadata = createMetadata({
  title: 'Companies',
  description:
    'division5 and divisionAI are two companies founded by Engjell Rraklli in Tirana: a talent network across the Balkans, and a company that builds AI-powered business systems.',
  path: '/ventures',
});

const D5_STATS = [
  { n: PROOF.peopleToday, t: 'People at division5 today' },
  { n: PROOF.network, t: 'Professionals in our network across the Balkans' },
  { n: PROOF.employedAlongTheWay, t: 'People employed along the way' },
  { n: PROOF.clients, t: 'Clients served' },
  { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitable' },
];

const APPROACH = [
  { verb: 'Understand', t: 'Start with the work and the systems the business already relies on.' },
  { verb: 'Integrate', t: 'Build AI into the workflow, not as a separate experiment.' },
  { verb: 'Keep control', t: 'Let agents take on routine work and people remain responsible for decisions.' },
];

const IN_HOUSE = [
  { when: 'Nov 2025', what: 'division5 moved onto one system.' },
  { when: 'Apr 2026', what: 'The first agents started work.' },
];

export default function Ventures() {
  const years = yearsInBusiness();

  return (
    <main id="main-content" className="co sec-paper">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Companies', url: '/ventures' }]} />
      {VENTURES.map((v) => (
        <StructuredData
          key={v.name}
          type="Organization"
          data={{
            '@id': v.entityId,
            name: v.name,
            url: v.url,
            description: v.description,
            foundingDate: String(v.since),
            founder: FOUNDER,
          }}
        />
      ))}

      {/* Opening spread: the conviction, and the two companies to jump to. */}
      <section className="co-hero" aria-labelledby="page-title">
        <div className="wrap">
          <div className="co-grid">
            <div className="co-hero-copy">
              <Rule />
              <p className="eyebrow">Companies</p>
              <h1 id="page-title">
                Different companies.
                <br className="hidden md:inline" /> One conviction.
              </h1>
              <p className="co-lead">I build companies that help businesses build what lasts.</p>
              <p className="co-description">
                At division5, that means helping companies find the people they need from across the Balkans. At divisionAI, it means
                building intelligence into the systems businesses rely on. Both are about giving companies the foundations to keep
                growing.
              </p>
            </div>
            <nav className="co-index" aria-label="Explore the companies">
              <a className="co-entry" href="#division5">
                <span className="eyebrow">Founded {PROOF.founded} · Tirana</span>
                <span className="co-entry-name">division5</span>
                <span className="co-entry-desc">A talent network across the Balkans.</span>
                <span className="co-entry-arrow" aria-hidden="true">↓</span>
              </a>
              <a className="co-entry is-ai" href="#divisionai">
                <span className="eyebrow">Founded 2025 · Tirana</span>
                <span className="co-entry-name">divisionAI</span>
                <span className="co-entry-desc">AI-powered business systems.</span>
                <span className="co-entry-arrow" aria-hidden="true">↓</span>
              </a>
            </nav>
          </div>
          <p className="co-pivot">Founded in Tirana. Working with businesses internationally.</p>
        </div>
      </section>

      {/* division5 */}
      <section id="division5" className="co-company" aria-labelledby="d5-title">
        <div className="wrap">
          <div className="co-head">
            <div className="co-identity">
              <p className="eyebrow co-muted">Founded May {PROOF.founded} · Tirana</p>
              <h2 id="d5-title">division5</h2>
              <a className="co-domain" href="https://division5.co" target="_blank" rel="noopener noreferrer">
                division5.co ↗
              </a>
            </div>
            <div className="co-tagline">
              <h3 data-m="lines">Teams built to last.</h3>
              <p>A talent network of developers, marketers and other specialists from across the Balkans.</p>
            </div>
          </div>

          <div className="co-grid co-d5-main">
            <div className="co-service">
              <h4>Building with your team, not apart from it.</h4>
              <p>
                We help companies hire developers, marketers and other specialists from across the Balkans, from one person to a whole
                team. They work in our clients’ tools and working hours, as part of the team. Profiles usually arrive within 24 hours,
                each with a recorded interview.
              </p>
              <p>The aim is to strengthen the client’s own team, so it can keep building.</p>
              <div className="co-actions">
                <a className="btn btn-primary" href="https://division5.co" target="_blank" rel="noopener noreferrer">
                  Visit division5 <span aria-hidden="true">↗</span>
                </a>
                <Link href="/work#team" className="co-arrow">
                  Hire through division5 <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <aside className="co-track" aria-label="division5 track record">
              <div className="co-proof-top">
                <div>
                  <p className="eyebrow co-muted">Since {PROOF.founded}</p>
                  <span className="num co-proof-large">{years}</span>
                  <p className="co-proof-desc">years in the market</p>
                </div>
                <p className="co-proof-note">Our longest client relationship dates back to {PROOF.longestClientSince}.</p>
              </div>
              <dl className="co-ledger">
                {D5_STATS.map((s) => (
                  <div key={s.t} className="co-stat">
                    <dt>{s.t}</dt>
                    <dd className="num">{s.n}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          <div className="co-grid co-origin">
            <figure>
              <div className="co-photo" data-m="photo">
                <Image
                  src="/photos/stage-kosict-slide.jpg"
                  alt="Engjell Rraklli on stage speaking about his background in game development"
                  width={2000}
                  height={1500}
                  quality={85}
                  sizes="(min-width: 1440px) 700px, (min-width: 780px) 50vw, 90vw"
                  style={{ objectPosition: '50% 48%' }}
                />
              </div>
              <figcaption className="co-caption">Speaking about my background in game development.</figcaption>
            </figure>
            <div className="co-origin-copy">
              <p className="eyebrow co-muted">How it started</p>
              <h3 data-m="lines">A game studio that became a talent network.</h3>
              <p>
                I started division5 at {PROOF.foundedAt} as a game development company. When the money ran out, we sold software
                development services to keep it alive. That became the company.
              </p>
              <p>
                It was profitable within two years and grew from there, one happy client at a time. Over the years we moved from building
                software to staff augmentation, and division5 became the talent network it is today.
              </p>
              <Link className="co-arrow" href="/about">
                Read the full story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="co-grid co-clients">
            <div className="co-clients-intro">
              <p className="eyebrow co-muted">Clients include</p>
              <p>Offices in Tirana and Cologne.</p>
            </div>
            <ClientCarousel label={<span className="sr-only">Selected division5 clients</span>} className="co-clients-list" />
            <p className="co-clients-bottom">
              Case studies with KPMG Advisory, Esprinet and Rausgegangen are available at{' '}
              <a href="https://division5.co" target="_blank" rel="noopener noreferrer">
                division5.co ↗
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* divisionAI */}
      <section id="divisionai" className="co-ai" aria-labelledby="ai-title">
        <div className="wrap">
          <div className="co-head">
            <div className="co-identity">
              <p className="eyebrow co-muted">Founded 2025 · Tirana</p>
              <h2 id="ai-title">divisionAI</h2>
              <a className="co-domain" href="https://divisionai.co" target="_blank" rel="noopener noreferrer">
                divisionai.co ↗
              </a>
            </div>
            <div className="co-tagline">
              <h3 data-m="lines">Intelligence built to last.</h3>
              <p>AI that becomes part of the way a business works.</p>
            </div>
          </div>

          <div className="co-grid co-ai-story">
            <div className="co-ai-process">
              <h4>Beyond the demo. Into the business.</h4>
              <p>Our AI research and development company builds software around how a company works, with AI integrated into its workflows.</p>
              <p>
                Agents handle routine work, while people retain responsibility for decisions. The aim is to make the way a company operates
                more repeatable and easier to improve.
              </p>
              <div className="co-actions">
                <a className="btn btn-primary" href="https://divisionai.co" target="_blank" rel="noopener noreferrer">
                  Visit divisionAI <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="co-workflow" aria-label="Our approach to business workflows">
              <p className="eyebrow">The approach</p>
              {APPROACH.map((a) => (
                <div key={a.verb} className="co-workflow-row">
                  <span className="co-verb">{a.verb}</span>
                  <p>{a.t}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="co-grid co-ai-proof">
            <figure className="co-ai-quote">
              <blockquote>“The order matters. If you did a poor job by hand, automation just lets you do a poor job faster.”</blockquote>
              <figcaption>Engjell Rraklli</figcaption>
            </figure>
            <div className="co-inhouse">
              <p className="eyebrow">Tested in-house first</p>
              <h3>It began in our own business.</h3>
              <dl>
                {IN_HOUSE.map((m) => (
                  <div key={m.when} className="co-milestone">
                    <dt>{m.when}</dt>
                    <dd>{m.what}</dd>
                  </div>
                ))}
              </dl>
              <p>We began with the workflows inside division5 before taking the lessons into other businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Investing beside the story. */}
      <section className="co-next" aria-label="Beyond the companies">
        <div className="wrap co-grid">
          <div className="co-invest">
            <div>
              <p className="eyebrow">Investing</p>
              <h2 data-m="lines">Backing the next companies built to last.</h2>
              <p>
                In 2027, division5 plans to back three companies. Built in Albania or Kosovo, to sell abroad. Office space, introductions,
                sales help and mentoring come with the money.
              </p>
              <Link className="btn btn-primary" href="/invest">
                See how to apply <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="co-year-wrap" aria-hidden="true">
              <span className="num co-year">2027</span>
              <p className="co-year-label">Planned first investments</p>
            </div>
          </div>
          <div className="co-story-link">
            <p className="eyebrow">My story</p>
            <h3>How both companies started.</h3>
            <p>The money running out, the products that went nowhere, and learning to get out of the way.</p>
            <Link className="co-arrow" href="/about">
              Read my story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
