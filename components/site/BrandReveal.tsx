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
 * This animates the real header ER and the real H1. The opening is E and R
 * apart on pine with the statement between them; the statement steps down,
 * the letters meet in the ER, and both travel to where the page put them.
 * Uniform scale only, so type is never stretched. Any click, tap, key, wheel or scroll, or the Skip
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
      const letterE = mark?.querySelector<SVGPathElement>('.er-e');
      const letterR = mark?.querySelector<SVGPathElement>('.er-r');
      const h1 = document.getElementById('hero-title');
      const lines = Array.from(h1?.querySelectorAll<HTMLElement>('[data-er-line]') ?? []);
      const nav = Array.from(
        document.querySelectorAll<HTMLElement>('.site-header .wrap > :not([data-er-mark])')
      );
      const skipBtn = document.querySelector<HTMLElement>('.er-skip');
      const rest = Array.from(document.querySelectorAll<HTMLElement>('[data-er-rest]'));
      if (
        !mark ||
        !letterE ||
        !letterR ||
        !h1 ||
        lines.length !== 2 ||
        !overlay.current ||
        !rule.current ||
        !skipBtn
      ) {
        finish();
        return;
      }
      const letters = [letterE, letterR];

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

      // Where the capitals sit inside a line box (unscaled px), so the E and
      // R can be sized and centred on the capitals of the statement.
      const fs = parseFloat(cs.fontSize);
      const lh0 = r[0].height;
      let capH0 = 0.72 * fs;
      let capTop0 = (lh0 - capH0) / 2;
      const ctx = document.createElement('canvas').getContext('2d');
      if (ctx) {
        ctx.font = cs.font;
        const mt = ctx.measureText('B');
        if (mt.fontBoundingBoxAscent && mt.actualBoundingBoxAscent) {
          const base =
            (lh0 - (mt.fontBoundingBoxAscent + mt.fontBoundingBoxDescent)) / 2 + mt.fontBoundingBoxAscent;
          capH0 = mt.actualBoundingBoxAscent;
          capTop0 = base - capH0;
        }
      }

      // Opening composition: E [statement] R. The letters stand 1.3 times the
      // capital height; each gap is one E wide (47 of the mark's 100 units of
      // height). E plus R are 104 units wide, so the row is the statement plus
      // 198 units.
      const LETTER = 1.3;
      const rowUnits = (198 * LETTER * capH0) / 100;
      const fit = vw * (vw < 768 ? 0.88 : 0.8);
      let s = Math.min(fit / (oneLine + rowUnits), 1);
      // On a narrow phone one line would make the statement too small: keep
      // the H1's own two lines, centred, with the E and R beside the block.
      const twoLines = fs * s < 28;
      const blockW0 = twoLines ? Math.max(r[0].width, r[1].width) : oneLine;
      if (twoLines) s = Math.min(fit / (blockW0 + rowUnits), 1);

      const markH = LETTER * capH0 * s;
      const u = markH / 100; // px per unit of the mark's viewBox
      const sMark = markH / m.height;
      const W = blockW0 * s;
      const lineH = lh0 * s;
      const cx = vw / 2;
      const blockH = twoLines ? lineH * 2 : lineH;
      const blockTop = (vh - blockH) / 2;
      // Middle of the capitals: first cap top to last baseline.
      const capMid = blockTop + (capTop0 * s + (blockH - lineH) + (capTop0 + capH0) * s) / 2;
      const markTop = capMid - markH / 2;

      const markFrom = { x: cx - 56.5 * u - m.left, y: markTop - m.top, scale: sMark };
      // The letters part to either side of the statement (viewBox units).
      const gap = 47 * u;
      const apartE = -(W / 2 + gap) / u + 9.5;
      const apartR = (W / 2 + gap) / u + 0.5;
      const lineFrom = twoLines
        ? r.map((ri, i) => ({ x: cx - (ri.width * s) / 2 - ri.left, y: blockTop + i * lineH - ri.top, scale: s }))
        : [
            { x: cx - W / 2 - r[0].left, y: blockTop - r[0].top, scale: s },
            { x: cx - W / 2 + (oneLine - r[1].width) * s - r[1].left, y: blockTop - r[1].top, scale: s },
          ];
      // The statement steps down out of the row, clear of the closed mark.
      const capTopNow = blockTop + capTop0 * s;
      const drop = Math.max(1.2 * lineH, markTop + markH - capTopNow + 0.3 * lineH);
      // A 2% settle on the closed mark, about its centre.
      const grow = 0.02;
      const settle = {
        x: markFrom.x - (grow * 113 * u) / 2,
        y: markFrom.y - (grow * markH) / 2,
        scale: sMark * (1 + grow),
      };

      const end = 2.8;
      const tl = gsap.timeline({ paused: true, onComplete: finish });
      gsap.set(mark, { ...markFrom, transformOrigin: '0 0', opacity: 0, overflow: 'visible' });
      gsap.set(letters, { fill: PAPER });
      gsap.set(letterE, { x: apartE - 8 });
      gsap.set(letterR, { x: apartR + 8 });
      gsap.set(lines, { transformOrigin: '0 0' });
      lines.forEach((l, i) => gsap.set(l, { ...lineFrom[i], y: lineFrom[i].y + 12 }));
      gsap.set(h1, { color: PAPER, opacity: 0 });
      gsap.set(nav, { opacity: 0 });
      gsap.set(rest, { opacity: 0, y: 12 });
      gsap.set(rule.current, { opacity: 0 });

      tl
        // 1. E and R apart, the statement between them.
        .to(mark, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
        .to(letterE, { x: apartE, duration: 0.4, ease: 'power2.out' }, 0)
        .to(letterR, { x: apartR, duration: 0.4, ease: 'power2.out' }, 0)
        .to(h1, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.05)
        .to(lines[0], { y: lineFrom[0].y, duration: 0.35, ease: 'power2.out' }, 0.05)
        .to(lines[1], { y: lineFrom[1].y, duration: 0.35, ease: 'power2.out' }, 0.05)
        // 2. The statement steps down first; the letters then meet in the ER.
        .to(lines[0], { y: lineFrom[0].y + drop, duration: 0.65, ease: 'power2.inOut' }, 1.1)
        .to(lines[1], { y: lineFrom[1].y + drop, duration: 0.65, ease: 'power2.inOut' }, 1.1)
        .to(letters, { x: 0, duration: 0.57, ease: 'power3.inOut' }, 1.18)
        // 3. A short settle on the finished mark.
        .to(mark, { ...settle, duration: 0.1, ease: 'power1.out' }, 1.75)
        .to(mark, { x: markFrom.x, y: markFrom.y, scale: sMark, duration: 0.1, ease: 'power1.in' }, 1.85)
        // 4. The ER goes to the header, the statement becomes the headline.
        .to(mark, { x: 0, y: 0, scale: 1, duration: 0.85, ease: 'power3.inOut' }, 1.95)
        .to(lines[0], { x: 0, y: 0, scale: 1, duration: 0.85, ease: 'power3.inOut' }, 1.95)
        .to(lines[1], { scale: 1, duration: 0.85, ease: 'power3.inOut' }, 1.95);
      if (twoLines) {
        tl.to(lines[1], { x: 0, y: 0, duration: 0.85, ease: 'power3.inOut' }, 1.95);
      } else {
        // The second line drops first and slides after, so it passes under
        // the first instead of through it.
        tl.to(lines[1], { y: 0, duration: 0.72, ease: 'power3.inOut' }, 1.95).to(
          lines[1],
          { x: 0, duration: 0.72, ease: 'power3.inOut' },
          2.08
        );
      }
      tl.to(overlay.current, { backgroundColor: PAPER, duration: 0.6, ease: 'power1.inOut' }, 1.95)
        // Both turn pine quickly as the ground passes the middle, so the two
        // colours never meet at the same tone for long.
        .to(letters, { fill: PINE, duration: 0.2, ease: 'power1.inOut' }, 2.15)
        .to(h1, { color: PINE, duration: 0.2, ease: 'power1.inOut' }, 2.15)
        // The ground is warm white now: lift it so the page shows through.
        .set(overlay.current, { visibility: 'hidden' }, 2.55)
        .to(skipBtn, { opacity: 0, duration: 0.3, ease: 'power1.in' }, 1.95)
        .to(nav, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 2.3)
        .to(rest, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 2.4)
        .set({}, {}, end);

      const targets = [mark, h1, ...lines, ...nav, ...rest, overlay.current, rule.current, skipBtn];
      const jump = () => tl.progress(1);
      const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];

      cleanup = () => {
        events.forEach((e) => window.removeEventListener(e, jump));
        tl.kill();
        gsap.set(targets, { clearProps: 'all' });
        // The letters carry SVG transforms and fills from GSAP; the page never had them.
        letters.forEach((l) => {
          l.removeAttribute('style');
          l.removeAttribute('transform');
          l.removeAttribute('data-svg-origin');
        });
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
