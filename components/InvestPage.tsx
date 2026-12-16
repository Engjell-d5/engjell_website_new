import Image from 'next/image';
import InvestForm from '@/components/InvestForm';
import InvestApplyBar from '@/components/InvestApplyBar';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { Num } from '@/components/site/Blocks';
import { Head, Hero, Rule, Section } from '@/components/site/Frame';
import RingTile from '@/components/site/RingTile';
import { VENTURES } from '@/lib/ventures';
import { INVEST_PATHS, type InvestLocale } from '@/lib/invest';
import { INVEST_COPY } from '@/lib/invest-copy';
import Motion from '@/components/site/Motion';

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
      'Investment and support for B2B productized digital services, services delivered as software and high-ticket B2B products, built in Albania or Kosovo for international markets. division5 plans to select three companies in 2027, early-stage founders included. Invested by Engjell Rraklli directly or through his ventures, division5 and divisionAI, and coming with office space, marketing and sales support, mentoring on strategy and running the company, customer introductions, and help streamlining and automating delivery.',
  };

  return (
    <main id="main-content" lang={locale}>
      {locale === 'en' && <StructuredData type="Service" data={investData} />}
      <Breadcrumbs items={c.crumbs} />

      <Hero
        label={c.heroLabel}
        title={c.heroTitle}
        aside={<RingTile className="aspect-square w-full" />}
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

      {/* Why I invest: the pine statement right after the hero (layout and copy master, 16 Dec 2026). */}
      <section id="why" className="sec-forest scroll-mt-20" aria-labelledby="why-title">
        <div className="wrap py-major">
          <div className="flex max-w-[760px] flex-col gap-6">
            <div>
              <Rule />
              <p className="eyebrow">{c.whyLabel}</p>
            </div>
            <h2 id="why-title" className="h-big !text-paper">
              {c.whyTitle}
            </h2>
            {c.whyBody.map((p, i) => (
              <p key={i} className="text-[clamp(19px,1.6vw,22px)] leading-[1.55] text-paper">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <Section id="what" afterBand label={c.whatLabel} title={c.whatTitle} note={c.categoriesNote}>
        <NumberedColumns items={c.categories} />
      </Section>

      {/* Where: 7:5 editorial split with the Albania and Kosovo context photo. */}
      <Section id="where" label={c.whereLabel} title={c.whereTitle}>
        <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 text-body text-ink-2 lg:col-span-7 lg:pr-10 [&_strong]:font-medium [&_strong]:text-ink">
            {c.whereBody.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div data-m="photo" className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand lg:col-span-5">
            <Image
              src="/photos/adc-audience.jpg"
              alt={c.whereImageAlt}
              fill
              quality={85}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section id="look-for" label={c.lookLabel} title={c.lookTitle}>
        <ol className="border-b border-stone">
          {c.lookingFor.map((body, i) => (
            <li key={body} className="flex gap-6 border-t border-stone py-5">
              <Num className="w-[48px] shrink-0 text-[36px] leading-none !text-forest">{String(i + 1).padStart(2, '0')}</Num>
              <p className="max-w-[52em] text-body text-ink">{body}</p>
            </li>
          ))}
        </ol>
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
            <p className="max-w-[46em] text-body text-ink-2">{c.bringsIntro}</p>
          </div>
          <div data-m="photo" className="relative aspect-[4/3] w-full min-w-0 max-w-[440px] flex-[1_1_300px] overflow-hidden rounded-card bg-sand">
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

      <Section id="not-for" band className="!flex-row flex-wrap !gap-x-16">
        <div className="min-w-0 flex-[1_1_380px]">
          <Head id="not-for" label={c.notForLabel} title={c.notForTitle} note={c.notForIntro} />
        </div>
        <ul className="min-w-0 flex-[1_1_520px] border-b border-stone">
          {c.notFor.map((item) => (
            <li key={item} className="border-t border-stone py-5 text-body text-ink">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <section id="apply" className="sec-paper scroll-mt-20" aria-labelledby="apply-title">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-10 py-std">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
            <Head id="apply" label={c.applyLabel} title={c.applyTitle} />
            <ol className="flex flex-col">
              {c.applyBody.map((p, i) => (
                <li key={i} className="flex gap-5 border-t border-stone py-5">
                  <Num className="w-[40px] shrink-0 text-[32px] leading-none !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                  <p className="max-w-[34em] text-body text-ink-2 [&_strong]:font-medium [&_strong]:text-ink">{p}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 flex-[1_1_560px]">
            <InvestForm locale={locale} />
          </div>
        </div>
      </section>
      <InvestApplyBar locale={locale} />
      <Motion />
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

/** Numbered columns: a Bebas number, an optional title and the body. Three across, or four with `four`. */
function NumberedColumns({ items, four = false }: { items: { title?: string; body: string }[]; four?: boolean }) {
  return (
    <ol className={`grid gap-x-10 gap-y-2 md:grid-cols-2 ${four ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map((x, i) => (
        <li key={x.title ?? x.body} className="flex flex-col gap-3 border-t border-stone pb-6 pt-6">
          <Num className="text-[44px] leading-none !text-forest">{String(i + 1).padStart(2, '0')}</Num>
          {x.title && <h3 className="text-[clamp(20px,2vw,24px)] font-semibold leading-[1.2] tracking-[-0.015em]">{x.title}</h3>}
          <p className={`text-ink-2 ${x.title ? 'text-[16px] leading-[1.6]' : 'text-body !text-ink'}`}>{x.body}</p>
        </li>
      ))}
    </ol>
  );
}
