'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/**
 * Scroll motion, switched on by data attributes so pages stay server-rendered
 * (Edition 05 character pass, 16 Dec 2026):
 *
 *   data-m="lines"   a headline rises into place line by line
 *   data-m="photo"   a photo uncovers from the bottom and settles
 *   data-m="words"   a statement lights up word by word as you read it
 *   data-count="500+"  a figure counts up to its value once
 *   data-drift="-6"  moves sideways by that % while its section scrolls past
 *
 * Only what is below the fold on load is hidden first, so nothing on screen
 * flickers. Reduced motion, or no JavaScript: everything as it is, still.
 *
 * Render it at the end of each page's main, not in the root layout: its effect
 * must run after the page itself has hydrated, or the text it splits and the
 * figures it counts no longer match the server HTML.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const fold = window.innerHeight * 0.9;
        const below = (el: Element) => el.getBoundingClientRect().top > fold;

        document.querySelectorAll<HTMLElement>('[data-m="lines"]').forEach((el) => {
          if (!below(el)) return;
          const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        document.querySelectorAll<HTMLElement>('[data-m="photo"]').forEach((el) => {
          const img = el.querySelector('img');
          if (below(el)) {
            const trigger = { trigger: el, start: 'top 86%', once: true };
            gsap.fromTo(
              el,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: trigger },
            );
          }
          // A slow drift inside the frame while it passes.
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -6, scale: 1.12 },
              { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
            );
          }
        });

        document.querySelectorAll<HTMLElement>('[data-m="words"]').forEach((el) => {
          const split = SplitText.create(el, { type: 'words' });
          gsap.fromTo(
            split.words,
            { opacity: 0.2 },
            { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true } },
          );
        });

        document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          if (!below(el)) return;
          const m = (el.dataset.count || '').match(/^([^\d]*)([\d.,]+)(.*)$/);
          if (!m) return;
          const sep = m[2].includes(',') ? ',' : m[2].includes('.') ? '.' : '';
          const target = parseInt(m[2].replace(/[.,]/g, ''), 10);
          const fmt = (v: number) =>
            m[1] + (sep ? Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(Math.round(v))) + m[3];
          const o = { v: 0 };
          el.textContent = fmt(0);
          gsap.to(o, {
            v: target,
            duration: 1.8,
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = fmt(o.v);
            },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        document.querySelectorAll<HTMLElement>('[data-drift]').forEach((el) => {
          const d = parseFloat(el.dataset.drift || '0');
          const section = el.closest('section') || el;
          const first = section.getBoundingClientRect().top < 1;
          gsap.to(el, {
            xPercent: d,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: first ? 'top top' : 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      });
      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) document.fonts.ready.then(run);
    else run();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
