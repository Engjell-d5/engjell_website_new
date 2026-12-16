'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rule } from '@/components/site/Frame';
import { Num } from '@/components/site/Blocks';
import { ringsGeometry } from '@/components/site/Rings';

/**
 * "One ring at a time", told as you scroll (Home, Story). The section pins
 * and every scroll step grows one ring of the master artwork (kind C, see
 * Rings.tsx), from 2013, the year he turned 21, to this year. A large year
 * counts along with it and the milestone under it changes when a ring with
 * one is reached; 2015, when division5 was founded, draws in tangerine (on
 * pine, never on white).
 *
 * Without JavaScript, or with reduced motion, the section is the finished
 * rings beside the plain timeline list: the story mode is switched on by the
 * script, below the fold, so nothing jumps.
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
}: {
  id: string;
  label: string;
  title: string;
  intro: string;
  milestones: Milestone[];
  link?: { href: string; label: string };
}) {
  // Computed here rather than passed in, so the paths are not sent twice.
  const { rings, viewBox } = useMemo(() => ringsGeometry(), []);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const yearEl = useRef<HTMLSpanElement>(null);
  const whenEl = useRef<HTMLSpanElement>(null);
  const whatEl = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = root.current;
    const st = stage.current;
    if (!section || !st) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const header = document.querySelector('header');
    const top = header ? header.getBoundingClientRect().height : 0;
    const paths = Array.from(st.querySelectorAll<SVGPathElement>('path[data-year]'));
    const ticks = Array.from(st.querySelectorAll<HTMLElement>('[data-tick]'));
    const n = paths.length;
    let shown = -1;

    const show = (i: number) => {
      if (i === shown) return;
      shown = i;
      const year = rings[i].year;
      if (yearEl.current) yearEl.current.textContent = String(year);
      const m = [...milestones].reverse().find((x) => x.year <= year);
      if (m && whenEl.current && whatEl.current && whenEl.current.textContent !== m.when) {
        whenEl.current.textContent = m.when;
        whatEl.current.textContent = m.what;
        gsap.fromTo([whenEl.current, whatEl.current], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.05 });
      }
      ticks.forEach((t, k) => t.classList.toggle('is-on', k <= i));
    };

    const ctx = gsap.context(() => {
      section.classList.add('is-live');
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: st,
          start: `top top+=${top}`,
          end: `+=${Math.round(n * 38)}%`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => show(Math.min(n - 1, Math.floor(self.progress * n * 0.999))),
        },
      });
      paths.forEach((p, i) => tl.to(p, { strokeDashoffset: 0, duration: 1 }, i));
      // The camera follows the growth: early years are seen up close, and it
      // pulls back ring by ring until the whole trunk is in view.
      const zoom = st.querySelector<SVGGElement>('[data-zoom]');
      if (zoom) {
        const half = (p: SVGPathElement) => {
          const b = p.getBBox();
          return Math.max(b.width, b.height) / 2;
        };
        const full = half(paths[n - 1]);
        const scaleAt = (i: number) => Math.min(2.4, full / half(paths[i]));
        gsap.set(zoom, { scale: scaleAt(0), svgOrigin: '0 0' });
        paths.forEach((p, i) => tl.to(zoom, { scale: scaleAt(i), svgOrigin: '0 0', duration: 1 }, i));
      }
      show(0);
    }, section);

    return () => {
      ctx.revert();
      section.classList.remove('is-live');
    };
  }, [rings, milestones]);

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

      <div ref={stage} className="ring-stage wrap grid items-center gap-x-6 gap-y-8 pb-major pt-14 lg:grid-cols-12">
        {/* Story mode: the counting year and the milestone. */}
        <div data-live className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-6" aria-hidden="true">
          <Num className="!text-white text-[clamp(120px,min(19vw,30vh),300px)] leading-[0.8]">
            <span ref={yearEl}>{rings[0]?.year}</span>
          </Num>
          <ol className="flex max-w-[520px] gap-[6px]" aria-hidden="true">
            {rings.map((r) => (
              <li key={r.year} data-tick className={`ring-tick h-[18px] flex-1 ${r.year === FOUNDED ? 'is-founded' : ''}`} />
            ))}
          </ol>
          <p className="flex min-h-[3.2em] max-w-[520px] flex-col gap-1">
            <span ref={whenEl} className="eyebrow !text-forest-mint">
              {milestones[0]?.when}
            </span>
            <span ref={whatEl} className="text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.2] tracking-[-0.015em] text-white">
              {milestones[0]?.what}
            </span>
          </p>
        </div>

        {/* Static: the plain timeline, for no script and reduced motion. */}
        <ol data-static className="order-2 border-b border-[rgba(252,251,249,0.22)] lg:order-1 lg:col-span-6">
          {milestones.map((t) => (
            <li key={t.when} className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t border-[rgba(252,251,249,0.22)] py-[22px]">
              <Num className="flex-[0_0_150px] text-[30px] leading-none !text-paper">{t.when}</Num>
              <p className="min-w-0 flex-[1_1_240px] text-[19px] leading-[1.45] text-paper">{t.what}</p>
            </li>
          ))}
        </ol>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <svg
            viewBox={viewBox}
            className="block aspect-square h-auto w-[min(82vw,46vh)] max-w-none lg:-mr-[10vw] lg:w-[min(58vw,84vh)]"
            role="img"
            aria-label={`Growth rings, one for every year since ${rings[0]?.year}; ${FOUNDED}, the year division5 was founded, in tangerine. ${last ? `${last.when}: ${last.what}` : ''}`}
          >
            <g data-zoom>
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
                  stroke={founded ? '#FF924F' : outer ? '#CBD9D5' : '#8EAFA7'}
                  strokeWidth={founded ? 6 : outer ? 3.4 : 2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx="0" cy="0" r="5" fill="#CBD9D5" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
