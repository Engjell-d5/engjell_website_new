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
 * This animates the real header lockup (the ER and the name) and the real H1,
 * in three beats (his call, 17 Dec 2026): the ER alone, centred; then the name
 * comes in beside it, the pair centred as the header sets them, only larger;
 * then the lockup lifts to make room and the statement comes in under it, with
 * the signal rule. The ER builds itself piece
 * by piece first, the same way the footer mark does (components/site/
 * BuildMark.tsx): the E's stem rises, its three arms slide in, the R swings in
 * last (at Engjell's request, 16 Dec 2026). That build is drawn on a copy of
 * the mark inside the overlay, which hands over to the real header ER. The ER
 * is signal red from its first frame and stays at full strength (his call,
 * 17 Dec 2026: the red belongs to the mark, never to the statement); then both travel back to
 * where the page put them (the first reveal, 2e38ab0, with the logo first,
 * at Engjell's request, 16 Dec 2026). Uniform scale only, so type
 * is never stretched. Any click, tap, key, wheel or scroll, or the Skip
 * button, jumps to the end. At the end every inline style is cleared and
 * `er-reveal-seen` is stored, so internal navigation never replays it.
 */

// Swiss Modernist (17 Dec 2026): the reveal opens on ink black with the ER in
// signal red and the statement in white; as the ground turns white the
// statement turns ink. The ER is red throughout, as it is in the header.
const SIGNAL = '#D12C20';
const INK = '#111111';
const PAPER = '#FFFFFF';
const SEEN = 'er-reveal-seen';

// The ER 01 geometry (components/brand/Logo.tsx), with the E cut into the four
// blocks it is drawn from, as in the footer mark. Offsets are in viewBox units.
const E_BLOCKS = [
  { x: 0, y: 0, w: 22, h: 100, fx: 0, fy: 60 },
  { x: 22, y: 0, w: 25, h: 20, fx: -40, fy: 0 },
  { x: 22, y: 40, w: 25, h: 20, fx: -40, fy: 0 },
  { x: 22, y: 80, w: 37, h: 20, fx: -40, fy: 0 },
];
const R_PATH =
  'M56 0H71C91 0 104 11 104 30Q104 46 90 53Q99 57 103 70L113 100H89L80 72Q76 60 65 60H56V40H70C86 40 86 20 70 20H56Z';

type Win = Window & { __erRevealT?: number };

export default function BrandReveal() {
  const overlay = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLSpanElement>(null);
  const build = useRef<SVGSVGElement>(null);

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
    // Everything below is measured, so it must be measured in the headline's
    // own font. Wait for that face itself (not just document.fonts.ready,
    // which can settle before a slow phone has it), for up to 3 s. If it
    // isn't there by then, skip the reveal: measuring a fallback font and
    // then swapping is what pushed "lasts." into "what" (17 Dec 2026).
    const h1Style = (() => {
      const el = document.getElementById('hero-title');
      return el ? getComputedStyle(el) : null;
    })();
    const family = h1Style?.fontFamily.split(',')[0].trim();
    const face = h1Style && family ? `${h1Style.fontWeight} ${h1Style.fontSize} ${family}` : '';
    const fontReady: Promise<boolean> =
      document.fonts && face
        ? Promise.race([
            document.fonts
              .load(face, 'Build what lasts.')
              .then(() => document.fonts.check(face, 'Build what lasts.'))
              .catch(() => false),
            new Promise<boolean>((r) => setTimeout(() => r(false), 3000)),
          ])
        : Promise.resolve(true);

    Promise.all([import('gsap'), fontReady]).then(([{ gsap }, fontOk]) => {
      if (cancelled || done) return;
      const w = window as Win;
      if (w.__erRevealT) clearTimeout(w.__erRevealT);
      // No font yet, or the 4 s failsafe in app/layout.tsx already showed the page.
      if (!fontOk || !root.classList.contains('er-reveal')) {
        finish();
        return;
      }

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
      // The name beside the ER in the header: the second beat.
      const name = markLink?.querySelector<HTMLElement>('[data-er-rest]');
      const rest = Array.from(document.querySelectorAll<HTMLElement>('[data-er-rest]')).filter((el) => el !== name);
      if (!markLink || !mark || !name || !paths.length || !h1 || lines.length !== 2 || !overlay.current || !rule.current || !build.current || !skipBtn) {
        finish();
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Final positions, as the page lays them out.
      const L = markLink.getBoundingClientRect();
      const m = mark.getBoundingClientRect();
      const n = name.getBoundingClientRect();
      const r = lines.map((l) => l.getBoundingClientRect());

      // The statement on one line at the H1's own size, measured off-screen.
      // Everything that shapes the text is copied, text-transform above all:
      // the Swiss headline is set in capitals by CSS, and measuring it in
      // lower case made the line ~20% too short, so "LASTS." opened on top
      // of "WHAT" (17 Dec 2026).
      const probe = document.createElement('span');
      const cs = getComputedStyle(h1);
      Object.assign(probe.style, {
        position: 'absolute',
        visibility: 'hidden',
        whiteSpace: 'nowrap',
        font: cs.font,
        letterSpacing: cs.letterSpacing,
        wordSpacing: cs.wordSpacing,
        textTransform: cs.textTransform,
        fontKerning: cs.fontKerning,
        fontFeatureSettings: cs.fontFeatureSettings,
        fontVariationSettings: cs.fontVariationSettings,
        left: '-9999px',
        top: '0',
      });
      probe.textContent = `${lines[0].textContent?.trim()} ${lines[1].textContent?.trim()}`;
      document.body.appendChild(probe);
      const oneLine = probe.getBoundingClientRect().width;
      probe.remove();

      // Opening composition: the lockup above, the statement, the signal rule.
      // On phones the statement opens on its own two lines, exactly as the
      // page sets it, only smaller: there is no room for one line there
      // (Engjell's S24, 17 Dec 2026), and the two lines then grow into place
      // as one block, so they cannot touch. Wider screens open on one line.
      const stacked = vw < 768;
      const blockW = stacked ? Math.max(r[0].width, r[1].width) : oneLine;
      const s = Math.min((vw * (stacked ? 0.72 : 0.62)) / blockW, 1);
      // The ER and the name scale as one, so the pair stays exactly as the
      // header sets it: the ER 88 px tall (64 on phones), or smaller when the
      // whole lockup would not fit across the screen.
      const k = Math.min((stacked ? 64 : 88) / m.height, (vw * (stacked ? 0.84 : 0.62)) / (n.right - m.left));
      const markH = m.height * k;
      const lineH = r[0].height * s;
      const blockH = stacked ? (r[1].bottom - r[0].top) * s : lineH;
      const gapA = stacked ? 28 : 40;
      const gapB = stacked ? 22 : 30;
      const total = markH + gapA + blockH + gapB + 3;
      const top = Math.max(16, (vh - total) / 2);
      const textTop = top + markH + gapA;
      const left = (vw - blockW * s) / 2;

      // How far to move the header link (scaled by k from its top left) so
      // that a point of it, as the page lays it out, lands at (cx, cy).
      const at = (px: number, py: number, cx: number, cy: number) => ({
        x: cx - L.left - k * (px - L.left),
        y: cy - L.top - k * (py - L.top),
        scale: k,
      });
      const markMidY = m.top + m.height / 2;
      // First the ER stands alone in the middle; then the ER and the name are
      // centred together; then the pair lifts so its top sits at `top`.
      const erSolo = at(m.left + m.width / 2, markMidY, vw / 2, vh / 2);
      const lockSolo = at((m.left + n.right) / 2, markMidY, vw / 2, vh / 2);
      const lockUpY = at(0, m.top, 0, top).y;
      const lineFrom = stacked
        ? [
            { x: left - r[0].left, y: textTop - r[0].top, scale: s },
            { x: left - r[1].left, y: textTop + (r[1].top - r[0].top) * s - r[1].top, scale: s },
          ]
        : [
            { x: left - r[0].left, y: textTop - r[0].top, scale: s },
            { x: left + (oneLine - r[1].width) * s - r[1].left, y: textTop - r[1].top, scale: s },
          ];
      // The build copy sits exactly where the ER stands alone.
      Object.assign(build.current.style, {
        left: `${(vw - m.width * k) / 2}px`,
        top: `${(vh - markH) / 2}px`,
        width: `${m.width * k}px`,
        height: `${markH}px`,
      });
      const parts = Array.from(build.current.querySelectorAll<SVGElement>('[data-part]'));
      // Under the start of the stacked lines; centred under the single line.
      Object.assign(rule.current.style, { left: `${stacked ? left + 2 : (vw - 48) / 2}px`, top: `${textTop + blockH + gapB}px` });

      // On one line, where the second line steps down to before the lines
      // travel: its top just under the first line's bottom.
      const clearY = lineFrom[1].y + lineH + Math.round(lineH * 0.12);
      // When the lines start for their places: after that step, or at once when stacked.
      const tLines = stacked ? 2 : 2.3;

      // Everything after the build and the name moves later by this much.
      const d = 1.3;
      const end = 3.7 + d;
      const tl = gsap.timeline({ paused: true, onComplete: finish });
      gsap.set(markLink, { ...erSolo, transformOrigin: '0 0' });
      gsap.set(mark, { opacity: 0 });
      // White on the black ground; it turns ink with the statement.
      gsap.set(name, { opacity: 0, x: -6, color: PAPER });
      gsap.set(parts, { opacity: 0 });
      // Placed and its pieces hidden: now it may show.
      gsap.set(build.current, { visibility: 'visible' });
      gsap.set(paths, { fill: SIGNAL });
      gsap.set(lines, { transformOrigin: '0 0' });
      gsap.set(lines[0], { ...lineFrom[0], y: lineFrom[0].y + 16 });
      gsap.set(lines[1], { ...lineFrom[1], y: lineFrom[1].y + 16 });
      gsap.set(h1, { color: PAPER, opacity: 0 });
      gsap.set(nav, { opacity: 0 });
      gsap.set(rest, { opacity: 0, y: 12 });
      gsap.set(rule.current, { opacity: 0 });

      // 1. The ER builds itself, centred: stem, three arms, then the R
      // (about a second, a little quicker than the footer), then the real header ER takes over from the copy.
      parts.forEach((p, i) => {
        tl.fromTo(
          p,
          { x: Number(p.dataset.fx), y: Number(p.dataset.fy), opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
          0.1 + i * 0.12,
        );
      });
      // Hand over once the R has fully landed (it ends at 0.1 + 4 x 0.12 + 0.45 = 1.03 s), so nothing snaps.
      tl.set(mark, { opacity: 1 }, 1.05).set(build.current, { opacity: 0 }, 1.05)
        // 2. The ER steps left and the name comes in beside it: the header
        // lockup, large, centred. The name waits until the ER is most of the
        // way over: on phones it starts past the edge of the screen. Then the
        // pair holds a moment so the name can be read.
        .to(markLink, { x: lockSolo.x, duration: 0.45, ease: 'power2.inOut' }, 1.1)
        .to(name, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 1.35)
        // 3. The lockup lifts a little, making room; then the statement and
        // the rule come in under it. The ER stays at full strength: a dimmed
        // red turns muddy on black.
        .to(markLink, { y: lockUpY, duration: 0.5, ease: 'power2.inOut' }, 0.7 + d)
        // The statement waits until the lockup has nearly arrived, so they never overlap.
        .to(h1, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 1.1 + d)
        .to(lines[0], { y: lineFrom[0].y, duration: 0.45, ease: 'power2.out' }, 1.1 + d)
        .to(lines[1], { y: lineFrom[1].y, duration: 0.45, ease: 'power2.out' }, 1.1 + d)
        .to(rule.current, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 1.1 + d)
        // The rule leaves before anything moves, so it never meets the mark.
        .to(rule.current, { opacity: 0, duration: 0.2, ease: 'power1.in' }, 1.8 + d)
        // 4. Both go to their places: the lockup into the header.
        .to(markLink, { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'power3.inOut' }, 2 + d)
        // On one line, the second line first steps down until it sits just
        // under the first, still on the right: a line break forming. Then
        // both lines travel to their places on the same ease and timing. The
        // first line's bottom and the second line's top move in step to
        // where the page puts them (where they meet, as in the headline
        // itself), so the lines never cross. Stacked (phones), the lines are
        // already one block and simply grow into place (17 Dec 2026).
        .to(lines[1], { y: stacked ? lineFrom[1].y : clearY, duration: 0.35, ease: 'power2.inOut' }, 2 + d)
        .to(lines[0], { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'power3.inOut' }, tLines + d)
        .to(lines[1], { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'power3.inOut' }, tLines + d)
        .to(overlay.current, { backgroundColor: PAPER, duration: 0.8, ease: 'power1.inOut' }, 2.1 + d)
        // The statement and the name turn ink quickly as the ground passes
        // the middle, so white type never sits on a mid-grey for long.
        .to([h1, name], { color: INK, duration: 0.25, ease: 'power1.inOut' }, 2.4 + d)
        // The ground is white now: lift it so the page shows through.
        .set(overlay.current, { visibility: 'hidden' }, 2.9 + d)
        .to(skipBtn, { opacity: 0, duration: 0.4, ease: 'power1.in' }, 2.1 + d)
        .to(nav, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 2.7 + d)
        .to(rest, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 2.9 + d)
        .set({}, {}, end);

      const targets = [markLink, mark, name, ...paths, h1, ...lines, ...nav, ...rest, overlay.current, rule.current, skipBtn];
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
        <svg ref={build} viewBox="0 0 113 100" className="er-overlay-build" focusable="false">
          {E_BLOCKS.map((b, i) => (
            <rect
              key={i}
              data-part
              data-fx={b.fx}
              data-fy={b.fy}
              x={b.x}
              y={b.y}
              width={b.w + (i > 0 ? 0.4 : 0)}
              height={b.h}
              fill={SIGNAL}
              {...(i > 0 ? { transform: 'translate(-0.2 0)' } : {})}
            />
          ))}
          <path data-part data-fx={40} data-fy={0} d={R_PATH} fill={SIGNAL} />
        </svg>
      </div>
      <button type="button" className="er-skip">
        Skip
      </button>
    </>
  );
}
