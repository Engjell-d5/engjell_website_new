'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Monogram } from '@/components/brand/Logo';
import { isAlbanianPath } from '@/lib/translations';

// The pine base every page closes on (docs/redesign-2026-12). Since the
// live-site review (17 Dec 2026) it carries the whole site, grouped by what a
// visitor came for, so Investing, Speaking, the Playbook and the founder
// questions are one click from anywhere. The header keeps its four links.
// On the Albanian pages (/sq/...) the labels are Albanian, and links to pages
// that only exist in English carry a small "EN". "Build what lasts." stays in
// English until there is an Albanian line.
type FooterLink = { href: string; label: string; external?: boolean; en?: boolean };
type Column = { title: string; links: FooterLink[] };

const ELSEWHERE: FooterLink[] = [
  { href: 'https://www.linkedin.com/in/engjell-rraklli-a8b20a68/', label: 'LinkedIn ↗', external: true },
  { href: 'https://x.com/RraklliEngjell', label: 'X ↗', external: true },
  { href: 'https://www.youtube.com/@engjellrraklli', label: 'YouTube ↗', external: true },
  { href: 'mailto:info@engjellrraklli.com', label: 'Email', external: true },
];

const COLUMNS: Column[] = [
  {
    title: 'About me',
    links: [
      { href: '/about', label: 'Story' },
      { href: '/ventures', label: 'Companies' },
      { href: '/press', label: 'Press kit' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/journal', label: 'Notes' },
      { href: '/podcast', label: 'Podcast' },
      { href: '/playbook', label: 'Playbook' },
    ],
  },
  {
    title: 'Build',
    links: [
      { href: '/building-in-albania', label: 'Building in Albania' },
      { href: '/founder-questions', label: '23 questions for founders' },
    ],
  },
  {
    title: 'Work together',
    links: [
      { href: '/work', label: 'Work with me' },
      { href: '/invest', label: 'Investing' },
      { href: '/speaking', label: 'Speaking' },
    ],
  },
  { title: 'Elsewhere', links: ELSEWHERE },
];

const COLUMNS_SQ: Column[] = [
  {
    title: 'Rreth meje',
    links: [
      { href: '/sq#historia', label: 'Historia' },
      { href: '/ventures', label: 'Kompanitë', en: true },
      { href: '/press', label: 'Materiale për media', en: true },
    ],
  },
  {
    title: 'Mëso',
    links: [
      { href: '/sq#shkrime', label: 'Shkrime' },
      { href: '/podcast', label: 'Podcast', en: true },
      { href: '/playbook', label: 'Playbook', en: true },
    ],
  },
  {
    title: 'Ndërto',
    links: [
      { href: '/sq/pyetje-per-themeluesit', label: '23 pyetje për themeluesit' },
      { href: '/building-in-albania', label: 'Ndërto në Shqipëri', en: true },
    ],
  },
  {
    title: 'Bashkëpunim',
    links: [
      { href: '/work', label: 'Puno me mua', en: true },
      { href: '/sq/investim', label: 'Investime' },
      { href: '/speaking', label: 'Fjalime', en: true },
    ],
  },
  { title: 'Rrjetet', links: ELSEWHERE },
];

const linkClass = 'text-[15px] text-[#BCD6CC] transition-colors hover:text-white';

export default function Footer() {
  const sq = isAlbanianPath(usePathname() || '/');
  const columns = sq ? COLUMNS_SQ : COLUMNS;
  return (
    <footer className="sec-footer overflow-hidden">
      <div className="wrap flex flex-col gap-14 pb-12 pt-[clamp(72px,8vw,96px)]">
        <div className="flex flex-col gap-6">
          <span className="text-[#9DC5B9]">
            <Monogram height={32} tone="current" />
          </span>
          <p className="text-[clamp(40px,4.4vw,64px)] font-semibold leading-none tracking-[-0.03em] text-white">
            Build what lasts.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2.5">
              <p className="mb-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9DC5B9]">{col.title}</p>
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
                  <Link key={l.href} href={l.href} className={linkClass} hrefLang={l.en ? 'en' : undefined}>
                    {l.label}
                    {l.en && (
                      <span className="nav-lang" title="Faqja është në anglisht">
                        <span aria-hidden="true">EN</span>
                        <span className="sr-only"> (në anglisht)</span>
                      </span>
                    )}
                  </Link>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-[rgba(252,251,249,0.18)] pt-6 text-[13px] text-[#9DC5B9]">
          <span>
            &copy; {new Date().getFullYear()} Engjell Rraklli · {sq ? 'Tiranë' : 'Tirana'}
          </span>
          <span className="flex gap-5">
            <Link href="/" hrefLang="en" className={`transition-colors hover:text-white ${sq ? '' : 'text-white'}`} aria-current={sq ? undefined : 'true'}>
              English
            </Link>
            <Link href="/sq" hrefLang="sq" className={`transition-colors hover:text-white ${sq ? 'text-white' : ''}`} aria-current={sq ? 'true' : undefined}>
              Shqip
            </Link>
            <a href="mailto:info@engjellrraklli.com" className="transition-colors hover:text-white">
              info@engjellrraklli.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
