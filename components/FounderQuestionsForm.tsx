'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Download, Send } from 'lucide-react';
import {
  FOUNDER_QUESTIONS_COPY,
  QUESTION_COUNT,
  SHORT_LABELS,
  type FqLocale,
  type LookingFor,
} from '@/lib/founder-questions';

/**
 * The founder questions as a form (see lib/founder-questions.ts for why it
 * exists and the tone rules).
 *
 * Posts to /api/contact like InvestForm, so it gets the same honeypot, timing
 * check, rate limit and bot-address filter, and lands in the D5 app. The kind
 * tells the route which D5 source to file it under and that this long,
 * free-form text should skip the keyword and link heuristics (a founder
 * writing "we work from home" or pasting three links must not be silently
 * dropped after half an hour of writing).
 *
 * Two things make it usable as a self-help tool rather than only a lead form:
 * the draft is kept in localStorage as they type, and they can download their
 * answers without sending anything.
 *
 * Since the design audit (17 Dec 2026) it is a workbook: one of the six
 * sections at a time, with a progress line, Back and Continue, then a last
 * step to download or send. "Show all questions" puts the long form back.
 * Without JavaScript (and until the saved draft is read) every question shows.
 */

const EMPTY_CONTACT = {
  name: '',
  email: '',
  company: '',
  link: '',
  lookingFor: '' as LookingFor | '',
  website: '', // Honeypot, never saved
};

type Contact = typeof EMPTY_CONTACT;

const pad = (n: number) => String(n).padStart(2, '0');

export default function FounderQuestionsForm({ locale }: { locale: FqLocale }) {
  const c = FOUNDER_QUESTIONS_COPY[locale];
  const storageKey = `founder-questions:${locale}`;

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  // False until the saved draft has been read, so the first save cannot
  // overwrite it with the empty initial state.
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [formStartTime] = useState(() => Date.now());
  const [mode, setMode] = useState<'steps' | 'all'>('steps');
  const [step, setStep] = useState(0);
  // "Clear answers" asks once, inline, when there is something to lose (Edition 08).
  const [confirmClear, setConfirmClear] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Numbering runs across the groups, 1 to 23.
  const numbered = useMemo(() => {
    let n = 0;
    return c.groups.map((g) => ({ ...g, questions: g.questions.map((q) => ({ ...q, n: ++n })) }));
  }, [c.groups]);

  // Restore after mount rather than in the initial state, so the server
  // render and the first client render match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft?.answers && typeof draft.answers === 'object') setAnswers(draft.answers);
        if (draft?.contact && typeof draft.contact === 'object') {
          setContact({ ...EMPTY_CONTACT, ...draft.contact, website: '' });
        }
        if (typeof draft?.step === 'number' && draft.step >= 0 && draft.step <= c.groups.length) setStep(draft.step);
        if (draft?.mode === 'all') setMode('all');
      }
    } catch {
      // Private browsing or a damaged draft: start empty.
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  useEffect(() => {
    if (!ready || sent) return;
    try {
      const { website: _honeypot, ...rest } = contact;
      window.localStorage.setItem(storageKey, JSON.stringify({ answers, contact: rest, step, mode }));
    } catch {
      // Storage full or blocked: the form still works, it just will not remember.
    }
  }, [answers, contact, ready, sent, storageKey, step, mode]);

  const answeredCount = numbered.reduce(
    (n, g) => n + g.questions.filter((q) => (answers[q.id] || '').trim()).length,
    0
  );

  /** What the founder keeps: every question in their language, with their answer. */
  const downloadText = () => {
    const lines = [`${c.titleBefore}${c.titleMint}`, 'engjellrraklli.com', new Date().toISOString().slice(0, 10)];
    for (const g of numbered) {
      lines.push('', '', g.title.toUpperCase());
      for (const q of g.questions) {
        lines.push('', `${q.n}. ${q.q}`, (answers[q.id] || '').trim() || '-');
      }
    }
    return lines.join('\n') + '\n';
  };

  /**
   * What reaches the D5 app. Short English labels instead of the full
   * questions, and only the answered ones, because the app caps a message at
   * 5,000 characters and the questions alone would take 2,000 of them.
   */
  const messageText = () => {
    const looking = c.lookingForOptions.find((o) => o.value === contact.lookingFor);
    const lines = [
      `Topic: Founder questions (${locale === 'sq' ? 'Albanian' : 'English'})`,
      `Looking for: ${looking ? FOUNDER_QUESTIONS_COPY.en.lookingForOptions.find((o) => o.value === looking.value)?.label : 'not said'}`,
      `Company: ${contact.company.trim()}`,
      `Link: ${contact.link.trim() || 'not given'}`,
      `Answered: ${answeredCount} of ${QUESTION_COUNT}`,
    ];
    for (const g of numbered) {
      for (const q of g.questions) {
        const a = (answers[q.id] || '').trim();
        if (a) lines.push('', `${q.n}. ${SHORT_LABELS[q.id] ?? q.q}: ${a}`);
      }
    }
    return lines.join('\n');
  };

  const download = () => {
    const blob = new Blob([downloadText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = c.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const toInvest = contact.lookingFor === 'investment' || contact.lookingFor === 'both';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          message: messageText(),
          website: contact.website,
          formStartTime,
          kind: toInvest ? 'founder-questions-invest' : 'founder-questions',
          company: contact.company,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setSent(true);
        try {
          window.localStorage.removeItem(storageKey);
        } catch {
          // Nothing to clean up.
        }
      } else {
        setError(c.errorGeneric);
      }
    } catch {
      setError(c.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  const setAnswer = (id: string, value: string) => setAnswers((prev) => ({ ...prev, [id]: value }));
  const setField = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  if (sent) {
    return (
      <div className="panel-inset flex flex-col items-center gap-4 p-8 text-center md:p-10">
        <CheckCircle2 className="h-10 w-10 text-[var(--accent-text)]" aria-hidden="true" />
        <h3 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.02em]">{c.sentTitle}</h3>
        <p className="max-w-md text-sm leading-relaxed text-[var(--text)]">{c.sentBody}</p>
        <button type="button" onClick={download} className="btn btn-secondary mt-2">
          <Download className="h-4 w-4" aria-hidden="true" />
          {c.download}
        </button>
      </div>
    );
  }

  const field = 'w-full field p-3 text-sm font-sans disabled:opacity-50';
  const total = numbered.length;
  // Until the draft is read (and without JavaScript) the whole form shows.
  const stepped = ready && mode === 'steps';
  const showGroup = (i: number) => !stepped || step === i;
  const showSend = !stepped || step === total;

  const go = (to: number) => {
    setStep(to);
    requestAnimationFrame(() => {
      const el = topRef.current;
      if (!el) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      el.focus({ preventScroll: true });
    });
  };

  return (
    <form className="panel-inset p-7 md:p-10" onSubmit={handleSubmit}>
      <div ref={topRef} tabIndex={-1} className="scroll-mt-28" style={{ outline: 'none', boxShadow: 'none' }}>
        {ready && (
          <div className="mb-10 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <p className="text-[14px] font-medium text-[var(--ink)]" aria-live="polite">
                {stepped ? (step < total ? c.sectionOf(step + 1, total) : c.sendStep) : c.formTitle}
              </p>
              <button
                type="button"
                className="text-[14px] font-medium text-[var(--forest)] underline underline-offset-4 hover:no-underline"
                onClick={() => setMode(stepped ? 'all' : 'steps')}
              >
                {stepped ? c.showAll : c.showSteps}
              </button>
            </div>
            {stepped && (
              <ol className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total + 1}, minmax(0, 1fr))` }} aria-hidden="true">
                {Array.from({ length: total + 1 }, (_, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => go(i)}
                      className={`block h-[5px] w-full rounded-full transition-colors ${i <= step ? 'bg-[var(--forest)]' : 'bg-[var(--line)]'}`}
                    />
                  </li>
                ))}
              </ol>
            )}
            <p className="text-[14px] leading-relaxed text-[var(--text)]">
              {c.saved}{' '}
              {!confirmClear && (
                <button
                  type="button"
                  className="font-medium text-[var(--forest)] underline underline-offset-4 hover:no-underline"
                  onClick={() => {
                    const hasSomething = answeredCount > 0 || Object.values(contact).some((v) => String(v).trim());
                    if (hasSomething) setConfirmClear(true);
                  }}
                >
                  {c.clear}
                </button>
              )}
            </p>
            {confirmClear && (
              <div role="group" aria-label={c.clear} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
                <span className="text-[var(--ink)]">{c.clearConfirm}</span>
                <button
                  type="button"
                  className="font-medium text-[var(--forest)] underline underline-offset-4 hover:no-underline"
                  onClick={() => {
                    setAnswers({});
                    setContact(EMPTY_CONTACT);
                    setStep(0);
                    setConfirmClear(false);
                    try {
                      window.localStorage.removeItem(storageKey);
                    } catch {
                      // Nothing stored.
                    }
                  }}
                >
                  {c.clearYes}
                </button>
                <button
                  type="button"
                  className="font-medium text-[var(--ink-2)] underline underline-offset-4 hover:no-underline"
                  onClick={() => setConfirmClear(false)}
                >
                  {c.clearNo}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className={stepped ? '' : 'space-y-14'}>
        {numbered.map((g, gi) =>
          showGroup(gi) ? (
            <fieldset key={g.title} className="space-y-8">
              <legend className="mb-8 text-[clamp(26px,2.4vw,34px)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                {g.title}
              </legend>
              {g.questions.map((q) => (
                <div key={q.id} className="flex gap-5">
                  <span
                    className="w-10 shrink-0 font-bebas text-[34px] leading-none text-[var(--accent-text)]"
                    aria-hidden="true"
                  >
                    {pad(q.n)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <label htmlFor={`fq-${q.id}`} className="block text-base leading-relaxed text-[var(--ink)]">
                      {q.q}
                    </label>
                    {q.kind === 'text' ? (
                      <textarea
                        id={`fq-${q.id}`}
                        rows={3}
                        maxLength={2000}
                        value={answers[q.id] || ''}
                        onChange={(e) => setAnswer(q.id, e.target.value)}
                        disabled={loading}
                        className={`${field} mt-3 resize-y`}
                      />
                    ) : (
                      <select
                        id={`fq-${q.id}`}
                        value={answers[q.id] || ''}
                        onChange={(e) => setAnswer(q.id, e.target.value)}
                        disabled={loading}
                        className={`${field} mt-3`}
                      >
                        <option value="">{c.select}</option>
                        {q.options.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              ))}
              {stepped && (
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-6">
                  {gi > 0 && (
                    <button type="button" className="btn btn-secondary" onClick={() => go(gi - 1)}>
                      ← {c.back}
                    </button>
                  )}
                  <button type="button" className="btn btn-primary" onClick={() => go(gi + 1)}>
                    {c.next} →
                  </button>
                  <span className="meta ml-auto">{c.answered(answeredCount, QUESTION_COUNT)}</span>
                </div>
              )}
            </fieldset>
          ) : null,
        )}

        {showSend && (
          <fieldset className={`space-y-6 ${stepped ? '' : 'border-t border-[var(--line)] pt-12'}`}>
            <legend className="sr-only">{c.aboutTitle}</legend>
            <div>
              <p className="text-[clamp(26px,2.4vw,34px)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink)]" aria-hidden="true">
                {c.aboutTitle}
              </p>
              <p className="mt-2 text-sm text-[var(--text)]">{c.aboutNote}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fq-name" className="form-label">{c.name}</label>
                <input id="fq-name" name="name" type="text" autoComplete="name" value={contact.name}
                  onChange={setField} required disabled={loading} className={field} />
              </div>
              <div>
                <label htmlFor="fq-email" className="form-label">{c.email}</label>
                <input id="fq-email" name="email" type="email" autoComplete="email" value={contact.email}
                  onChange={setField} required disabled={loading} className={field} />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fq-company" className="form-label">{c.company}</label>
                <input id="fq-company" name="company" type="text" autoComplete="organization" value={contact.company}
                  onChange={setField} required disabled={loading} className={field} />
              </div>
              <div>
                <label htmlFor="fq-link" className="form-label">
                  {c.website} <span className="text-[var(--text-meta)]">{c.optional}</span>
                </label>
                <input id="fq-link" name="link" type="text" inputMode="url" placeholder="https://" value={contact.link}
                  onChange={setField} disabled={loading} className={field} />
              </div>
            </div>

            <div>
              <label htmlFor="fq-looking" className="form-label">{c.lookingFor}</label>
              <select id="fq-looking" name="lookingFor" value={contact.lookingFor} onChange={setField}
                required disabled={loading} className={field}>
                <option value="" disabled>{c.select}</option>
                {c.lookingForOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Honeypot: hidden from people, filled in by naive bots. */}
            <input type="text" name="website" value={contact.website} onChange={setField}
              tabIndex={-1} autoComplete="off" aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px' }} />

            {error && <p role="alert" className="text-sm text-[var(--secondary-orange)]">{error}</p>}

            <p className="meta" aria-live="polite">{c.answered(answeredCount, QUESTION_COUNT)}</p>

            <div className="flex flex-wrap gap-3">
              {stepped && (
                <button type="button" className="btn btn-secondary" onClick={() => go(total - 1)}>
                  ← {c.back}
                </button>
              )}
              <button type="submit" disabled={loading} className="btn btn-primary">
                <Send className="h-4 w-4" aria-hidden="true" />
                {loading ? c.sending : c.send}
              </button>
              <button type="button" onClick={download} disabled={loading} className="btn btn-secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                {c.download}
              </button>
            </div>
          </fieldset>
        )}
      </div>
    </form>
  );
}
