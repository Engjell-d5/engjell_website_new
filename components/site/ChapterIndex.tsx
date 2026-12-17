'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The Story's chapter index, kept beside the chapters while they are read
 * (Story Open Spread, 16 Dec 2026). The chapter in view is marked in pine.
 * Styles: .st-chapter-nav in app/about/story.css.
 */
export default function ChapterIndex({ chapters }: { chapters: { id: string; title: string; when?: string }[] }) {
  const [active, setActive] = useState(chapters[0]?.id);
  const list = useRef<HTMLDivElement>(null);

  // On phones the index is a sideways strip: keep the chapter in view visible in it.
  useEffect(() => {
    const box = list.current;
    const link = box?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!box || !link || box.scrollWidth <= box.clientWidth) return;
    const left = link.offsetLeft - box.offsetLeft;
    if (left < box.scrollLeft || left + link.offsetWidth > box.scrollLeft + box.clientWidth) {
      box.scrollTo({ left: Math.max(0, left - 16), behavior: 'smooth' });
    }
  }, [active]);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  return (
    <div className="st-chapter-links" ref={list}>
      {chapters.map((c, i) => (
        <a key={c.id} href={`#${c.id}`} aria-current={c.id === active ? 'location' : undefined}>
          <span className="st-nav-number">{String(i + 1).padStart(2, '0')}</span>
          <span>
            {c.title}
            {c.when && <small className="st-nav-when">{c.when}</small>}
          </span>
        </a>
      ))}
    </div>
  );
}
