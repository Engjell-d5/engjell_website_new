import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { VENTURES } from '@/lib/ventures';
import { FOUNDER_QUOTE, PROOF, RING_MILESTONES } from '@/lib/proof';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import { yearsInBusiness, yearsInBusinessWord } from '@/lib/site';
import RingPicker from '@/components/site/RingPicker';
import BrandReveal from '@/components/site/BrandReveal';
import { Num } from '@/components/site/Blocks';
import Motion from '@/components/site/Motion';
import { deadlineFor } from '@/lib/invest';

/*
 * Homepage, "Build what lasts." Copy from the final copy master Edition 06
 * (17 Dec 2026), unchanged. Layout: Swiss Modernist (board O, his choice,
 * 17 Dec 2026): white ground, black hairlines, one signal red, Inter bold
 * and tight, JetBrains Mono for labels. Sections are numbered (01 to 05)
 * and close on a black rule.
 *
 *   1. The line alone, poster size, then why he started, his portrait and why he builds.
 *   2. 01 The companies in one ruled box, division5's track record as a ruled ledger, the client logos.
 *   3. 02 The rings, read at his own pace: pick a year (RingPicker).
 *   4. The founder quote on the panel grey.
 *   5. 03 Notes as an index, the podcast as one more row.
 *   6. 04 The 2027 call on the one red band, then the guide, the playbook and the questions.
 *   7. 05 Four ways to work together as four ruled cells.
 *
 * Motion only at key points: the Brand Reveal, the rings drawing once and
 * the footer ER (plus headlines rising and photos uncovering once, Motion.tsx).
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = createMetadata({
  title: 'Engjell Rraklli — Albanian entrepreneur and investor',
  description:
    'Engjell Rraklli is an Albanian entrepreneur and investor. His companies, division5 and divisionAI, help businesses find talent and build their own AI-powered business systems.',
  path: '/',
  languages: { en: '/', sq: '/sq' },
});

// The four ways to work together (copy master Edition 06; titles from the design audit, 17 Dec 2026).
const WAYS = [
  { title: 'Build your team', line: 'Find the people your business needs to grow.', href: '/work#team' },
  { title: 'Build better systems', line: 'Improve how your business operates with software and AI.', href: '/work#ai' },
  { title: 'Invite me to speak', line: 'Practical lessons from building companies.', href: '/work#speaking' },
  { title: 'Get backing for your business', line: 'Capital, experience and access for ambitious founders.', href: '/work#investing' },
];

// The featured essays, picked in the copy master (slugs as on /journal), so
// the section stands without the database. Lines are the master's own.
const FEATURED_NOTES = [
  { slug: 'service-vs-product', title: 'Service vs Product', line: 'Why I tried to pivot away from services, and why each reason was really about me.' },
  {
    slug: 'how-to-scale-a-service-business-in-the-ai-era',
    title: 'How to Scale a Service Business in the AI Era',
    line: 'What a decade of running division5 taught me about scaling, and what AI changes.',
  },
  { slug: 'the-silicon-valley-illusion', title: 'The Silicon Valley Illusion', line: 'We keep importing a culture built for unlimited venture capital. We don’t need it.' },
];

// For founders, under the 2027 call: the three things a founder can use today.
const FOUNDER_TOOLS = [
  { kind: 'The guide', title: 'Building in Albania', line: 'How to build a profitable company from here, one chapter at a time.', href: '/building-in-albania', action: 'Read the guide →' },
  { kind: 'Free playbook', title: 'Productize and Scale', line: 'Eight steps to turn the work you redo for every client into something that runs without you.', href: '/playbook', action: 'Get the playbook →' },
  { kind: 'Workbook', title: '23 questions for founders', line: 'The questions I ask every founder before we work together.', href: '/founder-questions', action: 'Answer the questions →' },
];

function Arrow({ children, href, external = false }: { children: React.ReactNode; href: string; external?: boolean }) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-rule">
      {children}
    </a>
  ) : (
    <Link href={href} className="link-rule">
      {children}
    </Link>
  );
}

/** "division5" stays lower case inside mono capitals, so it never reads "DIVISIONS". */
function Name({ children }: { children: React.ReactNode }) {
  return <span className="whitespace-nowrap normal-case tracking-normal">{children}</span>;
}

/** A numbered section opening: "01 / My companies", the headline, and a note beside it on wide screens. */
function SectionHead({ id, index, label, title, children }: { id: string; index: string; label: React.ReactNode; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-b border-ink pb-7">
      <div className="min-w-0 max-w-[820px] flex-[1_1_520px]">
        <p className="eyebrow">
          <span className="idx" aria-hidden="true">
            {index} /{' '}
          </span>
          {label}
        </p>
        <h2 id={id} data-m="lines" className="mt-3 text-[clamp(34px,3.6vw,52px)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
          {title}
        </h2>
      </div>
      {children && <div className="flex min-w-0 max-w-[460px] flex-[0_1_460px] flex-col items-start gap-4 text-[17px] leading-[1.55] text-warm-muted">{children}</div>}
    </div>
  );
}

export default async function Home() {
  const d5 = VENTURES.find((v) => v.name === 'division5');
  const companies = d5 ? [d5, ...VENTURES.filter((v) => v !== d5)] : VENTURES;
  const record: { n: string; t: React.ReactNode }[] = [
    { n: String(yearsInBusiness()), t: 'Years in the market' },
    { n: PROOF.employedAlongTheWay, t: 'People employed since founding' },
    { n: PROOF.network, t: 'Professionals in our Balkan network' },
    { n: PROOF.clients, t: 'Clients served' },
    { n: PROOF.peopleToday, t: <>People at <Name>division5</Name> today</> },
    { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitability' },
  ];

  return (
    <main id="main-content">
      {/* Brand Reveal on the first visit in a session (components/site/BrandReveal.tsx). */}
      <BrandReveal />

      {/* The line, large and in ink (his call, 17 Dec 2026: smaller than the poster size, no red word),
          with the story already showing under it on the first screen. */}
      <section className="sec-paper border-b border-ink" aria-labelledby="hero-title">
        <div className="wrap flex flex-col pb-[clamp(24px,3vw,40px)] pt-[clamp(18px,2vw,28px)]">
          <div data-er-rest className="flex items-center justify-between gap-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-warm-muted">
            <span>Tirana, Albania</span>
            <span className="text-signal">Est. 2015</span>
          </div>
          <h1 id="hero-title" className="h-hero max-w-none animate-slide-up py-[clamp(64px,9vw,136px)] text-[clamp(44px,8.6vw,124px)]">
            <span data-er-line className="inline-block">
              Build what
            </span>
            <br />{' '}
            <span data-er-line className="inline-block">
              lasts.
            </span>
          </h1>
          <div data-er-rest className="flex flex-col items-start gap-5 border-t border-stone pt-6 md:flex-row md:items-center md:justify-between">
            <p className="text-[clamp(18px,1.6vw,22px)] font-medium leading-[1.3] tracking-[-0.01em] text-ink">Engjell Rraklli · Entrepreneur &amp; investor</p>
            <a href="#story" className="btn btn-primary group">
              The story behind it
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none">
                ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Why he started, the portrait, what it grew into and why he builds (his copy, 16 Dec 2026). */}
      <section id="story" className="sec-paper scroll-mt-20 border-b border-ink" aria-labelledby="story-title">
        <div className="wrap grid gap-x-6 gap-y-[clamp(40px,5vw,64px)] py-major lg:grid-cols-12">
          <h2 id="story-title" data-m="lines" className="max-w-[26ch] text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.06] tracking-[-0.04em] text-ink lg:col-span-10">
            I started building companies because I wanted <span className="text-signal">the freedom to shape my own future.</span>
          </h2>
          <figure className="m-0 min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden border border-ink bg-sand">
              <Image
                src="/photos/hero-portrait.jpg"
                alt="Engjell Rraklli in the podcast studio"
                fill
                quality={85}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
          </figure>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:self-end">
            <p className="text-[clamp(18px,1.4vw,21px)] leading-[1.55] text-ink">
              At {PROOF.startedAt}, I began exploring business ideas. At {PROOF.foundedAt}, I founded <Name>division5</Name> in Tirana.{' '}
              {yearsInBusinessWord()} years later, my ambition extends beyond my own company: businesses that can stand on their own and more
              opportunities for people here.
            </p>
            {/* Why I build, folded in here (17 Dec design review: Home in six sections). */}
            <p className="text-[clamp(18px,1.4vw,21px)] leading-[1.55] text-warm-muted">
              A career shouldn’t mean leaving home. I want the next generation in Albania to have the choice to pursue world-class careers
              here. Building companies and backing founders is my way of making that possible.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/about" className="btn btn-primary">
                Read my story →
              </Link>
              <Link href="/work" className="btn btn-secondary">
                Work with me →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 01 The companies (design audit, 17 Dec 2026): the shared line first, then each company with its own promise,
          side by side in one ruled box. The track record is labelled division5's, so it can't be read as combined. */}
      <section id="companies" className="sec-sand scroll-mt-20 border-b border-ink" aria-labelledby="companies-title">
        <div className="wrap py-major">
          <SectionHead id="companies-title" index="01" label="My companies" title="I build companies that make other businesses stronger.">
            {/* His words, 17 Dec 2026. */}
            <p>
              Through <Name>division5</Name>, we help businesses find the right people. Through divisionAI, we build the systems that help
              them work better.
            </p>
          </SectionHead>

          <div className="mt-10 grid border border-ink bg-paper md:grid-cols-2">
            {companies.map((v, i) => (
              <article
                key={v.name}
                className={`co-panel flex min-w-0 flex-col gap-3 p-[clamp(24px,3vw,40px)] ${i ? 'border-t border-ink md:border-l md:border-t-0' : ''}`}
                aria-labelledby={`co-${v.name}`}
              >
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-warm-muted">{v.since} · Founded · Tirana</p>
                <h3 id={`co-${v.name}`} className="co-name mt-3 text-[clamp(40px,3.6vw,52px)] font-bold leading-[0.95] tracking-[-0.045em] text-ink">
                  {v.name}
                </h3>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-signal">{v.line}</p>
                <p className="max-w-[540px] text-[16px] leading-[1.6] text-warm-muted">{v.pitch}</p>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto border-t border-stone pt-4 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:text-signal"
                >
                  Visit <Name>{v.name}</Name> ↗
                </a>
              </article>
            ))}
          </div>

          {d5 && (
            <div className="mt-6 border border-ink bg-paper">
              <h3 className="border-b border-ink px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-warm-muted">
                <Name>division5</Name> track record
              </h3>
              <div className="overflow-hidden">
                <dl className="-mb-px -mr-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                  {record.map((r, i) => (
                    <div key={i} className="flex flex-col gap-3 border-b border-r border-ink p-[clamp(18px,1.8vw,24px)]">
                      <dt className="min-h-[2.9em] font-mono text-[11px] uppercase leading-[1.45] tracking-[0.04em] text-warm-muted">{r.t}</dt>
                      <dd>
                        <Num className={`text-[clamp(40px,3.4vw,52px)] leading-[0.9] ${i === 1 ? '!text-signal' : ''}`}>{r.n}</Num>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="border-t border-ink px-6 py-3.5 font-mono text-[12px] leading-[1.5] text-warm-muted">
                Our longest-standing client relationship began in {PROOF.longestClientSince}.
              </p>
              <ClientCarousel
                className="border-t border-ink px-6 py-6"
                label={
                  <>
                    Selected <Name>division5</Name> clients
                  </>
                }
              />
            </div>
          )}

          <div className="mt-10">
            <Arrow href="/ventures">Explore the companies →</Arrow>
          </div>
        </div>
      </section>

      {/* 02 The story in rings, at the reader's pace: pick a year, see the trunk as it was. */}
      <RingPicker
        id="milestones"
        index="02"
        label="The story"
        title="The years that shaped me."
        intro={`Each ring represents a year since I started exploring business ideas in ${RING_MILESTONES[0].year}. Together, they tell the story of what I built, what I got wrong and what I learned along the way.`}
        pickLabel="Choose a year"
        milestones={RING_MILESTONES}
        link={{ href: '/about', label: 'Read the full story →' }}
      />

      {/* The founder quote, set large on the panel grey (board O). */}
      <section className="sec-sand border-b border-ink" aria-label="Founder quote">
        <figure className="wrap m-0 flex flex-col gap-6 py-major">
          <blockquote className="max-w-[1120px] text-[clamp(30px,3.8vw,56px)] font-bold leading-[1.06] tracking-[-0.04em] text-ink">
            “{FOUNDER_QUOTE}”
          </blockquote>
          <figcaption className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-signal">Engjell Rraklli</figcaption>
        </figure>
      </section>

      {/* 03 Notes: an index of the featured essays, the podcast as one more row. */}
      <section id="notes" className="sec-paper border-b border-ink" aria-labelledby="notes-title">
        <div className="wrap py-major">
          <SectionHead id="notes-title" index="03" label="Notes" title="Notes on building what lasts.">
            <p>Lessons from building companies, leading people and creating opportunities from Albania.</p>
            <Arrow href="/journal">Read all notes →</Arrow>
          </SectionHead>
          <p className="pb-1 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-warm-muted">Featured</p>
          <ul>
            {[
              ...FEATURED_NOTES.map((e, i) => ({ key: e.slug, href: `/journal/${e.slug}`, n: `0${i + 1}`, title: e.title, line: e.line, pod: false })),
              {
                key: 'podcast',
                href: '/podcast',
                n: 'Podcast',
                title: 'Scaling the Unscalable',
                line: 'Conversations with founders and CTOs who are changing how service businesses grow.',
                pod: true,
              },
            ].map((r) => (
              <li key={r.key} className={`border-b ${r.pod ? 'border-ink' : 'border-stone'}`}>
                <Link
                  href={r.href}
                  className="group grid gap-x-6 gap-y-2 py-6 md:grid-cols-[minmax(80px,1fr)_minmax(0,5fr)_minmax(0,4fr)_32px] md:items-baseline"
                >
                  <span className={`font-mono text-[12px] font-medium uppercase tracking-[0.08em] ${r.pod ? 'text-signal' : 'text-warm-muted'}`}>{r.n}</span>
                  <span className="text-[clamp(22px,2vw,28px)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink transition-colors group-hover:text-signal">
                    {r.title}
                  </span>
                  <span className="max-w-[520px] text-[15px] leading-[1.5] text-warm-muted">{r.line}</span>
                  <span aria-hidden="true" className="hidden text-right text-[20px] text-ink transition-transform group-hover:translate-x-1 md:block">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 For founders (17 Dec design review): the 2027 call on the one red band, shown while the first round is open
          (after 31 January 2027 swap it for the next-round status and a neutral "Explore investing"). */}
      <section id="founders" className="sec-signal scroll-mt-20 border-b border-ink" aria-labelledby="founders-title">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-10 py-major">
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="eyebrow">
              <span className="idx" aria-hidden="true">
                04 /{' '}
              </span>
              2027 call · For founders
            </p>
            <h2 id="founders-title" data-m="lines" className="mt-4 text-[clamp(48px,7vw,112px)] font-extrabold uppercase leading-[0.88] tracking-[-0.05em] text-white">
              Build here. Sell abroad.
            </h2>
          </div>
          <div className="flex min-w-0 flex-[0_1_440px] flex-col items-start gap-6">
            <p className="text-[17px] leading-[1.55] text-white">
              In 2027, <Name>division5</Name> plans to back three B2B companies building from Albania and Kosovo for international markets. The
              first application round closes on <span className="whitespace-nowrap">{deadlineFor('en')}.</span>
            </p>
            <Link href="/invest" className="btn btn-primary">
              Explore the investment call →
            </Link>
          </div>
        </div>
      </section>

      {/* The guide, the playbook and the questions: three ruled cells. */}
      <section className="sec-paper border-b border-ink" aria-label="For founders">
        <div className="wrap py-[clamp(56px,6vw,80px)]">
          <div className="overflow-hidden border border-ink">
            <ul className="-mb-px -mr-px grid sm:grid-cols-3">
              {FOUNDER_TOOLS.map((t) => (
                <li key={t.href} className="flex min-w-0 flex-col gap-3 border-b border-r border-ink p-[clamp(22px,2.4vw,32px)]">
                  <p className="eyebrow">{t.kind}</p>
                  <p className="text-[clamp(22px,1.9vw,26px)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{t.title}</p>
                  <p className="text-[15px] leading-[1.55] text-warm-muted">{t.line}</p>
                  <Link
                    href={t.href}
                    className="mt-auto pt-3 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:text-signal"
                  >
                    {t.action}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 05 Work with me: four ruled cells; each fills red from below on hover. */}
      <section id="work" className="sec-paper" aria-labelledby="work-title">
        <div className="wrap pb-[clamp(80px,8vw,112px)] pt-major">
          <SectionHead id="work-title" index="05" label="Work with me" title="Four ways to work together.">
            <p>
              Something else?{' '}
              <Link href="/work?topic=other#contact" className="text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal">
                Tell me what you’re working on.
              </Link>
            </p>
          </SectionHead>
          <nav aria-label="Ways to work with me" className="mt-10 overflow-hidden border border-ink">
            <ol className="-mb-px -mr-px grid sm:grid-cols-2 lg:grid-cols-4">
              {WAYS.map((o) => (
                <li key={o.href} className="border-b border-r border-ink">
                  <Link href={o.href} className="way-row way-cell flex h-full min-h-[200px] flex-col gap-2.5 p-[clamp(22px,2.2vw,28px)]">
                    <span className="text-[22px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{o.title}</span>
                    <span className="way-line text-[15px] leading-[1.5] text-warm-muted">{o.line}</span>
                    <span aria-hidden="true" className="way-go mt-auto pt-4 text-[22px] text-signal">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>
      <Motion />
    </main>
  );
}
