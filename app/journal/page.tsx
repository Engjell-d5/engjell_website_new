import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import Pagination from '@/components/Pagination';
import JournalList from '@/components/site/JournalList';
import { PageIntro, SectionHead } from '@/components/site/Blocks';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { toCategorySlug } from '@/lib/category-slug';
import { splitEpisodeTitle } from '@/lib/format';
import { journalPageCount, POSTS_PER_PAGE, START_HERE_SLUG } from '@/lib/site';

/* Notes (docs/redesign-2026-12/pages/notes.html). */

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
    title: page > 1 ? `Notes, Page ${page}` : 'Notes on Building What Lasts',
    description:
      'Essays by Engjell Rraklli on building a profitable company in Albania, running a service business, and leading people. Plus the podcast, Scaling the Unscalable.',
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

  const featured = videos.find((v) => v.featured) || videos[0];
  const episode = featured ? splitEpisodeTitle(featured.title) : null;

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

      <PageIntro
        eyebrow="Notes"
        title="Notes on building what lasts."
        lede="Essays on building a profitable company in Albania, running a service business, and leading people. Plus the podcast, Scaling the Unscalable."
      />

      {/* The guide, page 1 only. It opens on the outline until the chapters are written. */}
      {page === 1 && (
        <section className="sec-paper" aria-label="The guide">
          <div className="wrap pb-[clamp(56px,7vw,88px)]">
            <article className="sec-forest flex flex-wrap items-end justify-between gap-x-16 gap-y-8 rounded-card p-[clamp(28px,4.5vw,56px)]">
              <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[18px]">
                <p className="eyebrow !text-forest-mint">The guide · New</p>
                <h2 className="h-section !text-white">How to build a profitable company in Albania.</h2>
                <p className="max-w-[640px] text-[clamp(18px,1.6vw,20px)] leading-normal text-forest-mint">
                  Everything I learned in eleven years of building division5 from Tirana: what to sell first, who to sell to,
                  how to hire, and how to stay profitable.
                </p>
              </div>
              <Link href="/building-in-albania" className="btn btn-primary">
                Read the guide
              </Link>
            </article>
          </div>
        </section>
      )}

      <section className="sec-paper" aria-label="Essays">
        <div className="wrap flex flex-col gap-7 pb-[clamp(80px,9vw,112px)]">
          <nav aria-label="Browse by topic">
            <ul className="flex flex-wrap gap-2.5">
              <li>
                <Link href="/journal" className="pill" aria-current={page === 1 ? 'page' : undefined}>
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
              alt="Engjell Rraklli recording the podcast"
              fill
              quality={85}
              sizes="(min-width: 1120px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <SectionHead
              eyebrow="Podcast"
              title="Scaling the Unscalable"
              id="podcast"
              lede="A podcast by Engjell Rraklli. Conversations with founders about the parts of a business that don’t scale, until they have to."
            />
            {featured && episode && (
              <a
                href={`https://www.youtube.com/watch?v=${featured.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 border-t border-ink pt-5"
              >
                <span className="eyebrow eyebrow-muted">Latest episode</span>
                <span className="text-[21px] font-medium text-ink transition-colors group-hover:text-forest">{episode.title}</span>
                {episode.guest && <span className="text-[16px] text-warm-muted">{episode.guest}</span>}
              </a>
            )}
            <Link href="/podcast" className="link-rule">
              All episodes →
            </Link>
          </div>
        </div>
      </section>

      {/* TODO(redesign): the annual series ("Albanian founders building what
          lasts") and the monthly newsletter are in the reference
          (docs/redesign-2026-12/pages/notes.html) but are proposals, not real
          yet. Add them here once they exist. */}
    </main>
  );
}
