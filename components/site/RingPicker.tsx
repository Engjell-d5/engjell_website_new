'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Num } from '@/components/site/Blocks';
import { ringsGeometry } from '@/components/site/Rings';
import type { Milestone } from '@/components/site/RingStory';

/**
 * "One ring at a time", read at the reader's pace (Home, from the Open
 * Spread direction, 16 Dec 2026). The rings draw once when they come into
 * view; after that nothing moves unless the reader picks a year. Picking one
 * shows the trunk as it was that year: its rings stay, later ones fade back,
 * the picked ring turns ink, and the milestone appears beside it. 2015, the
 * year division5 was founded, is always the one signal-red ring. Swiss
 * Modernist since 17 Dec 2026: white ground, the years as a row of ruled
 * cells, the trunk in a ruled box.
 *
 * Without JavaScript the full trunk and today's milestone show, and the whole
 * timeline is in the list for screen readers.
 */

const FOUNDED = 2015;

/** Company names stay lower case inside mono capitals, so "division5" never reads "DIVISIONS". */
function keepNames(text: string) {
  return text.split(/(division5|divisionAI)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="normal-case tracking-normal">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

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
  index,
}: {
  id: string;
  label: string;
  /** The section number before the label on Home ("02"). */
  index?: string;
  title: string;
  intro: string;
  milestones: Milestone[];
  link?: { href: string; label: string };
  ringsLabel?: string;
  pickLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  /** The key under the intro: what the red ring means. */
  legend?: string;
  /** A signed quote under the picker (Home, copy master Edition 06). */
  quote?: { text: string; by: string };
}) {
  const { rings, viewBox } = useMemo(() => ringsGeometry(), []);
  // Opens on 2015, the year division5 was founded (design audit, 17 Dec 2026): the one red ring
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
    <section id={id} className="sec-paper scroll-mt-20 overflow-hidden border-b border-ink" aria-labelledby={`${id}-title`}>
      <div className="wrap grid items-start gap-x-6 gap-y-10 py-major lg:grid-cols-12">
        {/* Heading and intro; on phones the rings follow, then the year picker under them. */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-6 lg:row-start-1">
          <div>
            <p className="eyebrow">
              {index && (
                <span className="idx" aria-hidden="true">
                  {index} /{' '}
                </span>
              )}
              {label}
            </p>
            <h2 id={`${id}-title`} data-m="lines" className="mt-3 text-[clamp(34px,3.6vw,52px)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
              {title}
            </h2>
          </div>
          <p className="max-w-[500px] text-[17px] leading-[1.55] text-warm-muted">{intro}</p>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-warm-muted" aria-hidden="true">
            <span className="inline-block h-[4px] w-8 bg-signal" />
            {keepNames(legend ?? `${FOUNDED}, the year division5 was founded`)}
          </p>
        </div>

        <div className="flex min-w-0 justify-center border border-ink p-[clamp(16px,2.4vw,32px)] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
          <svg
            ref={svgRef}
            viewBox={viewBox}
            className="block aspect-square h-auto w-full max-w-[560px]"
            role="img"
            aria-label={ringsLabel ?? `Growth rings, one for every year since ${rings[0]?.year}; ${FOUNDED}, the year division5 was founded, in red.`}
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
                  stroke={founded ? '#D12C20' : current ? '#111111' : outer ? '#111111' : '#A1A1AA'}
                  strokeWidth={founded ? 6 : current ? 4.5 : outer ? 3.4 : 2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{ opacity: later ? 0.16 : 1, transition: 'opacity 0.35s ease, stroke 0.35s ease, stroke-width 0.35s ease' }}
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
            <circle cx="0" cy="0" r="6" fill="#D12C20" />
          </svg>
        </div>

        <div className="flex min-w-0 flex-col gap-7 lg:col-span-6 lg:row-start-2">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-warm-muted">{pickLabel}</p>
            <div className="flex border border-ink">
              <button
                type="button"
                onClick={() => setSel((i) => Math.max(0, i - 1))}
                disabled={sel === 0}
                aria-label={prevLabel}
                className="grid w-11 shrink-0 place-items-center text-[16px] text-ink transition-colors hover:bg-sand disabled:opacity-30"
              >
                ←
              </button>
              <div role="group" aria-label={pickLabel} className="flex min-w-0 flex-1 flex-wrap">
                {milestones.map((m, i) => (
                  <button
                    key={m.year}
                    type="button"
                    aria-pressed={i === sel}
                    onClick={() => setSel(i)}
                    className={`ring-pick min-h-[46px] min-w-[64px] flex-1 border-l border-ink font-mono text-[13px] tabular-nums transition-colors ${
                      i === sel ? 'bg-signal text-white' : 'text-ink hover:bg-sand'
                    }`}
                  >
                    {m.year}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSel((i) => Math.min(milestones.length - 1, i + 1))}
                disabled={sel === milestones.length - 1}
                aria-label={nextLabel}
                className="grid w-11 shrink-0 place-items-center border-l border-ink text-[16px] text-ink transition-colors hover:bg-sand disabled:opacity-30"
              >
                →
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {picked.year}, {picked.when ? `${picked.when}: ` : ''}{picked.what}
            </p>
          </div>

          <div className="flex items-center gap-6 border-b border-ink pb-6" aria-hidden="true">
            <Num className="text-[clamp(72px,7vw,104px)] !font-extrabold leading-[0.8] !text-signal">{rings.find((r) => r.year === picked.year)?.year ?? picked.year}</Num>
            <p className="flex min-h-[3.2em] max-w-[340px] flex-col justify-center gap-1.5">
              {picked.when && <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-warm-muted">{picked.when}</span>}
              <span className="text-[clamp(20px,1.8vw,24px)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">{picked.what}</span>
            </p>
          </div>

          {link && (
            <Link href={link.href} className="link-rule self-start">
              {link.label}
            </Link>
          )}

          {quote && (
            <figure className="m-0 flex flex-col gap-3 border-t border-ink pt-6">
              <blockquote className="max-w-[520px] text-[clamp(20px,1.7vw,24px)] font-semibold leading-[1.3] tracking-[-0.02em] text-ink">
                “{quote.text}”
              </blockquote>
              <figcaption className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">{quote.by}</figcaption>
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
