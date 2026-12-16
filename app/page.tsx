import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { VENTURES } from '@/lib/ventures';
import { PROOF, RING_MILESTONES } from '@/lib/proof';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import { yearsInBusiness } from '@/lib/site';
import { splitEpisodeTitle } from '@/lib/format';
import RingPicker from '@/components/site/RingPicker';
import { Rule } from '@/components/site/Frame';
import BrandReveal from '@/components/site/BrandReveal';
import { Num } from '@/components/site/Blocks';
import Motion from '@/components/site/Motion';

/*
 * Homepage, "Build what lasts." Copy from the layout and copy master Edition
 * 05 (16 Dec 2026); layout from his "Open Spread" direction the same evening:
 * character from layout, not motion ("minimalistic, but with character and
 * originality"). The page is a few spreads instead of a long stack:
 *
 *   1. The line, his portrait and the game-studio hook on one screen.
 *   2. The companies with division5's track record in a side column.
 *   3. The rings, read at his own pace: pick a year (RingPicker).
 *   4. Why I build, its text laid over a conference photo.
 *   5. Notes, the podcast (panel over photo), and "What are you building?".
 *
 * Motion only at key points: the Brand Reveal, the rings drawing once and
 * the footer ER (plus headlines rising and photos uncovering once, Motion.tsx).
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = createMetadata({
  title: 'Engjell Rraklli: Albanian entrepreneur and investor',
  description:
    'Engjell Rraklli is an Albanian entrepreneur and investor. He founded division5, a talent network across the Balkans, and divisionAI, which builds AI-powered business systems.',
  path: '/',
  languages: { en: '/', sq: '/sq' },
});

// The four ways to work together, as on /work (Edition 05), as plain lines.
const WAYS = [
  { title: 'Build your team.', who: 'division5', line: 'Founders, CTOs and hiring managers', href: '/work#team' },
  { title: 'Build AI into your business.', who: 'divisionAI', line: 'Founders and operations leaders', href: '/work#ai' },
  { title: 'Invite me to speak.', who: 'Speaking', line: 'Events, teams and podcast hosts', href: '/work#speaking' },
  { title: 'Get backing for your company.', who: 'Investments', line: 'Founders building for the long term in Albania and Kosovo', href: '/work#investing' },
];

// Three essays to start with, picked by hand (slugs as on /journal), so the
// section stands without the database.
const START_HERE = [
  { slug: 'service-vs-product', title: 'Service vs Product', line: 'Why I tried to pivot away from services, and why each reason was really about me.' },
  { slug: 'your-service-is-your-brand', title: 'Your service is your brand', line: 'Your brand isn’t your logo, name or font. It’s what clients experience.' },
  { slug: 'make-your-journey-purposeful', title: 'Make your journey purposeful', line: 'Careers that let young Albanians build their future at home are purpose enough.' },
];

const RESOURCES = [
  { title: 'Productize and Scale', line: 'A practical playbook.', href: '/playbook' },
  { title: 'Building in Albania', line: 'Lessons from building a profitable business.', href: '/building-in-albania' },
];

async function loadContent() {
  if (!process.env.DATABASE_URL) return { blogs: [], videos: [] };
  const [blogs, videos] = await Promise.all([getBlogs().catch(() => []), getVideos().catch(() => [])]);
  return { blogs, videos };
}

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
  const { videos } = await loadContent();
  const featured = videos.find((v) => v.featured) || videos[0];
  const episode = featured ? splitEpisodeTitle(featured.title) : null;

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
            className="max-w-none animate-slide-up text-[clamp(60px,17.5vw,260px)] font-semibold leading-[0.86] tracking-[-0.045em] text-forest"
          >
            <span data-er-line className="inline-block">
              Build what
            </span>
            <br />{' '}
            <span data-er-line className="inline-block">
              lasts.
            </span>
          </h1>
          <a
            data-er-rest
            href="#story"
            className="group absolute bottom-[clamp(28px,3vw,40px)] right-[var(--margin)] flex min-h-[47px] items-center gap-3 text-[15px] font-medium text-forest md:gap-4 md:text-[16px]"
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
                alt="Engjell Rraklli smiling in the podcast studio"
                fill
                quality={85}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
            <figcaption className="text-[13px] leading-normal text-warm-muted">In the studio where I record Scaling the Unscalable.</figcaption>
          </figure>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-end lg:pb-[clamp(40px,5vw,72px)]">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="eyebrow">Engjell Rraklli</span>
              <span aria-hidden="true" className="h-px w-10 bg-stone" />
              <span className="eyebrow eyebrow-muted">Founder, entrepreneur</span>
            </p>
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              At {PROOF.foundedAt}, I founded <span className="whitespace-nowrap">division5</span> in Tirana. Building it taught me
              that independence comes from creating something of real value, earning people’s trust and doing the work consistently
              over time.
            </p>
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              I want to build businesses that give more people the opportunity to shape their own future, here in Albania.
            </p>
            <div className="pt-1">
              <Link href="/about" className="btn btn-primary">
                My story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Companies (8) beside division5's track record (4), one spread. divisionAI sits in pine, set in from the left. */}
      <section id="companies" className="sec-paper scroll-mt-20" aria-labelledby="companies-title">
        <div className="wrap grid gap-x-6 gap-y-14 pb-std pt-major lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-[clamp(48px,6vw,80px)] lg:col-span-8">
            <div className="flex flex-col gap-6">
              <div>
                <Rule />
                <p className="eyebrow">The companies</p>
                <h2 id="companies-title" data-m="lines" className="mt-5 text-[clamp(44px,5.8vw,92px)] font-semibold leading-[0.96] tracking-[-0.035em] text-ink">
                  Different companies. One conviction.
                </h2>
              </div>
              <p className="max-w-[620px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
                <strong className="block pb-2 font-semibold text-ink">I build companies that help businesses build what lasts.</strong>
                Through <span className="whitespace-nowrap">division5</span>, we help companies find the people they need. Through
                divisionAI, we build systems that improve how businesses work. Both started in Tirana.
              </p>
            </div>
            {VENTURES.map((v) =>
              v === d5 ? (
                <article key={v.name} className="co-panel grid gap-x-6 gap-y-5 border-t border-ink pt-6 md:grid-cols-8">
                  <div className="flex flex-col gap-2 md:col-span-8">
                    <p className="text-[14px] text-warm-muted">Founded {v.since} · Tirana</p>
                    <h3 className="co-name text-[clamp(56px,6.6vw,104px)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">{v.name}</h3>
                  </div>
                  <p className="text-[clamp(26px,2.4vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em] text-forest md:col-span-4">{v.line}</p>
                  <div className="flex flex-col gap-4 md:col-span-4">
                    <p className="text-body text-ink-2">{v.pitch}</p>
                    <Arrow href={v.url} external>
                      Visit {v.name} ↗
                    </Arrow>
                  </div>
                </article>
              ) : (
                <article
                  key={v.name}
                  className="co-panel sec-forest grid gap-x-6 gap-y-5 rounded-card p-[clamp(24px,3.4vw,48px)] md:ml-[clamp(0px,8vw,120px)] md:grid-cols-8"
                >
                  <div className="flex flex-col gap-2 md:col-span-8">
                    <p className="text-[14px] text-forest-mint">Founded {v.since} · Tirana</p>
                    <h3 className="co-name text-[clamp(56px,6.6vw,104px)] font-semibold leading-[0.9] tracking-[-0.045em] text-white">{v.name}</h3>
                  </div>
                  <p className="text-[clamp(26px,2.4vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:col-span-4">{v.line}</p>
                  <div className="flex flex-col gap-4 md:col-span-4">
                    <p className="text-body text-forest-mint">{v.pitch}</p>
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px] !text-paper">
                      Visit {v.name} ↗
                    </a>
                  </div>
                </article>
              ),
            )}
          </div>

          {/* The track record, all division5's, in a tall stone column that stays beside the companies. */}
          <aside className="min-w-0 lg:col-span-4" aria-labelledby="record-title">
            <div className="flex flex-col gap-8 rounded-card bg-sand p-[clamp(24px,2.8vw,40px)] lg:sticky lg:top-[112px]">
              <h2 id="record-title" className="eyebrow eyebrow-muted">
                <span className="normal-case tracking-normal">division5</span> track record
              </h2>
              <div className="flex flex-col gap-4">
                <Num className="text-[clamp(120px,12vw,200px)] leading-[0.78] !text-forest">{yearsInBusiness()}</Num>
                <p className="text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">Years in the market.</p>
                <p className="text-[15px] leading-[1.55] text-warm-muted">
                  Founded in Tirana in {PROOF.founded}. Our longest-standing client has been with us for a decade.
                </p>
              </div>
              <dl className="flex flex-col">
                {[
                  { n: PROOF.employedAlongTheWay, t: `People employed since founding; ${PROOF.peopleToday} today.` },
                  { n: PROOF.clients, t: `Clients served since ${PROOF.founded}.` },
                  { n: PROOF.network, t: 'Professionals in our network across the Balkans.' },
                ].map((r) => (
                  <div key={r.t} className="flex items-center gap-5 border-t border-stone py-5">
                    <dt className="w-[46%] shrink-0">
                      <Num className="text-[clamp(44px,4vw,60px)] leading-[0.85] !text-forest">{r.n}</Num>
                    </dt>
                    <dd className="text-[15px] leading-[1.45] text-ink-2">{r.t}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Some of the clients, a slow carousel. */}
        <div className="wrap pb-major">
          <ClientCarousel
            className="border-t border-stone pt-8"
            label={<>Clients include · <span className="normal-case tracking-normal">division5</span></>}
          />
        </div>
      </section>

      {/* The story in rings, at the reader's pace: pick a year, see the trunk as it was. */}
      <RingPicker
        id="milestones"
        label="My story, year by year"
        title="One ring at a time."
        intro={`Each ring marks a year since ${PROOF.founded - (PROOF.foundedAt - PROOF.startedAt)}. Every year had to be earned: I started testing business ideas at ${PROOF.startedAt}, and learned how to keep a company going by delivering work people would pay for.`}
        pickLabel="Choose a milestone"
        milestones={RING_MILESTONES}
        link={{ href: '/about', label: 'Read the full story →' }}
      />

      {/* Why I build: the statement laid over the lower left of a conference photo. */}
      <section id="why" className="sec-paper scroll-mt-20 overflow-hidden" aria-labelledby="why-title">
        <div className="wrap grid gap-y-8 py-major lg:grid-cols-12">
          <figure className="m-0 flex min-w-0 flex-col gap-3 lg:col-span-8 lg:col-start-5 lg:row-start-1">
            <div data-m="photo" className="relative aspect-[16/9] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/stage-adc-room.jpg"
                alt="Engjell Rraklli presenting on stage to a packed audience"
                fill
                quality={85}
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 40%' }}
              />
            </div>
            <figcaption className="text-right text-[13px] text-warm-muted">Albanian Developers Conference, Pristina, 2023.</figcaption>
          </figure>
          <div className="relative z-10 flex min-w-0 flex-col gap-6 bg-paper lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-[clamp(220px,24vw,360px)] lg:self-start lg:rounded-tr-card lg:pr-[clamp(32px,4vw,64px)] lg:pt-[clamp(32px,3.6vw,56px)]">
            <div>
              <Rule />
              <p className="eyebrow">Why Albania</p>
            </div>
            <h2 id="why-title" data-m="lines" className="text-[clamp(44px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              A career shouldn’t mean leaving home.
            </h2>
            <p className="max-w-[560px] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-ink-2">
              I wanted independence, but not at any cost. I want the next generation in Albania to have the
              freedom to build world-class careers here. Building companies and backing founders is how I want to expand that
              choice.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <Arrow href="/building-in-albania">Building in Albania →</Arrow>
              <Arrow href="/invest">My investment approach →</Arrow>
            </div>
          </div>
        </div>
      </section>

      {/* Notes: the question on the left (5), three essays to start with on the right (7), set large. */}
      <section id="notes" className="sec-paper" aria-labelledby="notes-title">
        <div className="wrap grid gap-x-6 gap-y-12 py-major lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Notes</p>
              <h2 id="notes-title" data-m="lines" className="mt-5 text-[clamp(44px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
                The things I learned the hard way.
              </h2>
            </div>
            <p className="max-w-[440px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Firsthand lessons on building service businesses and leading teams. What worked, what didn’t and what I’d do
              differently.
            </p>
            <Arrow href="/journal">All notes →</Arrow>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow eyebrow-muted pb-4">Start here</p>
            <ul className="border-b border-stone">
              {START_HERE.map((e) => (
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
          </div>
        </div>
      </section>

      {/* Podcast: the studio photo (7) with the show's panel laid over its right edge. */}
      <section id="podcast" className="sec-paper" aria-labelledby="podcast-title">
        <div className="wrap grid items-center gap-y-0 pb-major lg:grid-cols-12">
          <div data-m="photo" className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Image
              src="/photos/studio-profile.jpg"
              alt="Engjell Rraklli at the microphone in the podcast studio"
              fill
              quality={85}
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover"
              style={{ objectPosition: '40% 40%' }}
            />
          </div>
          <div className="relative z-10 -mt-10 mx-4 flex flex-col gap-6 rounded-card bg-sand p-[clamp(28px,3.4vw,52px)] sm:mx-8 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0">
            <div>
              <Rule />
              <p className="eyebrow">The podcast</p>
            </div>
            <h2 id="podcast-title" data-m="lines" className="text-[clamp(40px,4.4vw,68px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              Scaling the Unscalable.
            </h2>
            <p className="text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Conversations with European service-company founders and CTOs about the real mechanics of growth: productization,
              AI, automation and teams that don’t depend on one person.
            </p>
            {episode && featured && (
              <p className="text-[16px] text-ink">
                Latest:{' '}
                <a
                  href={`https://www.youtube.com/watch?v=${featured.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-forest"
                >
                  {episode.title}
                  {episode.guest ? `, with ${episode.guest}` : ''} ↗
                </a>
              </p>
            )}
            <Arrow href="/podcast">All episodes →</Arrow>
          </div>
        </div>
      </section>

      {/* Work with me: the question and the resources (5) beside four big lines (7). */}
      <section id="work" className="sec-paper" aria-labelledby="work-title">
        <div className="wrap grid gap-x-6 gap-y-14 border-t border-ink pb-major pt-std lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Work with me</p>
              <h2 id="work-title" data-m="lines" className="mt-5 text-[clamp(52px,6.4vw,104px)] font-semibold leading-[0.94] tracking-[-0.04em] text-ink">
                What are you building?
              </h2>
            </div>
            <p className="max-w-[420px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              There are four ways I can help, depending on what you’re building. If none of them fits, write to me directly.
            </p>
            <a href="mailto:info@engjellrraklli.com" className="link-rule self-start">
              info@engjellrraklli.com ↗
            </a>
            <div className="mt-4 flex max-w-[440px] flex-col rounded-card bg-sand px-6 pb-2 pt-6">
              <p className="eyebrow eyebrow-muted pb-3">Resources for founders</p>
              {RESOURCES.map((r) => (
                <Link key={r.href} href={r.href} className="group flex items-start justify-between gap-4 border-t border-stone py-4">
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[17px] font-medium leading-[1.3] text-ink transition-colors group-hover:text-forest">{r.title}</span>
                    <span className="text-[14px] text-warm-muted">{r.line}</span>
                  </span>
                  <span aria-hidden="true" className="text-[18px] text-ink transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <nav aria-label="Ways to work with me" className="min-w-0 lg:col-span-7">
            <ol className="border-b border-ink">
              {WAYS.map((o) => (
                <li key={o.href} className="border-t border-ink">
                  <Link href={o.href} className="way-row flex items-center gap-5 py-7 pl-1 pr-2">
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="text-[clamp(26px,2.9vw,42px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">{o.title}</span>
                      <span className="way-line text-[15px] text-warm-muted">
                        {o.who} · {o.line}
                      </span>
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
