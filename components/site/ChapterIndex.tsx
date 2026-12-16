'use client';

import { useEffect, useState } from 'react';

/**
 * The Story's chapter index, kept beside the chapters while they are read
 * (Edition 05: "a persistent chapter index"). The chapter in view is marked:
 * its number turns pine and a pine bar grows beside it.
 */
export default function ChapterIndex({ chapters }: { chapters: { id: string; title: string; when: string }[] }) {
  const [active, setActive] = useState(chapters[0]?.id);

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
    <ol className="mt-2 border-b border-stone">
      {chapters.map((c, i) => {
        const on = c.id === active;
        return (
          <li key={c.id} className="relative border-t border-stone">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-forest transition-transform duration-500 ${on ? 'scale-y-100' : 'scale-y-0'}`}
            />
            <a href={`#${c.id}`} aria-current={on ? 'true' : undefined} className="group flex items-baseline gap-4 py-3.5 pl-5">
              <span className={`num w-[40px] shrink-0 text-[30px] leading-none transition-colors ${on ? 'text-forest' : 'text-[#B9B4AC]'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className={`text-[17px] font-medium transition-colors group-hover:text-forest ${on ? 'text-ink' : 'text-ink-2'}`}>{c.title}</span>
                <span className="text-[13px] text-warm-muted">{c.when}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
