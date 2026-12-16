import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import SubscribeForm from '@/components/SubscribeForm';
import { Trail } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import { createMetadata } from '@/lib/metadata';
import { getBlogs } from '@/lib/data';
import { toCategorySlug, titleFromCategorySlug } from '@/lib/category-slug';
import { readingTimeMinutes } from '@/lib/reading-time';
import { formatDateShort } from '@/lib/format';
import { ESSAY_THEME, NOTE_THEMES, themeBySlug } from '@/lib/notes-themes';
import '../../notes.css';

/*
 * A theme of the Notes page (/journal/category/running-a-service-business,
 * /ai, /leading-people, /building-in-albania): every essay filed under it,
 * newest first, in the Notes open spread style. Any other slug is an older
 * category URL and lists that category's essays the same way.
 */

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

async function getThemePosts(slug: string) {
  const theme = themeBySlug(slug);
  let all: Awaited<ReturnType<typeof getBlogs>> = [];
  try {
    all = await getBlogs();
  } catch (err) {
    console.error('[journal/category] getBlogs failed:', err);
  }
  const published = all
    .filter((b) => b.published)
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
  const posts = theme
    ? published.filter((b) => {
        const key = ESSAY_THEME[b.slug];
        return key ? key === theme.key : toCategorySlug(b.category) === slug;
      })
    : published.filter((b) => toCategorySlug(b.category) === slug);
  const title = theme?.title ?? posts[0]?.category ?? titleFromCategorySlug(slug);
  return { theme, posts, title };
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> | { slug: string } }
): Promise<Metadata> {
  const { slug } = await Promise.resolve(params);
  const { theme, posts, title } = await getThemePosts(slug);
  const description = theme
    ? `${theme.line} ${posts.length} essay${posts.length === 1 ? '' : 's'} by Engjell Rraklli.`
    : `${posts.length} essay${posts.length === 1 ? '' : 's'} on ${title} by Engjell Rraklli.`;
  return createMetadata({
    title: `${title}: Notes`,
    description,
    path: `/journal/category/${slug}`,
    // An empty theme 404s below, so it must not advertise itself as indexable.
    noindex: posts.length === 0,
  });
}

export default async function ThemePage(
  { params }: { params: Promise<{ slug: string }> | { slug: string } }
) {
  const { slug } = await Promise.resolve(params);
  const { theme, posts, title } = await getThemePosts(slug);

  if (posts.length === 0) {
    notFound();
  }

  const others = NOTE_THEMES.filter((t) => t.key !== theme?.key);

  const collectionData = {
    name: `${title}: Notes`,
    description: theme?.line ?? `Essays on ${title} by Engjell Rraklli.`,
    url: `${siteUrl}/journal/category/${slug}`,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', url: siteUrl, name: 'Engjell Rraklli' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.slice(0, 20).map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${siteUrl}/journal/${b.slug}`,
        name: b.title,
      })),
    },
  };

  return (
    <main id="main-content" className="nt">
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Notes', url: '/journal' },
          { name: title, url: `/journal/category/${slug}` },
        ]}
      />
      <StructuredData type="CollectionPage" data={collectionData} />

      <header className="nt-mast">
        <div className="wrap nt-grid">
          <div className="nt-mast-title">
            <Trail items={[{ name: 'Notes', url: '/journal' }, { name: title }]} />
            <h1>{title}</h1>
          </div>
          <div className="nt-note">
            {theme && <p>{theme.line}</p>}
            <p className="nt-theme-count">
              {posts.length} essay{posts.length === 1 ? '' : 's'}
            </p>
          </div>
        </div>
      </header>

      <section className="nt-archive" aria-label={`${title} essays`}>
        <div className="wrap">
          <ul className="nt-list nt-list-plain">
            {posts.map((b) => (
              <li key={b.slug} className="nt-item">
                <Link href={`/journal/${b.slug}`}>
                  {b.publishedAt ? (
                    <time dateTime={new Date(b.publishedAt).toISOString()}>{formatDateShort(b.publishedAt)}</time>
                  ) : (
                    <span />
                  )}
                  <span className="nt-item-main">
                    <span className="nt-item-title">{b.title}</span>
                    {b.excerpt && <span className="nt-a-line">{b.excerpt}</span>}
                  </span>
                  <span className="nt-item-read">{readingTimeMinutes(b.content || '')} min read</span>
                  <span className="nt-item-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nt-others" aria-labelledby="other-themes">
        <div className="wrap nt-grid">
          <div className="nt-others-head">
            <h2 id="other-themes" className="eyebrow nt-muted">
              {theme ? 'Other themes' : 'Themes'}
            </h2>
          </div>
          <ul className="nt-others-list">
            {others.map((t) => (
              <li key={t.key}>
                <Link href={`/journal/category/${t.slug}`}>
                  <span className="nt-a-title">{t.title}</span>
                  <span className="nt-a-line">{t.line}</span>
                  <span className="nt-a-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="nt-others-all">
            <Link href="/journal#archive" className="nt-arrow">
              All notes <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="nt-news" aria-labelledby="subscribe-title">
        <div className="wrap nt-grid">
          <div className="nt-news-copy">
            <p className="eyebrow nt-muted">By email</p>
            <h2 id="subscribe-title" data-m="lines">
              New notes, when I have something worth sharing.
            </h2>
            <p>No fixed schedule. Unsubscribe anytime.</p>
          </div>
          <div className="nt-news-action">
            <SubscribeForm variant="inline" />
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
