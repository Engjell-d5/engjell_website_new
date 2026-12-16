import Link from 'next/link';
import type { ReactNode } from 'react';
import { Rule } from '@/components/site/Frame';

/**
 * "Why I build", the pine statement band (layout and copy master, 16 Dec
 * 2026). Home and Story in English; /sq passes the Albanian text. No rings
 * behind the text.
 */
export default function WhyBand({
  link,
  label = 'Why I build',
  title = 'A career shouldn’t mean leaving home.',
  body = 'I want people in Albania to have more choices about where they build their future. If we can build companies here that meet international standards, more people can pursue the careers they want without having to leave home.',
  line = 'A lot of people here believe success is given, through the right connections. Everything I build is meant to show that it can be earned.',
}: {
  link?: { href: string; label: string };
  label?: ReactNode;
  title?: ReactNode;
  body?: ReactNode;
  /** His own line, set apart in mint under the body. */
  line?: ReactNode;
}) {
  return (
    <section id="why" className="sec-forest scroll-mt-20" aria-labelledby="why-title">
      <div className="wrap py-major">
        <div className="flex max-w-[760px] flex-col gap-6">
          <div>
            <Rule />
            <p className="eyebrow">{label}</p>
          </div>
          <h2 id="why-title" className="h-big !text-paper">
            {title}
          </h2>
          <p className="text-[clamp(19px,1.6vw,22px)] leading-[1.55] text-paper">{body}</p>
          {line && <p className="text-[clamp(19px,1.6vw,22px)] leading-[1.55] text-forest-mint">{line}</p>}
          {link && (
            <Link href={link.href} className="link-rule self-start !text-paper">
              {link.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
