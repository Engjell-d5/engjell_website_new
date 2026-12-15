'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { deadlineFor, type InvestLocale } from '@/lib/invest';

/**
 * Application form for /invest and /sq/investim.
 *
 * Posts to /api/contact rather than a new endpoint. That route already carries
 * the honeypot, the timing check, the per-IP rate limit and the bot-address
 * filter, and everything lands in one inbox. The structured answers are folded
 * into the message body, which is the same trick ContactForm uses for its topic
 * field — it keeps the enquiry readable without a schema change.
 *
 * The qualifying questions are deliberately concrete. "Tell me about your
 * business" produces a paragraph that could describe anything; asking for
 * monthly revenue and where the company operates produces an answer that can be
 * triaged in ten seconds.
 *
 * The Albanian form shows Albanian labels but submits the English option
 * values and English field labels, so every application reads the same in the
 * D5 app; a "Language" line says which page it came from. The founder's own
 * free text arrives as written.
 */

type Option = { value: string; sq: string };

const GEOGRAPHIES: Option[] = [
  { value: 'Albania', sq: 'Shqipëri' },
  { value: 'Kosovo', sq: 'Kosovë' },
  { value: 'Both', sq: 'Të dyja' },
  { value: 'Elsewhere', sq: 'Diku tjetër' },
];

/**
 * Where the customers are is the strongest signal on the page, so it is asked
 * here rather than discovered on a call. "No paying customers yet" is a valid
 * answer: the call is open to early-stage founders.
 */
const CUSTOMERS: Option[] = [
  { value: 'Europe', sq: 'Evropë' },
  { value: 'United States', sq: 'Shtetet e Bashkuara' },
  { value: 'Both Europe and the US', sq: 'Edhe Evropë, edhe SHBA' },
  { value: 'Only local customers so far', sq: 'Deri tani vetëm klientë vendas' },
  { value: 'No paying customers yet', sq: 'Ende pa klientë që paguajnë' },
];

const MODELS: Option[] = [
  { value: 'Productized digital service', sq: 'Shërbim dixhital i produktizuar' },
  { value: 'Services as software, AI delivered', sq: 'Shërbime si softuer, të ofruara me AI' },
  { value: 'High-ticket B2B product', sq: 'Produkt B2B me vlerë të lartë' },
  { value: 'None of these exactly, explained below', sq: 'Asnjë prej tyre saktësisht, e shpjegoj më poshtë' },
];

const REVENUE: Option[] = [
  { value: 'Pre-revenue', sq: 'Ende pa të ardhura' },
  { value: 'Under €5k / month', sq: 'Nën 5k € / muaj' },
  { value: '€5k – €20k / month', sq: '5k – 20k € / muaj' },
  { value: '€20k – €50k / month', sq: '20k – 50k € / muaj' },
  { value: 'Over €50k / month', sq: 'Mbi 50k € / muaj' },
];

const COPY = {
  en: {
    banner: ['First batch closes ', '. Later applications go into the next batch.'],
    name: 'Your name',
    email: 'Email',
    company: 'Company',
    link: 'Website or deck',
    optional: '(optional)',
    geography: 'Where do you operate?',
    customers: 'Where are your paying customers today?',
    model: 'Which describes you better?',
    revenue: 'Monthly revenue today',
    business: 'What does the business do, and who pays for it?',
    ask: 'What do you need from me? Be specific.',
    select: 'Select',
    send: 'Send application',
    sending: 'Sending…',
    sentTitle: 'Application received',
    sentBody:
      'I read every application myself. If it’s a fit, you’ll hear from me within a week. If it’s not, I’ll still tell you, so you’re not left waiting.',
    failed: 'Failed to send application',
    generic: 'Something went wrong on our side. Please try again, or email info@engjellrraklli.com directly.',
  },
  sq: {
    banner: ['Raundi i parë mbyllet më ', '. Aplikimet e mëvonshme kalojnë në raundin e radhës.'],
    name: 'Emri juaj',
    email: 'Email',
    company: 'Kompania',
    link: 'Faqja e internetit ose prezantimi',
    optional: '(opsionale)',
    geography: 'Ku operoni?',
    customers: 'Ku janë sot klientët tuaj që paguajnë?',
    model: 'Cila ju përshkruan më mirë?',
    revenue: 'Të ardhurat mujore sot',
    business: 'Çfarë bën biznesi dhe kush paguan për të?',
    ask: 'Çfarë ju duhet vërtet? Jini konkretë.',
    select: 'Zgjidhni',
    send: 'Dërgo aplikimin',
    sending: 'Po dërgohet…',
    sentTitle: 'Aplikimi u mor',
    sentBody:
      'I lexoj vetë. Nëse përshtatet, do t’ju shkruaj brenda një jave, dhe nëse jo, do t’jua them gjithsesi, në vend që t’ju lë në pritje.',
    failed: 'Aplikimi nuk u dërgua',
    generic: 'Diçka shkoi keq nga ana jonë. Provoni përsëri, ose shkruani direkt te info@engjellrraklli.com.',
  },
} as const;

const EMPTY = {
  name: '',
  email: '',
  company: '',
  link: '',
  geography: '',
  customers: '',
  model: '',
  revenue: '',
  business: '',
  ask: '',
  website: '', // Honeypot
};

export default function InvestForm({ locale = 'en' }: { locale?: InvestLocale }) {
  const t = COPY[locale];
  const label = (o: Option) => (locale === 'sq' ? o.sq : o.value);

  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [formStartTime] = useState(Date.now());

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const body = [
      'Topic: Investment application',
      `Language: ${locale === 'sq' ? 'Albanian (/sq/investim)' : 'English (/invest)'}`,
      '',
      `Company: ${form.company}`,
      `Link: ${form.link || 'not given'}`,
      `Operates in: ${form.geography}`,
      `Paying customers in: ${form.customers}`,
      `Model: ${form.model}`,
      `Revenue: ${form.revenue}`,
      '',
      'What the business does:',
      form.business,
      '',
      'What they want from me:',
      form.ask,
    ].join('\n');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: body,
          website: form.website,
          formStartTime,
          // Marks this as an investment pitch so the D5 app files it under
          // its own source, with the real company attached, instead of it
          // reading as a generic contact message.
          kind: 'invest',
          company: form.company,
        }),
      });

      const data = await response.json();
      if (response.ok) setSent(true);
      // The API's own messages are English; on the Albanian page a plain
      // Albanian failure line reads better than a mixed-language one.
      else setError(locale === 'sq' ? t.failed : data.error || t.failed);
    } catch {
      setError(t.generic);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="panel-inset flex flex-col items-center gap-4 p-8 text-center md:p-10">
        <CheckCircle2 className="h-10 w-10 text-[var(--accent-text)]" aria-hidden="true" />
        <h3 className="text-[36px] font-medium leading-[1.1] tracking-[-0.02em]">{t.sentTitle}</h3>
        <p className="max-w-xs text-sm text-[var(--text)]">{t.sentBody}</p>
      </div>
    );
  }

  const field =
    'w-full field p-3 text-sm font-montserrat disabled:opacity-50';

  const select = (name: 'geography' | 'customers' | 'model' | 'revenue', text: string, options: Option[]) => (
    <div>
      <label htmlFor={`invest-${name}`} className="form-label">{text}</label>
      <select id={`invest-${name}`} name={name} value={form[name]}
        onChange={handleChange} required disabled={loading} className={field}>
        <option value="" disabled>{t.select}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{label(o)}</option>)}
      </select>
    </div>
  );

  return (
    <div className="panel-inset flex flex-col p-7 md:p-10">
      <p className="mb-6 border-l-2 border-[var(--primary-mint)] pl-3 text-sm text-[var(--text)]">
        {t.banner[0]}
        <strong className="text-[var(--ink)]">{deadlineFor(locale)}</strong>
        {t.banner[1]}
      </p>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="invest-name" className="form-label">{t.name}</label>
            <input id="invest-name" name="name" type="text" autoComplete="name"
              value={form.name} onChange={handleChange} required disabled={loading}
              className={field} />
          </div>
          <div>
            <label htmlFor="invest-email" className="form-label">{t.email}</label>
            <input id="invest-email" name="email" type="email" autoComplete="email"
              value={form.email} onChange={handleChange} required disabled={loading}
              className={field} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="invest-company" className="form-label">{t.company}</label>
            <input id="invest-company" name="company" type="text" autoComplete="organization"
              value={form.company} onChange={handleChange} required disabled={loading}
              className={field} />
          </div>
          <div>
            <label htmlFor="invest-link" className="form-label">
              {t.link} <span className="text-[var(--text-meta)]">{t.optional}</span>
            </label>
            <input id="invest-link" name="link" type="text" inputMode="url"
              placeholder="https://"
              value={form.link} onChange={handleChange} disabled={loading}
              className={field} />
          </div>
        </div>

        {select('geography', t.geography, GEOGRAPHIES)}
        {select('customers', t.customers, CUSTOMERS)}
        {select('model', t.model, MODELS)}
        {select('revenue', t.revenue, REVENUE)}

        <div>
          <label htmlFor="invest-business" className="form-label">{t.business}</label>
          <textarea id="invest-business" name="business" rows={4}
            value={form.business} onChange={handleChange} required disabled={loading}
            className={`${field} resize-none`} />
        </div>

        <div>
          <label htmlFor="invest-ask" className="form-label">{t.ask}</label>
          <textarea id="invest-ask" name="ask" rows={3}
            value={form.ask} onChange={handleChange} required disabled={loading}
            className={`${field} resize-none`} />
        </div>

        {/* Honeypot: hidden from people, filled in by naive bots. */}
        <input type="text" name="website" value={form.website} onChange={handleChange}
          tabIndex={-1} autoComplete="off" aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px' }} />

        {error && <p role="alert" className="text-sm text-[var(--secondary-orange)]">{error}</p>}

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          <Send className="h-4 w-4" aria-hidden="true" />
          {loading ? t.sending : t.send}
        </button>
      </form>
    </div>
  );
}
