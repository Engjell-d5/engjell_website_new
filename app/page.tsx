import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { VENTURES } from '@/lib/ventures';
import { INTRO_LINE, PROOF } from '@/lib/proof';
import { splitEpisodeTitle } from '@/lib/format';
import RingsBand from '@/components/site/RingsBand';
import BrandReveal from '@/components/site/BrandReveal';
import { ClientLogos, Num } from '@/components/site/Blocks';
import WhyBand from '@/components/site/WhyBand';

/*
 * Homepage, "Build what lasts." Section order and copy from the layout and
 * copy master (16 Dec 2026): signature line, portrait and introduction,
 * evidence, the journey in rings, why I build, companies, notes, podcast,
 * founder resources, and the three ways to work together.
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = createMetadata({
  title: 'Engjell Rraklli: Albanian entrepreneur and investor',
  description:
    'Engjell Rraklli is an Albanian entrepreneur, investor and founder of division5 and divisionAI, building international businesses from Tirana.',
  path: '/',
  languages: { en: '/', sq: '/sq' },
});

// The three ways to work together, as on /work.
const WAYS = [
  { n: '01', title: 'Build your team with division5', line: 'For CTOs and engineering leads', href: '/work#team' },
  { n: '02', title: 'Invite me to speak', line: 'For event organisers and podcast hosts', href: '/work#speaking' },
  { n: '03', title: 'Get backing for your company', line: 'For founders in Albania and Kosovo', href: '/work#investing' },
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
            <span data-er-line className="inline-block">Build what</span>
            <br /> <span data-er-line className="inline-block">lasts.</span>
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[6/5]">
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
            <p className="text-[clamp(24px,2.3vw,32px)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">{INTRO_LINE}</p>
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

      {/* Evidence: five figures, all division5's. The 2016 client lives here and nowhere else. */}
      <section aria-labelledby="evidence-title" className="sec-sand">
        <div className="wrap flex flex-col gap-10 py-std">
          <h2 id="evidence-title" className="eyebrow">
            <span className="normal-case tracking-normal">division5</span> track record
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {[
              { n: PROOF.employedAlongTheWay, t: `People employed by division5 since founding; ${PROOF.peopleToday} today.` },
              { n: PROOF.network, t: 'Professionals in division5’s network across the Balkans.' },
              { n: PROOF.clients, t: `Clients served since ${PROOF.founded}.` },
              { n: String(PROOF.founded), t: `Founded in May ${PROOF.founded}.` },
              { n: `Since ${PROOF.longestClientSince}`, t: 'Our longest-standing client relationship.' },
            ].map((r) => (
              <div key={r.t} className="flex min-w-0 flex-col gap-3 border-t border-ink pt-5">
                <dt>
                  <Num className="text-[clamp(52px,5.2vw,76px)] leading-[0.9]">{r.n}</Num>
                </dt>
                <dd className="text-[16px] leading-[1.5] text-ink-2">{r.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Personal journey on warm white: the timeline beside the master rings, closed by the founder quote. */}
      <RingsBand
        id="story"
        tone="light"
        label="The story"
        title="One ring at a time."
        intro={`Every year had to be earned. I started testing business ideas at ${PROOF.startedAt}, and learned how to keep a company going by delivering work people would pay for.`}
        link={{ href: '/about', label: 'Read the full story →' }}
      />

      {/* Purpose: the pine statement (layout and copy master). */}
      <WhyBand link={{ href: '/building-in-albania', label: 'Read the guide →' }} />

      {/* Companies: two equal panels, then the client logos. */}
      <section id="companies" className="sec-paper" aria-labelledby="companies-title">
        <div className="wrap flex flex-col gap-12 py-major">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">What I’ve built</p>
            <h2 id="companies-title" className="h-big">
              Companies built to last.
            </h2>
          </div>
          <ul className="grid gap-6 md:grid-cols-2">
            {VENTURES.map((v) => (
              <li key={v.name} className="flex flex-col justify-between gap-10 rounded-card border border-stone bg-card p-[clamp(24px,3vw,40px)]">
                <div className="flex flex-col gap-4">
                  <h3 className="text-[clamp(28px,2.6vw,36px)] font-semibold leading-[1.1] tracking-[-0.02em]">{v.name}</h3>
                  <p className="text-body text-ink-2">{v.name === 'divisionAI' ? 'Our R&D company for AI.' : v.description}</p>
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
                  <Num className="text-[44px] leading-none !text-forest">{v.since}</Num>
                  <span className="text-[13px] text-warm-muted">Founded{v === d5 ? ' · Tirana' : ''}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-5 pt-2">
            <p className="eyebrow eyebrow-muted">Clients include</p>
            <ClientLogos />
          </div>
        </div>
      </section>

      {/* Latest writing: the three newest essays, text first. */}
      <section id="notes" className="sec-paper border-t border-stone" aria-labelledby="notes-title">
        <div className="wrap flex flex-col gap-12 py-major">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">Notes</p>
              <h2 id="notes-title" className="h-big">
                Notes on building what lasts.
              </h2>
            </div>
            <Arrow href="/journal">All essays →</Arrow>
          </div>
          {latest.length > 0 && (
            <ul className="grid gap-x-6 gap-y-10 md:grid-cols-3">
              {latest.map((b) => (
                <li key={b.id} className="flex flex-col gap-3 border-t border-stone pt-6">
                  <p className="eyebrow eyebrow-muted">{b.category || 'Essay'}</p>
                  <h3 className="text-[clamp(22px,2vw,26px)] font-semibold leading-[1.18] tracking-[-0.015em]">
                    <Link href={`/journal/${b.slug}`} className="transition-colors hover:text-forest">
                      {b.title}
                    </Link>
                  </h3>
                  {b.excerpt && <p className="line-clamp-2 text-[16px] leading-[1.55] text-ink-2">{b.excerpt}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Podcast: 5:7, the recording photo beside the show. */}
      <section id="podcast" className="sec-paper" aria-labelledby="podcast-title">
        <div className="wrap grid items-center gap-x-6 gap-y-8 pb-major lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card lg:col-span-5">
            <Image
              src="/photos/podcast.jpg"
              alt="Engjell Rraklli laughing at the microphone in the podcast studio"
              fill
              quality={85}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
              style={{ objectPosition: '50% 30%' }}
            />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-7 lg:pl-10">
            <p className="eyebrow">Podcast · Scaling the Unscalable</p>
            <h2 id="podcast-title" className="max-w-[640px] text-[clamp(28px,2.6vw,36px)] font-semibold leading-[1.15] tracking-[-0.02em]">
              Conversations with European service-company founders and CTOs about turning services into products.
            </h2>
            {episode && featured && (
              <p className="text-[16px] text-ink-2">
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

      {/* Practical founder resources: the guide and the playbook. */}
      <section id="founders" className="sec-sand" aria-labelledby="founders-title">
        <div className="wrap grid gap-x-6 gap-y-8 py-std lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="eyebrow">For founders</p>
            <h2 id="founders-title" className="h-section">
              Practical help for building a business.
            </h2>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-6 lg:pt-10">
            <p className="text-body text-ink-2">
              I’m writing a guide to building a profitable company in Albania, and a free playbook for founders who want to make
              their services easier to scale.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <Arrow href="/building-in-albania">Read the guide →</Arrow>
              <Arrow href="/playbook">Get the playbook →</Arrow>
            </div>
          </div>
        </div>
      </section>

      {/* Work with me: the three ways from /work */}
      <section id="work" className="sec-paper" aria-labelledby="work-title">
        <div className="wrap flex flex-wrap items-start gap-x-16 gap-y-14 py-major">
          <div className="flex min-w-0 flex-[7_1_500px] flex-col gap-10">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">Work with me</p>
              <h2 id="work-title" className="h-big">
                Three ways to work together.
              </h2>
            </div>
            <nav aria-label="Ways to work with me">
              <ol className="ruled">
                {WAYS.map((o) => (
                  <li key={o.href}>
                    <Link href={o.href} className="group flex items-center gap-5 py-5">
                      <Num className="w-[48px] shrink-0 text-[38px] !text-forest">{o.n}</Num>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-[clamp(20px,2vw,24px)] font-medium leading-[1.25] tracking-[-0.015em] text-ink transition-colors group-hover:text-forest">
                          {o.title}
                        </span>
                        <span className="text-[15px] text-warm-muted">{o.line}</span>
                      </span>
                      <span aria-hidden="true" className="text-[22px] text-ink transition-transform group-hover:translate-x-1">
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
          <figure className="m-0 w-full min-w-0 flex-[5_1_340px] lg:pt-10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-stone">
              <Image
                src="/photos/stage.jpg"
                alt="Engjell Rraklli speaking on stage to a full audience"
                fill
                quality={85}
                sizes="(min-width: 1120px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
        </div>
      </section>
    </main>
  );
}
