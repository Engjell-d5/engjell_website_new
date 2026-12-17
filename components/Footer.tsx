'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Monogram } from '@/components/brand/Logo';
import { isAlbanianPath } from '@/lib/translations';

// The pine base every page closes on (docs/redesign-2026-12), compact since
// Edition 08 (17 Dec 2026): the small ER and "Build what lasts." on the left,
// three groups of links on the right (Explore, Work together, For founders),
// then a bottom bar with the copyright, the social links, email and language.
// The ER sits in soft mint so it doesn't compete with the line (his call,
// 17 Dec). On the Albanian pages (/sq/...) the labels are Albanian, and links
// to pages that only exist in English carry a small "EN" (read out as "në
// anglisht"). "Build what lasts." stays in English in both languages.
type FooterLink = {
  href: string;
  label: string;
  external?: boolean;
  en?: boolean;
};
type Column = { title: string; links: FooterLink[] };

const ELSEWHERE: FooterLink[] = [
  {
    href: 'https://www.linkedin.com/in/engjell-rraklli-a8b20a68/',
    label: 'LinkedIn',
    external: true,
  },
  { href: 'https://x.com/RraklliEngjell', label: 'X', external: true },
  {
    href: 'https://www.youtube.com/@engjellrraklli',
    label: 'YouTube',
    external: true,
  },
  { href: 'mailto:info@engjellrraklli.com', label: 'Email', external: true },
];

const COLUMNS: Column[] = [
  {
    title: 'Explore',
    links: [
      { href: '/about', label: 'Story' },
      { href: '/ventures', label: 'Companies' },
      { href: '/journal', label: 'Notes' },
      { href: '/podcast', label: 'Podcast' },
    ],
  },
  {
    title: 'Work together',
    links: [
      { href: '/work', label: 'Work with me' },
      { href: '/invest', label: 'Investing' },
      { href: '/speaking', label: 'Speaking' },
      { href: '/press', label: 'Press kit' },
    ],
  },
  {
    title: 'For founders',
    links: [
      { href: '/building-in-albania', label: 'Building in Albania' },
      { href: '/playbook', label: 'Playbook' },
      { href: '/founder-questions', label: '23 questions for founders' },
    ],
  },
];

const COLUMNS_SQ: Column[] = [
  {
    title: 'Eksploro',
    links: [
      { href: '/sq#historia', label: 'Historia' },
      { href: '/ventures', label: 'Kompanitë', en: true },
      { href: '/sq#shkrime', label: 'Shkrime' },
      { href: '/podcast', label: 'Podcast', en: true },
    ],
  },
  {
    title: 'Puno me mua',
    links: [
      { href: '/work', label: 'Puno me mua', en: true },
      { href: '/sq/investim', label: 'Investime' },
      { href: '/speaking', label: 'Ftesa për të folur', en: true },
      { href: '/press', label: 'Materiale për media', en: true },
    ],
  },
  {
    title: 'Për themeluesit',
    links: [
      { href: '/building-in-albania', label: 'Udhëzuesi', en: true },
      { href: '/playbook', label: 'Playbook', en: true },
      {
        href: '/sq/pyetje-per-themeluesit',
        label: '23 pyetje për themeluesit',
      },
    ],
  },
];

const linkClass = 'text-[15px] text-[#BCD6CC] transition-colors hover:text-white';

function EnTag() {
  return (
    <span className="nav-lang" title="Faqja është në anglisht">
      <span aria-hidden="true">EN</span>
      <span className="sr-only"> (në anglisht)</span>
    </span>
  );
}

export default function Footer() {
  const sq = isAlbanianPath(usePathname() || '/');
  const columns = sq ? COLUMNS_SQ : COLUMNS;
  return (
    <footer className="sec-footer overflow-hidden">
      <div className="wrap flex flex-col gap-12 pb-10 pt-[clamp(56px,6vw,80px)] md:gap-14">
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <span className="text-[#9DC5B9]">
              <Monogram height={32} tone="current" />
            </span>
            <p className="text-[clamp(36px,4.4vw,64px)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">Build what lasts.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2.5">
                <p className="mb-1 text-[13px] font-medium text-white">{col.title}</p>
                {col.links.map((l) => (
                  <Link key={l.href + l.label} href={l.href} className={linkClass} hrefLang={l.en ? 'en' : undefined}>
                    {l.label}
                    {sq && l.en && <EnTag />}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-[rgba(252,251,249,0.18)] pt-6 text-[13px] text-[#9DC5B9] md:flex-row md:flex-wrap md:items-center md:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {sq ? 'Engjëll' : 'Engjell'} Rraklli · {sq ? 'Tiranë' : 'Tirana'}
          </span>
          <span className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-x-5">
            <span className="flex flex-wrap gap-x-5 gap-y-2">
              {ELSEWHERE.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="transition-colors hover:text-white"
                >
                  {l.label}
                  {l.href.startsWith('http') && <span aria-hidden="true"> ↗</span>}
                </a>
              ))}
            </span>
            <span aria-hidden="true" className="hidden md:inline">
              ·
            </span>
            <span className="flex gap-x-5">
              <Link href="/" hrefLang="en" className={`transition-colors hover:text-white ${sq ? '' : 'text-white'}`} aria-current={sq ? undefined : 'true'}>
                English
              </Link>
              <Link href="/sq" hrefLang="sq" className={`transition-colors hover:text-white ${sq ? 'text-white' : ''}`} aria-current={sq ? 'true' : undefined}>
                Shqip
              </Link>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
