'use client';

import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { deadlineFor, type InvestLocale } from '@/lib/invest';

/**
 * Sticky apply pill for /invest.
 *
 * The form sits at the bottom of a long page, after the filters, on purpose:
 * founders should read what is and is not a fit before applying. The cost was
 * that the form was easy to miss. This bar keeps the way in visible while
 * someone reads, without moving the form up.
 *
 * It appears once the hero (and its own Apply button) has scrolled away, and
 * disappears for good once the apply section is reached, so it never sits on
 * top of the form or the footer.
 */
const COPY = {
  en: { lead: 'Angel investment, first round. ', close: 'Applications close ', apply: 'Apply' },
  sq: { lead: 'Investim në fazë të hershme, raundi i parë. ', close: 'Aplikimet mbyllen më ', apply: 'Apliko' },
} as const;

export default function InvestApplyBar({ locale = 'en' }: { locale?: InvestLocale }) {
  const t = COPY[locale];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const apply = document.getElementById('apply');
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const beforeApply = apply ? apply.getBoundingClientRect().top > window.innerHeight * 0.85 : true;
      setVisible(pastHero && beforeApply);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // A small pill in the corner rather than a full-width bar (design audit,
  // 17 Dec 2026): a bar across the bottom covered the last lines of text
  // while reading. Light shadow, out of the reading column on wide screens.
  return (
    <div
      className={`fixed bottom-4 right-4 z-40 transition-[transform,opacity] duration-300 md:bottom-6 md:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      aria-hidden={!visible}
    >
      <a
        href="#apply"
        className="flex items-center gap-3 bg-ink py-2.5 pl-5 pr-2.5 font-mono text-[12px] uppercase tracking-[0.06em] text-white shadow-[0_6px_18px_rgba(17,17,17,0.2)] transition-colors hover:bg-[#27272A] md:text-[13px]"
        tabIndex={visible ? 0 : -1}
        aria-label={`${t.lead}${t.close}${deadlineFor(locale)}. ${t.apply}`}
      >
        <span className="hidden sm:inline">
          {t.close}
          <strong className="font-semibold">{deadlineFor(locale)}</strong>
        </span>
        <span className="flex items-center gap-1.5 bg-signal px-3.5 py-1.5 font-semibold text-white">
          {t.apply}
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
