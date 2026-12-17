'use client';

import { useState } from 'react';

/** Copies a bio to the clipboard; says "Copied" for a moment. */
export default function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* Clipboard blocked: the text is on the page to select by hand. */
        }
      }}
      className="inline-flex min-h-[36px] shrink-0 items-center border border-ink px-3.5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-paper"
      aria-live="polite"
    >
      {copied ? 'Copied' : label}
    </button>
  );
}
