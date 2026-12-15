'use client';

import type { ReactNode } from 'react';
import { CONTACT_TOPIC_EVENT, type Topic } from '@/components/ContactForm';

/** An in-page link to #contact that also picks the contact form's topic. */
export default function TopicLink({
  topic,
  href = '#contact',
  className,
  children,
}: {
  topic: Topic;
  href?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(CONTACT_TOPIC_EVENT, { detail: topic }))}
    >
      {children}
    </a>
  );
}
