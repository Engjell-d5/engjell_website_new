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
        className="text-warm-muted transition-colors hover:text-forest"
      >
        {code}
      </Link>
    );
  return (
    <span className={`flex items-center gap-1.5 text-[13px] ${className}`}>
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
  const [scrolled, setScrolled] = useState(false);

  // Close the menu on navigation, and stop the page scrolling under it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  // A hairline under the bar only once the page has scrolled under it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (match: string[]) =>
    match.some((m) => (m === '/sq' ? pathname === '/sq' : pathname === m || pathname.startsWith(m + '/')));

  return (
    <>
      <header className={`site-header ${pathname === '/' || pathname === '/sq' ? 'is-home' : ''} ${scrolled || open ? 'is-scrolled' : ''}`}>
        <div className="wrap flex min-h-[72px] items-center justify-between gap-6 md:min-h-[88px]">
          <Link
            href={sq ? '/sq' : '/'}
            className="flex min-h-[48px] items-center text-ink"
            aria-label={sq ? 'Engjëll Rraklli, kreu' : 'Engjell Rraklli — Home'}
            data-er-mark
          >
            {/* The ER alone; the name lives in the page titles and footer copy. */}
            <Monogram height={32} tone="forest" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={(sq && 'sqHref' in item && item.sqHref) || item.href}
                className={`nav-link ${isActive(item.match) ? 'active' : ''}`}
                aria-current={isActive(item.match) ? 'page' : undefined}
                hrefLang={sq && !item.sqHref ? 'en' : undefined}
              >
                {sq ? item.sq : item.label}
                <InEnglish show={sq && !item.sqHref} />
              </Link>
            ))}
            <Link
              href={WORK.href}
              aria-current={isActive(WORK.match) ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center rounded-full border border-ink px-5 text-[15px] transition-colors ${
                isActive(WORK.match) ? 'bg-ink text-paper' : 'text-ink hover:bg-ink hover:text-paper'
              }`}
            >
              {sq ? WORK.sq : WORK.label}
              <InEnglish show={sq} />
            </Link>
            <LanguageSwitch pathname={pathname} className="min-h-[44px]" />
          </nav>

          <button
            type="button"
            className="-mr-2 flex h-12 w-12 shrink-0 items-center justify-center text-ink transition-colors hover:text-forest lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={sq ? (open ? 'Mbyll menunë' : 'Hap menunë') : open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter makes it the containing
          block for fixed descendants, which collapsed this panel to 1px tall. */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[73px] z-[110] overflow-y-auto bg-paper lg:hidden">
          <nav aria-label="Main" className="wrap flex flex-col py-6">
            {[{ href: '/', label: 'Home', sq: 'Kreu', sqHref: '/sq', match: ['/'] }, ...NAV, WORK].map((item) => {
              const active = item.href === '/' ? pathname === (sq ? '/sq' : '/') : isActive(item.match);
              const english = sq && !('sqHref' in item && item.sqHref);
              return (
                <Link
                  key={item.href}
                  href={(sq && 'sqHref' in item && item.sqHref) || item.href}
                  hrefLang={english ? 'en' : undefined}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b border-stone py-4 text-[30px] font-medium leading-tight tracking-[-0.02em] ${
                    active ? 'text-forest' : 'text-ink'
                  }`}
                >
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
