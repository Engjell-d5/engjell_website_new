'use client';

import { useState, type ReactNode } from 'react';
import { CLIENT_LOGOS } from '@/lib/proof';

/**
 * Client logos as a slow, looping carousel.
 * Two copies of the row slide left by half their width, so the loop has no seam.
 * It pauses on hover and keyboard focus, and the Pause button stops it for good
 * (moving content needs a way to stop it). With reduced motion the row stands still
 * and wraps, the second copy and the button are hidden.
 */
export function ClientCarousel({ label, className = '' }: { label: ReactNode; className?: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <div className="flex items-baseline justify-between gap-6">
        <p className="eyebrow eyebrow-muted">{label}</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="carousel-toggle shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-warm-muted underline-offset-4 transition-colors hover:text-signal hover:underline"
        >
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> the client logos</span>
        </button>
      </div>
      <div className={`carousel${paused ? ' is-paused' : ''}`}>
        <ul className="carousel-track items-center gap-x-[clamp(48px,6vw,96px)] pr-[clamp(48px,6vw,96px)]">
          {[0, 1].map((copy) =>
            CLIENT_LOGOS.map((l) => (
              <li
                key={`${copy}-${l.src}`}
                className="flex h-[64px] shrink-0 items-center"
                {...(copy ? { 'data-copy': '', 'aria-hidden': true } : {})}
              >
                {/* Plain img: small PNG logos with fixed heights, nothing to optimise. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.src}
                  alt={copy ? '' : l.alt}
                  loading="lazy"
                  className="block h-auto w-auto opacity-[0.85] grayscale"
                  style={{ maxHeight: l.h }}
                />
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}
