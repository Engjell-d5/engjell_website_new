import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import SubscribeForm from '@/components/SubscribeForm';
import NotesArchive, { ThemeJump, type ArchiveItem } from '@/components/site/NotesArchive';
import { Rule } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import { createMetadata } from '@/lib/metadata';
import { getBlogs, getVideos } from '@/lib/data';
import { splitEpisodeTitle } from '@/lib/format';
import { readingTimeMinutes } from '@/lib/reading-time';
import { START_HERE_SLUG } from '@/lib/site';
import { ESSAY_THEME, FURTHER_READING, NOTE_THEMES } from '@/lib/notes-themes';
import './notes.css';

/*
 * Notes on building what lasts. Layout from the Notes Open Spread draft
 * (16 Dec 2026): masthead, "Start here" beside one longer essay, four reading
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
    title: 'Notes',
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

async function loadVideosSafe() {
  if (!process.env.DATABASE_URL) return [];
  return getVideos().catch(() => []);
}

const dateLabel = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';

export default async function Journal() {
  const [all, videos] = await Promise.all([loadBlogsSafe(), loadVideosSafe()]);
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
  const further = bySlug.get(FURTHER_READING.slug);

  // The newest episode by date, whatever is featured.
  const latest = [...videos].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )[0];
  const episode = latest ? splitEpisodeTitle(latest.title) : null;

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
            <p>Essays on building businesses, leading people and building from Albania.</p>
            <p>I write about what makes a company durable: the work, the people, the systems, and the things I got wrong along the way.</p>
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
            <p className="eyebrow nt-muted">Further reading</p>
            {further && <p className="nt-meta">{meta(FURTHER_READING.slug)}</p>}
            <h2>
              <Link href={`/journal/${FURTHER_READING.slug}`}>{FURTHER_READING.title}</Link>
            </h2>
            <p>{FURTHER_READING.text}</p>
            <Link href={`/journal/${FURTHER_READING.slug}`} className="nt-arrow">
              Read the long-form essay <span aria-hidden="true">→</span>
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
            <p className="nt-summary">Start with a question you’re working through. Each collection leads to essays from my own experience.</p>
          </div>
          <div className="nt-grid nt-theme-grid">
            {NOTE_THEMES.map((t) => {
              const inTheme = items.filter((it) => it.theme === t.key).length;
              return (
                <article key={t.key} className={`nt-theme nt-t-${t.key}`}>
                  <h3>{t.title}</h3>
                  <p className="nt-theme-line">{t.line}</p>
                  <ul className="nt-theme-list">
                    {t.essays.map((e) => (
                      <li key={e.slug}>
                        <Link href={`/journal/${e.slug}`}>
                          <span>
                            <span className="nt-a-title">{e.title}</span>
                            <span className="nt-a-line">{e.line}</span>
                          </span>
                          <span className="nt-a-arrow" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {inTheme > t.essays.length && (
                    <ThemeJump theme={t.key} className="nt-arrow nt-theme-jump">
                      All {inTheme} {t.label.toLowerCase()} essays <span aria-hidden="true">↓</span>
                    </ThemeJump>
                  )}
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
            <p className="nt-archive-desc">The complete published collection, newest first. Find a subject or search by title.</p>
          </div>
          {items.length === 0 ? (
            <p className="nt-archive-empty">New essays are on the way.</p>
          ) : (
            <NotesArchive items={items} themes={NOTE_THEMES.map(({ key, label }) => ({ key, label }))} />
          )}
        </div>
      </section>

      {/* The playbook, and the guide being written */}
      <section className="nt-res" aria-labelledby="guide-title">
        <div className="wrap nt-grid">
          <div className="nt-guide-visual">
            <p className="eyebrow">Free playbook</p>
            <p className="nt-guide-title">Productize and Scale.</p>
            <p className="nt-guide-data">
              <span>8 practical steps</span>
              <span>11 pages</span>
            </p>
          </div>
          <div className="nt-guide-copy">
            <p className="eyebrow nt-muted">Put the ideas into practice</p>
            <h2 id="guide-title" data-m="lines">
              Build a service business that can grow beyond you.
            </h2>
            <p>
              A practical workbook for founders. Work through the offer, customers, delivery, founder dependency and automation, then turn
              the answers into a plan for the next 90 days.
            </p>
            <Link href="/playbook" className="btn btn-primary">
              Get the free playbook <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="nt-guide-next">
            <p className="eyebrow nt-muted">In progress</p>
            <h3>How to build a profitable company in Albania.</h3>
            <p>Lessons from eleven years of building division5 in Tirana: what to sell first, who to sell to, how to hire and how to stay profitable.</p>
            <Link href="/building-in-albania" className="nt-arrow">
              See the outline <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* By email */}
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
            <figcaption>Scaling the Unscalable · In the studio.</figcaption>
          </figure>
          <div className="nt-pod-copy">
            <p className="eyebrow">Podcast · Scaling the Unscalable</p>
            <h2 id="podcast-title">Services don’t scale. Or so we’ve been told.</h2>
            <p>Conversations with founders and CTOs examining how service businesses productize, change their teams and build systems that scale.</p>
            {latest && episode && <p className="nt-latest">Latest episode: {episode.title}</p>}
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
