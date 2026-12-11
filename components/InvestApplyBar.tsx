'use client';

import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { FIRST_BATCH_DEADLINE } from '@/lib/invest';

/**
 * Sticky apply bar for /invest.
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
export default function InvestApplyBar() {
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

  return (
    <div
      className={`sec-dark fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] shadow-[0_-8px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      aria-hidden={!visible}
    >
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <p className="text-sm text-[var(--text)]">
          <span className="hidden sm:inline">Angel investment, first batch. </span>
          Applications close <strong className="text-[var(--ink)]">{FIRST_BATCH_DEADLINE}</strong>
        </p>
        <a href="#apply" className="btn btn-primary shrink-0" tabIndex={visible ? 0 : -1}>
          Apply
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
