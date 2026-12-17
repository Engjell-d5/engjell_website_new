import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import SubscribeForm from '@/components/SubscribeForm';
import NotesArchive, { NotesSearchJump, type ArchiveItem } from '@/components/site/NotesArchive';
import { Rule } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import { createMetadata } from '@/lib/metadata';
import { getBlogs } from '@/lib/data';
import { readingTimeMinutes } from '@/lib/reading-time';
import { START_HERE_SLUG, yearsInBusinessWord } from '@/lib/site';
import { ESSAY_THEME, FURTHER_READING, NOTE_THEMES } from '@/lib/notes-themes';
import './notes.css';

/*
 * Notes on building what lasts. Copy from the final copy master Edition 06
 * (17 Dec 2026); layout from the Notes Open Spread draft (16 Dec 2026): masthead, "Start here" beside one longer essay, four reading
 * themes, then every essay in one list with theme filters and a title search.
 * All essays are on this one page now, so the old ?page= URLs redirect here.
 */

const START_HERE = {
  slug: START_HERE_SLUG ?? 'service-vs-product',
  title: 'Service vs Product',
  text: 'I spent years trying to pivot away from services, for three reasons I now know were wrong. Every business scales. Most founders just can’t scale theirs yet.',
};

// Rendered per request. ISR (revalidate) is wedged in the deployed
// standalone/proxy environment: pages prerendered empty at build (no
// DATABASE_URL in CI) kept serving the empty fallback and never revalidated.
// Force-dynamic matches the previously-deployed, known-good behavior.
export const dynamic = 'force-dynamic';

// Old paginated URLs (/journal?page=2 and on) redirect here in middleware.ts.
export async function generateMetadata(): Promise<Metadata> {
  return createMetadata({
    title: 'Notes | Engjell Rraklli',
    description:
      'Notes by Engjell Rraklli on building lasting service businesses, leading people, applying AI to real work and creating opportunities from Albania.',
    path: '/journal',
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


const dateLabel = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';

export default async function Journal() {
  const all = await loadBlogsSafe();
  const blogs = all
    .filter((b) => b.published)
    .sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    });

  const themeLabel = new Map(NOTE_THEMES.map((t) => [t.key, t.label]));
  const items: ArchiveItem[] = blogs.map((b) => {
    const theme = ESSAY_THEME[b.slug];
    const date = b.publishedAt ? new Date(b.publishedAt).toISOString() : '';
    return {
      slug: b.slug,
      title: b.title,
      date: date.slice(0, 10),
      dateLabel: dateLabel(date),
      theme: theme ?? 'other',
      themeLabel: (theme && themeLabel.get(theme)) || b.category || 'Notes',
      minutes: readingTimeMinutes(b.content || b.excerpt || ''),
    };
  });
  const bySlug = new Map(items.map((it) => [it.slug, it]));
  const meta = (slug: string) => {
    const it = bySlug.get(slug);
    return it ? [it.dateLabel, `${it.minutes} min read`].filter(Boolean).join(' · ') : '';
  };
  const startHere = blogs.find((b) => b.slug === START_HERE.slug);
  // Beside "Start here": the newest essay (design audit: featured vs latest).
  // Without essays loaded, the longer essay that used to sit here stands in.
  const newest = items.find((it) => it.slug !== START_HERE.slug);
  const latest = newest
    ? { slug: newest.slug, title: newest.title, text: '', label: 'Latest', meta: meta(newest.slug) }
    : { slug: FURTHER_READING.slug, title: FURTHER_READING.title, text: FURTHER_READING.text, label: 'Also worth reading', meta: '' };


  const collectionData = {
    name: 'Engjell Rraklli: Notes on building what lasts',
    description: 'Essays on building a profitable company in Albania, running a service business, and leading people.',
    url: `${siteUrl}/journal`,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', url: siteUrl, name: 'Engjell Rraklli' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${siteUrl}/journal/${it.slug}`,
        name: it.title,
      })),
    },
  };

  return (
    <main id="main-content" className="nt">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Notes', url: '/journal' }]} />
      <StructuredData type="CollectionPage" data={collectionData} />

      {/* Masthead */}
      <section className="nt-mast" aria-labelledby="page-title">
        <div className="wrap nt-grid">
          <div className="nt-mast-title">
            <Rule />
            <p className="eyebrow">Notes</p>
            <h1 id="page-title">Notes on building what lasts.</h1>
          </div>
          <div className="nt-note">
            <p>
              Lessons from building companies, leading people and creating opportunities from Albania. I write about what worked, what
              didn’t and what I would do differently.
            </p>
            <NotesSearchJump count={items.length} />
          </div>
        </div>
      </section>

      {/* Start here, beside one longer essay */}
      <section className="nt-feature" aria-label="Featured reading">
        <div className="wrap nt-grid">
          <article className="nt-primary">
            <div>
              <p className="eyebrow">Start here</p>
              <h2>
                <Link href={`/journal/${START_HERE.slug}`}>{START_HERE.title}</Link>
              </h2>
              <p>{START_HERE.text}</p>
            </div>
            <div className="nt-foot">
              <Link href={`/journal/${START_HERE.slug}`} className="nt-arrow">
                Read the essay <span aria-hidden="true">→</span>
              </Link>
              {startHere && <span className="nt-meta">{meta(START_HERE.slug)}</span>}
            </div>
          </article>
          <article className="nt-secondary">
            <p className="eyebrow nt-latest-label">{latest.label}</p>
            {latest.meta && <p className="nt-meta">{latest.meta}</p>}
            <h3 className="nt-secondary-title">
              <Link href={`/journal/${latest.slug}`}>{latest.title}</Link>
            </h3>
            {latest.text && <p>{latest.text}</p>}
            <Link href={`/journal/${latest.slug}`} className="nt-arrow">
              Read the essay <span aria-hidden="true">→</span>
            </Link>
          </article>
          <nav className="nt-feature-nav" aria-label="On this page">
            <a href="#themes" className="nt-arrow">
              Browse by theme <span aria-hidden="true">↓</span>
            </a>
            <a href="#archive" className="nt-arrow">
              {items.length > 0 ? `Browse all ${items.length} essays` : 'Browse every essay'} <span aria-hidden="true">↓</span>
            </a>
          </nav>
        </div>
      </section>

      {/* Read by theme */}
      <section id="themes" className="nt-themes" aria-labelledby="themes-title">
        <div className="wrap">
          <div className="nt-grid">
            <div className="nt-themes-head">
              <p className="eyebrow nt-muted">Read by theme</p>
              <h2 id="themes-title" data-m="lines">
                What I write about.
              </h2>
            </div>
          </div>
          {/* Theme cards with a count (Edition 08): each theme's essays live on its own page, so they aren't listed twice here. */}
          <div className="nt-grid nt-theme-grid">
            {NOTE_THEMES.map((t) => {
              const inTheme = items.length > 0 ? items.filter((it) => it.theme === t.key).length : t.essays.length;
              return (
                <article key={t.key} className={`nt-theme nt-t-${t.key}`}>
                  <h3>
                    <Link href={`/journal/category/${t.slug}`}>{t.title}</Link>
                  </h3>
                  <p className="nt-theme-line">{t.line}</p>
                  <p className="nt-theme-foot">
                    <span className="nt-theme-count">
                      {inTheme} {inTheme === 1 ? 'essay' : 'essays'}
                    </span>
                    <Link href={`/journal/category/${t.slug}`} className="nt-arrow" aria-label={`Explore the theme: ${t.title}`}>
                      Explore the theme <span aria-hidden="true">→</span>
                    </Link>
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Every essay */}
      <section id="archive" className="nt-archive" aria-labelledby="archive-title">
        <div className="wrap">
          <div className="nt-grid">
            <div className="nt-archive-head">
              <p className="eyebrow nt-muted">Every essay</p>
              <h2 id="archive-title" data-m="lines">
                Everything I’ve written.
              </h2>
            </div>
          </div>
          {items.length === 0 ? (
            <p className="nt-archive-empty">Essays couldn’t load. Try again.</p>
          ) : (
            <NotesArchive items={items} themes={NOTE_THEMES.map(({ key, label }) => ({ key, label }))} />
          )}
        </div>
      </section>

      {/* By email */}
      <section className="nt-news" aria-labelledby="subscribe-title">
        <div className="wrap nt-grid">
          <div className="nt-news-copy">
            <p className="eyebrow nt-muted">By email</p>
            <h2 id="subscribe-title" data-m="lines">
              Get new notes by email.
            </h2>
            <p>One email when I publish a new essay. Nothing on a schedule, and you can unsubscribe anytime.</p>
          </div>
          <div className="nt-news-action">
            <SubscribeForm variant="inline" />
          </div>
        </div>
      </section>

      {/* The guide being written */}
      <section className="nt-res" aria-labelledby="guide-title">
        <div className="wrap nt-grid">
          <div className="nt-guide-visual" aria-hidden="true">
            <p className="eyebrow">The guide</p>
            <p className="nt-guide-title">Building in Albania.</p>
            <p className="nt-guide-data">
              <span>Six chapters</span>
              <span>Being written</span>
            </p>
          </div>
          <div className="nt-guide-copy">
            <p className="eyebrow nt-muted">The guide · Being written</p>
            <h2 id="guide-title" data-m="lines">
              How to build a profitable company in Albania.
            </h2>
            <p>
              Everything {yearsInBusinessWord().toLowerCase()} years of building division5 from Tirana taught me: what to sell first, who to
              sell to, how to hire, and how to stay profitable. The outline is up. The chapters follow, one at a time.
            </p>
            <div className="nt-guide-actions">
              <Link href="/building-in-albania" className="btn btn-primary">
                Explore the guide <span aria-hidden="true">→</span>
              </Link>
            </div>
            {/* The other two founder resources (Edition 08). */}
            <ul className="nt-guide-more">
              <li>
                <span>Productize and Scale</span>
                <Link href="/playbook" className="link-rule">
                  Get the free playbook →
                </Link>
              </li>
              <li>
                <span>23 questions for founders</span>
                <Link href="/founder-questions" className="link-rule">
                  Answer the questions →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* The podcast on pine */}
      <section className="nt-pod" aria-labelledby="podcast-title">
        <div className="wrap nt-grid">
          <figure className="nt-pod-visual">
            <div className="nt-photo" data-m="photo">
              <Image
                src="/photos/studio-laugh.jpg"
                alt="Engjell Rraklli recording Scaling the Unscalable in the podcast studio"
                width={2000}
                height={1500}
                quality={80}
                sizes="(max-width: 780px) 92vw, 46vw"
              />
            </div>
          </figure>
          <div className="nt-pod-copy">
            <p className="eyebrow">Podcast · Scaling the Unscalable</p>
            <h2 id="podcast-title">Services don’t scale. Or so we’ve been told.</h2>
            <Link href="/podcast" className="btn btn-primary">
              Explore the podcast <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
