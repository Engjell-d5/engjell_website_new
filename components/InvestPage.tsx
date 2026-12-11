import Image from 'next/image';
import { Check, X } from 'lucide-react';
import InvestForm from '@/components/InvestForm';
import InvestApplyBar from '@/components/InvestApplyBar';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import { VENTURES } from '@/lib/ventures';
import { INVEST_PATHS, type InvestLocale } from '@/lib/invest';
import { INVEST_COPY } from '@/lib/invest-copy';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

/**
 * /invest and /sq/investim. Copy and its rules are in lib/invest-copy.tsx.
 *
 * Every H2 is phrased as the question a founder would actually type, which is
 * also how a model retrieves. No FAQ schema: it comes back when there are
 * terms to publish, because those are the questions it would not duplicate.
 */
export default function InvestPage({ locale }: { locale: InvestLocale }) {
  const c = INVEST_COPY[locale];

  // The Service schema is the English page's; the Albanian page points at it
  // through hreflang rather than repeating it in a second language.
  const investData = {
    name: 'Angel investment by Engjell Rraklli',
    serviceType: 'Angel investment',
    url: `${siteUrl}${INVEST_PATHS.en}`,
    // Investment comes from Engjell directly or through the ventures, so all
    // three are providers. Read from lib/ventures.ts so retiring or adding one
    // cannot leave this page claiming a company that no longer exists.
    provider: [
      { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Engjell Rraklli' },
      ...VENTURES.map((v) => ({ '@type': 'Organization', '@id': v.entityId, name: v.name, url: v.url })),
    ],
    areaServed: [
      { '@type': 'Country', name: 'Albania' },
      { '@type': 'Country', name: 'Kosovo' },
    ],
    description:
      'Investment and support for B2B productized digital services, services delivered as software and high-ticket B2B products, built in Albania or Kosovo for international markets. division5 will select three companies in 2027, early-stage founders included. Invested by Engjell Rraklli directly or through his ventures, division5 and divisionAI, and coming with office space, marketing and sales support, mentoring on strategy and running the company, customer introductions, and help streamlining and automating delivery.',
  };

  return (
    <main id="main-content" lang={locale}>
      {locale === 'en' && <StructuredData type="Service" data={investData} />}
      <Breadcrumbs items={c.crumbs} />

      <PageHero
        label={c.heroLabel}
        title={c.heroTitle}
        lede={
          <>
            {c.heroLede.map((p, i) => (
              <p key={i} className={i ? 'mt-4' : undefined}>
                {p}
              </p>
            ))}
          </>
        }
        actions={
          <>
            <a href="#apply" className="btn btn-primary">
              {c.applyCta}
            </a>
            <a href="#what" className="btn btn-secondary">
              {c.whatCta}
            </a>
          </>
        }
        image={{ src: '/photos/kosict-listening.jpg', alt: c.heroImageAlt, landscape: true }}
      />

      <section className="sec-light" aria-labelledby="what">
        <div className="wrap pad-y">
          <SectionLabel>{c.whatLabel}</SectionLabel>
          <h2 id="what" className="h-section mt-3.5">
            {c.whatTitle}
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.categories.map((x) => (
              <div key={x.title} className="card">
                <h3 className="text-[32px] leading-[1.02] tracking-[0.03em]">{x.title}</h3>
                <p className="text-[15px] leading-relaxed text-[var(--text)]">{x.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">{c.categoriesNote}</p>
        </div>
      </section>

      <section className="sec-deep" aria-labelledby="where">
        <div className="wrap pad-y flex flex-wrap gap-x-20 gap-y-8">
          <div className="min-w-0 flex-[1_1_480px]">
            <SectionLabel>{c.whereLabel}</SectionLabel>
            <h2 id="where" className="mt-3.5 text-balance text-[clamp(44px,4.6vw,70px)] leading-[0.96]">
              {c.whereTitle}
            </h2>
            <div className="relative mt-10 aspect-[3/2] w-full overflow-hidden bg-[var(--deep)]">
              <Image
                src="/photos/adc-audience.jpg"
                alt={c.whereImageAlt}
                fill
                quality={85}
                sizes="(min-width: 1024px) 580px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_480px] space-y-4 text-[17px] leading-relaxed text-[var(--text)]">
            {c.whereBody.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-dark" aria-labelledby="look-for">
        <div className="wrap pad-y">
          <SectionLabel>{c.lookLabel}</SectionLabel>
          <h2 id="look-for" className="h-section mt-3.5">
            {c.lookTitle}
          </h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {c.lookingFor.map((item) => (
              <li key={item} className="flex gap-4 border-t border-[var(--line)] py-6">
                <Check size={22} className="mt-0.5 shrink-0 text-[var(--primary-mint)]" aria-hidden="true" />
                <span className="text-base leading-relaxed text-[var(--ink)]">{item}</span>
              </li>
            ))}
          </ul>
          {/* The point where a fitting founder decides; the way in should be right there. */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[var(--line)] pt-8">
            <a href="#apply" className="btn btn-primary">
              {c.lookCta}
            </a>
            <p className="text-[15px] text-[var(--text)]">{c.lookNote}</p>
          </div>
        </div>
      </section>

      <section className="sec-light" aria-labelledby="brings">
        <div className="wrap pad-y">
          <div className="flex flex-wrap items-end gap-x-16 gap-y-10">
            <div className="min-w-0 flex-[1_1_480px]">
              <SectionLabel>{c.bringsLabel}</SectionLabel>
              <h2 id="brings" className="h-section mt-3.5">
                {c.bringsTitle}
              </h2>
              <p className="mt-5 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">{c.bringsIntro}</p>
            </div>
            <div className="relative aspect-[4/3] w-full min-w-0 max-w-[480px] flex-[1_1_320px] overflow-hidden bg-[var(--deep)]">
              <Image
                src="/photos/studio-profile.jpg"
                alt={c.bringsImageAlt}
                fill
                quality={85}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {c.brings.map((item, i) => (
              <div key={item.title} className="flex gap-6 border-t border-[var(--line)] py-7">
                <span className="font-bebas text-[44px] leading-none text-[var(--accent-text)]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[30px] leading-[1.02] tracking-[0.03em]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text)]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">{c.playbook}</p>
        </div>
      </section>

      <section className="sec-deep" aria-labelledby="not-for">
        <div className="wrap pad-y">
          <SectionLabel>{c.notForLabel}</SectionLabel>
          <h2 id="not-for" className="h-section mt-3.5">
            {c.notForTitle}
          </h2>
          <p className="mt-5 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">{c.notForIntro}</p>
          <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
            {c.notFor.map((item) => (
              <li key={item} className="flex gap-4 border-t border-[var(--line)] py-6">
                <X size={22} className="mt-0.5 shrink-0 text-[var(--secondary-orange)]" aria-hidden="true" />
                <span className="text-base leading-relaxed text-[var(--ink)]">{item}</span>
              </li>
            ))}
          </ul>
          {/* Readers who recognise themselves above should not leave with
              nothing; the sprint is the same work without the investment. */}
          <p className="mt-10 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">{c.sprint}</p>
        </div>
      </section>

      <section id="apply" className="sec-dark" aria-labelledby="apply-title">
        <div className="wrap pad-y flex flex-wrap gap-x-20 gap-y-10">
          <div className="min-w-0 flex-[1_1_360px]">
            <SectionLabel>{c.applyLabel}</SectionLabel>
            <h2 id="apply-title" className="h-section mt-3.5">
              {c.applyTitle}
            </h2>
            {c.applyBody.map((p, i) => (
              <p key={i} className={`${i ? 'mt-4' : 'mt-5'} max-w-[34em] text-[17px] leading-relaxed text-[var(--text)]`}>
                {p}
              </p>
            ))}
          </div>
          <div className="min-w-0 flex-[1_1_560px]">
            <InvestForm locale={locale} />
          </div>
        </div>
      </section>
      <InvestApplyBar locale={locale} />
    </main>
  );
}
