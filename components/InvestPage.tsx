import Image from 'next/image';
import InvestForm from '@/components/InvestForm';
import InvestApplyBar from '@/components/InvestApplyBar';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { Num } from '@/components/site/Blocks';
import { Head, Hero, Section } from '@/components/site/Frame';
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

      <Hero
        label={c.heroLabel}
        title={c.heroTitle}
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand">
            <Image
              src="/photos/kosict-listening.jpg"
              alt={c.heroImageAlt}
              fill
              quality={85}
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        }
      >
        <div className="flex max-w-[640px] flex-col gap-4 text-[clamp(17px,1.5vw,19px)] leading-[1.6] text-warm-muted [&_strong]:font-medium [&_strong]:text-ink">
          {c.heroLede.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
          <a href="#apply" className="btn btn-forest">
            {c.applyCta}
          </a>
          <a href="#what" className="link-rule">
            {c.whatCta}
          </a>
        </div>
      </Hero>

      <Section id="what" label={c.whatLabel} title={c.whatTitle} note={c.categoriesNote}>
        <NumberedList items={c.categories} />
      </Section>

      <Section id="where" className="!flex-row flex-wrap !gap-x-16">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <Head id="where" label={c.whereLabel} title={c.whereTitle} />
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-card bg-sand">
            <Image
              src="/photos/adc-audience.jpg"
              alt={c.whereImageAlt}
              fill
              quality={85}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4 text-[17px] leading-[1.65] text-ink-2 [&_strong]:font-medium [&_strong]:text-ink">
          {c.whereBody.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="look-for" label={c.lookLabel} title={c.lookTitle}>
        <RuledColumns items={c.lookingFor} />
        {/* The point where a fitting founder decides; the way in should be right there. */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#apply" className="btn btn-forest">
            {c.lookCta}
          </a>
          <p className="max-w-[40em] text-[15px] text-warm-muted">{c.lookNote}</p>
        </div>
      </Section>

      <Section id="brings" className="!gap-10">
        <div className="flex flex-wrap items-end gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <Head id="brings" label={c.bringsLabel} title={c.bringsTitle} />
            <p className="max-w-[46em] text-[17px] leading-[1.65] text-ink-2">{c.bringsIntro}</p>
          </div>
          <div className="relative aspect-[4/3] w-full min-w-0 max-w-[440px] flex-[1_1_300px] overflow-hidden rounded-card bg-sand">
            <Image
              src="/photos/studio-profile.jpg"
              alt={c.bringsImageAlt}
              fill
              quality={85}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <NumberedList items={c.brings} cols />
        <p className="max-w-[46em] text-[16px] leading-[1.6] text-warm-muted">{c.playbook}</p>
      </Section>

      <Section id="not-for" label={c.notForLabel} title={c.notForTitle} note={c.notForIntro}>
        <RuledColumns items={c.notFor} />
      </Section>

      <section id="apply" className="sec-sand scroll-mt-20" aria-labelledby="apply-title">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-10 py-[clamp(80px,9vw,112px)]">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
            <Head id="apply" label={c.applyLabel} title={c.applyTitle} />
            {c.applyBody.map((p, i) => (
              <p key={i} className="max-w-[34em] text-[17px] leading-[1.65] text-ink-2 [&_strong]:font-medium [&_strong]:text-ink">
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

/** Numbered ruled list: Bebas number in forest, title and body. */
function NumberedList({ items, cols = false }: { items: { title: string; body: string }[]; cols?: boolean }) {
  return (
    <ol className={`grid gap-x-12 ${cols ? 'md:grid-cols-2' : ''}`}>
      {items.map((x, i) => (
        <li key={x.title} className="flex gap-6 border-t border-stone py-6">
          <Num className="w-[48px] shrink-0 text-[40px] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="text-[clamp(20px,2vw,24px)] font-semibold leading-[1.2] tracking-[-0.015em]">{x.title}</h3>
            <p className="max-w-[60em] text-[16px] leading-[1.6] text-ink-2">{x.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Plain ruled rows in two columns. */
function RuledColumns({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="border-t border-stone py-5 text-[17px] leading-[1.55] text-ink">
          {item}
        </li>
      ))}
    </ul>
  );
}
