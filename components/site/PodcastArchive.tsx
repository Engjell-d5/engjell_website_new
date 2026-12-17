'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export type ArchiveEpisode = {
  id: string;
  videoId: string;
  title: string;
  /** Series and number, or the date for a conversation outside a series. */
  meta: string;
  length: string;
  thumbnailUrl: string;
  group: 'scaling' | 'unfiltered' | 'other';
};

const GROUPS: { key: ArchiveEpisode['group'] | 'all'; label: string }[] = [
  { key: 'all', label: 'All conversations' },
  { key: 'scaling', label: 'Scaling the Unscalable' },
  { key: 'unfiltered', label: 'Unfiltered Entrepreneurship' },
  { key: 'other', label: 'Other conversations' },
];

/**
 * Every episode on /podcast as a two-column listening index with series
 * filters (Podcast Open Spread draft, 16 Dec 2026). The full list is rendered
 * on the server; the filters only hide rows, and are hidden without
 * JavaScript. A filter shows only when its series has episodes.
 * Styles: app/podcast/podcast.css.
 */
export default function PodcastArchive({ episodes }: { episodes: ArchiveEpisode[] }) {
  const [filter, setFilter] = useState<(typeof GROUPS)[number]['key']>('all');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const groups = GROUPS.filter((g) => g.key === 'all' || episodes.some((e) => e.group === g.key));
  const visible = episodes.map((e) => filter === 'all' || e.group === filter);
  const count = visible.filter(Boolean).length;

  return (
    <>
      <div className="pc-controls">
        {groups.length > 2 ? (
          <div className="pc-filters" role="group" aria-label="Filter episodes by series" hidden={!ready}>
            {groups.map((g) => (
              <button key={g.key} type="button" className="pc-filter" aria-pressed={filter === g.key} onClick={() => setFilter(g.key)}>
                {g.label}
              </button>
            ))}
          </div>
        ) : (
          <span />
        )}
        <p className="pc-count" aria-live="polite">
          {count} {count === 1 ? 'episode' : 'episodes'}
        </p>
      </div>
      <ul className="pc-list">
        {episodes.map((e, i) => (
          <li key={e.id} className="pc-episode" hidden={!visible[i]}>
            <a href={`https://www.youtube.com/watch?v=${e.videoId}`} target="_blank" rel="noopener noreferrer">
              <span className="pc-thumb">
                {/* The typographic fallback from the Edition 08 artwork kit: pine, one tangerine rule and the
                    episode title, shown while the YouTube frame loads or if it never does. One play mark only. */}
                <span className="pc-thumb-fallback" aria-hidden="true">
                  <span className="pc-art-rule" />
                  <span className="pc-art-title">{e.title}</span>
                </span>
                <Image
                  src={e.thumbnailUrl || `https://i.ytimg.com/vi/${e.videoId}/hqdefault.jpg`}
                  alt=""
                  fill
                  quality={80}
                  sizes="(max-width: 540px) 110px, 174px"
                />
                <span className="pc-small-play" aria-hidden="true">
                  ▶
                </span>
              </span>
              <span>
                <span className="pc-ep-meta">{e.meta}</span>
                <span className="pc-ep-title">{e.title}</span>
                <span className="pc-ep-length">{e.length}</span>
              </span>
              <span className="pc-ep-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
