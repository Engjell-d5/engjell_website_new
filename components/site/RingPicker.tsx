'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rule } from '@/components/site/Frame';
import { Num } from '@/components/site/Blocks';
import { ringsGeometry } from '@/components/site/Rings';
import type { Milestone } from '@/components/site/RingStory';

/**
 * "One ring at a time", read at the reader's pace (Home, from the Open
 * Spread direction, 16 Dec 2026). The rings draw once when they come into
 * view; after that nothing moves unless the reader picks a year. Picking one
 * shows the trunk as it was that year: its rings stay, later ones fade back,
 * the picked ring turns white, and the milestone appears beside it. 2015, the
 * year division5 was founded, is always the one tangerine ring (on pine only).
 *
 * Without JavaScript the full trunk and today's milestone show, and the whole
 * timeline is in the list for screen readers.
 */

const FOUNDED = 2015;

export default function RingPicker({
  id,
  label,
  title,
  intro,
  milestones,
  link,
  ringsLabel,
  pickLabel = 'Pick a year',
  prevLabel = 'Previous milestone',
  nextLabel = 'Next milestone',
  legend,
  quote,
}: {
  id: string;
  label: string;
  title: string;
  intro: string;
  milestones: Milestone[];
  link?: { href: string; label: string };
  ringsLabel?: string;
  pickLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  /** The key under the intro: what the tangerine ring means. */
  legend?: string;
  /** A signed quote under the picker (Home, copy master Edition 06). */
  quote?: { text: string; by: string };
}) {
  const { rings, viewBox } = useMemo(() => ringsGeometry(), []);
  // Opens on 2015, the year division5 was founded (design audit, 17 Dec 2026): the one tangerine ring
  // explains the picture before anyone touches it.
  const foundedIndex = milestones.findIndex((m) => m.year === FOUNDED);
  const [sel, setSel] = useState(foundedIndex >= 0 ? foundedIndex : milestones.length - 1);
  const svgRef = useRef<SVGSVGElement>(null);
  const picked = milestones[sel];

  // The one key moment: the rings draw once, inner to outer, about 2.7 s.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (svg.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen: leave it drawn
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
        scrollTrigger: { trigger: svg, start: 'top 75%', once: true },
      });
    }, svg);
    return () => ctx.revert();
  }, [rings]);

  return (
    <section id={id} className="sec-forest scroll-mt-20 overflow-hidden" aria-labelledby={`${id}-title`}>
      <div className="wrap grid items-center gap-x-6 gap-y-10 py-major lg:grid-cols-12">
        {/* Heading and intro; on phones the rings follow, then the year picker under them. */}
        <div className="flex min-w-0 flex-col gap-8 lg:col-span-5 lg:row-start-1 lg:self-end">
          <div>
            <Rule />
            <p className="eyebrow">{label}</p>
            <h2 id={`${id}-title`} data-m="lines" className="mt-5 text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              {title}
            </h2>
          </div>
          <p className="max-w-[460px] text-[18px] leading-[1.5] text-forest-mint">{intro}</p>
          <p className="flex items-center gap-3 text-[14px] text-forest-mint" aria-hidden="true">
            <span className="inline-block h-[3px] w-8 rounded-full bg-tangerine" />
            {legend ?? `${FOUNDED}, the year division5 was founded`}
          </p>
        </div>

        <div className="flex min-w-0 justify-center lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:justify-end">
          <svg
            ref={svgRef}
            viewBox={viewBox}
            className="block aspect-square h-auto w-[min(88vw,560px)] lg:w-[min(100%,720px)]"
            role="img"
            aria-label={ringsLabel ?? `Growth rings, one for every year since ${rings[0]?.year}; ${FOUNDED}, the year division5 was founded, in tangerine.`}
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
                  stroke={founded ? '#FF924F' : current ? '#FFFFFF' : outer ? '#CBD9D5' : '#8EAFA7'}
                  strokeWidth={founded ? 6 : current ? 4 : outer ? 3.4 : 2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{ opacity: later ? 0.14 : 1, transition: 'opacity 0.35s ease, stroke 0.35s ease, stroke-width 0.35s ease' }}
                />
              );
            })}
            {/* Wide invisible hit areas on the milestone rings, so the rings themselves can be picked. */}
            {rings.map((rg) => {
              const i = milestones.findIndex((m) => m.year === rg.year);
              if (i < 0) return null;
              return (
                <path
                  key={`hit-${rg.year}`}
                  d={rg.d}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={14}
                  className="cursor-pointer"
                  onClick={() => setSel(i)}
                  aria-hidden="true"
                />
              );
            })}
            <circle cx="0" cy="0" r="5" fill="#CBD9D5" />
          </svg>
        </div>

        <div className="flex min-w-0 flex-col gap-8 lg:col-span-5 lg:row-start-2 lg:self-start">
          <div className="flex flex-col gap-5 border-t border-[rgba(252,251,249,0.22)] pt-6" aria-hidden="true">
            <Num className="text-[clamp(96px,9vw,148px)] leading-[0.8] !text-white">{rings.find((r) => r.year === picked.year)?.year ?? picked.year}</Num>
            <p className="flex min-h-[4.6em] max-w-[440px] flex-col gap-1.5">
              {picked.when && <span className="eyebrow !text-forest-mint">{picked.when}</span>}
              <span className="text-[clamp(22px,2vw,28px)] font-medium leading-[1.25] tracking-[-0.015em] text-white">{picked.what}</span>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[14px] font-medium text-white">{pickLabel}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSel((i) => Math.max(0, i - 1))}
                  disabled={sel === 0}
                  aria-label={prevLabel}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(252,251,249,0.4)] text-[17px] text-white transition-colors hover:border-white disabled:opacity-30"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setSel((i) => Math.min(milestones.length - 1, i + 1))}
                  disabled={sel === milestones.length - 1}
                  aria-label={nextLabel}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(252,251,249,0.4)] text-[17px] text-white transition-colors hover:border-white disabled:opacity-30"
                >
                  →
                </button>
              </div>
            </div>
            <div role="group" aria-label={pickLabel} className="flex flex-wrap gap-2">
              {milestones.map((m, i) => (
                <button
                  key={m.year}
                  type="button"
                  aria-pressed={i === sel}
                  onClick={() => setSel(i)}
                  className={`ring-pick min-h-[44px] rounded-full border px-4 text-[15px] font-medium tabular-nums transition-colors ${
                    i === sel ? 'border-white bg-white text-forest' : 'border-[rgba(252,251,249,0.4)] text-white hover:border-white'
                  }`}
                >
                  {m.year}
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {picked.year}, {picked.when ? `${picked.when}: ` : ''}{picked.what}
            </p>
          </div>

          {link && (
            <Link href={link.href} className="link-rule self-start !text-paper">
              {link.label}
            </Link>
          )}

          {quote && (
            <figure className="m-0 flex flex-col gap-3 border-t border-[rgba(252,251,249,0.22)] pt-6">
              <blockquote className="max-w-[460px] text-[clamp(20px,1.7vw,24px)] font-medium leading-[1.35] tracking-[-0.01em] text-white">
                “{quote.text}”
              </blockquote>
              <figcaption className="text-[14px] text-forest-mint">{quote.by}</figcaption>
            </figure>
          )}

          <ol className="sr-only">
            {milestones.map((m) => (
              <li key={m.year}>
                {m.year}, {m.when ? `${m.when}: ` : ''}{m.what}
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}
