'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * The ER 01 mark, set large at the foot of every page, assembling itself once
 * when the footer comes into view, in about 1.2 seconds: the E's stem rises, its three arms slide in one by
 * one, the R swings in last. "Built, piece by piece" (Edition 05 character
 * pass). Same geometry as components/brand/Logo.tsx, with the E cut into the
 * four blocks it is drawn from. Decorative: the footer already names him.
 */
const E_BLOCKS = [
  { x: 0, y: 0, w: 22, h: 100, from: { y: 60 } },
  { x: 22, y: 0, w: 25, h: 20, from: { x: -40 } },
  { x: 22, y: 40, w: 25, h: 20, from: { x: -40 } },
  { x: 22, y: 80, w: 37, h: 20, from: { x: -40 } },
];
const R_PATH =
  'M56 0H71C91 0 104 11 104 30Q104 46 90 53Q99 57 103 70L113 100H89L80 72Q76 60 65 60H56V40H70C86 40 86 20 70 20H56Z';

export default function BuildMark({ className = '', color = '#0E5E4F' }: { className?: string; color?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const parts = Array.from(svg.querySelectorAll<SVGElement>('[data-part]'));
      // Once, when the footer comes into view, in about 1.2 s; not tied to
      // the scroll, so it never moves while you read.
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: svg, start: 'top 90%', once: true, onEnter: () => tl.play() },
      });
      parts.forEach((p, i) => {
        const fx = Number(p.dataset.fx || 0);
        const fy = Number(p.dataset.fy || 0);
        tl.from(p, { x: fx, y: fy, opacity: 0, duration: 0.5 }, i * 0.17);
      });
    }, svg);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={ref} viewBox="-2 -2 117 104" className={`block h-auto ${className}`} aria-hidden="true" focusable="false">
      {E_BLOCKS.map((b, i) => (
        <rect
          key={i}
          data-part
          data-fx={b.from.x ?? 0}
          data-fy={b.from.y ?? 0}
          x={b.x}
          y={b.y}
          width={b.w + (i > 0 ? 0.4 : 0)}
          height={b.h}
          fill={color}
          {...(i > 0 ? { transform: 'translate(-0.2 0)' } : {})}
        />
      ))}
      <path data-part data-fx={40} data-fy={0} d={R_PATH} fill={color} />
    </svg>
  );
}
