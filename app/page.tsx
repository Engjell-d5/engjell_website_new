import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { VENTURES } from '@/lib/ventures';
import { FOUNDER_QUOTE, PROOF, RING_MILESTONES } from '@/lib/proof';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import { yearsInBusiness, yearsInBusinessWord } from '@/lib/site';
import RingPicker from '@/components/site/RingPicker';
import { Rule } from '@/components/site/Frame';
import BrandReveal from '@/components/site/BrandReveal';
import { Num } from '@/components/site/Blocks';
import Motion from '@/components/site/Motion';
import { deadlineFor } from '@/lib/invest';

/*
 * Homepage, "Build what lasts." Copy from the final copy master Edition 06
 * (17 Dec 2026); layout from his "Open Spread" direction (16 Dec 2026):
 * character from layout, not motion ("minimalistic, but with character and
 * originality"). The page is a few spreads instead of a long stack:
 *
 *   1. The line alone, then why he started, his portrait, what it grew into and why he builds.
 *   2. The companies with division5's track record in a side column.
 *   3. The rings, read at his own pace: pick a year (RingPicker).
 *   4. Notes, with the podcast as one more row.
 *   5. For founders: the 2027 call, then the guide, the playbook and the questions.
 *   6. Four ways to work together.
 *
 * Six sections since the 17 Dec design review: the separate "Why I build"
 * photo spread, podcast spread and resources card were folded in above.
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
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-rule text-[15px]">
      {children}
    </a>
  ) : (
    <Link href={href} className="link-rule text-[15px]">
      {children}
    </Link>
  );
}

export default async function Home() {
  const d5 = VENTURES.find((v) => v.name === 'division5');

  return (
    <main id="main-content">
      {/* Brand Reveal on the first visit in a session (components/site/BrandReveal.tsx). */}
      <BrandReveal />

      {/* The opening, one composition: the conviction fills the first screen; scrolling on, the reason he
          started, the portrait, then what he does now and what it is for (his copy, 16 Dec 2026). Each
          piece comes in once as it is reached; nothing pins or scrubs. */}
      <section className="sec-paper" aria-labelledby="hero-title">
        <div className="wrap relative flex min-h-[calc(100svh-73px)] flex-col justify-center pb-[clamp(116px,10vw,140px)] pt-[clamp(28px,3vw,40px)] md:min-h-[calc(100svh-89px)]">
          <h1
            id="hero-title"
            className="max-w-none animate-slide-up text-[clamp(48px,17vw,110px)] leading-[0.98] tracking-[-0.04em] md:text-[clamp(60px,14.5vw,220px)] md:leading-[0.92] md:tracking-[-0.045em] font-semibold text-forest"
          >
            <span data-er-line className="inline-block">
              Build what
            </span>
            <br />{' '}
            <span data-er-line className="inline-block">
              lasts.
            </span>
          </h1>
          {/* Quiet identification by the story cue (Edition 08): small, never competing with the line. */}
          <div
            data-er-rest
            className="absolute bottom-[clamp(24px,3vw,40px)] left-[var(--margin)] right-[var(--margin)] flex flex-col items-start gap-2 md:left-auto md:items-end md:gap-1"
          >
            <p className="text-[15px] font-medium leading-[22px] text-ink-2">
              Engjell Rraklli · Entrepreneur &amp; investor
            </p>
            <a
              href="#story"
              className="group flex min-h-[47px] items-center gap-3 text-[15px] font-medium text-forest md:gap-4 md:text-[16px]"
            >
              <span className="underline underline-offset-[5px] group-hover:no-underline">The story behind it</span>
              <span
                aria-hidden="true"
                className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#A9BAAF] text-[21px] transition-[transform,color,border-color] duration-[250ms] group-hover:translate-y-1 group-hover:border-forest group-hover:text-ink motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:h-[44px] md:w-[44px] md:text-[23px]"
              >
                ↓
              </span>
            </a>
          </div>
        </div>

        <div id="story" className="wrap grid scroll-mt-20 gap-x-6 gap-y-[clamp(40px,5vw,72px)] pb-[clamp(72px,8vw,120px)] pt-[clamp(24px,3vw,40px)] lg:grid-cols-12">
          <h2
            data-m="lines"
            className="max-w-[24ch] text-[clamp(32px,3.9vw,60px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink lg:col-span-10"
          >
            I started building companies because I wanted{' '}
            <span className="text-forest">the freedom to shape my own future.</span>
          </h2>
          <figure className="m-0 flex min-w-0 flex-col gap-3 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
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
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:self-center">
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              At {PROOF.startedAt}, I began exploring business ideas. At {PROOF.foundedAt}, I founded{' '}
              <span className="whitespace-nowrap">division5</span> in Tirana. {yearsInBusinessWord()} years later, my ambition extends
              beyond my own company: businesses that can stand on their own and more opportunities for people here.
            </p>
            {/* Why I build, folded in here (17 Dec design review: Home in six sections). */}
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              A career shouldn’t mean leaving home. I want the next generation in Albania to have the choice to pursue
              world-class careers here. Building companies and backing founders is my way of making that possible.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-1">
              <Link href="/about" className="btn btn-primary">
                Read my story →
              </Link>
              <Arrow href="/work">Work with me →</Arrow>
            </div>
          </div>
        </div>
      </section>

      {/* The companies (design audit, 17 Dec 2026): the shared line first, then each company with its own promise.
          division5's track record sits inside division5's block, so the numbers can't be read as combined results. */}
      <section id="companies" className="sec-paper scroll-mt-20" aria-labelledby="companies-title">
        <div className="wrap grid gap-x-6 gap-y-6 pt-major lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <Rule />
            <p className="eyebrow">My companies</p>
            <h2 id="companies-title" data-m="lines" className="mt-5 max-w-[17ch] text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
              I build companies that make other businesses stronger.
            </h2>
          </div>
          <p className="max-w-[520px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-end">
            {/* His words, 17 Dec 2026. */}
            Through <span className="whitespace-nowrap">division5</span>, we help businesses find the right people. Through divisionAI,
            we build the systems that help them work better.
          </p>
        </div>

        <div className="wrap flex flex-col gap-[clamp(40px,5vw,72px)] pb-major pt-[clamp(48px,5vw,80px)]">
          {d5 && (
            <article className="co-panel flex flex-col gap-10 border-t border-ink pt-6" aria-labelledby="co-division5">
              <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
                <div className="flex min-w-0 flex-col gap-5 lg:col-span-6">
                  <p className="text-[14px] text-warm-muted">{d5.since} · Founded · Tirana</p>
                  <h3 id="co-division5" className="co-name text-[clamp(48px,5vw,76px)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">
                    {d5.name}
                  </h3>
                  <p className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em] text-forest">{d5.line}</p>
                  <p className="max-w-[560px] text-body text-ink-2">{d5.pitch}</p>
                  <Arrow href={d5.url} external>
                    Visit {d5.name} ↗
                  </Arrow>
                </div>
                <div className="min-w-0 rounded-card bg-sand p-[clamp(22px,2.6vw,36px)] lg:col-span-6">
                  <h4 className="eyebrow eyebrow-muted">
                    <span className="normal-case tracking-normal">division5</span> track record
                  </h4>
                  <dl className="mt-5 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
                    {[
                      { n: String(yearsInBusiness()), t: 'Years in the market' },
                      { n: PROOF.employedAlongTheWay, t: 'People employed since founding' },
                      { n: PROOF.network, t: 'Professionals in our Balkan network' },
                      { n: PROOF.clients, t: 'Clients served' },
                      { n: PROOF.peopleToday, t: 'People at division5 today' },
                      { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitability' },
                    ].map((r) => (
                      <div key={r.t} className="flex flex-col gap-2 border-t border-stone py-4">
                        <dt className="order-2 text-[14px] leading-[1.4] text-ink-2">{r.t}</dt>
                        <dd className="order-1">
                          <Num className="text-[clamp(40px,3.4vw,52px)] leading-[0.85] !text-forest">{r.n}</Num>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-[14px] leading-[1.5] text-warm-muted">
                    Our longest-standing client relationship began in {PROOF.longestClientSince}.
                  </p>
                </div>
              </div>
              <ClientCarousel
                className="border-t border-stone pt-6"
                label={<>Selected <span className="normal-case tracking-normal">division5</span> clients</>}
              />
            </article>
          )}

          {VENTURES.filter((v) => v !== d5).map((v) => (
            <article
              key={v.name}
              className="co-panel sec-forest grid gap-x-6 gap-y-5 rounded-card p-[clamp(24px,3.4vw,48px)] md:ml-[clamp(0px,8vw,120px)] md:grid-cols-8"
              aria-labelledby={`co-${v.name}`}
            >
              <div className="flex flex-col gap-2 md:col-span-8">
                <p className="text-[14px] text-forest-mint">{v.since} · Founded · Tirana</p>
                <h3 id={`co-${v.name}`} className="co-name text-[clamp(48px,5vw,76px)] font-semibold leading-[0.9] tracking-[-0.045em] text-white">
                  {v.name}
                </h3>
              </div>
              <p className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:col-span-4">{v.line}</p>
              <div className="flex flex-col gap-4 md:col-span-4">
                <p className="text-body text-forest-mint">{v.pitch}</p>
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px] !text-paper">
                  Visit {v.name} ↗
                </a>
              </div>
            </article>
          ))}

          <div>
            <Arrow href="/ventures">Explore the companies →</Arrow>
          </div>
        </div>
      </section>

      {/* The story in rings, at the reader's pace: pick a year, see the trunk as it was. */}
      <RingPicker
        id="milestones"
        label="The story"
        title="The years that shaped me."
        intro={`Each ring represents a year since I started exploring business ideas in ${RING_MILESTONES[0].year}. Together, they tell the story of what I built, what I got wrong and what I learned along the way.`}
        pickLabel="Choose a year"
        milestones={RING_MILESTONES}
        link={{ href: '/about', label: 'Read the full story →' }}
        quote={{ text: FOUNDER_QUOTE, by: 'Engjell Rraklli' }}
      />

      {/* Notes: the heading on the left (5), the featured essays on the right (7), set large. */}
      <section id="notes" className="sec-paper" aria-labelledby="notes-title">
        <div className="wrap grid gap-x-6 gap-y-12 py-major lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Notes</p>
              <h2 id="notes-title" data-m="lines" className="mt-5 text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
                Notes on building what lasts.
              </h2>
            </div>
            <p className="max-w-[440px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Lessons from building companies, leading people and creating opportunities from Albania.
            </p>
            <div>
              <Arrow href="/journal">Read all notes →</Arrow>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow eyebrow-muted pb-4">Featured</p>
            <ul className="border-b border-stone">
              {FEATURED_NOTES.map((e) => (
                <li key={e.slug} className="border-t border-stone first:border-ink">
                  <Link href={`/journal/${e.slug}`} className="group flex items-start justify-between gap-6 py-7">
                    <span className="flex min-w-0 flex-col gap-2">
                      <span className="text-[clamp(26px,2.6vw,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink transition-colors group-hover:text-forest">
                        {e.title}
                      </span>
                      <span className="max-w-[560px] text-[16px] leading-[1.5] text-ink-2">{e.line}</span>
                    </span>
                    <span aria-hidden="true" className="pt-2 text-[24px] text-ink transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {/* The podcast as one more row (17 Dec design review), in place of its own section. */}
            <p className="eyebrow eyebrow-muted pb-4 pt-10">Podcast</p>
            <Link href="/podcast" className="group flex items-start justify-between gap-6 border-y border-ink py-7">
              <span className="flex min-w-0 flex-col gap-2">
                <span className="text-[clamp(26px,2.6vw,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink transition-colors group-hover:text-forest">
                  Scaling the Unscalable
                </span>
                <span className="max-w-[560px] text-[16px] leading-[1.5] text-ink-2">
                  Conversations with founders and CTOs who are changing how service businesses grow.
                </span>
              </span>
              <span aria-hidden="true" className="pt-2 text-[24px] text-ink transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* For founders (17 Dec design review): the 2027 call as a compact pine panel, shown while the first
          round is open (after 31 January 2027 swap it for the next-round status and a neutral "Explore investing"),
          then the guide, the playbook and the questions as three short columns. */}
      <section id="founders" className="sec-paper scroll-mt-20" aria-labelledby="founders-title">
        <div className="wrap pb-major">
          <div className="sec-forest grid gap-x-6 gap-y-8 rounded-card p-[clamp(28px,4vw,64px)] lg:grid-cols-12 lg:items-end">
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
              <div>
                <Rule />
                <p className="eyebrow">2027 call · For founders</p>
              </div>
              <h2 id="founders-title" data-m="lines" className="text-[clamp(32px,3.4vw,48px)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                Build here. Sell abroad.
              </h2>
              <p className="max-w-[600px] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-paper">
                In 2027, division5 plans to back three B2B companies building from Albania and Kosovo for international markets.
                The first application round closes on <span className="whitespace-nowrap">{deadlineFor('en')}.</span>
              </p>
            </div>
            <div className="flex min-w-0 lg:col-span-4 lg:col-start-9 lg:justify-end">
              <Link href="/invest" className="btn btn-forest">
                Explore the investment call →
              </Link>
            </div>
          </div>
          <ul className="mt-[clamp(40px,4vw,56px)] grid gap-x-6 gap-y-8 sm:grid-cols-3">
            {FOUNDER_TOOLS.map((t) => (
              <li key={t.href} className="flex min-w-0 flex-col gap-3 border-t border-ink pt-5">
                <p className="eyebrow eyebrow-muted">{t.kind}</p>
                <p className="text-[clamp(22px,2vw,28px)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">{t.title}</p>
                <p className="text-[16px] leading-[1.5] text-ink-2">{t.line}</p>
                <div className="pt-1">
                  <Arrow href={t.href}>{t.action}</Arrow>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work with me: the heading (5) beside four big lines (7). */}
      <section id="work" className="sec-paper" aria-labelledby="work-title">
        <div className="wrap grid gap-x-6 gap-y-14 border-t border-ink pb-major pt-std lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Work with me</p>
              <h2 id="work-title" data-m="lines" className="mt-5 text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
                Four ways to work together.
              </h2>
            </div>
            <p className="max-w-[420px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Something else?{' '}
              <Link href="/work?topic=other#contact" className="underline underline-offset-4 hover:text-forest">
                Tell me what you’re working on.
              </Link>
            </p>
          </div>
          <nav aria-label="Ways to work with me" className="min-w-0 lg:col-span-7">
            <ol className="border-b border-ink">
              {WAYS.map((o) => (
                <li key={o.href} className="border-t border-ink">
                  <Link href={o.href} className="way-row flex items-center gap-5 py-7 pl-1 pr-2">
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="text-[clamp(26px,2.9vw,42px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">{o.title}</span>
                      <span className="way-line text-[15px] text-warm-muted">{o.line}</span>
                    </span>
                    <span aria-hidden="true" className="way-arrow text-[30px] text-ink">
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
