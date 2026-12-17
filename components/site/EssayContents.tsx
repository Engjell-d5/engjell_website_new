'use client';

import { useEffect, useState } from 'react';

/**
 * Essay reading aids (design audit, 17 Dec 2026). Styles: components/site/essay.css.
 *
 * EssayContents lists the essay's section headings (its h2s), marks the one
 * being read and links to each. It renders nothing for essays with fewer than
 * three sections, and nothing without JavaScript. "rail" sits in the sticky
 * rail beside the text; "inline" is a folded list above the text on smaller
 * screens.
 *
 * EssayProgress is a thin pine bar at the top of the window that fills as
 * the essay is read.
 */

type Heading = { id: string; text: string };

const slug = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'section';

function useHeadings() {
  const [items, setItems] = useState<Heading[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.es-article .blog-content h2'));
    const used = new Set<string>();
    const found = els
      .map((el) => {
        const text = (el.textContent || '').trim();
        if (!text) return null;
        if (!el.id) {
          let id = slug(text);
          for (let n = 2; used.has(id) || document.getElementById(id); n++) id = `${slug(text)}-${n}`;
          el.id = id;
        }
        used.add(el.id);
        return { id: el.id, text };
      })
      .filter(Boolean) as Heading[];
    setItems(found);
    if (found.length < 3 || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    found.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return { items, active };
}

export default function EssayContents({ lang = 'en', variant = 'rail' }: { lang?: 'en' | 'sq'; variant?: 'rail' | 'inline' }) {
  const { items, active } = useHeadings();
  if (items.length < 3) return null;
  const label = lang === 'sq' ? 'Në këtë shkrim' : 'In this essay';

  const list = (
    <ol className="es-toc-list">
      {items.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} aria-current={h.id === active ? 'location' : undefined}>
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === 'inline') {
    return (
      <details className="es-toc es-toc-inline">
        <summary>
          {label} <span>· {items.length}</span>
        </summary>
        {list}
      </details>
    );
  }
  return (
    <nav className="es-toc es-toc-rail" aria-label={label}>
      <p className="eyebrow">{label}</p>
      {list}
    </nav>
  );
}

export function EssayProgress() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const article = document.querySelector<HTMLElement>('.es-article');
    if (!article) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const done = -r.top + window.innerHeight * 0.25;
      setP(total > 0 ? Math.min(1, Math.max(0, done / total)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="es-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}
