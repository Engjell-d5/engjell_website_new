'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/**
 * Scroll motion, kept to key points so the page stays easy to read
 * (Edition 05 character pass, calmed on 16 Dec 2026 at Engjell's request):
 *
 *   data-m="lines"   a section headline rises into place, once
 *   data-m="photo"   a photo uncovers from the bottom, once
 *
 * Nothing moves while you read: no counting figures, no word-by-word text,
 * no drifting or parallax. Figures, statements and paragraphs are simply
 * there. Only what is below the fold on load animates, so nothing on screen
 * flickers. Reduced motion, or no JavaScript: everything as it is, still.
 *
 * Render it at the end of each page's main, not in the root layout: its effect
 * must run after the page itself has hydrated, or the text it splits no longer
 * matches the server HTML.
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

        // Headlines only: running text and statements are never split.
        document.querySelectorAll<HTMLElement>('h2[data-m="lines"]').forEach((el) => {
          if (!below(el)) return;
          const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
          gsap.from(split.lines, {
            yPercent: 100,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        document.querySelectorAll<HTMLElement>('[data-m="photo"]').forEach((el) => {
          if (!below(el)) return;
          gsap.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.0,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: el, start: 'top 86%', once: true },
            },
          );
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
