import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PodcastApplicationButton from '@/components/PodcastApplicationButton';
import MintBanner from '@/components/site/MintBanner';
import SectionLabel from '@/components/site/SectionLabel';
import { FeaturedEpisode, EpisodeRow, EpisodeCard } from '@/components/site/Episodes';
import { createMetadata } from '@/lib/metadata';
import { getVideos } from '@/lib/data';
import { PERSON } from '@/lib/person';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';
const SERIES_ID = `${siteUrl}/podcast#series`;
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@engjellrraklli';

// Rendered per request, see app/journal/page.tsx for why ISR is not used.
export const dynamic = 'force-dynamic';

/*
 * Relaunch copy, written 2026-12-11 for the new season in January 2027.
 * The show moved from founders and the human side of building a company
 * (burnout, co-founders, bootstrapping) to one subject: how European service
 * companies (agencies, consultancies, dev shops) use AI to productize what
 * they sell and change how their teams work. Guests are founders and CTOs;
 * episodes are in English. The earlier episodes stay in the list below and
 * the page says what they were about, so nobody mistakes them for the new
 * focus. After launch, the two "January 2027" lines (under the title and in
 * the closing banner) can go.
 *
 * Subscribing points at YouTube only, because that is the one place the show
 * is published today. Add Spotify or Apple links here when they exist.
 *
 * 2026-12-14: lightly reworded in his plain LinkedIn voice. TAGLINE is the
 * show's own line and stays.
 */
export const metadata: Metadata = createMetadata({
  title: 'Scaling the Unscalable: the Podcast',
  description:
    'How European agencies, consultancies and dev shops use AI to productize what they sell and change how their teams work. A podcast hosted by Engjell Rraklli.',
  path: '/podcast',
});

const TAGLINE = 'Services were never meant to scale. AI is changing that.';

const FOR = [
  'Founders and partners of agencies, consultancies and dev shops deciding what to productize first',
  'CTOs and technical leads changing how their teams build and deliver with AI',
  'Operators whose delivery still depends on a handful of senior people',
  'Anyone selling their expertise by the hour who thinks that model won’t last much longer',
];

const TAKEAWAYS = [
  {
    title: 'What to productize first',
    body: 'How one company picked the first part of its work to turn into a fixed-scope, fixed-price product, and what it chose to leave alone.',
  },
  {
    title: 'Where AI does the work',
    body: 'Which parts of delivery run on AI today, which tools and workflows, and where a person still has to decide.',
  },
  {
    title: 'How the team changed',
    body: 'Roles, hiring, and how people spend their day once the work changes. Most AI talks skip this part.',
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
  const beside = otherVideos.slice(0, 3);
  const archive = otherVideos.slice(3);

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

      <MintBanner text="Scaling the Unscalable" as="h1" id="podcast-title">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <div className="min-w-0 max-w-[46em]">
            <p className="m-0 text-[clamp(30px,2.8vw,42px)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
              {TAGLINE}
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-[var(--text)]">
              How European agencies, consultancies and dev shops use AI to productize what they sell and
              change how their teams work. Founder and CTO guests, in English.{' '}
              <strong className="text-[var(--ink)]">New season from January 2027.</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`${YOUTUBE_CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Subscribe on YouTube
            </a>
            <a href="#guest" className="btn btn-secondary">
              Apply as a guest
            </a>
          </div>
        </div>
      </MintBanner>

      {/* About and who it is for */}
      <section className="sec-light" aria-labelledby="about-title">
        <div className="wrap pad-y flex flex-wrap gap-x-20 gap-y-12">
          <div className="min-w-0 flex-[1_1_520px]">
            <SectionLabel>About the show</SectionLabel>
            <h2 id="about-title" className="h-section mt-3.5">
              Service companies sell time. That’s starting to change.
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-[var(--text)]">
              <p>
                Agencies, consultancies and dev shops have always sold time. More clients meant more people,
                and the margins stayed where they were. AI is the first thing in a long while to change that,
                and most of the companies figuring it out are doing it quietly, on their own.
              </p>
              <p>
                Scaling the Unscalable is where they talk about it. In each episode I sit down with a founder
                or CTO of a European service company and we go through what they changed: what they turned
                into a product, what they handed to AI, how their team works now, and what it cost to get
                there.
              </p>
              <p>
                I run division5, a service company in Tirana. More than 85% of our processes now run on AI
                agents and workflows, and a person still makes the calls that matter. I’d be having these
                conversations anyway. Episodes are in English, and long enough to get into the details.
              </p>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <SectionLabel as="h2" id="for-title">
              Who it’s for
            </SectionLabel>
            <ul className="mt-5 border-b border-[var(--line)]">
              {FOR.map((item) => (
                <li key={item} className="flex gap-4 border-t border-[var(--line)] py-5">
                  <Check size={20} className="mt-0.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span className="text-base leading-relaxed text-[var(--ink)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What listeners get */}
      <section className="sec-dark" aria-labelledby="get-title">
        <div className="wrap pad-y">
          <SectionLabel>What you’ll get</SectionLabel>
          <h2 id="get-title" className="h-section mt-3.5">
            What you take from each episode
          </h2>
          <div className="mt-10 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {TAKEAWAYS.map((t, i) => (
              <div key={t.title} className="flex gap-5 border-t border-[var(--line)] py-7">
                <span className="font-bebas text-[40px] leading-none text-[var(--accent-text)]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[28px] font-medium leading-[1.12] tracking-[-0.02em]">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text)]">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {allVideos.length === 0 ? (
        <section className="sec-deep">
          <div className="wrap pad-y">
            <p className="text-[var(--text)]">Episodes are loading from YouTube. Check back shortly.</p>
          </div>
        </section>
      ) : (
        <section className="sec-deep" aria-labelledby="episodes-title">
          <div className="wrap pt-[clamp(64px,7vw,104px)]">
            <SectionLabel as="h2" id="episodes-title">
              Episodes
            </SectionLabel>
            <p className="mt-4 max-w-[46em] text-[15px] leading-relaxed text-[var(--text)]">
              Episodes before 2027 are from the show’s earlier focus: founders and the human side of
              building a company. They’re all still here.
            </p>
          </div>
          <div className="wrap flex flex-wrap gap-10 pb-[clamp(64px,7vw,104px)] pt-8">
            {featuredVideo && (
              <div className="min-w-0 flex-[1_1_560px]">
                <FeaturedEpisode ep={featuredVideo} priority />
              </div>
            )}
            {beside.length > 0 && (
              <div className="flex min-w-0 flex-[1_1_340px] flex-col">
                {beside.map((ep) => (
                  <EpisodeRow key={ep.id} ep={ep} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {archive.length > 0 && (
        <section className="sec-dark" aria-labelledby="archive">
          <div className="wrap pad-y">
            <SectionLabel as="h2" id="archive">
              Every episode
            </SectionLabel>
            <div className="reveal-stagger mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((ep) => (
                <EpisodeCard key={ep.id} ep={ep} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="guest" className="sec-deep scroll-mt-20" aria-labelledby="guest-title">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-8 py-[clamp(64px,7vw,104px)]">
          <div className="min-w-0 flex-[1_1_520px]">
            <SectionLabel>Be a guest</SectionLabel>
            <h2 id="guest-title" className="h-section mt-3.5">
              Changed how your company works?
            </h2>
            <p className="mt-4 max-w-[40em] text-base leading-relaxed text-[var(--text)]">
              The new season is for founders and CTOs of European service companies (agencies,
              consultancies, dev shops) who have used AI to productize what they sell or to change how their
              team works. Come on for a <strong className="text-[var(--ink)]">Conversation</strong> about what
              you changed and how, or a <strong className="text-[var(--ink)]">Teardown</strong>, where you
              bring the part you’re stuck on and we work through it on camera.
            </p>
            <p className="mt-3 max-w-[40em] text-base leading-relaxed text-[var(--text)]">
              You get the full episode, short clips for your own channels, and a link to your company in the
              episode description. It takes two minutes to apply, and I reply to every application within a
              week.
            </p>
          </div>
          <div className="w-full max-w-[340px]">
            <PodcastApplicationButton />
          </div>
        </div>
      </section>

      {/* Subscribe: the last thing on the page for everyone who is not a guest. */}
      <section className="sec-mint">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(48px,5vw,72px)]">
          <div className="min-w-0 flex-[1_1_480px]">
            <h2 className="text-balance text-[clamp(36px,3.6vw,56px)] leading-[0.96]">
              New episodes from January 2027.
            </h2>
            <p className="mt-3 max-w-[40em] text-base leading-relaxed text-[var(--on-accent)]">
              Subscribe on YouTube and you’ll see the first one as soon as it’s out.
            </p>
          </div>
          <a
            href={`${YOUTUBE_CHANNEL}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            Subscribe on YouTube
          </a>
        </div>
      </section>
    </main>
  );
}
