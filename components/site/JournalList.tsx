import Link from 'next/link';
import { formatDateShort } from '@/lib/format';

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
 * Essays as ruled rows: category and date on the left, the title and a
 * one-line excerpt on the right (Notes draft, Edition 03). Shared by /journal and the topic pages so the two never drift apart.
 */
export default function JournalList({
  items,
  pinnedSlug,
}: {
  items: JournalItem[];
  /** Marks one row "Start here". */
  pinnedSlug?: string | null;
  /** Kept for callers; rows carry no images. */
  priorityFirst?: boolean;
  showImages?: boolean;
}) {
  return (
    <ul className="border-b border-stone">
      {items.map((b) => {
        const pinned = pinnedSlug && b.slug === pinnedSlug;
        return (
          <li key={b.id} className="border-t border-stone">
            <Link
              href={`/journal/${b.slug}`}
              className="group grid grid-cols-1 gap-x-10 gap-y-2 py-7 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]"
            >
              <span className="flex flex-col gap-1">
                <span className="eyebrow">
                  {pinned ? 'Start here · ' : ''}
                  {b.category || 'Essay'}
                </span>
                {b.publishedAt && (
                  <time dateTime={new Date(b.publishedAt).toISOString()} className="text-[14px] text-warm-muted">
                    {formatDateShort(b.publishedAt)}
                  </time>
                )}
              </span>
              <span className="flex min-w-0 flex-col gap-2">
                <span className="text-[clamp(22px,2.2vw,30px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink transition-colors group-hover:text-forest">
                  {b.title}
                </span>
                {b.excerpt && <span className="line-clamp-1 text-[16px] leading-[1.55] text-ink-2">{b.excerpt}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
