import Image from 'next/image';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PodcastApplicationButton from '@/components/PodcastApplicationButton';
import EpisodeArchive from '@/components/site/EpisodeArchive';
import RingTile from '@/components/site/RingTile';
import { formatDateShort, formatDuration, splitEpisodeTitle } from '@/lib/format';
import { Num } from '@/components/site/Blocks';
import { ForestBand, Rule, Section, Trail } from '@/components/site/Frame';
import { createMetadata } from '@/lib/metadata';
import { getVideos } from '@/lib/data';
import { PERSON } from '@/lib/person';
import Motion from '@/components/site/Motion';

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

const FOR = [
  'Founders and partners of agencies, consultancies and dev shops deciding what to productize first',
  'CTOs and technical leads changing how their teams build and deliver',
  'Operators whose delivery still depends on a handful of senior people',
  'Anyone selling expertise by the hour who is looking for more repeatable ways to deliver',
];

const TAKEAWAYS = [
  {
    title: 'What to productize first',
    body: 'How one company picked the first part of its work to turn into a fixed-scope, fixed-price product, and what it chose to leave alone.',
  },
  {
    title: 'What runs without people',
    body: 'Which parts of delivery now run on software and AI, which tools and workflows, and where a person still has to decide.',
  },
  {
    title: 'How the team changed',
    body: 'Roles, hiring, and how people spend their day once the work changes. Most talks skip this part.',
  },
  {
    title: 'How the selling changed',
    body: 'Moving from hours and day rates to packages, outcomes or software, and how clients reacted.',
  },
  {
    title: 'What went wrong',
    body: 'The mistakes, the trade-offs and what they’d do differently, not just the wins.',
  },
];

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
  const featuredVideo = allVideos.find((v) => v.featured) || allVideos[0];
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

  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Podcast', url: '/podcast' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seriesSchema) }} />
      {itemListData && <StructuredData type="ItemList" data={itemListData} />}
      {videoObjectSchema.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoObjectSchema) }} />
      )}

      {/* Show masthead (Edition 05): the show on pine, its title set large, the studio photo uncovering beside it. */}
      <section className="sec-forest overflow-hidden" aria-labelledby="show-title">
        <div className="wrap grid gap-x-6 gap-y-12 pb-[clamp(56px,7vw,112px)] pt-[clamp(24px,3vw,40px)] lg:grid-cols-12">
          <div className="flex min-w-0 animate-slide-up flex-col gap-7 lg:col-span-7">
            <Trail items={[{ name: 'Notes', url: '/journal' }, { name: 'Podcast' }]} />
            <div>
              <Rule />
              <p className="eyebrow !text-[#9DC5B9]">Podcast</p>
            </div>
            <h1 id="show-title" className="text-[clamp(56px,8.4vw,136px)] font-semibold leading-[0.9] tracking-[-0.04em] text-white">
              Scaling the <span className="block">Unscalable</span>
            </h1>
            <p className="-mt-2 text-[16px] text-forest-mint">A podcast by Engjell Rraklli</p>
            <p className="max-w-[640px] text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.25] tracking-[-0.015em] text-white">
              {TAGLINE}
            </p>
            <p className="max-w-[600px] text-body text-forest-mint">
              How European agencies, consultancies and dev shops turn what they sell into products, and what changes in their
              teams when they do. Founder and CTO guests, in English. <strong className="font-medium text-white">New season from January 2027.</strong>
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <a href={`${YOUTUBE_CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="btn btn-forest">
                Subscribe on YouTube ↗
              </a>
              <a href="#guest" className="link-rule !text-paper">
                Apply as a guest
              </a>
            </div>
          </div>
          <div className="min-w-0 self-end lg:col-span-5">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card bg-[#0E5E4F]">
              <Image
                src="/photos/podcast.jpg"
                alt="Engjell Rraklli recording an episode of Scaling the Unscalable"
                fill
                quality={85}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
                style={{ objectPosition: '45% 35%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About and who it is for */}
      <Section id="about" className="!flex-row flex-wrap !gap-x-16">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <p className="eyebrow">About the show</p>
          <h2 id="about-title" className="h-section">
            Service companies sell time. That’s starting to change.
          </h2>
          <div className="flex flex-col gap-4 text-body text-ink-2">
            <p>
              Agencies, consultancies and dev shops have traditionally sold time. More clients often meant more people. Some
              companies are changing that relationship, and many of them are doing it quietly.
            </p>
            <p>
              Scaling the Unscalable is where they talk about it. In each episode I sit down with a founder or CTO of a
              European service company and we go through what they changed: what they turned into a product, what they
              automated, how their team works now, and what it cost to get there.
            </p>
            <p>
              I run division5, a service company I started in Tirana in 2015. We’ve been working through the same transition,
              putting processes into one system and introducing agents and workflows. I’d be having these conversations
              anyway. The point is to understand how service businesses can grow without losing the quality of their work.
              Episodes are in English, and long enough to get into the details.
            </p>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <p className="eyebrow eyebrow-muted">Who it’s for</p>
          <ul className="ruled">
            {FOR.map((item) => (
              <li key={item} className="py-4 text-[16px] leading-[1.55] text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What listeners get */}
      <Section id="get" label="What you’ll get" title="What you take from each episode.">
        <ol className="grid gap-x-12 md:grid-cols-2">
          {TAKEAWAYS.map((t, i) => (
            <li key={t.title} className="flex gap-5 border-t border-stone py-6">
              <Num className="w-[44px] shrink-0 text-[36px] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.015em]">{t.title}</h3>
                <p className="text-[16px] leading-[1.55] text-ink-2">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {featuredVideo && featured && (
        <section id="featured" className="sec-sand" aria-labelledby="featured-title">
          <div className="wrap grid items-center gap-x-16 gap-y-10 py-major lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <RingTile
              className="aspect-[16/10] w-full"
              top="Scaling the Unscalable"
              bottom={`Featured · ${formatDuration(featuredVideo.duration)}`}
            />
            <div className="flex min-w-0 flex-col gap-5">
              <p className="eyebrow">Featured episode</p>
              <h2 id="featured-title" className="h-section">
                {featured.title}
              </h2>
              {featured.guest && <p className="text-body text-ink-2">{featured.guest}</p>}
              <p className="meta">{formatDateShort(featuredVideo.publishedAt)}</p>
              <a
                href={`https://www.youtube.com/watch?v=${featuredVideo.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary self-start"
              >
                Watch on YouTube ↗
              </a>
            </div>
          </div>
        </section>
      )}

      <Section
        id="episodes"
        rule
        afterBand
        label="Episodes"
        title="Every conversation so far."
        note="Episodes before 2027 are from the show’s earlier focus: founders and the human side of building a company. They’re all still here."
      >
        {allVideos.length === 0 ? (
          <p className="text-ink-2">Episodes are loading from YouTube. Check back shortly.</p>
        ) : (
          <EpisodeArchive episodes={allVideos} />
        )}
      </Section>

      {/* Where to listen: YouTube only, until Spotify or Apple exist. */}
      <ForestBand
        id="subscribe"
        title="New episodes from January 2027."
        action={
          <a href={`${YOUTUBE_CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Subscribe on YouTube ↗
          </a>
        }
      >
        <p className="max-w-[40em] text-body">
          Subscribe on YouTube and you’ll see the first one as soon as it’s out.
        </p>
      </ForestBand>
      <section id="guest" className="sec-sand scroll-mt-20" aria-labelledby="guest-title">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-8 py-std">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
            <p className="eyebrow">Be a guest</p>
            <h2 id="guest-title" className="h-section">
              Changed how your company works?
            </h2>
            <p className="max-w-[40em] text-body text-ink-2">
              The new season is for founders and CTOs of European service companies (agencies, consultancies, dev shops)
              who have turned what they sell into a product, or changed how their team works. Come on for a{' '}
              <strong className="font-medium text-ink">Conversation</strong> about what you changed and how, or a{' '}
              <strong className="font-medium text-ink">Teardown</strong>, where you bring the part you’re stuck on and we
              work through it on camera.
            </p>
            <p className="max-w-[40em] text-body text-ink-2">
              You get the full episode, short clips for your own channels and a link to your company in the episode
              description. I read guest applications myself.
            </p>
          </div>
          <div className="w-full max-w-[340px]">
            <PodcastApplicationButton />
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
