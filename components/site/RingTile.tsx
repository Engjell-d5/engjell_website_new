import type { ReactNode } from 'react';
import Rings from '@/components/site/Rings';

/**
 * A pine tile carrying the signature rings, cropped at the right edge
 * (Edition 03: crop at the edge, never behind running text, one tangerine
 * ring per view). Labels sit in the left column, clear of the rings.
 */
export default function RingTile({
  className = '',
  top,
  bottom,
  children,
}: {
  className?: string;
  top?: ReactNode;
  bottom?: ReactNode;
  children?: ReactNode;
}) {
  const labelled = Boolean(top || bottom || children);
  return (
    <div className={`sec-forest relative overflow-hidden rounded-card ${className}`}>
      <div className={`pointer-events-none absolute inset-y-0 right-0 overflow-hidden ${labelled ? 'w-[60%]' : 'w-full'}`} aria-hidden={labelled ? true : undefined}>
        <Rings variant="signature" className={`absolute top-1/2 h-[128%] w-auto max-w-none -translate-y-1/2 ${labelled ? 'left-[8%]' : 'left-[14%]'}`} />
      </div>
      {labelled && (
        <div className="relative flex h-full max-w-[44%] flex-col justify-between gap-6 p-[clamp(20px,2.6vw,36px)]">
          {top ? <p className="eyebrow !text-paper">{top}</p> : <span />}
          {children}
          {bottom ? <p className="eyebrow !text-paper">{bottom}</p> : <span />}
        </div>
      )}
    </div>
  );
}
