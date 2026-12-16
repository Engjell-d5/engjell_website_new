import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { ONE_LINE } from '@/lib/bio';
import { VENTURES } from '@/lib/ventures';
import { ORIGIN_LINE, PROOF, TIMELINE } from '@/lib/proof';
import { splitEpisodeTitle } from '@/lib/format';
import Rings, { CompanyRings } from '@/components/site/Rings';
import { ClientLogos, FounderQuote, Num } from '@/components/site/Blocks';
import { yearsInBusiness } from '@/lib/site';

/*
 * Homepage, "Build what lasts." (docs/redesign-2026-12/pages/home.html).
 * Hero, proof row, the story in rings, the founder quote, the companies,
 * notes, and the three ways to work together from /work.
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = createMetadata({
  description: ONE_LINE,
  path: '/',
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
      {/* First screen: the line alone (his call, 16 Dec 2026). Full viewport
          height minus the sticky header (73px, 89px from md). */}
      <section className="sec-paper" aria-labelledby="hero-title">
        <div className="wrap flex min-h-[calc(100svh-73px)] flex-col justify-end pb-[clamp(28px,4vw,48px)] md:min-h-[calc(100svh-89px)]">
          <h1
            id="hero-title"
            className="max-w-none animate-slide-up whitespace-nowrap text-[16.5vw] font-semibold leading-[0.9] tracking-[-0.03em] text-forest sm:text-[min(15.5vw,224px)]"
          >
            Build what
            <br />
            lasts.
          </h1>
          <a
            href="#intro"
            className="mt-[clamp(40px,7vh,88px)] inline-flex items-center gap-2 self-start text-[14px] text-warm-muted transition-colors hover:text-ink"
          >
            Scroll <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* Second screen: the portrait beside the origin line */}
      <section id="intro" className="sec-paper scroll-mt-20" aria-label="Introduction">
        <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-10 pb-[clamp(72px,9vw,112px)] pt-[clamp(32px,4vw,56px)]">
          <figure className="m-0 flex w-full min-w-0 flex-[5_1_360px] flex-col gap-3.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card">
              <Image
                src="/photos/hero-portrait.jpg"
                alt="Engjell Rraklli smiling in the podcast studio"
                fill
                quality={85}
                sizes="(min-width: 1120px) 500px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 35%' }}
              />
            </div>
            <figcaption className="text-[13px] leading-normal text-warm-muted">
              In the studio where I record Scaling the Unscalable.
            </figcaption>
          </figure>
          <div className="flex min-w-0 flex-[7_1_480px] flex-col gap-8">
            <p className="max-w-[640px] text-[clamp(26px,3vw,40px)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
              {ORIGIN_LINE}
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

      {/* Proof. The 2016 client lives here and nowhere else (a small row since 16 Dec 2026). */}
      <section aria-label="Proof" className="sec-paper">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-12 pb-[clamp(80px,10vw,128px)]">
          <div className="flex min-w-0 flex-[5_1_400px] flex-col gap-4 border-t border-ink pt-7">
            <p className="eyebrow">Track record</p>
            <Num className="text-[clamp(112px,15vw,216px)] leading-[0.82]">{PROOF.employedAlongTheWay}</Num>
            <p className="max-w-[420px] text-[20px] leading-[1.45] text-ink-2">
              People employed along the way. {PROOF.peopleToday} today.
            </p>
          </div>
          <dl className="flex min-w-0 flex-[7_1_460px] flex-col border-b border-ink">
            {[
              { n: PROOF.network, t: 'Professionals in our network across the Balkans.' },
              { n: PROOF.clients, t: 'Clients served.' },
              { n: String(yearsInBusiness()), t: 'Years in business, since May 2015.' },
              { n: String(PROOF.longestClientSince), t: 'Our longest client, still with us.' },
            ].map((r) => (
              <div key={r.t} className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-ink py-6">
                <dt className="flex-[0_0_170px]">
                  <Num className="text-[clamp(52px,5vw,64px)]">{r.n}</Num>
                </dt>
                <dd className="min-w-0 flex-[1_1_220px] text-[18px] leading-[1.45] text-ink-2">{r.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The story in rings */}
      <section id="story" className="sec-sand" aria-labelledby="story-title">
        <div className="wrap flex flex-wrap items-start gap-x-16 gap-y-14 py-[clamp(80px,10vw,120px)]">
          <figure className="m-0 flex w-full min-w-0 flex-[5_1_380px] flex-col gap-5">
            <Rings className="mx-auto max-w-[560px]" />
            <figcaption className="max-w-[440px] text-[14px] leading-normal text-warm-muted">
              One ring for every year since I was {PROOF.startedAt}.
            </figcaption>
          </figure>
          <div className="flex min-w-0 flex-[7_1_460px] flex-col gap-10">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">The story</p>
              <h2 id="story-title" className="h-big">
                One ring at a time.
              </h2>
              <p className="max-w-[560px] text-[19px] leading-[1.5] text-ink-2">
                With no money and no connections, the only way to stay in business was to deliver. Every year had to be
                earned.
              </p>
            </div>
            <ol className="ruled-strong">
              {TIMELINE.map((t) => (
                <li key={t.when} className="flex flex-wrap items-baseline gap-x-8 gap-y-2 py-[22px]">
                  <p className="eyebrow flex-[0_0_140px] !tracking-[0.12em]">{t.when}</p>
                  <p className="min-w-0 flex-[1_1_240px] text-[19px] leading-[1.45] text-ink">{t.what}</p>
                </li>
              ))}
            </ol>
            <Link href="/about" className="link-rule">
              Read the full story →
            </Link>
          </div>
        </div>
      </section>

      <FounderQuote
        photo={{
          src: '/photos/quote-conversation.jpg',
          alt: 'Engjell Rraklli laughing in conversation at a tech event',
          position: '38% 35%',
        }}
      />

      {/* Companies */}
      <section id="companies" className="sec-paper" aria-labelledby="companies-title">
        <div className="wrap flex flex-col gap-12 py-[clamp(80px,10vw,128px)]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">What I’ve built</p>
              <h2 id="companies-title" className="h-big">
                Companies built to last.
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap items-stretch gap-6">
            {VENTURES.map((v) => (
              <article
                key={v.name}
                className={`flex min-w-0 flex-[1_1_440px] flex-wrap items-start justify-between gap-x-8 gap-y-6 rounded-card border border-stone p-[clamp(28px,3.5vw,40px)] ${
                  v === d5 ? 'bg-card' : 'bg-sand'
                }`}
              >
                <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-4">
                  <p className="eyebrow eyebrow-muted">
                    Founded {v.since}
                    {v === d5 ? ' · Tirana' : ''}
                  </p>
                  <h3 className="text-[clamp(36px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.025em]">{v.name}</h3>
                  <p className="text-[19px] leading-normal text-ink-2">
                    {v.name === 'divisionAI' ? 'Our R&D company for AI.' : v.description}
                  </p>
                  {v === d5 && (
                    <p className="text-[15px] leading-normal text-ink">
                      {PROOF.peopleToday} people today · {PROOF.clients} clients · profitable within {PROOF.profitableWithinYears} years
                    </p>
                  )}
                  <Arrow href={v.url} external>
                    Visit {v.name} ↗
                  </Arrow>
                </div>
                <CompanyRings since={v.since} name={v.name} />
              </article>
            ))}
          </div>
          <div className="flex flex-col gap-5 border-t border-stone pt-8">
            <p className="eyebrow eyebrow-muted">Clients include</p>
            <ClientLogos />
          </div>
        </div>
      </section>

      {/* Notes: the podcast and the latest essays */}
      <section id="notes" className="sec-paper border-t border-stone" aria-labelledby="notes-title">
        <div className="wrap flex flex-wrap items-start gap-x-16 gap-y-14 py-[clamp(80px,10vw,128px)]">
          <article className="flex min-w-0 flex-[5_1_380px] flex-col overflow-hidden rounded-card bg-sand">
            <div className="relative aspect-[4/3]">
              <Image
                src="/photos/podcast.jpg"
                alt="Engjell Rraklli laughing at the microphone in the podcast studio"
                fill
                quality={85}
                sizes="(min-width: 1120px) 480px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
            <div className="flex flex-col gap-4 px-[clamp(24px,3vw,36px)] pb-9 pt-8">
              <p className="eyebrow eyebrow-muted">Podcast · Scaling the Unscalable</p>
              <h3 className="text-[clamp(24px,2.2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em]">
                {episode?.title ?? 'Conversations with founders about the parts of a business that don’t scale.'}
              </h3>
              {episode?.guest && <p className="text-[16px] text-ink-2">{episode.guest}</p>}
              {featured ? (
                <Arrow href={`https://www.youtube.com/watch?v=${featured.videoId}`} external>
                  Listen to the episode →
                </Arrow>
              ) : (
                <Arrow href="/podcast">All episodes →</Arrow>
              )}
            </div>
          </article>
          <div className="flex min-w-0 flex-[7_1_460px] flex-col gap-7">
            <p className="eyebrow">Notes</p>
            <h2 id="notes-title" className="h-big">
              Notes on building what lasts.
            </h2>
            {latest.length > 0 && (
              <ul className="ruled">
                {latest.map((b) => (
                  <li key={b.id} className="flex items-baseline justify-between gap-4 py-[22px]">
                    <Link href={`/journal/${b.slug}`} className="text-[clamp(19px,1.8vw,22px)] tracking-[-0.01em] text-ink transition-colors hover:text-forest">
                      {b.title}
                    </Link>
                    <span className="shrink-0 text-[13px] text-warm-muted">{b.category || 'Essay'}</span>
                  </li>
                ))}
              </ul>
            )}
            <Arrow href="/journal">All essays →</Arrow>
          </div>
        </div>
      </section>

      {/* Work with me: the three ways from /work */}
      <section id="work" className="sec-paper" aria-labelledby="work-title">
        <div className="wrap flex flex-wrap items-start gap-x-16 gap-y-14 pb-[clamp(80px,10vw,128px)]">
          <div className="flex min-w-0 flex-[7_1_500px] flex-col gap-10 border-t border-ink pt-10">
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
