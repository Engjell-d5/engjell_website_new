'use client';

import type { MouseEvent, ReactNode } from 'react';
import { CONTACT_TOPIC_EVENT, TOPIC_LABELS, type Topic, type TopicKey } from '@/components/ContactForm';

/**
 * A link on /work to #contact that also picks the contact form's topic. The
 * address becomes /work?topic=talent#contact (so it can be shared or
 * reloaded) without reloading the page or clearing what the visitor typed.
 */
export default function TopicLink({ topic, className, children }: { topic: Topic; className?: string; children: ReactNode }) {
  const key = (Object.keys(TOPIC_LABELS) as TopicKey[]).find((k) => TOPIC_LABELS[k] === topic) ?? 'other';
  const href = `?topic=${key}#contact`;
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    window.history.pushState(window.history.state, '', href);
    window.dispatchEvent(new CustomEvent(CONTACT_TOPIC_EVENT, { detail: topic }));
    const target = document.getElementById('contact');
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
