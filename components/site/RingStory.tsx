'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rule } from '@/components/site/Frame';
import { Num } from '@/components/site/Blocks';
import { ringsGeometry } from '@/components/site/Rings';

/**
 * "One ring at a time" (Home, Story). The timeline is always there to read,
 * beside the growth rings of the master artwork (kind C, see Rings.tsx): one
 * ring per year from 2013, the year he turned 21, to this year; 2015, when
 * division5 was founded, in tangerine (on pine, never on white).
 *
 * One key moment, no long scroll: when the rings come into view they draw
 * once, from the centre outward, in under three seconds. Nothing is pinned,
 * nothing zooms and nothing counts, so the story reads at the reader's pace.
 * Without JavaScript, with reduced motion, or already on screen when the
 * page opens, the rings are simply drawn.
 */

export type Milestone = { year: number; when: string; what: string };

const FOUNDED = 2015;

export default function RingStory({
  id,
  label,
  title,
  intro,
  milestones,
  link,
  ringsLabel,
}: {
  id: string;
  label: string;
  title: string;
  intro: string;
  milestones: Milestone[];
  link?: { href: string; label: string };
  /** Accessible name of the drawing; defaults to the English description. */
  ringsLabel?: string;
}) {
  // Computed here rather than passed in, so the paths are not sent twice.
  const { rings, viewBox } = useMemo(() => ringsGeometry(), []);
  const root = useRef<HTMLElement>(null);
  const art = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = root.current;
    const svg = art.current;
    if (!section || !svg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (svg.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    gsap.registerPlugin(ScrollTrigger);

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path[data-year]'));
    const n = paths.length;
    // Inner to outer, about 2.7 s in all, whatever the number of years.
    const each = 0.8;
    const step = n > 1 ? (2.7 - each) / (n - 1) : 0;
    const ctx = gsap.context(() => {
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: each,
        ease: 'power2.out',
        stagger: step,
        scrollTrigger: { trigger: svg, start: 'top 75%', once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [rings]);

  const last = milestones[milestones.length - 1];

  return (
    <section ref={root} id={id} className="ring-story sec-forest overflow-hidden" aria-labelledby={`${id}-title`}>
      <div className="wrap grid gap-x-6 gap-y-6 pt-major lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Rule />
          <p className="eyebrow">{label}</p>
          <h2 id={`${id}-title`} data-m="lines" className="mt-5 text-[clamp(44px,6.4vw,96px)] font-semibold leading-[0.98] tracking-[-0.03em] text-white">
            {title}
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-5 lg:col-start-8">
          <p className="max-w-[520px] text-[19px] leading-[1.5] text-forest-mint">{intro}</p>
          {link && (
            <Link href={link.href} className="link-rule !text-paper">
              {link.label}
            </Link>
          )}
        </div>
      </div>

      <div className="ring-stage wrap grid items-center gap-x-6 gap-y-8 pb-major pt-14 lg:grid-cols-12">
        {/* The timeline, always readable. */}
        <ol className="order-2 border-b border-[rgba(252,251,249,0.22)] lg:order-1 lg:col-span-6">
          {milestones.map((t) => (
            <li key={t.when} className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t border-[rgba(252,251,249,0.22)] py-[22px]">
              <Num className="flex-[0_0_150px] text-[30px] leading-none !text-paper">{t.when}</Num>
              <p className="min-w-0 flex-[1_1_240px] text-[19px] leading-[1.45] text-paper">{t.what}</p>
            </li>
          ))}
        </ol>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <svg
            ref={art}
            viewBox={viewBox}
            className="block aspect-square h-auto w-[min(82vw,46vh)] max-w-none lg:-mr-[10vw] lg:w-[min(58vw,84vh)]"
            role="img"
            aria-label={
              ringsLabel ??
              `Growth rings, one for every year since ${rings[0]?.year}; ${FOUNDED}, the year division5 was founded, in tangerine. ${last ? `${last.when}: ${last.what}` : ''}`
            }
          >
            {rings.map((rg, i) => {
              const founded = rg.year === FOUNDED;
              const outer = i === rings.length - 1;
              return (
                <path
                  key={rg.year}
                  data-year={rg.year}
                  d={rg.d}
                  pathLength={1}
                  fill="none"
                  stroke={founded ? '#D12C20' : outer ? '#D4D4D8' : '#52525B'}
                  strokeWidth={founded ? 6 : outer ? 3.4 : 2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx="0" cy="0" r="5" fill="#CBD9D5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
