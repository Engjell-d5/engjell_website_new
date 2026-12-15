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
 * Essays as ruled rows: the title on the left, the category muted on the
 * right. Shared by /journal and the topic pages so the two never drift apart.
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
    <ul className="ruled">
      {items.map((b) => {
        const pinned = pinnedSlug && b.slug === pinnedSlug;
        return (
          <li key={b.id}>
            <Link
              href={`/journal/${b.slug}`}
              className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1.5 py-5"
            >
              <span className="flex min-w-0 flex-[1_1_420px] flex-col gap-1">
                <span className="text-[clamp(19px,1.7vw,22px)] font-medium leading-[1.3] tracking-[-0.01em] text-ink transition-colors group-hover:text-forest">
                  {b.title}
                </span>
                {b.publishedAt && (
                  <time dateTime={new Date(b.publishedAt).toISOString()} className="text-[14px] text-warm-muted">
                    {formatDateShort(b.publishedAt)}
                  </time>
                )}
              </span>
              <span className="shrink-0 text-[15px] text-warm-muted">
                {pinned ? <span className="text-forest">Start here · </span> : null}
                {b.category || 'Essay'}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
