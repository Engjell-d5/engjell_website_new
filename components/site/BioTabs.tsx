'use client';

import { useEffect, useId, useRef, useState } from 'react';
import CopyButton from '@/components/site/CopyButton';

/**
 * Short, medium and long bios as tabs, each with a copy button (design audit,
 * 17 Dec 2026: one bio at a time instead of three columns). Without JavaScript
 * every bio shows, one under the other. Styles: .bt- in app/globals.css.
 */
export default function BioTabs({
  bios,
  label = 'Bio length',
  wordsLabel = (n: number) => `${n} words`,
  copyLabel = 'Copy',
}: {
  bios: { name: string; text: string; words: number }[];
  label?: string;
  wordsLabel?: (n: number) => string;
  copyLabel?: string;
}) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  useEffect(() => setReady(true), []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = bios.length - 1;
    let next = -1;
    if (e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="bt">
      <div className="bt-tabs" role="tablist" aria-label={label} hidden={!ready}>
        {bios.map((b, i) => (
          <button
            key={b.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-controls={`${base}-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            className="bt-tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {b.name}
            <span>{wordsLabel(b.words)}</span>
          </button>
        ))}
      </div>
      {bios.map((b, i) => (
        <div
          key={b.name}
          role={ready ? 'tabpanel' : undefined}
          id={`${base}-panel-${i}`}
          aria-labelledby={ready ? `${base}-tab-${i}` : undefined}
          hidden={ready && active !== i}
          className="bt-panel"
          tabIndex={ready ? 0 : undefined}
        >
          <div className="bt-panel-top">
            <p className="bt-name">
              {b.name} <span>{wordsLabel(b.words)}</span>
            </p>
            <CopyButton text={b.text} label={copyLabel} />
          </div>
          <p className="bt-text">{b.text}</p>
        </div>
      ))}
    </div>
  );
}
