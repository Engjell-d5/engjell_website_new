import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { ONE_LINE } from '@/lib/bio';
import { START_HERE_SLUG } from '@/lib/site';
import { readingTimeMinutes } from '@/lib/reading-time';
import { formatDateShort } from '@/lib/format';
import SectionLabel from '@/components/site/SectionLabel';
import { FeaturedEpisode } from '@/components/site/Episodes';
import PlaybookCta from '@/components/PlaybookCta';

/*
 * Homepage, cut down on 2026-12-11 from eleven sections to five because it
 * read as a sitemap: results, talks, the three-part idea, photo tiles, the
 * journal, the podcast, the offers, why Albania and the playbook, roughly
 * eighteen phone screens with no single path through it.
 *
 * What stays is the path a visitor actually takes: who he is (hero), proof
 * (receipts), what you can buy (offers), something to read or watch (one
 * strip for journal and podcast), and the free playbook.
 *
 * What went, and where it still lives:
 *  - "On stage" credits: /speaking lists all of them.
 *  - "Why I build in Albania" and the ventures list: /about and /ventures.
 *  - "One idea" (People, Systems, Method) and the Builds/Talks/Speaks photo
 *    tiles: they restated the hero and the offers. Restore from git history
 *    (commit before this one) if the three-part idea needs its own section.
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

// No year count in the description on purpose, `metadata` is evaluated once
// at module load, so a hardcoded "11 years" would go stale between deploys.
export const metadata: Metadata = createMetadata({
  // The one idea (lib/bio.ts), under 160 characters so results show all of it.
  description: ONE_LINE,
  path: '/',
});

// His own numbers, given 2026-11-16 to replace 5 → 2, 350+ and the episode
// count, which he said were not right. An inflated one is checkable in a click
// and costs more than it earns, so change these only on his word.
// Notes rewritten 2026-12-14 in his own voice (plain, first person, no
// one-liners). "My first business" for 23 contradicted starting at 21, so the
// 23 note names division5 instead.
const RECEIPTS = [
  { n: '21', note: 'The age I became an entrepreneur.' },
  { n: '23', note: 'The age I founded division5, in 2015.' },
  { n: '2', note: 'Companies I run today: division5 and divisionAI.' },
  { n: '9', note: 'Other businesses I started. None of them made it.' },
  // "Thousands", in his words; the display font uppercases "1,000s" to "1,000S".
  { n: '1,000+', note: 'Opportunities we’ve created for young Albanians.' },
  { n: '7', note: 'People who worked with me and then started their own companies.' },
];


const OFFERS = [
  {
    // His core offer since 2026-11-12, so it leads.
    href: '/ai-sprint',
    for: 'For any business adding AI',
    title: 'The AI Integration Sprint',
    body: 'Four remote sessions over two weeks with you and your leadership team. We figure out where AI fits in your business and what to do first. If you run a service business, we start by productizing what you sell. You get a written plan at the end.',
    fact: '€7,500 fixed. If the first session isn’t useful, we stop and you pay nothing.',
    go: 'How the sprint works',
  },
  {
    // Replaced angel investing here: an engineering team is what most visitors
    // can actually buy, and investing is the least important of his positions
    // (still on /work and in the footer).
    href: 'https://division5.co/en/staff-augmentation',
    for: 'For CTOs and engineering leads',
    title: 'An engineering team',
    body: 'My company division5 builds teams of vetted, AI-native engineers from Albania, Kosovo and the rest of the Balkans. They work in your tools and on Central European Time.',
    fact: 'You’ll usually see relevant profiles within 24 hours, each with an introduction video.',
    go: 'Hire through division5',
  },
  {
    href: '/speaking',
    for: 'For organisers and podcast hosts',
    title: 'Speaking',
    body: 'I talk about what happened when we put AI agents into division5, including what went wrong.',
    fact: 'Conference talks, panels, half-day workshops and podcast guest spots.',
    go: 'Topics and bios',
  },
];

async function loadContent() {
  if (!process.env.DATABASE_URL) return { blogs: [], videos: [] };
  const [blogs, videos] = await Promise.all([getBlogs().catch(() => []), getVideos().catch(() => [])]);
  return { blogs, videos };
}

export default async function Home() {
  const { blogs, videos } = await loadContent();

  const published = blogs
    .filter((b) => b.published)
    .sort((a, z) => (z.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
  // The pinned reference piece leads the list; the rest is what came after
  // it, so the two never repeat each other.
  const startHere = START_HERE_SLUG ? published.find((b) => b.slug === START_HERE_SLUG) : undefined;
  const latest = published.filter((b) => b.slug !== START_HERE_SLUG).slice(0, startHere ? 3 : 4);

  const featured = videos.find((v) => v.featured) || videos[0];

  return (
    <main id="main-content">
      {/* Hero. flex-wrap (not wrap-reverse) so on phones the headline and
          buttons come first and the photo follows; on wide screens the row
          is unchanged, text left and photo right. */}
      <section className="sec-dark">
        <div className="wrap pb-[clamp(56px,6vw,96px)] pt-[clamp(40px,6vw,96px)]">
          <div className="flex flex-wrap items-center gap-[clamp(36px,5.5vw,88px)]">
            <div className="min-w-0 flex-[1_1_560px] animate-slide-up">
              <span className="chip">Tirana, Albania</span>
              <h1 className="mt-6 text-balance text-[clamp(46px,5.3vw,80px)] leading-[0.94] tracking-[0.012em]">
                {/* Picked by him 2026-12-15, replacing "Building from Albania, for
                    the rest of the world." AI integration consultancy is the
                    core offer, so the buttons lead there. */}
                Entrepreneur. Investor. Founder of division5.{' '}
                <span className="text-[var(--primary-mint)]">Building businesses since 23.</span>
              </h1>
              <p className="lede mt-7 max-w-[33em]">
                I started division5 in Tirana in 2015. I was 23, with no money and no network. Today it
                places engineers from across the Balkans with companies in Europe, and we’ve automated more
                than 85% of our processes with AI agents and workflows. People still make the calls that
                matter. Now I help other businesses do the same.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/ai-guide" className="btn btn-primary">
                  Get the free AI guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/ai-sprint" className="btn btn-secondary">
                  The AI Integration Sprint
                </Link>
              </div>
            </div>
            <figure className="m-0 w-full max-w-[430px] flex-[1_1_300px]">
              <div className="brackets">
                {/* Landscape crop on phones so the photo does not cost a whole
                    screen; the portrait crop returns from the sm breakpoint. */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--deep)] sm:aspect-[4/5]">
                  <Image
                    src="/IMG_0466.JPG"
                    alt="Engjell Rraklli in the Scaling the Unscalable studio in Tirana"
                    fill
                    quality={85}
                    priority
                    sizes="(min-width: 1024px) 430px, 100vw"
                    className="object-cover"
                    style={{ objectPosition: '50% 28%' }}
                  />
                </div>
              </div>
              <figcaption className="meta mt-4">On set for Scaling the Unscalable, Tirana</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Receipts */}
      <section className="sec-deep" aria-labelledby="receipts">
        <div className="wrap py-11">
          <SectionLabel as="h2" id="receipts">
            The numbers so far
          </SectionLabel>
          <div className="reveal-stagger mt-6 grid grid-cols-2 gap-x-10 gap-y-8 lg:grid-cols-3">
            {RECEIPTS.map((r) => (
              <div key={r.note}>
                <p className="font-bebas text-[clamp(52px,4.8vw,72px)] leading-none tracking-[0.02em] text-white">
                  {r.n}
                </p>
                <p className="mt-2.5 max-w-[20em] text-sm leading-relaxed text-[var(--text)]">{r.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work with me */}
      <section id="work" className="sec-dark" aria-labelledby="work-title">
        <div className="wrap pad-y">
          <SectionLabel>Work with me</SectionLabel>
          <h2 id="work-title" className="h-section mt-3.5">
            Three ways to work together
          </h2>
          <div className="reveal-stagger mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OFFERS.map((o) => (
              <Link key={o.href} href={o.href} className="card">
                <p className="label">{o.for}</p>
                <h3 className="text-[36px] leading-none tracking-[0.03em]">{o.title}</h3>
                <p className="text-[15px] leading-relaxed text-[var(--text)]">{o.body}</p>
                <p className="border-t border-[var(--line-soft)] pt-4 text-sm font-semibold text-[var(--ink)]">{o.fact}</p>
                <span className="mt-auto text-sm font-bold text-[var(--accent-text)]">{o.go} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Read or watch: the journal and the podcast in one strip, replacing
          two full sections and the mint banner. Dark surface because the
          episode components are styled for it. */}
      {(published.length > 0 || featured) && (
        <section id="writing" className="sec-deep" aria-labelledby="read-title">
          <div className="wrap pad-y">
            <SectionLabel>Journal and podcast</SectionLabel>
            <h2 id="read-title" className="h-section mt-3.5">
              Notes from inside a service business
            </h2>
            <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
              {published.length > 0 && (
                <div className="min-w-0">
                  <p className="label">Journal</p>
                  <ul className="reveal mt-4 border-b border-[var(--line)]">
                    {[...(startHere ? [startHere] : []), ...latest].map((b) => (
                      <li key={b.id}>
                        <Link href={`/journal/${b.slug}`} className="group block border-t border-[var(--line)] py-5">
                          <p className="meta">
                            {b === startHere ? (
                              <span className="font-semibold text-[var(--accent-text)]">Start here</span>
                            ) : (
                              b.publishedAt && formatDateShort(b.publishedAt)
                            )}
                            {b.content ? ` · ${readingTimeMinutes(b.content)} min read` : ''}
                          </p>
                          <h3 className="mt-1.5 text-[clamp(26px,2.2vw,32px)] leading-[1.04] tracking-[0.03em] transition-colors group-hover:text-[var(--accent-text)]">
                            {b.title}
                          </h3>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/journal" className="link-rule mt-6">
                    All {published.length} essays
                  </Link>
                </div>
              )}
              {featured && (
                <div className="min-w-0">
                  <p className="label">Podcast · Scaling the Unscalable</p>
                  <div className="reveal mt-4">
                    <FeaturedEpisode ep={featured} />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                    <Link href="/podcast" className="link-rule">
                      All episodes
                    </Link>
                    <Link href="/podcast#guest" className="link-rule">
                      Be a guest
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <PlaybookCta variant="section" />
    </main>
  );
}
