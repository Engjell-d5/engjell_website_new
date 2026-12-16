import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { VENTURES } from '@/lib/ventures';
import { PROOF } from '@/lib/proof';
import { ClientLogos, Num } from '@/components/site/Blocks';

/* Companies: division5 is the people, divisionAI the systems. */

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
    'division5 and divisionAI, the two companies Engjell Rraklli started in Tirana: the people, and the systems.',
  path: '/ventures',
});

const JUMP = [
  { href: '#division5', name: 'division5', meta: 'Founded 2015 · Tirana', cue: 'The people ↓' },
  { href: '#divisionai', name: 'divisionAI', meta: 'Founded 2025 · Tirana', cue: 'R&D for AI ↓' },
];

const D5_STATS = [
  { n: PROOF.peopleToday, t: 'People at division5 today' },
  { n: PROOF.network, t: 'Professionals in our network across the Balkans' },
  { n: PROOF.employedAlongTheWay, t: 'People employed along the way' },
  { n: PROOF.clients, t: 'Clients served' },
  { n: `${PROOF.profitableWithinYears}`, t: 'Years from founding to profitable' },
];

const AI_STATS = [
  { n: 'Nov 2025', t: 'division5 moved onto one system' },
  { n: 'Apr 2026', t: 'The first agents started work' },
  { n: '85%+', t: 'Of division5’s processes now automated' },
];

function Stats({ items, cols }: { items: { n: string; t: string }[]; cols: string }) {
  return (
    <dl className={`grid gap-x-8 gap-y-8 ${cols}`}>
      {items.map((s) => (
        <div key={s.t} className="flex flex-col-reverse justify-end gap-1.5 border-t border-stone pt-4">
          <dt className="text-[15px] leading-[1.4] text-warm-muted">{s.t}</dt>
          <dd>
            <Num className="text-[clamp(44px,4.6vw,60px)] !text-forest">{s.n}</Num>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function SmallLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow eyebrow-muted">{children}</p>;
}

function ClosingCard({ label, title, text, href, link }: { label: string; title: string; text: string; href: string; link: string }) {
  return (
    <Link href={href} className="card group flex-[1_1_440px] !gap-4 hover:border-ink">
      <p className="eyebrow">{label}</p>
      <h3 className="text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-forest">
        {title}
      </h3>
      <p className="text-[17px] leading-[1.6] text-ink-2">{text}</p>
      <span className="link-rule mt-auto">{link}</span>
    </Link>
  );
}

export default function Ventures() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Companies', url: '/ventures' }]} />
      {VENTURES.map((v) => (
        <StructuredData
          key={v.name}
          type="Organization"
          data={{
            '@id': v.entityId,
            name: v.name,
            url: v.url,
            // Same string the page renders, so schema and page never diverge.
            description: v.description,
            foundingDate: String(v.since),
            founder: FOUNDER,
          }}
        />
      ))}

      {/* Hero */}
      <section className="sec-paper">
        <div className="wrap pb-[clamp(64px,8vw,104px)] pt-[clamp(24px,3vw,40px)]">
          <div className="flex max-w-[900px] animate-slide-up flex-col gap-7">
            <p className="eyebrow">Companies</p>
            <h1 className="h-display font-semibold">The people, and the systems.</h1>
            <p className="lede max-w-[720px]">
              Two companies, both started in Tirana. division5 is the people: engineers from across the Balkans, working with
              companies in Europe and beyond. divisionAI is our R&amp;D company for AI: it builds the systems, and tests them inside division5 first.
            </p>
          </div>
          <nav aria-label="The companies" className="mt-[clamp(40px,5vw,64px)]">
            <ul className="grid gap-5 sm:grid-cols-2">
              {JUMP.map((j) => (
                <li key={j.href}>
                  <a
                    href={j.href}
                    className="group flex items-end justify-between gap-6 rounded-card border border-stone bg-card p-[clamp(24px,3vw,36px)] transition-colors hover:border-ink"
                  >
                    <span className="flex flex-col gap-2">
                      <span className="text-[clamp(32px,3.4vw,44px)] font-semibold leading-none tracking-[-0.03em] text-ink">
                        {j.name}
                      </span>
                      <span className="text-[15px] text-warm-muted">{j.meta}</span>
                    </span>
                    <span className="shrink-0 text-[16px] text-ink transition-colors group-hover:text-forest">{j.cue}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* division5 */}
      <section id="division5" className="sec-paper scroll-mt-20" aria-labelledby="division5-title">
        <div className="wrap pb-[clamp(80px,9vw,120px)]">
          <div className="flex flex-col gap-10 border-t border-ink pt-10">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">Founded May 2015 · Tirana</p>
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                <h2 id="division5-title" className="text-[clamp(44px,5.4vw,72px)] font-semibold leading-none tracking-[-0.035em]">
                  division5
                </h2>
                <a href="https://division5.co" target="_blank" rel="noopener noreferrer" className="link-rule">
                  division5.co ↗
                </a>
              </div>
              <p className="lede max-w-[760px]">
                Engineers from across the Balkans, working with companies in Europe and beyond. One engineer or a whole team,
                working in the client’s tools and on the client’s hours.
              </p>
            </div>
            <div className="flex max-w-[760px] flex-col gap-4">
              <SmallLabel>How it started</SmallLabel>
              <p className="text-[18px] leading-[1.7] text-ink-2">
                I started division5 at 23 with no money and no network. It began as a game development company. When the money
                ran out, we sold software development services to keep it alive, and that became the company.
              </p>
              <p className="text-[18px] leading-[1.7] text-ink-2">
                It became profitable within two years, and grew from there one happy client at a time.
              </p>
            </div>
            <Stats items={D5_STATS} cols="grid-cols-2 md:grid-cols-3 lg:grid-cols-5" />
            <div className="flex flex-col gap-5">
              <SmallLabel>Clients include</SmallLabel>
              <ClientLogos tile="card" />
            </div>
            <p className="max-w-[760px] text-[16px] leading-[1.6] text-warm-muted">
              Offices in Tirana and Cologne. Case studies with KPMG Advisory, Esprinet and Rausgegangen are on division5.co.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="https://division5.co" target="_blank" rel="noopener noreferrer" className="btn btn-forest">
                Visit division5.co ↗
              </a>
              <Link href="/work#team" className="link-rule">
                Hire an engineering team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* divisionAI */}
      <section id="divisionai" className="sec-sand scroll-mt-20" aria-labelledby="divisionai-title">
        <div className="wrap flex flex-col gap-10 py-[clamp(80px,9vw,120px)]">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Founded 2025 · Tirana</p>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <h2 id="divisionai-title" className="text-[clamp(44px,5.4vw,72px)] font-semibold leading-none tracking-[-0.035em]">
                divisionAI
              </h2>
              <a href="https://divisionai.co" target="_blank" rel="noopener noreferrer" className="link-rule">
                divisionai.co ↗
              </a>
            </div>
            <p className="lede max-w-[760px]">
              Our R&amp;D company for AI. It builds business systems with AI agents inside them, and every one runs at division5
              before anyone else uses it.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-10">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
              <SmallLabel>What it does</SmallLabel>
              <p className="text-[18px] leading-[1.7] text-ink-2">
                We build software around the way a company already works, with AI built in from the start. Agents do most of the
                legwork, and a person still signs off on every decision that goes out.
              </p>
            </div>
            <blockquote className="m-0 min-w-0 flex-[1_1_480px] border-l-2 border-forest pl-[clamp(20px,2.4vw,32px)]">
              <p className="text-[clamp(24px,2.6vw,34px)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
                “The order matters. If you did a poor job by hand, automation just lets you do a poor job faster.”
              </p>
            </blockquote>
          </div>
          <div className="flex flex-col gap-5">
            <SmallLabel>Tested in-house first</SmallLabel>
            <Stats items={AI_STATS} cols="sm:grid-cols-3" />
          </div>
          <a href="https://divisionai.co" target="_blank" rel="noopener noreferrer" className="btn btn-forest self-start">
            Visit divisionai.co ↗
          </a>
        </div>
      </section>

      {/* Closing row */}
      <section className="sec-paper" aria-label="More">
        <div className="wrap flex flex-wrap gap-5 py-[clamp(80px,9vw,112px)]">
          <ClosingCard
            label="Investing"
            title="In 2027, division5 will back three companies."
            text="Built in Albania or Kosovo, to sell abroad. Office space, introductions, sales help and mentoring come with the money."
            href="/work#investing"
            link="How to apply →"
          />
          <ClosingCard
            label="The story"
            title="How both started, including the years I spent trying to pivot away from division5."
            text="The money running out, the products that went nowhere, and learning to get out of the way."
            href="/about"
            link="Read the story →"
          />
        </div>
      </section>
    </main>
  );
}
