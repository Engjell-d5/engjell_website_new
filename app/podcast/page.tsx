import Image from 'next/image';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import Link from 'next/link';
import PodcastApplicationButton from '@/components/PodcastApplicationButton';
import PodcastArchive, { type ArchiveEpisode } from '@/components/site/PodcastArchive';
import { formatDuration, splitEpisodeTitle } from '@/lib/format';
import { Rule } from '@/components/site/Frame';
import { createMetadata } from '@/lib/metadata';
import { getVideos } from '@/lib/data';
import { PERSON } from '@/lib/person';
import Motion from '@/components/site/Motion';
import { Monogram } from '@/components/brand/Logo';
import './podcast.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';
const SERIES_ID = `${siteUrl}/podcast#series`;
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@engjellrraklli';

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

/*
 * Relaunch copy for the new season in January 2027. The show moved from
 * founders and the human side of building a company (burnout, co-founders,
 * bootstrapping) to one subject: how European service companies (agencies,
 * consultancies, dev shops) turn what they sell into products, and what
 * changes in their teams when they do. Business first (his call, 15 Dec
 * 2026): automation comes up as one of the things that changed, not as the
 * pitch. Guests are founders and CTOs; episodes are in English. The earlier
 * episodes stay in the list below and the page says what they were about.
 * After launch, the two "January 2027" lines can go.
 *
 * Subscribing points at YouTube only, because that is the one place the show
 * is published today. Add Spotify or Apple links here when they exist.
 */
export const metadata: Metadata = createMetadata({
  title: 'Scaling the Unscalable: the Podcast',
  description:
    'How European agencies, consultancies and dev shops turn what they sell into products, and what changes in their teams when they do. A podcast by Engjell Rraklli.',
  path: '/podcast',
});

// Brand review, 16 Dec 2026: a premise with tension instead of a claim stated as fact.
const TAGLINE = 'Services don’t scale. Or so we’ve been told.';

// Copy below from the final copy master Edition 06 (17 Dec 2026).
const FOR = [
  { who: 'Founders and partners of agencies, consultancies and dev shops', what: 'deciding what to productize first' },
  { who: 'CTOs and technical leads', what: 'changing how their teams build and deliver' },
  { who: 'Operators', what: 'whose delivery still depends on a handful of senior people' },
  { who: 'Anyone selling expertise by the hour', what: 'who is looking for more repeatable ways to deliver' },
];

const TAKEAWAYS = [
  {
    title: 'What to productize first',
    body: 'How one company picked the first part of its work to turn into a fixed-scope, fixed-price product, and what it chose to leave alone.',
  },
  {
    title: 'What runs without people',
    body: 'Where software and AI can handle repeatable tasks, which tools and workflows are involved, and where people still need to decide.',
  },
  { title: 'How the team changed', body: 'Roles, hiring, and how people spend their day once the work changes. Most talks skip this part.' },
  {
    title: 'How the selling changed',
    body: 'Moving from hours and day rates to packages, outcomes or software, and how clients reacted.',
  },
  { title: 'What went wrong', body: 'The mistakes, the trade-offs and what they’d do differently, not just the wins.' },
];

/** The featured conversation, fixed in the copy master. */
const FEATURED_VIDEO_ID = 'fjAG3VTS67o';

/** "PT1H15M6S" -> "1h 15m"; under an hour, "47 min". */
function humanDuration(iso: string): string {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
  if (!m) return '';
  const h = parseInt(m[1] || '0', 10);
  const min = parseInt(m[2] || '0', 10);
  return h > 0 ? `${h}h ${min}m` : `${min} min`;
}

const shortDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';

function seriesGroup(series: string | null): ArchiveEpisode['group'] {
  if (series?.startsWith('Scaling the Unscalable')) return 'scaling';
  if (series?.startsWith('Unfiltered Entrepreneurship')) return 'unfiltered';
  return 'other';
}

interface YouTubeVideo {
  id: string;
  videoId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: string;
  duration: string;
  viewCount: string;
  channelTitle: string;
  featured?: boolean;
  removed?: boolean;
}

async function loadVideosSafe() {
  // Build runs without DATABASE_URL; treat as empty.
  if (!process.env.DATABASE_URL) return [];
  try {
    return await getVideos();
  } catch (err) {
    console.error('[podcast] getVideos failed; falling back to empty list:', err);
    return [];
  }
}

export default async function Podcast() {
  const allVideos = await loadVideosSafe();

  // Featured first, then the newest three beside it, then the archive.
  const featuredVideo = allVideos.find((v) => v.videoId === FEATURED_VIDEO_ID) || allVideos.find((v) => v.featured) || allVideos[0];
  // Compare by id only: when no video carries the `featured` flag the hero
  // falls back to allVideos[0], and a `!v.featured` test would let that same
  // video through and render it twice.
  const otherVideos = allVideos.filter((v) => v.id !== featuredVideo?.id);
  const featured = featuredVideo ? splitEpisodeTitle(featuredVideo.title) : null;

  // VideoObject schema for the visible videos (featured + up to 9 others)
  const schemaVideos = [featuredVideo, ...otherVideos.slice(0, 9)].filter(Boolean) as YouTubeVideo[];
  const videoObjectSchema = schemaVideos.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description?.slice(0, 500) || v.title,
    thumbnailUrl: v.thumbnailUrl,
    uploadDate: v.publishedAt,
    duration: v.duration,
    embedUrl: `https://www.youtube.com/embed/${v.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.videoId}`,
    publisher: { '@id': PERSON['@id'], '@type': 'Person', name: PERSON.name },
    partOfSeries: { '@id': SERIES_ID },
    interactionStatistic: v.viewCount
      ? {
          '@type': 'InteractionCounter',
          interactionType: { '@type': 'WatchAction' },
          userInteractionCount: parseInt(v.viewCount, 10) || 0,
        }
      : undefined,
  }));

  const itemListData =
    schemaVideos.length > 0
      ? {
          name: 'Engjell Rraklli: Video conversations and podcasts',
          itemListElement: schemaVideos.map((v, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `https://www.youtube.com/watch?v=${v.videoId}`,
            name: v.title,
          })),
        }
      : null;

  // The show itself as an entity. AI sweeps asking "What is the Scaling the
  // Unscalable podcast and who hosts it?" got "couldn't find a podcast by that
  // name" from Claude: the page only described single videos, never the
  // series, its host or where it is published. Rendered even when the video
  // list is empty, since it doesn't depend on the database.
  const seriesSchema = {
    '@context': 'https://schema.org',
    '@type': 'PodcastSeries',
    '@id': SERIES_ID,
    name: 'Scaling the Unscalable',
    alternateName: 'Scaling the Unscalable podcast',
    description: metadata.description,
    url: `${siteUrl}/podcast`,
    inLanguage: 'en',
    image: PERSON.image,
    author: { '@id': PERSON['@id'], '@type': 'Person', name: PERSON.name },
    sameAs: [YOUTUBE_CHANNEL],
    ...(allVideos[0]?.publishedAt ? { dateModified: allVideos[0].publishedAt } : {}),
  };

  const episodes: ArchiveEpisode[] = allVideos.map((v) => {
    const t = splitEpisodeTitle(v.title);
    return {
      id: v.id,
      videoId: v.videoId,
      title: t.title,
      meta: t.series ?? shortDate(v.publishedAt),
      length: formatDuration(v.duration),
      thumbnailUrl: v.thumbnailUrl,
      group: seriesGroup(t.series),
    };
  });
  // Some episode records already start the guest with "with" ("with Gerrit
  // McGowan"), which printed "with With ..." (live-site review, 17 Dec 2026).
  const guestName = featured?.guest?.trim().replace(/^with\s+/i, '') ?? '';
  const guest = guestName ? guestName.charAt(0).toUpperCase() + guestName.slice(1) : null;
  const subscribeUrl = `${YOUTUBE_CHANNEL}?sub_confirmation=1`;

  return (
    <main id="main-content" className="pc">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Podcast', url: '/podcast' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seriesSchema) }} />
      {itemListData && <StructuredData type="ItemList" data={itemListData} />}
      {videoObjectSchema.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoObjectSchema) }} />
      )}

      {/* The show on pine */}
      <section className="pc-hero" aria-labelledby="show-title">
        <div className="wrap">
          <nav className="pc-crumbs" aria-label="Breadcrumb">
            <Link href="/journal">Notes</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Podcast</span>
          </nav>
          <div className="pc-grid">
            <div className="pc-show">
              <Rule />
              <p className="eyebrow">Podcast</p>
              <h1 id="show-title">Scaling the Unscalable</h1>
              <p className="pc-byline">A podcast by Engjell Rraklli</p>
              <p className="pc-thesis">{TAGLINE}</p>
              <p className="pc-intro">
                Conversations with founders and CTOs who are changing how service businesses grow — what they productize, what they
                automate, how their teams evolve and what it actually costs to make the change. In English. New season planned for
                January 2027.
              </p>
              {/* Watching comes first, subscribing next; guest applications stay at the end of the page (design audit, 17 Dec 2026). */}
              <div className="pc-actions">
                {episodes.length > 0 ? (
                  <>
                    <a href="#episodes" className="btn btn-primary">
                      Browse the episodes <span aria-hidden="true">↓</span>
                    </a>
                    <a href={subscribeUrl} target="_blank" rel="noopener noreferrer" className="pc-arrow">
                      Subscribe on YouTube <span aria-hidden="true">↗</span>
                    </a>
                  </>
                ) : (
                  <a href={subscribeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Subscribe on YouTube <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
            <figure className="pc-studio">
              <div className="pc-photo" data-m="photo">
                <Image
                  src="/photos/studio-smile.jpg"
                  alt="Engjell Rraklli recording an episode of Scaling the Unscalable"
                  width={1600}
                  height={2000}
                  quality={85}
                  priority
                  sizes="(max-width: 780px) 84vw, 38vw"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* One featured conversation */}
      {featuredVideo && featured && (
        <section className="pc-feature" aria-label="Featured episode">
          <div className="wrap pc-grid">
            <figure className="pc-media">
              <div className="pc-video">
                {/* Artwork fallback (Edition 08 kit): pine, the series, a tangerine rule, the title and the guest. */}
                <span className="pc-fallback" aria-hidden="true">
                  <span className="pc-art-series">
                    <Monogram height={18} tone="white" />
                    {featured.series || 'Scaling the Unscalable'}
                  </span>
                  <span className="pc-art-rule" />
                  <span className="pc-art-title pc-art-title-lg">{featured.title}</span>
                  {guest && <span className="pc-art-guest">with {guest}</span>}
                </span>
                <Image
                  src={featuredVideo.thumbnailUrl || `https://i.ytimg.com/vi/${featuredVideo.videoId}/maxresdefault.jpg`}
                  alt={`Episode thumbnail: ${featured.title}`}
                  fill
                  quality={85}
                  sizes="(max-width: 780px) 92vw, 56vw"
                />
                <a
                  className="pc-play"
                  href={`https://www.youtube.com/watch?v=${featuredVideo.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Play ${featured.title} on YouTube`}
                >
                  <span className="pc-play-disc" aria-hidden="true">
                    ▶
                  </span>
                </a>
              </div>
            </figure>
            <div className="pc-feature-copy">
              <p className="eyebrow">Featured conversation</p>
              <h2>{featured.title}</h2>
              {guest && <p className="pc-guest">with {guest}</p>}
              <p className="pc-meta">{[featured.series, humanDuration(featuredVideo.duration)].filter(Boolean).join(' · ')}</p>
              <a
                href={`https://www.youtube.com/watch?v=${featuredVideo.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pc-arrow"
              >
                Watch episode <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Every episode */}
      <section id="episodes" className="pc-archive" aria-labelledby="archive-title">
        <div className="wrap">
          <div className="pc-grid">
            <div className="pc-archive-head">
              <p className="eyebrow pc-muted">Episode archive</p>
              <h2 id="archive-title" data-m="lines">
                Every conversation so far.
              </h2>
            </div>
            <p className="pc-archive-intro">
              The earlier conversations explored the human side of building companies. In the new season, we go deeper into the mechanics
              of building businesses that can grow without depending on the founder.
            </p>
          </div>
          {episodes.length === 0 ? (
            <p className="pc-archive-empty">
              Episodes couldn’t load.{' '}
              <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="pc-arrow">
                Watch on YouTube <span aria-hidden="true">↗</span>
              </a>
            </p>
          ) : (
            <PodcastArchive episodes={episodes} />
          )}
          <div className="pc-grid pc-archive-season">
            <aside className="pc-season-card">
              <h2 className="pc-season-line">A new season is planned for January 2027.</h2>
              <p>Subscribe on YouTube for the next conversation.</p>
              <a href={subscribeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Subscribe on YouTube
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* About the show, and who it's for */}
      <section id="about" className="pc-season" aria-labelledby="season-title">
        <div className="wrap">
          <div className="pc-grid">
            <div className="pc-season-head">
              <p className="eyebrow pc-muted">About the show</p>
              <h2 id="season-title" data-m="lines">
                Service companies sell time. That’s starting to change.
              </h2>
            </div>
          </div>
          <div className="pc-grid pc-about">
            <div className="pc-about-copy">
              <p>
                Agencies, consultancies and dev shops have traditionally sold time. More clients often meant more people. Some companies are
                changing that relationship, and many of them are doing it quietly.
              </p>
              <p>
                Scaling the Unscalable is where they talk about it. In each episode I sit down with a founder or CTO of a European service
                company and we go through what they changed: what they turned into a product, what they automated, how their team works
                now, and what it cost to get there.
              </p>
              <p>
                I run division5, a service company I started in Tirana in 2015. We’ve been working through the same transition, putting
                processes into one system and introducing agents and workflows. I’d be having these conversations anyway. The point is to
                understand how service businesses can grow without losing the quality of their work. Episodes are in English, and long
                enough to get into the details.
              </p>
            </div>
            <aside className="pc-audience">
              <p className="eyebrow pc-muted">Who it’s for</p>
              <ul>
                {FOR.map((f) => (
                  <li key={f.who}>
                    <strong className="pc-who">{f.who}</strong> {f.what}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* What you take away */}
      <section id="get" className="pc-takeaways" aria-labelledby="take-title">
        <div className="wrap pc-grid">
          <div className="pc-take-head">
            <p className="eyebrow pc-muted">What you’ll get</p>
            <h2 id="take-title" data-m="lines">
              What you take from each episode.
            </h2>
          </div>
          <ol className="pc-take-list">
            {TAKEAWAYS.map((t, i) => (
              <li key={t.title} className="pc-take">
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Be a guest */}
      <section id="guest" className="pc-guest-sec" aria-labelledby="guest-title">
        <div className="wrap pc-grid">
          <div className="pc-guest-head">
            <p className="eyebrow pc-muted">Be a guest</p>
            <h2 id="guest-title" data-m="lines">
              Changed how your company works?
            </h2>
            <p>
              The new season is for founders and CTOs of European service companies (agencies, consultancies, dev shops) who have turned
              what they sell into a product or changed how their team works. Come on for a Conversation about what you changed and how,
              or a Teardown, where you bring the part you’re stuck on and we work through it on camera.
            </p>
            <PodcastApplicationButton className="btn btn-primary" />
          </div>
          <div className="pc-formats">
            <p className="pc-benefit">
              You get the full episode, short clips for your own channels and a link to your company in the episode description. I read
              guest applications myself.
            </p>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
