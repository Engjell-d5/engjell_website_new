import Link from 'next/link';
import type { ReactNode } from 'react';
import Rings from '@/components/site/Rings';
import { Num } from '@/components/site/Blocks';
import { Rule } from '@/components/site/Frame';
import { FOUNDER_QUOTE, TIMELINE } from '@/lib/proof';

/**
 * The signature band (Edition 03): pine, the timeline in warm white with the
 * years in Bebas, the master rings cropped off the right edge (on a phone,
 * below the text and cropped at the bottom). The founder quote closes the
 * band, so two pine bands never sit back to back. Home and Story.
 */
export default function RingsBand({
  id,
  label,
  title,
  intro,
  link,
  items = TIMELINE,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { href: string; label: string };
  items?: readonly { when: string; what: string }[];
}) {
  return (
    <section id={id} className="sec-forest overflow-hidden" aria-labelledby={`${id}-title`}>
      <div className="wrap relative py-major">
        <div className="relative z-10 flex max-w-[640px] flex-col gap-10">
          <div className="flex flex-col gap-5">
            <div>
              <Rule />
              <p className="eyebrow">{label}</p>
            </div>
            <h2 id={`${id}-title`} className="h-big !text-paper">
              {title}
            </h2>
            {intro && <p className="max-w-[560px] text-[19px] leading-[1.5] text-forest-mint">{intro}</p>}
          </div>
          <ol className="border-b border-[rgba(252,251,249,0.22)]">
            {items.map((t) => (
              <li key={t.when} className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t border-[rgba(252,251,249,0.22)] py-[22px]">
                <Num className="flex-[0_0_150px] text-[30px] leading-none !text-paper">{t.when}</Num>
                <p className="min-w-0 flex-[1_1_240px] text-[19px] leading-[1.45] text-paper">{t.what}</p>
              </li>
            ))}
          </ol>
          {link && (
            <Link href={link.href} className="link-rule !text-paper">
              {link.label}
            </Link>
          )}
        </div>
        <div className="pointer-events-none relative -mb-[var(--space-major)] mt-14 h-[360px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:mt-0 lg:h-auto lg:w-[46%]">
          <Rings
            variant="signature"
            className="absolute left-1/2 top-0 w-[560px] max-w-none -translate-x-1/2 lg:left-auto lg:right-[-22%] lg:top-1/2 lg:w-[min(820px,62vw)] lg:-translate-y-1/2 lg:translate-x-0"
          />
        </div>
      </div>
      <div className="wrap">
        <blockquote className="flex flex-col gap-8 border-t border-[rgba(252,251,249,0.22)] py-std">
          <p className="max-w-[1000px] text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.25] tracking-[-0.015em] text-white">
            “{FOUNDER_QUOTE}”
          </p>
          <footer className="flex flex-col gap-1">
            <span className="text-[17px] font-semibold text-white">Engjell Rraklli</span>
            <span className="text-[15px] text-forest-mint">Founder of division5</span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
