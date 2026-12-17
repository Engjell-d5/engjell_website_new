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
 * Companies, built to the Companies Open Spread draft (16 Dec 2026), copy
 * from the final copy master Edition 06 (17 Dec 2026): an opening spread
 * with a company index, a full spread for division5, a stone band for
 * divisionAI, then investing beside the story. The client list stays the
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
  title: 'Companies | Engjell Rraklli',
  description:
    'Two companies founded in Tirana by Engjell Rraklli: division5 connects businesses with talent in the Balkans, and divisionAI builds business systems clients own.',
  path: '/ventures',
});

const D5_STATS = [
  { n: PROOF.peopleToday, t: 'People at division5 today' },
  { n: PROOF.network, t: 'Professionals in our network across the Balkans' },
  { n: PROOF.employedAlongTheWay, t: 'People employed since founding' },
  { n: PROOF.clients, t: 'Clients served' },
  { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitability' },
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
              {/* His words, 17 Dec 2026 (replaces the copy master's bridge line). */}
              <p className="co-lead">I build companies that make other businesses stronger.</p>
              <p className="co-description">
                Through <span className="whitespace-nowrap">division5</span>, we help businesses find the right people. Through divisionAI,
                we build the systems that help them work better.
              </p>
            </div>
            <nav className="co-index" aria-label="Explore the companies">
              <a className="co-entry" href="#division5">
                <span className="eyebrow">Founded {PROOF.founded}</span>
                <span className="co-entry-name">division5</span>
                <span className="co-entry-desc">Talent network</span>
                <span className="co-entry-arrow" aria-hidden="true">↓</span>
              </a>
              <a className="co-entry is-ai" href="#divisionai">
                <span className="eyebrow">Founded 2025</span>
                <span className="co-entry-name">divisionAI</span>
                <span className="co-entry-desc">Owned AI-powered business systems</span>
                <span className="co-entry-arrow" aria-hidden="true">↓</span>
              </a>
            </nav>
          </div>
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
              <p>
                We help businesses hire developers, marketers and other specialists from across the Balkans. From one person to an entire
                team, we connect companies with the people they need to grow.
              </p>
            </div>
          </div>

          <div className="co-grid co-d5-main">
            <div className="co-service">
              <h4>Find the right people, from one specialist to a whole team.</h4>
              <p>
                Tell us who you need, what they’ll work on and when you need them. With a complete brief, we usually share relevant
                profiles within 24 hours. Meet the people yourself before deciding.
              </p>
              <p>If you have already found talent in Albania or Kosovo, ask us about employing them locally.</p>
            </div>
            <aside className="co-track" aria-label="division5 track record">
              <div className="co-proof-top">
                <div>
                  <span className="num co-proof-large">{years}</span>
                  <p className="co-proof-desc">Years in the market</p>
                </div>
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
              <h3 data-m="lines">How it started</h3>
              <p>
                I started division5 at {PROOF.foundedAt} as a game development company. When the money ran out, we sold software
                development services to keep it alive, and that became the company.
              </p>
              <p>It became profitable within two years, and grew from there one happy client at a time.</p>
            </div>
          </div>

          <div className="co-grid co-clients">
            <div className="co-clients-intro">
              <p className="eyebrow co-muted">Selected clients</p>
            </div>
            <ClientCarousel label={<span className="sr-only">Selected division5 clients</span>} className="co-clients-list" />
            <div className="co-clients-bottom">
              <p>
                Offices in Tirana and Cologne. Case studies with KPMG Advisory, Esprinet and Rausgegangen are on{' '}
                <a href="https://division5.co" target="_blank" rel="noopener noreferrer">
                  division5.co
                </a>
                .
              </p>
              <a className="btn btn-primary mt-5" href="https://division5.co" target="_blank" rel="noopener noreferrer">
                Find talent <span aria-hidden="true">↗</span>
              </a>
            </div>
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
              <h3 data-m="lines">Systems built to last.</h3>
              <p>
                We bring a company’s data, tools and workflows together in one system it owns, with AI built in and people responsible for
                the decisions that matter.
              </p>
            </div>
          </div>

          <div className="co-grid co-ai-story">
            <div className="co-ai-process">
              <h4>One business. One system.</h4>
              <p>
                We start by understanding how your business works, where information lives and what gets in people’s way. Then we build
                software around those processes, bring the data together and introduce AI where it makes sense.
              </p>
              <p>Your team stays responsible for the decisions that matter. You own the system and can keep improving it.</p>
            </div>
          </div>

          <div className="co-grid co-ai-proof">
            <figure className="co-ai-quote">
              <blockquote>“The order matters. If you did a poor job by hand, automation just lets you do a poor job faster.”</blockquote>
              <figcaption>Engjell Rraklli</figcaption>
            </figure>
            <div className="co-inhouse">
              <h3>Tested in-house first</h3>
              <p className="co-inhouse-body">
                In November 2025, division5 moved onto a system of our own. In April 2026, the first agents started work. We learned why
                the order matters: understand the work, straighten out the data, build the system, then automate.
              </p>
              <a className="btn btn-primary mt-6" href="https://divisionai.co" target="_blank" rel="noopener noreferrer">
                Explore divisionAI <span aria-hidden="true">↗</span>
              </a>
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
              <p>In 2027, division5 plans to back three companies.</p>
              <p>
                Built in Albania or Kosovo, to sell abroad. Office space, introductions, sales help and mentoring come with the money.
              </p>
              <Link className="btn btn-primary" href="/invest">
                How to apply <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="co-year-wrap" aria-hidden="true">
              <span className="num co-year">2027</span>
            </div>
          </div>
          <div className="co-story-link">
            <p className="eyebrow">The story</p>
            <h3>How both companies started.</h3>
            <p>The money running out, the products that went nowhere, and learning to get out of the way.</p>
            <Link className="co-arrow" href="/about">
              Read the story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
