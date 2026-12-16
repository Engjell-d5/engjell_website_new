import Link from 'next/link';
import type { ReactNode } from 'react';

/** Tangerine rule (Edition 03): marks a page opening or one major section per screen. */
export function Rule() {
  return <span className="rule-t" aria-hidden="true" />;
}

/** A small visible trail above a page opening, e.g. Notes / Podcast. The last item is the page itself. */
export function Trail({ items }: { items: { name: string; url?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="trail">
      {items.map((it, i) => (
        <span key={it.name}>
          {i > 0 && <span className="sep" aria-hidden="true">/</span>}
          {it.url && i < items.length - 1 ? <Link href={it.url}>{it.name}</Link> : <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.name}</span>}
        </span>
      ))}
    </nav>
  );
}

/*
 * The frame the rewritten pages share (/work is the reference): sections
 * open on a warm black rule, then a small uppercase label, a sentence-case
 * headline and a muted line. Lists are ruled with stone hairlines.
 */

/** A paper section that opens on a warm black rule. `band` puts it on sand instead (one per page). */
export function Section({
  id,
  label,
  title,
  note,
  children,
  band = false,
  rule = false,
  afterBand = false,
  className = '',
}: {
  id: string;
  label?: ReactNode;
  title?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
  band?: boolean;
  rule?: boolean;
  /** Set when a band sits right above, so the opening rule gets air. */
  afterBand?: boolean;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={`${band ? 'sec-sand' : 'sec-paper'} scroll-mt-20`}>
      <div className={`wrap ${band ? 'py-std' : afterBand ? 'py-std' : 'pb-std'}`}>
        <div className={`flex flex-col gap-10 ${band ? '' : 'border-t border-ink pt-10'} ${className}`}>
          {(label || title) && <Head id={id} label={label} title={title} note={note} rule={rule} />}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Label, headline and a muted line. */
export function Head({ id, label, title, note, rule = false }: { id?: string; label?: ReactNode; title?: ReactNode; note?: ReactNode; rule?: boolean }) {
  return (
    <div className="flex max-w-[800px] flex-col gap-[18px]">
      {label && (
        <div>
          {rule && <Rule />}
          <p className="eyebrow">{label}</p>
        </div>
      )}
      {title && (
        <h2 id={id ? `${id}-title` : undefined} data-m="lines" className="h-section">
          {title}
        </h2>
      )}
      {note && <div className="text-body text-warm-muted">{note}</div>}
    </div>
  );
}

/** Small muted uppercase label inside a section. Never put a brand name in it. */
export function SmallLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow eyebrow-muted ${className}`}>{children}</p>;
}

/** The paper hero: label, H1, lede, actions, and an optional photo on the right. */
export function Hero({
  label,
  title,
  children,
  aside,
  trail,
}: {
  label: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  trail?: { name: string; url?: string }[];
}) {
  return (
    <section className="sec-paper">
      <div className="wrap flex flex-wrap items-start gap-x-16 gap-y-12 pb-std pt-[clamp(24px,3vw,40px)]">
        <div className="flex min-w-0 flex-[1_1_560px] animate-slide-up flex-col gap-7">
          {trail && <Trail items={trail} />}
          <div>
            <Rule />
            <p className="eyebrow">{label}</p>
          </div>
          <h1 className="h-display font-semibold">{title}</h1>
          {children}
        </div>
        {aside && <div className="w-full min-w-0 flex-[1_1_360px] lg:max-w-[480px]">{aside}</div>}
      </div>
    </section>
  );
}

/** Closing forest band with a headline, text and an action. */
export function ForestBand({ id, title, children, action }: { id: string; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <section id={id} className="sec-forest scroll-mt-20" aria-labelledby={`${id}-title`}>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-std">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5">
          <h2 id={`${id}-title`} className="h-section">
            {title}
          </h2>
          {children}
        </div>
        {action}
      </div>
    </section>
  );
}
