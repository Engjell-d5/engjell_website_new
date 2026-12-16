'use client';

import { useEffect, useRef } from 'react';

/*
 * Brand Reveal, Home only (brand book Edition 04, p29: "The brand becomes
 * the website").
 *
 * The inline script in app/layout.tsx adds `er-reveal` to <html> on the
 * first visit to Home in a session, when JavaScript runs and reduced motion
 * is not asked for. Under that class globals.css shows a pine overlay and
 * hides the header items, the H1 and the Scroll link, so the server HTML is
 * always the finished homepage and nothing hides without the class.
 *
 * This animates the real header ER and the real H1. The ER appears alone,
 * centred on the pine; then it lifts to make room and the statement comes in
 * under it on one line, with the tangerine rule, while the ER dims to 40%
 * so the statement leads; then both travel back to
 * where the page put them (the first reveal, 2e38ab0, with the logo first,
 * at Engjell's request, 16 Dec 2026). Uniform scale only, so type
 * is never stretched. Any click, tap, key, wheel or scroll, or the Skip
 * button, jumps to the end. At the end every inline style is cleared and
 * `er-reveal-seen` is stored, so internal navigation never replays it.
 */

const PINE = '#075143';
const PAPER = '#FCFBF9';
const SEEN = 'er-reveal-seen';

type Win = Window & { __erRevealT?: number };

export default function BrandReveal() {
  const overlay = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('er-reveal')) return;

    let done = false;
    let cleanup = () => {};

    const finish = () => {
      if (done) return;
      done = true;
      root.classList.remove('er-reveal');
      root.classList.add('er-revealed');
      try {
        sessionStorage.setItem(SEEN, '1');
      } catch {}
      cleanup();
    };

    // Reloaded part-way down the page: nothing to reveal.
    if (window.scrollY > 4) {
      finish();
      return;
    }

    let cancelled = false;
    const fontsReady = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 1500)),
    ]);

    Promise.all([import('gsap'), fontsReady]).then(([{ gsap }]) => {
      if (cancelled || done) return;
      const w = window as Win;
      if (w.__erRevealT) clearTimeout(w.__erRevealT);

      const markLink = document.querySelector<HTMLElement>('[data-er-mark]');
      const mark = markLink?.querySelector<SVGSVGElement>('svg');
      // The ER is drawn as two paths (E and R, components/brand/Logo.tsx).
      const paths = Array.from(mark?.querySelectorAll<SVGPathElement>('path') ?? []);
      const h1 = document.getElementById('hero-title');
      const lines = Array.from(h1?.querySelectorAll<HTMLElement>('[data-er-line]') ?? []);
      const nav = Array.from(
        document.querySelectorAll<HTMLElement>('.site-header .wrap > :not([data-er-mark])')
      );
      const skipBtn = document.querySelector<HTMLElement>('.er-skip');
      const rest = Array.from(document.querySelectorAll<HTMLElement>('[data-er-rest]'));
      if (!mark || !paths.length || !h1 || lines.length !== 2 || !overlay.current || !rule.current || !skipBtn) {
        finish();
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Final positions, as the page lays them out.
      const m = mark.getBoundingClientRect();
      const r = lines.map((l) => l.getBoundingClientRect());

      // The statement on one line at the H1's own size, measured off-screen.
      const probe = document.createElement('span');
      const cs = getComputedStyle(h1);
      Object.assign(probe.style, {
        position: 'absolute',
        visibility: 'hidden',
        whiteSpace: 'nowrap',
        font: cs.font,
        letterSpacing: cs.letterSpacing,
        left: '-9999px',
        top: '0',
      });
      probe.textContent = `${lines[0].textContent?.trim()} ${lines[1].textContent?.trim()}`;
      document.body.appendChild(probe);
      const oneLine = probe.getBoundingClientRect().width;
      probe.remove();

      // Opening composition: ER above, the statement, the tangerine rule.
      const s = Math.min((vw * (vw < 768 ? 0.84 : 0.62)) / oneLine, 1);
      const sMark = (vw < 768 ? 64 : 88) / m.height;
      const markH = m.height * sMark;
      const lineH = r[0].height * s;
      const gapA = vw < 768 ? 28 : 40;
      const gapB = vw < 768 ? 22 : 30;
      const total = markH + gapA + lineH + gapB + 3;
      const top = Math.max(16, (vh - total) / 2);
      const textTop = top + markH + gapA;
      const left = (vw - oneLine * s) / 2;

      const markFrom = { x: (vw - m.width * sMark) / 2 - m.left, y: top - m.top, scale: sMark };
      // Before the statement comes in, the ER stands alone in the middle.
      const markSoloY = (vh - markH) / 2 - m.top;
      const lineFrom = [
        { x: left - r[0].left, y: textTop - r[0].top, scale: s },
        { x: left + (oneLine - r[1].width) * s - r[1].left, y: textTop - r[1].top, scale: s },
      ];
      Object.assign(rule.current.style, { left: `${(vw - 48) / 2}px`, top: `${textTop + lineH + gapB}px` });

      const end = 3.6;
      const tl = gsap.timeline({ paused: true, onComplete: finish });
      gsap.set(mark, { ...markFrom, y: markSoloY + 10, transformOrigin: '0 0', opacity: 0 });
      gsap.set(paths, { fill: PAPER });
      gsap.set(lines, { transformOrigin: '0 0' });
      gsap.set(lines[0], { ...lineFrom[0], y: lineFrom[0].y + 16 });
      gsap.set(lines[1], { ...lineFrom[1], y: lineFrom[1].y + 16 });
      gsap.set(h1, { color: PAPER, opacity: 0 });
      gsap.set(nav, { opacity: 0 });
      gsap.set(rest, { opacity: 0, y: 12 });
      gsap.set(rule.current, { opacity: 0 });

      // 1. The ER alone, centred.
      tl.to(mark, { opacity: 1, y: markSoloY, duration: 0.45, ease: 'power2.out' }, 0)
        // 2. The ER lifts to make room; the statement and the rule come in under it.
        .to(mark, { y: markFrom.y, duration: 0.45, ease: 'power2.inOut' }, 0.7)
        // The statement waits until the ER has nearly arrived, so they never overlap.
        // As it comes in the ER dims, so the statement is the thing to read.
        .to(h1, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 1.1)
        .to(mark, { opacity: 0.4, duration: 0.45, ease: 'power2.out' }, 1.1)
        .to(lines[0], { y: lineFrom[0].y, duration: 0.45, ease: 'power2.out' }, 1.1)
        .to(lines[1], { y: lineFrom[1].y, duration: 0.45, ease: 'power2.out' }, 1.1)
        .to(rule.current, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 1.1)
        // The rule leaves before anything moves, so it never meets the mark.
        .to(rule.current, { opacity: 0, duration: 0.2, ease: 'power1.in' }, 1.8)
        // 3. Both go to their places.
        .to(mark, { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'power3.inOut' }, 2.0)
        // Back to full strength on the way to the header.
        .to(mark, { opacity: 1, duration: 0.5, ease: 'power1.inOut' }, 2.0)
        .to(lines[0], { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'power3.inOut' }, 2.0)
        // The second line drops first and slides after, so it passes under
        // the first instead of through it.
        .to(lines[1], { scale: 1, duration: 1.0, ease: 'power3.inOut' }, 2.0)
        .to(lines[1], { y: 0, duration: 0.85, ease: 'power3.inOut' }, 2.0)
        .to(lines[1], { x: 0, duration: 0.85, ease: 'power3.inOut' }, 2.15)
        .to(overlay.current, { backgroundColor: PAPER, duration: 0.8, ease: 'power1.inOut' }, 2.1)
        // Both turn pine quickly as the ground passes the middle, so the two
        // colours never meet at the same tone for long.
        .to(paths, { fill: PINE, duration: 0.25, ease: 'power1.inOut' }, 2.4)
        .to(h1, { color: PINE, duration: 0.25, ease: 'power1.inOut' }, 2.4)
        // The ground is warm white now: lift it so the page shows through.
        .set(overlay.current, { visibility: 'hidden' }, 2.9)
        .to(skipBtn, { opacity: 0, duration: 0.4, ease: 'power1.in' }, 2.1)
        .to(nav, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 2.7)
        .to(rest, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 2.9)
        .set({}, {}, end);

      const targets = [mark, ...paths, h1, ...lines, ...nav, ...rest, overlay.current, rule.current, skipBtn];
      const jump = () => tl.progress(1);
      const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];

      cleanup = () => {
        events.forEach((e) => window.removeEventListener(e, jump));
        tl.kill();
        gsap.set(targets, { clearProps: 'all' });
        // GSAP leaves a transform-origin on the SVG paths; the page never had one.
        paths.forEach((p) => p.removeAttribute('style'));
      };
      events.forEach((e) => window.addEventListener(e, jump, { passive: true }));
      tl.play();
    });

    return () => {
      cancelled = true;
      if (!done) finish();
    };
  }, []);

  // The Skip button sits outside the aria-hidden overlay so it can take
  // focus. A press on it is a pointerdown or a key, which already jumps.
  return (
    <>
      <div ref={overlay} className="er-overlay" aria-hidden="true">
        <span ref={rule} className="er-overlay-rule" />
      </div>
      <button type="button" className="er-skip">
        Skip
      </button>
    </>
  );
}
