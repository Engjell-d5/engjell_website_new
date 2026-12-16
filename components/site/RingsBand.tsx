import Link from 'next/link';
import type { ReactNode } from 'react';
import Rings from '@/components/site/Rings';
import { Num } from '@/components/site/Blocks';
import { Rule } from '@/components/site/Frame';
import { FOUNDER_QUOTE, TIMELINE } from '@/lib/proof';

/**
 * The signature band (Edition 03): the timeline with the years in Bebas, the
 * master rings cropped off the right edge (on a phone, below the text and
 * cropped at the bottom), closed by the founder quote. Home and Story.
 *
 * tone "pine" is the pine field with the tangerine 2015 ring; "light" is warm
 * white with pine rings (layout and copy master, 16 Dec 2026: the journey on
 * warm white, so the pine purpose band can follow it).
 */
export default function RingsBand({
  id,
  label,
  title,
  intro,
  link,
  items = TIMELINE,
  tone = 'pine',
  quote = true,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { href: string; label: string };
  items?: readonly { when: string; what: string }[];
  tone?: 'pine' | 'light';
  /** The signed founder quote under the band; off on /sq, where it would be the only English. */
  quote?: boolean;
}) {
  const pine = tone === 'pine';
  const line = pine ? 'border-[rgba(252,251,249,0.22)]' : 'border-stone';
  const strong = pine ? '!text-paper' : '!text-ink';
  return (
    <section id={id} className={`${pine ? 'sec-forest' : 'sec-paper'} overflow-hidden`} aria-labelledby={`${id}-title`}>
      <div className="wrap relative py-major">
        <div className="relative z-10 flex max-w-[640px] flex-col gap-10">
          <div className="flex flex-col gap-5">
            <div>
              <Rule />
              <p className="eyebrow">{label}</p>
            </div>
            <h2 id={`${id}-title`} className={`h-big ${strong}`}>
              {title}
            </h2>
            {intro && <p className={`max-w-[560px] text-[19px] leading-[1.5] ${pine ? 'text-forest-mint' : 'text-ink-2'}`}>{intro}</p>}
          </div>
          <ol className={`border-b ${line}`}>
            {items.map((t) => (
              <li key={t.when} className={`flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t ${line} py-[22px]`}>
                <Num className={`flex-[0_0_150px] text-[30px] leading-none ${pine ? '!text-paper' : '!text-forest'}`}>{t.when}</Num>
                <p className={`min-w-0 flex-[1_1_240px] text-[19px] leading-[1.45] ${pine ? 'text-paper' : 'text-ink'}`}>{t.what}</p>
              </li>
            ))}
          </ol>
          {link && (
            <Link href={link.href} className={`link-rule ${pine ? '!text-paper' : ''}`}>
              {link.label}
            </Link>
          )}
        </div>
        <div className="pointer-events-none relative -mb-[var(--space-major)] mt-14 h-[360px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:mt-0 lg:h-auto lg:w-[46%]">
          <Rings
            variant={pine ? 'signature' : 'signatureLight'}
            className="absolute left-1/2 top-0 w-[560px] max-w-none -translate-x-1/2 lg:left-auto lg:right-[-22%] lg:top-1/2 lg:w-[min(820px,62vw)] lg:-translate-y-1/2 lg:translate-x-0"
          />
        </div>
      </div>
      {quote && (
      <div className="wrap">
        <blockquote className={`flex flex-col gap-8 border-t ${line} py-std`}>
          <p className={`max-w-[1000px] text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.25] tracking-[-0.015em] ${pine ? 'text-white' : 'text-ink'}`}>
            “{FOUNDER_QUOTE}”
          </p>
          <footer className="flex flex-col gap-1">
            <span className={`text-[17px] font-semibold ${pine ? 'text-white' : 'text-ink'}`}>Engjell Rraklli</span>
            <span className={`text-[15px] ${pine ? 'text-forest-mint' : 'text-warm-muted'}`}>Founder of division5</span>
          </footer>
        </blockquote>
      </div>
      )}
    </section>
  );
}
