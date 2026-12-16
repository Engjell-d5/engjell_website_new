import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { VENTURES } from '@/lib/ventures';
import { CLIENT_LOGOS, FOUNDER_QUOTE, INTRO_LINE, PROOF, RING_MILESTONES } from '@/lib/proof';
import { splitEpisodeTitle } from '@/lib/format';
import RingStory from '@/components/site/RingStory';
import { Rule } from '@/components/site/Frame';
import BrandReveal from '@/components/site/BrandReveal';
import { Num } from '@/components/site/Blocks';
import Motion from '@/components/site/Motion';
import WhyBand from '@/components/site/WhyBand';

/*
 * Homepage, "Build what lasts." Section order and copy from the layout and
 * copy master Edition 05 (16 Dec 2026): signature line, portrait and
 * introduction, the two companies, division5's track record, the journey in
 * rings, the founder quote, why I build, notes, podcast, founder resources,
 * and the four ways to work together.
 *
 * Character pass (his "too linear, nothing original", 16 Dec 2026): the rings
 * grow year by year as you scroll (RingStory), figures count up, headlines
 * rise line by line, photos uncover, the purpose lights up as it is read and
 * the ways to work together fill with pine (Motion.tsx, globals.css).
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = createMetadata({
  title: 'Engjell Rraklli: Albanian entrepreneur and investor',
  description:
    'Engjell Rraklli is an Albanian entrepreneur and investor. His companies, division5 and divisionAI, help businesses build lasting software and AI capabilities from Albania.',
  path: '/',
  languages: { en: '/', sq: '/sq' },
});

// The four ways to work together, as on /work (Edition 05).
const WAYS = [
  { n: '01', title: 'Build your engineering team with division5', line: 'For CTOs and engineering leads', href: '/work#team' },
  { n: '02', title: 'Build AI into your business with divisionAI', line: 'For founders and operations leaders', href: '/work#ai' },
  { n: '03', title: 'Invite me to speak', line: 'For event organisers and podcast hosts', href: '/work#speaking' },
  { n: '04', title: 'Get backing for your company', line: 'For founders in Albania and Kosovo', href: '/work#investing' },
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
  const { blogs, videos } = await loadContent();

  const latest = blogs
    .filter((b) => b.published)
    .sort((a, z) => (z.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .slice(0, 3);
  const featured = videos.find((v) => v.featured) || videos[0];
  const episode = featured ? splitEpisodeTitle(featured.title) : null;

  const d5 = VENTURES.find((v) => v.name === 'division5');

  return (
    <main id="main-content">
      {/* Brand Reveal on the first visit in a session (components/site/BrandReveal.tsx). */}
      <BrandReveal />
      {/* First screen: the line alone (his call, 16 Dec 2026). Full viewport
          height minus the sticky header (73px, 89px from md). */}
      <section className="sec-paper" aria-labelledby="hero-title">
        <div className="wrap flex min-h-[calc(100svh-73px)] flex-col justify-end pb-[clamp(28px,4vw,48px)] md:min-h-[calc(100svh-89px)]">
          <h1
            id="hero-title"
            className="max-w-none animate-slide-up whitespace-nowrap text-[16.5vw] font-semibold leading-[0.9] tracking-[-0.03em] text-forest sm:text-[min(15.5vw,224px)]"
          >
            <span data-drift="-7" className="inline-block">
              <span data-er-line className="inline-block">Build what</span>
            </span>
            <br />{' '}
            <span data-drift="9" className="inline-block">
              <span data-er-line className="inline-block">lasts.</span>
            </span>
          </h1>
          <a
            href="#intro"
            data-er-rest
            className="mt-[clamp(40px,7vh,88px)] inline-flex items-center gap-2 self-start text-[14px] text-warm-muted transition-colors hover:text-ink"
          >
            Scroll <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* Second screen: the portrait (7) beside the introduction (5), layout and copy master 16 Dec 2026. */}
      <section id="intro" className="sec-paper scroll-mt-20" aria-label="Introduction">
        <div className="wrap grid items-end gap-x-6 gap-y-10 pb-std pt-[clamp(32px,4vw,56px)] lg:grid-cols-12">
          <figure className="m-0 flex min-w-0 flex-col gap-3.5 lg:col-span-7">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[6/5]">
              <Image
                src="/photos/hero-portrait.jpg"
                alt="Engjell Rraklli smiling in the podcast studio"
                fill
                quality={85}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
            <figcaption className="text-[13px] leading-normal text-warm-muted">
              In the studio where I record Scaling the Unscalable.
            </figcaption>
          </figure>
          <div className="flex min-w-0 flex-col gap-8 pb-9 lg:col-span-5 lg:pl-6">
            <p data-m="lines" className="text-[clamp(24px,2.3vw,32px)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
              {INTRO_LINE}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/about" className="btn btn-primary">
                Read my story
              </Link>
              <Link href="/work" className="link-rule">
                Work with me →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Companies first (Edition 05): one shared headline, then two panels, light and stone, with oversized names. */}
      <section id="companies" className="sec-paper" aria-labelledby="companies-title">
        <div className="wrap flex flex-col gap-[clamp(40px,5vw,64px)] py-major">
          <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Rule />
              <p className="eyebrow">What I’ve built</p>
              <h2 id="companies-title" data-m="lines" className="mt-5 text-[clamp(44px,6.4vw,96px)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                Different companies. One conviction.
              </h2>
            </div>
            <p className="max-w-[420px] self-end text-[19px] leading-[1.5] text-ink-2 lg:col-span-4">
              Both started in Tirana. Different services, the same commitment: helping clients build capabilities they can keep
              improving.
            </p>
          </div>
          <ul className="grid gap-6 md:grid-cols-2">
            {VENTURES.map((v) => (
              <li
                key={v.name}
                className={`co-panel flex flex-col justify-between gap-14 overflow-hidden rounded-card p-[clamp(24px,3.4vw,48px)] ${
                  v === d5 ? 'border border-stone bg-card' : 'bg-sand'
                }`}
              >
                <div className="flex flex-col gap-6">
                  <h3 className="co-name text-[clamp(56px,7.2vw,116px)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">{v.name}</h3>
                  <p className="text-[clamp(24px,2.3vw,32px)] font-semibold leading-[1.15] tracking-[-0.02em] text-forest">{v.line}</p>
                  <p className="max-w-[520px] text-body text-ink-2">{v.pitch}</p>
                  {v === d5 && (
                    <p className="text-[15px] leading-normal text-ink">
                      {PROOF.peopleToday} people today · {PROOF.clients} clients · profitable within {PROOF.profitableWithinYears} years
                    </p>
                  )}
                  <Arrow href={v.url} external>
                    Visit {v.name} ↗
                  </Arrow>
                </div>
                <p className="flex items-baseline gap-3 border-t border-stone pt-5">
                  <Num className="text-[52px] leading-none !text-forest">{v.since}</Num>
                  <span className="text-[13px] text-warm-muted">Founded{v === d5 ? ' · Tirana' : ''}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-6">
            <p className="eyebrow eyebrow-muted">
              Clients include · <span className="normal-case tracking-normal">division5</span>
            </p>
            <div className="marquee">
              <ul className="marquee-track items-center gap-x-[clamp(48px,6vw,96px)] pr-[clamp(48px,6vw,96px)]">
                {[0, 1].map((copy) =>
                  CLIENT_LOGOS.map((l) => (
                    <li key={`${copy}-${l.src}`} className="flex h-[64px] shrink-0 items-center" {...(copy ? { 'data-copy': '', 'aria-hidden': true } : {})}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.src} alt={copy ? '' : l.alt} loading="lazy" className="block h-auto w-auto opacity-[0.82]" style={{ maxHeight: l.h }} />
                    </li>
                  )),
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Evidence: a proof ledger, all division5's. Two principal figures, then three. */}
      <section aria-labelledby="evidence-title" className="sec-sand overflow-hidden">
        <div className="wrap flex flex-col gap-10 py-major">
          <h2 id="evidence-title" className="eyebrow">
            <span className="normal-case tracking-normal">division5</span> track record
          </h2>
          <dl className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {[
              { n: PROOF.employedAlongTheWay, t: `People employed by division5 since founding; ${PROOF.peopleToday} today.` },
              { n: PROOF.network, t: 'Professionals in division5’s network across the Balkans.' },
            ].map((r) => (
              <div key={r.t} className="flex min-w-0 flex-col gap-4 border-t border-ink pt-6">
                <dt>
                  <Num className="text-[clamp(120px,17vw,260px)] leading-[0.82] !text-forest">
                    <span data-count={r.n}>{r.n}</span>
                  </Num>
                </dt>
                <dd className="max-w-[440px] text-[19px] leading-[1.45] text-ink">{r.t}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {[
              { n: PROOF.clients, t: `Clients served since ${PROOF.founded}.`, count: true },
              { n: String(PROOF.founded), t: `Founded in May ${PROOF.founded}.`, count: false },
              { n: `Since ${PROOF.longestClientSince}`, t: 'Our longest-standing client relationship.', count: false },
            ].map((r) => (
              <div key={r.t} className="flex min-w-0 flex-col gap-3 border-t border-ink pt-5">
                <dt>
                  <Num className="text-[clamp(56px,6vw,92px)] leading-[0.88]">
                    {r.count ? <span data-count={r.n}>{r.n}</span> : r.n}
                  </Num>
                </dt>
                <dd className="text-[16px] leading-[1.5] text-ink-2">{r.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Personal journey: the rings grow one year at a time as you scroll, 2015 in tangerine. */}
      <RingStory
        id="story"
        label="The story"
        title="One ring at a time."
        intro={`Every year had to be earned. I started testing business ideas at ${PROOF.startedAt}, and learned how to keep a company going by delivering work people would pay for.`}
        milestones={RING_MILESTONES}
        link={{ href: '/about', label: 'Read the full story →' }}
      />

      {/* The founder quote, on its own, after the timeline (Edition 05). */}
      <section className="sec-paper" aria-label="Founder quote">
        <div className="wrap py-major">
          <blockquote className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
            <span aria-hidden="true" className="num text-[clamp(120px,14vw,220px)] leading-[0.7] !text-forest lg:col-span-2">
              “
            </span>
            <div className="flex flex-col gap-8 lg:col-span-10">
              <p data-m="lines" className="max-w-[1100px] text-[clamp(32px,4.4vw,64px)] font-medium leading-[1.12] tracking-[-0.025em] text-ink">
                {FOUNDER_QUOTE}
              </p>
              <footer className="flex flex-col gap-1">
                <span className="text-[17px] font-semibold text-ink">Engjell Rraklli</span>
                <span className="text-[15px] text-warm-muted">Founder of division5</span>
              </footer>
            </div>
          </blockquote>
        </div>
      </section>

      {/* Purpose: the pine statement, set large, lighting up as it is read. */}
      <WhyBand link={{ href: '/building-in-albania', label: 'Read the guide →' }} />

      {/* Latest writing: one leading essay across half the grid, two stacked beside it. */}
      <section id="notes" className="sec-paper" aria-labelledby="notes-title">
        <div className="wrap flex flex-col gap-12 py-major">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Rule />
              <p className="eyebrow">Notes</p>
              <h2 id="notes-title" data-m="lines" className="mt-5 text-[clamp(44px,5.6vw,84px)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                Notes on building what lasts.
              </h2>
            </div>
            <Arrow href="/journal">All essays →</Arrow>
          </div>
          {latest.length > 0 && (
            <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
              <article className="flex flex-col gap-5 border-t border-ink pt-6 lg:col-span-6">
                <p className="eyebrow eyebrow-muted">{latest[0].category || 'Essay'}</p>
                <h3 className="text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.04] tracking-[-0.03em]">
                  <Link href={`/journal/${latest[0].slug}`} className="transition-colors hover:text-forest">
                    {latest[0].title}
                  </Link>
                </h3>
                {latest[0].excerpt && <p className="line-clamp-3 max-w-[560px] text-body text-ink-2">{latest[0].excerpt}</p>}
                <Arrow href={`/journal/${latest[0].slug}`}>Read the essay →</Arrow>
              </article>
              <ul className="flex flex-col lg:col-span-5 lg:col-start-8">
                {latest.slice(1).map((b) => (
                  <li key={b.id} className="flex flex-col gap-3 border-t border-stone py-6 first:border-ink">
                    <p className="eyebrow eyebrow-muted">{b.category || 'Essay'}</p>
                    <h3 className="text-[clamp(22px,2vw,28px)] font-semibold leading-[1.18] tracking-[-0.015em]">
                      <Link href={`/journal/${b.slug}`} className="transition-colors hover:text-forest">
                        {b.title}
                      </Link>
                    </h3>
                    {b.excerpt && <p className="line-clamp-2 text-[16px] leading-[1.55] text-ink-2">{b.excerpt}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Podcast: a pine show feature, the studio photo wide (7) beside the show (5). */}
      <section id="podcast" className="sec-forest overflow-hidden" aria-labelledby="podcast-title">
        <div className="wrap grid items-center gap-x-6 gap-y-10 py-major lg:grid-cols-12">
          <div data-m="photo" className="relative aspect-[4/3] overflow-hidden rounded-card lg:col-span-7">
            <Image
              src="/photos/podcast.jpg"
              alt="Engjell Rraklli laughing at the microphone in the podcast studio"
              fill
              quality={85}
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover"
              style={{ objectPosition: '50% 30%' }}
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pl-6">
            <div>
              <Rule />
              <p className="eyebrow">Podcast · Scaling the Unscalable</p>
            </div>
            <h2 id="podcast-title" data-m="lines" className="text-[clamp(30px,3vw,44px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              Conversations with European service-company founders and CTOs about building businesses that scale.
            </h2>
            <p className="text-[19px] leading-[1.5] text-forest-mint">
              We get into the details of productizing services, improving delivery and putting AI to work.
            </p>
            {episode && featured && (
              <p className="text-[16px] text-paper">
                Latest:{' '}
                <a
                  href={`https://www.youtube.com/watch?v=${featured.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-white"
                >
                  {episode.title}
                  {episode.guest ? `, with ${episode.guest}` : ''} ↗
                </a>
              </p>
            )}
            <Link href="/podcast" className="link-rule !text-paper">
              All episodes →
            </Link>
          </div>
        </div>
      </section>

      {/* Practical founder resources: the guide and the playbook, side by side, in type. */}
      <section id="founders" className="sec-sand" aria-labelledby="founders-title">
        <div className="wrap grid gap-x-6 gap-y-10 py-major lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">For founders</p>
            </div>
            <h2 id="founders-title" data-m="lines" className="h-section">
              Practical help for building a durable business.
            </h2>
            <p className="max-w-[480px] text-body text-ink-2">
              I’m writing a guide to building a profitable company in Albania, and a free playbook for founders who want to make
              their services easier to scale.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {[
              { kind: 'The guide · being written', title: 'How to build a profitable company in Albania.', href: '/building-in-albania', cta: 'Read the guide →' },
              { kind: 'The playbook · free', title: 'Productize and Scale', href: '/playbook', cta: 'Get the playbook →' },
            ].map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex h-full min-h-[300px] flex-col justify-between gap-10 rounded-card bg-paper p-[clamp(24px,2.6vw,36px)] transition-colors hover:bg-forest"
                >
                  <span className="eyebrow eyebrow-muted transition-colors group-hover:!text-forest-mint">{r.kind}</span>
                  <span className="flex flex-col gap-6">
                    <span className="text-[clamp(28px,2.6vw,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink transition-colors group-hover:text-white">
                      {r.title}
                    </span>
                    <span className="text-[16px] text-ink transition-colors group-hover:text-white">{r.cta}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work with me: four full-width rows that fill with pine. */}
      <section id="work" className="sec-paper" aria-labelledby="work-title">
        <div className="wrap grid gap-x-6 gap-y-12 py-major lg:grid-cols-12">
          <div className="flex flex-col gap-10 lg:col-span-8">
            <div>
              <Rule />
              <p className="eyebrow">Work with me</p>
              <h2 id="work-title" data-m="lines" className="mt-5 text-[clamp(44px,6.4vw,96px)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                Four ways to work together.
              </h2>
            </div>
            <nav aria-label="Ways to work with me">
              <ol className="border-b border-ink">
                {WAYS.map((o) => (
                  <li key={o.href} className="border-t border-ink">
                    <Link href={o.href} className="way-row flex items-center gap-5 py-6 pr-2">
                      <Num className="way-n w-[64px] shrink-0 text-[clamp(40px,4vw,56px)] !text-forest">{o.n}</Num>
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-[clamp(22px,2.3vw,30px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">{o.title}</span>
                        <span className="way-line text-[15px] text-warm-muted">{o.line}</span>
                      </span>
                      <span aria-hidden="true" className="way-arrow text-[28px] text-ink">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <Link href="/work#contact" className="link-rule">
              Something else? Tell me what you’re working on.
            </Link>
          </div>
          <figure className="m-0 lg:col-span-4 lg:pt-[clamp(120px,14vw,200px)]">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card bg-stone">
              <Image
                src="/photos/stage.jpg"
                alt="Engjell Rraklli speaking on stage to a full audience"
                fill
                quality={85}
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
        </div>
      </section>
      <Motion />
    </main>
  );
}
