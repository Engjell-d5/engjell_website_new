import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import Pagination from '@/components/Pagination';
import JournalList from '@/components/site/JournalList';
import SubscribeForm from '@/components/SubscribeForm';
import { Num, SectionHead } from '@/components/site/Blocks';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { toCategorySlug } from '@/lib/category-slug';
import { splitEpisodeTitle } from '@/lib/format';
import { journalPageCount, POSTS_PER_PAGE, START_HERE_SLUG } from '@/lib/site';

/* Notes on building what lasts. */

const START_HERE = {
  slug: START_HERE_SLUG ?? 'service-vs-product',
  title: 'Service vs Product',
  text: 'I spent years trying to pivot away from services, for three reasons I now know were wrong. Every business scales. Most founders just can’t scale theirs yet.',
};

// The three themes, each with essays picked by hand. Slugs checked against
// the published sitemap on 15 Dec 2026; the build has no database, so they
// are written out rather than looked up.
const THEMES = [
  {
    title: 'Running a service business',
    line: 'What eleven years of selling services taught me about scaling them.',
    essays: [
      {
        slug: 'service-vs-product',
        title: 'Service vs Product',
        line: 'Why I tried to pivot away from services, and why each reason was really about me.',
      },
      {
        slug: 'your-service-is-your-brand',
        title: 'Your service is your brand',
        line: 'Your brand isn’t your logo, name or font. It’s what clients experience.',
      },
      {
        slug: 'provide-a-service-people-love-to-share',
        title: 'Provide a service people love to share',
        line: 'Four years of growth on referrals alone, with nothing spent on marketing or sales.',
      },
      {
        slug: 'challenges-running-a-service-based-business',
        title: 'Challenges running a service-based business',
        line: 'Starting at 23 with no money, no connections and no experience.',
      },
    ],
  },
  {
    title: 'Leading people',
    line: 'Culture, kindness and staying steady while the company grows.',
    essays: [
      {
        slug: 'culture-starts-at-the-top',
        title: 'Culture starts at the top',
        line: 'Past 15 people, I wrote our values down and got them wrong.',
      },
      {
        slug: 'kindness-as-the-ultimate-business-hack',
        title: 'Kindness as the ultimate business hack',
        line: 'Business gets called a shark tank. After eleven years, I disagree.',
      },
      {
        slug: 'entrepreneurship-is-a-rollercoaster',
        title: 'Entrepreneurship is a rollercoaster',
        line: 'Be humble in the highs, and don’t despair in the lows.',
      },
    ],
  },
  {
    title: 'Building in Albania',
    line: 'Why the Silicon Valley playbook doesn’t fit here, and what does.',
    essays: [
      {
        slug: 'the-silicon-valley-illusion',
        title: 'The Silicon Valley Illusion',
        line: 'We keep importing a culture built for unlimited venture capital. We don’t need it.',
      },
      {
        slug: 'make-your-journey-purposeful',
        title: 'Make your journey purposeful',
        line: 'Careers that let young Albanians build their future at home are purpose enough.',
      },
      {
        slug: 'mirror-mirror-on-the-wall-who-is-the-most-successful-of-them-all',
        title: 'Mirror mirror on the wall',
        line: 'Why impact beats vanity metrics, and four questions to ask instead of comparing.',
      },
    ],
  },
];

// Rendered per request. ISR (revalidate) is wedged in the deployed
// standalone/proxy environment: pages prerendered empty at build (no
// DATABASE_URL in CI) kept serving the empty fallback and never revalidated.
// Force-dynamic matches the previously-deployed, known-good behavior.
export const dynamic = 'force-dynamic';

// POSTS_PER_PAGE and START_HERE_SLUG live in lib/site.ts because app/sitemap.ts
// needs the same numbers to emit the right set of ?page= URLs.

type SearchParams = { page?: string };

function parsePage(searchParams?: SearchParams): number {
  const raw = Number(searchParams?.page);
  return Number.isFinite(raw) && raw > 1 ? Math.floor(raw) : 1;
}

export async function generateMetadata(
  { searchParams }: { searchParams?: SearchParams }
): Promise<Metadata> {
  const page = parsePage(searchParams);
  // A page past the end must 404 here, not only in the page body: app/
  // loading.tsx makes the body stream, so by the time the body calls
  // notFound() the 200 status has already gone out (a soft 404). Metadata
  // resolves before streaming starts. Skipped when no posts loaded, so a
  // failed DB read never 404s the journal.
  if (page > 1) {
    const published = (await loadBlogsSafe()).filter((b) => b.published).map((b) => b.slug);
    if (published.length > 0 && page > journalPageCount(published)) notFound();
  }
  // Each paginated page canonicalises to itself; only page 1 owns /journal.
  return createMetadata({
    title: page > 1 ? `Notes, Page ${page}` : 'Notes',
    description:
      'Essays by Engjell Rraklli on running a service business, leading people and building a company in Albania, written from what happened at division5.',
    path: page > 1 ? `/journal?page=${page}` : '/journal',
  });
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

async function loadBlogsSafe() {
  // Build runs without DATABASE_URL; treat as empty in that case.
  if (!process.env.DATABASE_URL) return [];
  try {
    return await getBlogs();
  } catch (err) {
    console.error('[journal] getBlogs failed; falling back to empty list:', err);
    return [];
  }
}

async function loadVideosSafe() {
  if (!process.env.DATABASE_URL) return [];
  return getVideos().catch(() => []);
}

export default async function Journal({ searchParams }: { searchParams?: SearchParams }) {
  const [all, videos] = await Promise.all([loadBlogsSafe(), loadVideosSafe()]);
  const blogs = all
    .filter((b) => b.published)
    .sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    });

  // The pinned post leads page 1 and is kept out of the paginated feed, so it
  // can't appear twice (and the sitemap's page count stays right).
  const startHere = blogs.find((b) => b.slug === START_HERE_SLUG);
  const feed = startHere ? blogs.filter((b) => b.slug !== START_HERE_SLUG) : blogs;

  const totalPages = Math.max(1, Math.ceil(feed.length / POSTS_PER_PAGE));
  // A page past the end is a real 404, not an empty page with a 200. Only
  // when posts loaded: a failed DB read should not 404 the journal.
  if (blogs.length > 0 && parsePage(searchParams) > totalPages) notFound();
  const page = Math.min(parsePage(searchParams), totalPages);
  const pageBlogs = feed.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const shown = startHere && page === 1 ? [startHere, ...pageBlogs] : pageBlogs;

  // Topics for the filter pills, from every post so they are stable across
  // pages; deduplicated by slug.
  const categories = Array.from(
    new Map(
      blogs
        .filter((b) => b.category)
        .map((b) => [toCategorySlug(b.category), b.category])
    ).entries()
  ).map(([slug, name]) => ({ slug, name }));

  // The newest episode by date, whatever is featured.
  const latest = [...videos].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )[0];
  const episode = latest ? splitEpisodeTitle(latest.title) : null;

  const collectionData = {
    name: 'Engjell Rraklli: Notes on building what lasts',
    description: 'Essays on building a profitable company in Albania, running a service business, and leading people.',
    url: page > 1 ? `${siteUrl}/journal?page=${page}` : `${siteUrl}/journal`,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', url: siteUrl, name: 'Engjell Rraklli' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: shown.map((b, i) => ({
        '@type': 'ListItem',
        position: (page - 1) * POSTS_PER_PAGE + i + 1,
        url: `${siteUrl}/journal/${b.slug}`,
        name: b.title,
      })),
    },
  };


  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Notes', url: '/journal' }]} />
      <StructuredData type="CollectionPage" data={collectionData} />

      {/* Hero */}
      <section className="sec-paper">
        <div className="wrap flex flex-wrap items-end gap-x-16 gap-y-12 pb-[clamp(64px,8vw,104px)] pt-[clamp(24px,3vw,40px)]">
          <div className="flex min-w-0 flex-[1_1_560px] animate-slide-up flex-col gap-7">
            <p className="eyebrow">Notes</p>
            <h1 className="h-display font-semibold">Notes on building what lasts.</h1>
            <p className="lede max-w-[640px]">
              Essays on running a service business, leading people and building a company in Albania. Written from what
              happened at division5, including the mistakes.
            </p>
          </div>
          <Link
            href={`/journal/${START_HERE.slug}`}
            className="group flex min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-card border border-stone bg-card p-[clamp(28px,3.4vw,44px)] transition-colors hover:border-ink"
          >
            <span className="eyebrow">Start here</span>
            <span className="text-[clamp(30px,3.2vw,40px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink transition-colors group-hover:text-forest">
              {START_HERE.title}
            </span>
            <span className="text-[17px] leading-[1.6] text-ink-2">{START_HERE.text}</span>
            <span className="link-rule mt-2">Read the essay →</span>
          </Link>
        </div>
      </section>

      {page === 1 && (
        <>
          {/* Read by theme */}
          <section id="themes" className="sec-paper scroll-mt-20" aria-labelledby="themes-title">
            <div className="wrap flex flex-col gap-10 pb-[clamp(72px,9vw,112px)]">
              <div className="flex flex-col gap-[18px] border-t border-ink pt-10">
                <p className="eyebrow">Read by theme</p>
                <h2 id="themes-title" className="h-section">
                  Three things I keep writing about.
                </h2>
              </div>
              <div className="grid gap-x-10 gap-y-14 lg:grid-cols-3">
                {THEMES.map((t, i) => (
                  <div key={t.title} className="flex flex-col gap-4">
                    <Num className="text-[56px] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                    <h3 className="text-[clamp(24px,2.2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em]">{t.title}</h3>
                    <p className="text-[16px] leading-[1.55] text-warm-muted">{t.line}</p>
                    <ul className="ruled mt-2">
                      {t.essays.map((e) => (
                        <li key={e.slug}>
                          <Link href={`/journal/${e.slug}`} className="group flex flex-col gap-1 py-4">
                            <span className="text-[17px] font-medium leading-[1.35] text-ink transition-colors group-hover:text-forest">
                              {e.title}
                            </span>
                            <span className="text-[15px] leading-[1.5] text-warm-muted">{e.line}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* The guide */}
          <section className="sec-paper" aria-labelledby="guide-title">
            <div className="wrap pb-[clamp(72px,9vw,112px)]">
              <article className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 rounded-card border border-stone bg-card p-[clamp(28px,4.5vw,56px)]">
                <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[18px]">
                  <p className="eyebrow">The guide · Being written</p>
                  <h2 id="guide-title" className="h-section">
                    How to build a profitable company in Albania.
                  </h2>
                  <p className="max-w-[680px] text-[clamp(17px,1.5vw,19px)] leading-[1.6] text-ink-2">
                    Everything eleven years of building division5 from Tirana taught me: what to sell first, who to sell to, how
                    to hire, and how to stay profitable. The outline is up. The chapters follow, one at a time.
                  </p>
                </div>
                <Link href="/building-in-albania" className="btn btn-forest">
                  See the outline
                </Link>
              </article>
            </div>
          </section>
        </>
      )}

      {/* Every essay */}
      <section id="all" className="sec-paper scroll-mt-20" aria-labelledby="all-title">
        <div className="wrap flex flex-col gap-8 pb-[clamp(80px,9vw,112px)]">
          <div className="flex flex-col gap-[18px] border-t border-ink pt-10">
            <p className="eyebrow">Every essay</p>
            <h2 id="all-title" className="h-section">
              Everything I’ve written.
            </h2>
          </div>
          <nav aria-label="Browse by topic">
            <ul className="flex flex-wrap gap-2.5">
              <li>
                <Link href="/journal#all" className="pill" aria-current={page === 1 ? 'page' : undefined}>
                  All
                </Link>
              </li>
              {categories.map(({ slug, name }) => (
                <li key={slug}>
                  <Link href={`/journal/category/${slug}`} className="pill">
                    {name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/podcast" className="pill">
                  Podcast
                </Link>
              </li>
            </ul>
          </nav>
          {shown.length === 0 ? (
            <p className="text-ink-2">New essays are on the way.</p>
          ) : (
            <>
              {page > 1 && <p className="meta">Page {page} of {totalPages}</p>}
              <JournalList items={shown} pinnedSlug={START_HERE_SLUG} />
              <Pagination basePath="/journal" page={page} totalPages={totalPages} />
            </>
          )}
        </div>
      </section>

      {/* The podcast */}
      <section className="sec-sand" aria-labelledby="podcast">
        <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-12 py-[clamp(80px,9vw,112px)]">
          <div className="relative aspect-[4/3] w-full min-w-0 flex-[1_1_420px] overflow-hidden rounded-card bg-stone">
            <Image
              src="/photos/podcast.jpg"
              alt="Engjell Rraklli recording an episode of Scaling the Unscalable"
              fill
              quality={85}
              sizes="(min-width: 1120px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
            <SectionHead
              eyebrow="Podcast"
              title="Scaling the Unscalable"
              id="podcast"
              lede="A podcast by Engjell Rraklli. Founders and CTOs of European service companies talk through what they changed: what they turned into a product, how their teams work now, and what it cost to get there. In English. New season from January 2027."
            />
            {latest && episode && (
              <div className="flex flex-col gap-2 border-t border-ink pt-5">
                <span className="eyebrow eyebrow-muted">Latest episode</span>
                <span className="text-[21px] font-medium leading-[1.3] text-ink">{episode.title}</span>
                {episode.guest && (
                  <span className="text-[16px] text-warm-muted">
                    {episode.guest.charAt(0).toUpperCase() + episode.guest.slice(1)}
                  </span>
                )}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {latest && (
                <a
                  href={`https://www.youtube.com/watch?v=${latest.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-forest"
                >
                  Watch on YouTube ↗
                </a>
              )}
              <Link href="/podcast" className="link-rule">
                All episodes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="sec-paper" aria-labelledby="subscribe-title">
        <div className="wrap flex flex-wrap items-end gap-x-16 gap-y-8 py-[clamp(80px,9vw,112px)]">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px]">
            <p className="eyebrow">By email</p>
            <h2 id="subscribe-title" className="h-section">
              New notes, when I have something worth sharing.
            </h2>
            <p className="text-[17px] text-warm-muted">No schedule and no spam. Unsubscribe anytime.</p>
          </div>
          <div className="min-w-0 flex-[1_1_420px]">
            <SubscribeForm variant="inline" />
          </div>
        </div>
      </section>
    </main>
  );
}
