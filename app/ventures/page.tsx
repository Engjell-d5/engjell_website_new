import Link from 'next/link';
import { Rule } from '@/components/site/Frame';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { VENTURES } from '@/lib/ventures';
import { PROOF } from '@/lib/proof';
import { Num } from '@/components/site/Blocks';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import Motion from '@/components/site/Motion';

/*
 * Companies (layout and copy master Edition 05): one thesis, then two service
 * stories that keep their own identities, then the bridges to investing and
 * the story. Character pass: names set oversized.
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

const JUMP = [
  { href: '#division5', name: 'division5', meta: 'Founded 2015 · Tirana', cue: 'Talent network ↓' },
  { href: '#divisionai', name: 'divisionAI', meta: 'Founded 2025 · Tirana', cue: 'AI-powered business systems ↓' },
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
            <Num className="text-[clamp(52px,5.6vw,84px)] !text-forest">
              {s.n}
            </Num>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function SmallLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow eyebrow-muted">{children}</p>;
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
        <div className="wrap pb-std pt-[clamp(24px,3vw,40px)]">
          <div className="flex max-w-[1180px] animate-slide-up flex-col gap-7">
            <div><Rule /><p className="eyebrow">Companies</p></div>
            <h1 className="text-[clamp(52px,8vw,128px)] font-semibold leading-[0.94] tracking-[-0.035em] text-ink">
              Different companies. One conviction.
            </h1>
            <p className="max-w-[760px] text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.25] tracking-[-0.02em] text-forest">
              I build companies that help other companies build what lasts.
            </p>
            <p className="lede max-w-[720px]">
              Both started in Tirana for international markets. division5 helps companies hire developers and specialists from across the Balkans.
              divisionAI helps companies build AI into the systems they use to run their business. Different services, the same
              commitment to creating value that lasts beyond the initial engagement.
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
        <div className="wrap pb-std">
          <div className="flex flex-col gap-10 border-t border-ink pt-10">
            <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-12">
              <p className="eyebrow">Founded May 2015 · Tirana</p>
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                <h2 id="division5-title" className="text-[clamp(72px,11vw,176px)] font-semibold leading-[0.85] tracking-[-0.05em]">
                  division5
                </h2>
                <a href="https://division5.co" target="_blank" rel="noopener noreferrer" className="link-rule">
                  division5.co ↗
                </a>
              </div>
              <p className="text-[clamp(26px,2.6vw,36px)] font-semibold leading-[1.15] tracking-[-0.02em] text-forest">Teams built to last.</p>
              <p className="lede max-w-[760px]">
                division5 is a talent network of {PROOF.networkWords} professionals across the Balkans. Companies in Europe and
                beyond hire developers, marketers and other specialists through it, from one person to a dedicated team. Profiles
                usually arrive within 24 hours, each with a recorded interview, and we can also employ someone a client has already
                found in Albania or Kosovo.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
              <SmallLabel>How it started</SmallLabel>
              <p className="text-body text-ink-2">
                I started division5 at 23 as a game development company. When the money ran out, we sold software development
                services to keep it alive.
              </p>
              <p className="text-body text-ink-2">
                It became profitable within two years, and grew from there one happy client at a time. Over the years we moved
                from building software to staff augmentation, and division5 became the talent network it is today.
              </p>
            </div>
            </div>
            <Stats items={D5_STATS} cols="grid-cols-2 md:grid-cols-3 lg:grid-cols-5" />
            <ClientCarousel label="Clients include" />
            <p className="max-w-[760px] text-[16px] leading-[1.6] text-warm-muted">
              Offices in Tirana and Cologne. Case studies with KPMG Advisory, Esprinet and Rausgegangen are on division5.co.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="https://division5.co" target="_blank" rel="noopener noreferrer" className="btn btn-forest">
                Visit division5.co ↗
              </a>
              <Link href="/work#team" className="link-rule">
                Hire through division5
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* divisionAI */}
      <section id="divisionai" className="sec-sand scroll-mt-20" aria-labelledby="divisionai-title">
        <div className="wrap flex flex-col gap-10 py-std">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Founded 2025 · Tirana</p>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <h2 id="divisionai-title" className="text-[clamp(72px,11vw,176px)] font-semibold leading-[0.85] tracking-[-0.05em]">
                divisionAI
              </h2>
              <a href="https://divisionai.co" target="_blank" rel="noopener noreferrer" className="link-rule">
                divisionai.co ↗
              </a>
            </div>
          </div>
          <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="text-[clamp(26px,2.6vw,36px)] font-semibold leading-[1.15] tracking-[-0.02em] text-forest">Intelligence built to last.</p>
            <p className="lede max-w-[760px]">
              Our AI research and development company helps businesses turn AI into working business systems, not experiments that
              end at a demo.
            </p>
            <div className="flex flex-col gap-4 pt-4">
              <SmallLabel>What it does</SmallLabel>
              <p className="max-w-[640px] text-body text-ink-2">
                We build software around how a company works, with AI built into its workflows. Agents handle routine work; people
                retain responsibility for decisions. The aim is to make the way a company operates more repeatable and easier to
                improve.
              </p>
            </div>
          </div>
            <blockquote className="m-0 min-w-0 self-end border-l-2 border-forest pl-[clamp(20px,2.4vw,32px)] lg:col-span-5">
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

      {/* Investing: a small pine band (Edition 05). */}
      <section className="sec-forest" aria-labelledby="invest-bridge-title">
        <div className="wrap grid gap-x-6 gap-y-8 py-std lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Rule />
            <p className="eyebrow">Investing</p>
            <h2 id="invest-bridge-title" data-m="lines" className="mt-5 text-[clamp(36px,4.6vw,68px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white">
              Backing the next companies built to last.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-5 lg:col-span-5">
            <p className="text-[clamp(22px,2vw,28px)] font-medium leading-[1.25] text-white">In 2027, division5 plans to back three companies.</p>
            <p className="text-[18px] leading-[1.55] text-forest-mint">
              Built in Albania or Kosovo, to sell abroad. Office space, introductions, sales help and mentoring come with the money.
            </p>
            <Link href="/invest" className="link-rule !text-paper">
              How to apply →
            </Link>
          </div>
        </div>
      </section>

      {/* The story: a quiet closing link. */}
      <section className="sec-paper" aria-labelledby="story-bridge-title">
        <div className="wrap py-std">
          <Link href="/about" className="group flex flex-wrap items-end justify-between gap-6 border-t border-ink pt-8">
            <span className="flex flex-col gap-3">
              <span className="eyebrow">The story</span>
              <span id="story-bridge-title" className="text-[clamp(30px,3.4vw,48px)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink transition-colors group-hover:text-forest">
                How both companies started.
              </span>
              <span className="max-w-[640px] text-body text-ink-2">
                The money running out, the products that went nowhere, and learning to get out of the way.
              </span>
            </span>
            <span className="link-rule">Read the story →</span>
          </Link>
        </div>
      </section>
      <Motion />
    </main>
  );
}
