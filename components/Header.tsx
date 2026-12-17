'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Monogram } from '@/components/brand/Logo';
import { isAlbanianPath, otherLanguagePath } from '@/lib/translations';

/**
 * EN · SQ, the current language plain and the other a link to this page's
 * translation (or the other language's front door). Text, not flags: flags
 * name countries, and Albanian is as much Kosovo's language as Albania's.
 */
function LanguageSwitch({ pathname, className = '' }: { pathname: string; className?: string }) {
  const sq = isAlbanianPath(pathname);
  const other = otherLanguagePath(pathname);
  const item = (code: 'EN' | 'SQ', current: boolean, name: string) =>
    current ? (
      <span aria-current="true" className="text-ink">
        {code}
      </span>
    ) : (
      <Link
        href={other}
        hrefLang={code.toLowerCase()}
        lang={code.toLowerCase()}
        aria-label={name}
        className="text-warm-muted transition-colors hover:text-signal"
      >
        {code}
      </Link>
    );
  return (
    <span className={`flex items-center gap-1.5 font-mono text-[12px] tracking-[0.08em] ${className}`}>
      {item('EN', !sq, 'English')}
      <span aria-hidden="true" className="text-warm-muted">
        ·
      </span>
      {item('SQ', sq, 'Shqip')}
    </span>
  );
}

// Three destinations and one action (docs/redesign-2026-12/pages/*.html).
// `match` keeps the right item lit on the pages that sit under it.
// `sq` is the label on the Albanian pages (/sq/...), where Story and Notes
// point to their sections on the Albanian home. Companies and Work with me
// have no Albanian page yet, so on the Albanian pages they carry a small
// "EN" so nobody lands in English unannounced (live-site review, 17 Dec 2026).
const NAV: { href: string; label: string; sq: string; sqHref?: string; match: string[] }[] = [
  { href: '/about', label: 'Story', sq: 'Historia', sqHref: '/sq#historia', match: ['/about'] },
  { href: '/ventures', label: 'Companies', sq: 'Kompanitë', match: ['/ventures'] },
  { href: '/journal', label: 'Notes', sq: 'Shkrime', sqHref: '/sq#shkrime', match: ['/journal', '/podcast', '/building-in-albania', '/playbook'] },
];

/** The "EN" after an Albanian menu label whose page is in English. */
function InEnglish({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="nav-lang" title="Faqja është në anglisht">
      <span aria-hidden="true">EN</span>
      <span className="sr-only"> (në anglisht)</span>
    </span>
  );
}
const WORK = { href: '/work', label: 'Work with me', sq: 'Puno me mua', match: ['/work', '/speaking', '/invest', '/contact'] };

export default function Header() {
  const pathname = usePathname() || '/';
  const sq = isAlbanianPath(pathname);
  const [open, setOpen] = useState(false);

  // Close the menu on navigation, and stop the page scrolling under it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (match: string[]) =>
    match.some((m) => (m === '/sq' ? pathname === '/sq' : pathname === m || pathname.startsWith(m + '/')));

  return (
    <>
      <header className="site-header">
        <div className="wrap flex min-h-[64px] items-center justify-between gap-6 lg:min-h-[72px]">
          {/* Swiss Modernist (17 Dec 2026): the red ER with the name in capitals beside it. In the Brand Reveal
              the ER opens alone and the name comes in beside it second, before the statement (data-er-rest
              keeps it hidden until then; components/site/BrandReveal.tsx). */}
          <Link
            href={sq ? '/sq' : '/'}
            className="flex min-h-[48px] items-center gap-3 text-ink"
            aria-label={sq ? 'Engjëll Rraklli, kreu' : 'Engjell Rraklli — Home'}
            data-er-mark
          >
            <Monogram height={24} tone="signal" />
            <span data-er-rest className="whitespace-nowrap text-[14px] font-bold uppercase leading-none tracking-[0.01em] sm:text-[15px]">
              {sq ? 'Engjëll Rraklli' : 'Engjell Rraklli'}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item, i) => (
              <Link
                key={item.href}
                href={(sq && 'sqHref' in item && item.sqHref) || item.href}
                className={`nav-link ${isActive(item.match) ? 'active' : ''}`}
                aria-current={isActive(item.match) ? 'page' : undefined}
                hrefLang={sq && !item.sqHref ? 'en' : undefined}
              >
                <span className="nav-n" aria-hidden="true">
                  0{i + 1}
                </span>
                {sq ? item.sq : item.label}
                <InEnglish show={sq && !item.sqHref} />
              </Link>
            ))}
            <Link
              href={WORK.href}
              aria-current={isActive(WORK.match) ? 'page' : undefined}
              className={`inline-flex min-h-[40px] items-center px-4 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-colors ${
                isActive(WORK.match) ? 'bg-signal' : 'bg-ink hover:bg-signal'
              }`}
            >
              {sq ? WORK.sq : WORK.label}
              <InEnglish show={sq} />
            </Link>
            <LanguageSwitch pathname={pathname} className="min-h-[44px]" />
          </nav>

          <button
            type="button"
            className="-mr-2 flex h-12 w-12 shrink-0 items-center justify-center text-ink transition-colors hover:text-signal lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={sq ? (open ? 'Mbyll menunë' : 'Hap menunë') : open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Rendered outside <header>, so it is never boxed in by the sticky bar. */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[65px] z-[110] overflow-y-auto bg-paper lg:hidden">
          <nav aria-label="Main" className="wrap flex flex-col py-6">
            {[{ href: '/', label: 'Home', sq: 'Kreu', sqHref: '/sq', match: ['/'] }, ...NAV, WORK].map((item, i) => {
              const active = item.href === '/' ? pathname === (sq ? '/sq' : '/') : isActive(item.match);
              const english = sq && !('sqHref' in item && item.sqHref);
              return (
                <Link
                  key={item.href}
                  href={(sq && 'sqHref' in item && item.sqHref) || item.href}
                  hrefLang={english ? 'en' : undefined}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-baseline gap-4 border-b border-ink py-4 text-[32px] font-bold leading-tight tracking-[-0.04em] ${
                    active ? 'text-signal' : 'text-ink'
                  }`}
                >
                  <span aria-hidden="true" className="font-mono text-[12px] font-medium tracking-[0.1em] text-signal">
                    0{i}
                  </span>
                  {sq ? item.sq : item.label}
                  <InEnglish show={english} />
                </Link>
              );
            })}
            <LanguageSwitch pathname={pathname} className="mt-8 min-h-[48px] text-[16px]" />
          </nav>
        </div>
      )}
    </>
  );
}
