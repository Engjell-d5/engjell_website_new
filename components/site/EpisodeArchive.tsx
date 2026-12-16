'use client';

import { useState } from 'react';
import { EpisodeCard, type Episode } from '@/components/site/Episodes';

/** The new season starts in January 2027; everything before is the show's earlier focus. */
const NEW_SEASON_FROM = '2027-01-01';

type Filter = 'all' | 'new' | 'earlier';

/**
 * Every episode as a grid of real YouTube thumbnails. The two filter pills
 * appear only once both groups have episodes.
 */
export default function EpisodeArchive({ episodes }: { episodes: Episode[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const isNew = (e: Episode) => (e.publishedAt ?? '') >= NEW_SEASON_FROM;
  const counts = { new: episodes.filter(isNew).length, earlier: episodes.filter((e) => !isNew(e)).length };
  const showPills = counts.new > 0 && counts.earlier > 0;
  const shown = episodes.filter((e) => (filter === 'all' ? true : filter === 'new' ? isNew(e) : !isNew(e)));

  const pills: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New season' },
    { key: 'earlier', label: 'Earlier conversations' },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {showPills ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter episodes">
            {pills.map((p) => (
              <button key={p.key} type="button" className="pill" aria-pressed={filter === p.key} onClick={() => setFilter(p.key)}>
                {p.label}
              </button>
            ))}
          </div>
        ) : (
          <span />
        )}
        <p className="meta" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'episode' : 'episodes'}
        </p>
      </div>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((ep) => (
          <EpisodeCard key={ep.id} ep={ep} />
        ))}
      </div>
    </div>
  );
}
