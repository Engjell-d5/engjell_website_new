import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { Breadcrumbs } from '@/components/StructuredData';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import FounderQuestionsForm from '@/components/FounderQuestionsForm';
import { FOUNDER_QUESTIONS_COPY, FOUNDER_QUESTIONS_PATHS, type FqLocale } from '@/lib/founder-questions';

const pad = (n: number) => String(n).padStart(2, '0');

/** /founder-questions and /sq/pyetje-per-themeluesit. See lib/founder-questions.ts. */
export default function FounderQuestionsPage({ locale }: { locale: FqLocale }) {
  const c = FOUNDER_QUESTIONS_COPY[locale];
  const other: FqLocale = locale === 'en' ? 'sq' : 'en';
  const path = FOUNDER_QUESTIONS_PATHS[locale];

  const crumbs =
    locale === 'en'
      ? [
          { name: 'Home', url: '/' },
          { name: 'Founder questions', url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Shqip', url: '/sq' },
          { name: 'Pyetje për themeluesit', url: path },
        ];

  // The six parts and the question numbers each covers, for the hero.
  let count = 0;
  const parts = c.groups.map((g) => {
    const from = count + 1;
    count += g.questions.length;
    return { title: g.title, range: `${pad(from)}–${pad(count)}` };
  });

  return (
    <main id="main-content" lang={locale}>
      <Breadcrumbs items={crumbs} />

      <PageHero
        label={c.label}
        title={
          <>
            {c.titleBefore}
            <span className="text-[var(--primary-mint)]">{c.titleMint}</span>
          </>
        }
        lede={
          <>
            {c.lede.map((p, i) => (
              <p key={i} className={i ? 'mt-4' : undefined}>
                {p}
              </p>
            ))}
          </>
        }
        actions={
          <>
            <a href="#questions" className="btn btn-primary">
              {c.start}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href={FOUNDER_QUESTIONS_PATHS[other]} className="btn btn-secondary" hrefLang={other} lang={other}>
              {c.otherLanguage}
            </Link>
          </>
        }
        aside={
          // PageHero puts the aside above the headline on small screens,
          // which suits a photo but not a list; the form's own headings
          // carry the same parts there.
          <div className="panel-inset hidden p-7 md:block md:p-8">
            <SectionLabel>{c.partsLabel}</SectionLabel>
            <ol className="mt-5">
              {parts.map((p) => (
                <li key={p.title} className="flex items-baseline gap-5 border-t border-[var(--line)] py-3.5">
                  <span className="w-[74px] shrink-0 font-bebas text-[26px] leading-none text-[var(--accent-text)]">
                    {p.range}
                  </span>
                  <span className="text-[15px] leading-snug text-[var(--ink)]">{p.title}</span>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <section id="questions" className="sec-deep scroll-mt-20" aria-labelledby="questions-title">
        <div className="wrap pad-y">
          <div className="max-w-[860px]">
            <SectionLabel>{c.formLabel}</SectionLabel>
            <h2 id="questions-title" className="h-section mt-3.5">
              {c.formTitle}
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[var(--text)]">{c.formNote}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text)]">
              {c.relatedBefore}
              <Link href="/ai-sprint" className="text-link" hrefLang="en">
                {c.sprintLink}
              </Link>
              {c.relatedMiddle}
              <Link href={locale === 'sq' ? '/sq/investim' : '/invest'} className="text-link" hrefLang={locale}>
                {c.investLink}
              </Link>
              {c.relatedAfter}
              {c.englishNote && <span className="text-[var(--muted)]"> {c.englishNote}</span>}
            </p>
            <div className="mt-10">
              <FounderQuestionsForm locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
