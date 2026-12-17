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
 * Everything is visible by default (design audit, 17 Dec 2026). Nothing is
 * hidden on load: a headline or photo is only set up for its move at the
 * moment its top reaches the bottom of the screen, and the split lines and
 * clip are removed as soon as the move ends, so wrapping follows the
 * viewport again. Anything reached by a jump (an anchor link, a fast scroll)
 * is simply shown. Reduced motion, or no JavaScript: no motion at all.
 * Forms, article text and navigation never move.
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

    // Only animate what arrives from below in the lower part of the screen;
    // a jump that lands past it shows it as it is.
    const arriving = (el: Element) => {
      const top = el.getBoundingClientRect().top;
      return top > window.innerHeight * 0.55;
    };

    const run = () => {
      if (cancelled) return;
      ctx = gsap.context((self) => {
        self.add('lines', (el: HTMLElement) => {
          const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
          gsap.from(split.lines, {
            yPercent: 100,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.06,
            onComplete: () => split.revert(),
          });
        });
        self.add('photo', (el: HTMLElement) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, ease: 'power3.inOut', clearProps: 'clipPath' },
          );
        });

        const fold = window.innerHeight * 0.9;
        const setUp = (selector: string, kind: 'lines' | 'photo') => {
          document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
            if (el.getBoundingClientRect().top < fold) return; // on screen at load: leave it
            ScrollTrigger.create({
              trigger: el,
              start: 'top bottom',
              once: true,
              onEnter: () => {
                if (arriving(el)) (self as unknown as Record<string, (e: HTMLElement) => void>)[kind](el);
              },
            });
          });
        };
        // Headlines only: running text and statements are never split.
        setUp('h2[data-m="lines"]', 'lines');
        setUp('[data-m="photo"]', 'photo');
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
