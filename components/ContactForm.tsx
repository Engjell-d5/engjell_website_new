'use client';

import { useEffect, useState } from 'react';

// The reasons people write (copy master Edition 08): stable keys for links
// (/work?topic=talent#contact) and the labels the visitor sees.
export const TOPIC_LABELS = {
  talent: 'Finding talent (division5)',
  ai: 'AI-powered business systems (divisionAI)',
  speaking: 'Speaking',
  investing: 'Investing',
  other: 'Something else',
} as const;
export type TopicKey = keyof typeof TOPIC_LABELS;
export type Topic = (typeof TOPIC_LABELS)[TopicKey];
const TOPICS = Object.values(TOPIC_LABELS) as Topic[];

/** The topic named in the address (?topic=talent), if it is one we know; anything else is ignored. */
export function topicFromSearch(search: string): Topic | null {
  const key = new URLSearchParams(search).get('topic');
  const alias: Record<string, TopicKey> = { team: 'talent' };
  const k = key && (alias[key] ?? key);
  return k && k in TOPIC_LABELS ? TOPIC_LABELS[k as TopicKey] : null;
}

/** Fired by components/site/TopicLink so a link to #contact can pick the topic. */
export const CONTACT_TOPIC_EVENT = 'contact-topic';

/**
 * The contact form on /work#contact. Posts to the existing /api/contact
 * route (spam checks, database row, forward to D5). The topic and company
 * travel in the message body so they reach the inbox without a schema
 * change; company is also sent on its own, which the D5 forward reads.
 */
export default function ContactForm({ defaultTopic }: { defaultTopic?: Topic } = {}) {
  // Nothing is preselected: a general "write to me" link must not file the
  // message under division5 (live-site review, 17 Dec 2026). A topic comes
  // from ?topic= or a TopicLink, or from the visitor's own tap.
  const [topic, setTopic] = useState<Topic | null>(defaultTopic ?? null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    website: '', // Honeypot field
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [formStartTime] = useState(Date.now());

  // /work?topic=speaking#contact picks the topic, on arrival and when the
  // address changes on the page (back/forward). Unknown values are ignored,
  // and nothing the visitor typed is cleared.
  useEffect(() => {
    const fromUrl = () => {
      const t = topicFromSearch(window.location.search);
      if (t) setTopic(t);
    };
    fromUrl();
    window.addEventListener('popstate', fromUrl);
    window.addEventListener('hashchange', fromUrl);
    return () => {
      window.removeEventListener('popstate', fromUrl);
      window.removeEventListener('hashchange', fromUrl);
    };
  }, []);

  useEffect(() => {
    const onTopic = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      if ((TOPICS as string[]).includes(t)) setTopic(t as Topic);
    };
    window.addEventListener(CONTACT_TOPIC_EVENT, onTopic);
    return () => window.removeEventListener(CONTACT_TOPIC_EVENT, onTopic);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (!formData.message.trim()) {
      setError('Tell me a little about what you’re working on.');
      return;
    }
    setLoading(true);

    const header = [`Topic: ${topic ?? 'Not chosen'}`, formData.company.trim() && `Company: ${formData.company.trim()}`]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: `${header}\n\n${formData.message}`,
          // Investing enquiries are filed with the pitches in D5.
          ...(topic === 'Investing' ? { kind: 'invest' } : {}),
          website: formData.website,
          formStartTime,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setSent(true);
      } else {
        setError('Your message couldn’t be sent. Please try again or email me directly.');
      }
    } catch {
      setError('Your message couldn’t be sent. Please try again or email me directly.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-card border border-stone bg-card p-8 md:p-10" role="status">
        <p className="text-[clamp(24px,2.4vw,30px)] font-medium leading-tight tracking-[-0.02em] text-ink">
          Thanks for reaching out. Your message has been sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setFormData({ name: '', email: '', company: '', message: '', website: '' });
          }}
          className="link-rule mt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = 'field w-full px-4 text-[16px] disabled:opacity-50';

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="form-label">What is it about? (optional)</legend>
        <div className="flex flex-wrap gap-2.5" role="group">
          {TOPICS.map((t) => (
            <button key={t} type="button" className="pill" aria-pressed={topic === t} onClick={() => setTopic(t)} disabled={loading}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="form-label">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={loading}
            className={`${field} h-14`}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="form-label">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
            className={`${field} h-14`}
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-company" className="form-label">
          Company (optional)
        </label>
        <input
          id="contact-company"
          type="text"
          name="company"
          autoComplete="organization"
          value={formData.company}
          onChange={handleChange}
          disabled={loading}
          className={`${field} h-14`}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="form-label">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={6}
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          disabled={loading}
          className={`${field} min-h-[160px] resize-y py-3`}
        />
      </div>
      {/* Honeypot field - hidden from users but visible to bots */}
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />
      {error && (
        <p role="alert" className="text-[15px] text-[var(--secondary-orange)]">
          {error}
        </p>
      )}
      <button type="submit" disabled={loading} className="btn btn-forest self-start">
        {loading ? 'Sending your message…' : 'Send message'}
      </button>
    </form>
  );
}
