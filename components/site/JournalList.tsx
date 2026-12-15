import Link from 'next/link';
import { formatDateShort } from '@/lib/format';
import { readingTimeMinutes } from '@/lib/reading-time';

export interface JournalItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content?: string;
  imageUrl?: string;
  publishedAt: string | null;
}

/**
 * Essays as a grid of paper cards: topic and kind on top, the title, the
 * byline at the foot (docs/redesign-2026-12/pages/notes.html). Shared by
 * /journal and the topic pages so the two never drift apart.
 */
export default function JournalList({
  items,
  pinnedSlug,
}: {
  items: JournalItem[];
  /** Marks one card "Start here". */
  pinnedSlug?: string | null;
  /** Kept for callers; cards carry no images. */
  priorityFirst?: boolean;
  showImages?: boolean;
}) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((b) => {
        const minutes = b.content ? readingTimeMinutes(b.content) : null;
        const pinned = pinnedSlug && b.slug === pinnedSlug;
        return (
          <li key={b.id} className="flex">
            <Link
              href={`/journal/${b.slug}`}
              className="group flex min-h-[220px] w-full flex-col gap-3.5 rounded-card border border-stone bg-card p-7 transition-colors hover:border-ink"
            >
              <p className="eyebrow eyebrow-muted">
                {pinned ? <span className="text-forest">Start here</span> : b.category || 'Essay'}
                {' · Essay'}
              </p>
              <h3 className="text-[clamp(22px,2vw,26px)] font-medium leading-[1.2] tracking-[-0.015em] text-ink transition-colors group-hover:text-forest">
                {b.title}
              </h3>
              <p className="mt-auto text-[14px] text-warm-muted">
                By Engjell Rraklli
                {b.publishedAt && (
                  <>
                    {' · '}
                    <time dateTime={new Date(b.publishedAt).toISOString()}>{formatDateShort(b.publishedAt)}</time>
                  </>
                )}
                {minutes !== null && ` · ${minutes} min`}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
