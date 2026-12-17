'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ringsGeometry } from '@/components/site/Rings';
import type { Milestone } from '@/components/site/RingStory';

/**
 * The Story's timeline card (Story Open Spread, 16 Dec 2026): the rings on a
 * pine card beside a year, its milestone and a list of years to pick from.
 * The rings draw once when they come into view; after that nothing moves
 * unless the reader picks a year. Picking one keeps that year's rings, fades
 * the later ones and turns the picked ring white. 2015, the year division5
 * was founded, is always the one tangerine ring.
 *
 * Without JavaScript the trunk and the 2015 milestone show, and the whole
 * timeline is in the list for screen readers.
 */

const FOUNDED = 2015;

export type CardMilestone = Milestone & { short: string };

export default function RingCard({ milestones, keyLabel }: { milestones: CardMilestone[]; keyLabel: string }) {
  const { rings, viewBox } = useMemo(() => ringsGeometry(), []);
  const start = Math.max(0, milestones.findIndex((m) => m.year === FOUNDED));
  const [sel, setSel] = useState(start);
  const svgRef = useRef<SVGSVGElement>(null);
  const picked = milestones[sel];
  const first = rings[0]?.year;
  const last = rings[rings.length - 1]?.year;

  // The one key moment: the rings draw once, inner to outer, about 2.7 s.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (svg.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    gsap.registerPlugin(ScrollTrigger);
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path[data-year]'));
    const n = paths.length;
    const each = 0.8;
    const step = n > 1 ? (2.7 - each) / (n - 1) : 0;
    const ctx = gsap.context(() => {
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: each,
        ease: 'power2.out',
        stagger: step,
        scrollTrigger: { trigger: svg, start: 'top 80%', once: true },
      });
    }, svg);
    return () => ctx.revert();
  }, [rings]);

  return (
    <div className="st-timeline">
      <div className="st-timeline-visual">
        <span className="eyebrow !text-forest-mint">
          {first}–{last}
        </span>
        <svg
          ref={svgRef}
          viewBox={viewBox}
          role="img"
          aria-label={`Growth rings, one for every year from ${first} to ${last}; ${FOUNDED}, the year division5 was founded, in tangerine.`}
        >
          {rings.map((rg, i) => {
            const founded = rg.year === FOUNDED;
            const later = rg.year > picked.year;
            const current = rg.year === picked.year && !founded;
            const outer = i === rings.length - 1;
            return (
              <path
                key={rg.year}
                data-year={rg.year}
                d={rg.d}
                pathLength={1}
                fill="none"
                stroke={founded ? '#D12C20' : current ? '#FFFFFF' : outer ? '#D4D4D8' : '#52525B'}
                strokeWidth={founded ? 6 : current ? 4 : outer ? 3.4 : 2}
                strokeLinejoin="round"
                strokeLinecap="round"
                style={{ opacity: later ? 0.14 : 1, transition: 'opacity 0.35s ease, stroke 0.35s ease, stroke-width 0.35s ease' }}
              />
            );
          })}
          <circle cx="0" cy="0" r="5" fill="#CBD9D5" />
        </svg>
        <p className="st-ring-key">
          <i aria-hidden="true" />
          {keyLabel}
        </p>
      </div>

      <div className="st-timeline-controls">
        <div aria-hidden="true">
          <span className="num st-stage-year">{picked.year}</span>
          <p className="st-event">
            {picked.when !== String(picked.year) && <span className="eyebrow !text-forest-mint">{picked.when}</span>}
            <span>{picked.what}</span>
          </p>
        </div>
        <div role="group" aria-label="Choose a milestone" className="st-year-picks">
          {milestones.map((m, i) => (
            <button key={m.year} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>
              <span>{m.year}</span>
              <span>{m.short}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {picked.when}: {picked.what}
        </p>
        <ol className="sr-only">
          {milestones.map((m) => (
            <li key={m.year}>
              {m.when}: {m.what}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
