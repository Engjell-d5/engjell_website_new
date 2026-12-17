'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Monogram } from '@/components/brand/Logo';
import BuildMark from '@/components/site/BuildMark';
import { isAlbanianPath } from '@/lib/translations';

// The dark forest base every page closes on (docs/redesign-2026-12). The
// newsletter that used to sit here is hidden until there is one to offer.
// On the Albanian pages (/sq/...) the labels are Albanian, the same words as the
// header's Albanian menu (brand review, 16 Dec 2026). "Build what lasts."
// stays in English until there is an Albanian line.
type Column = { title: string; links: { href: string; label: string; external?: boolean }[] };

const ELSEWHERE = [
  { href: 'https://www.linkedin.com/in/engjell-rraklli-a8b20a68/', label: 'LinkedIn ↗', external: true },
  { href: 'https://x.com/RraklliEngjell', label: 'X ↗', external: true },
  { href: 'https://www.youtube.com/@engjellrraklli', label: 'YouTube ↗', external: true },
  { href: 'mailto:info@engjellrraklli.com', label: 'Email', external: true },
];

const COLUMNS_SQ: Column[] = [
  {
    title: 'Faqja',
    links: [
      { href: '/sq#historia', label: 'Historia' },
      { href: '/ventures', label: 'Kompanitë' },
      { href: '/journal', label: 'Shkrime' },
      { href: '/podcast', label: 'Podcast' },
      { href: '/work', label: 'Puno me mua' },
      { href: '/press', label: 'Materiale për media' },
    ],
  },
  { title: 'Rrjetet', links: ELSEWHERE },
  {
    title: 'Gjuha',
    links: [
      { href: '/', label: 'English' },
      { href: '/sq', label: 'Shqip' },
    ],
  },
];

const COLUMNS: Column[] = [
  {
    title: 'Site',
    links: [
      { href: '/about', label: 'Story' },
      { href: '/ventures', label: 'Companies' },
      { href: '/journal', label: 'Notes' },
      { href: '/podcast', label: 'Podcast' },
      { href: '/work', label: 'Work with me' },
      { href: '/press', label: 'Press kit' },
    ],
  },
  { title: 'Elsewhere', links: ELSEWHERE },
  {
    title: 'Language',
    links: [
      { href: '/', label: 'English' },
      { href: '/sq', label: 'Shqip' },
    ],
  },
];

const linkClass = 'text-[15px] text-[#BCD6CC] transition-colors hover:text-white';

export default function Footer() {
  const sq = isAlbanianPath(usePathname() || '/');
  const columns = sq ? COLUMNS_SQ : COLUMNS;
  return (
    <footer className="sec-footer overflow-hidden">
      <div className="wrap flex flex-col gap-16 pb-12 pt-[clamp(72px,8vw,96px)]">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="flex flex-col gap-6">
            <Monogram height={28} tone="paper" />
            <p className="text-[clamp(44px,6vw,80px)] font-semibold leading-none tracking-[-0.03em] text-white">
              Build what lasts.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2.5">
                {col.links.map((l) =>
                  l.external ? (
                    <a
                      key={l.href}
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={linkClass}
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link key={l.href} href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  ),
                )}
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-[rgba(252,251,249,0.18)] pt-6 text-[13px] text-[#9DC5B9]">
          <span>
            &copy; {new Date().getFullYear()} Engjell Rraklli · {sq ? 'Tiranë' : 'Tirana'}
          </span>
          <a href="mailto:info@engjellrraklli.com" className="transition-colors hover:text-white">
            info@engjellrraklli.com
          </a>
        </div>
      </div>
      {/* The ER, built piece by piece as the page ends; cropped by the bottom edge. */}
      <div className="wrap -mb-[min(9vw,110px)] pt-2">
        <BuildMark className="ml-auto w-[min(100%,64vw,720px)]" />
      </div>
    </footer>
  );
}
