import Image from 'next/image';
import InvestForm from '@/components/InvestForm';
import InvestApplyBar from '@/components/InvestApplyBar';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { Rule } from '@/components/site/Frame';
import { VENTURES } from '@/lib/ventures';
import { INVEST_PATHS, type InvestLocale } from '@/lib/invest';
import { INVEST_COPY } from '@/lib/invest-copy';
import Motion from '@/components/site/Motion';
import '@/app/invest/invest.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

/**
 * /invest and /sq/investim. Copy and its rules are in lib/invest-copy.tsx.
 * Layout in the Open Spread style of Story, Companies and Work with me
 * (16 Dec 2026): the opening beside the 2027 plan, his line on pine with the
 * jury photo, three ruled rows of what he invests in, the where spread, what
 * comes with the money, the criteria beside where he is least useful, and
 * the application with its form. Styles: app/invest/invest.css (iv-).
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
    <main id="main-content" lang={locale} className="iv">
      {locale === 'en' && <StructuredData type="Service" data={investData} />}
      <Breadcrumbs items={c.crumbs} />

      {/* Opening, beside the 2027 plan */}
      <section className="iv-hero" aria-labelledby="invest-title">
        <div className="wrap iv-grid">
          <div className="iv-hero-copy">
            <Rule />
            <p className="eyebrow">{c.heroLabel}</p>
            <h1 id="invest-title">{c.heroTitle}</h1>
            <p className="iv-lead">{c.heroLede[0]}</p>
            {c.heroLede.slice(1, 2).map((p, i) => (
              <p key={i} className="iv-body">
                {p}
              </p>
            ))}
            <div className="iv-actions">
              <a href="#apply" className="btn btn-primary">
                {c.applyCta} <span aria-hidden="true">↓</span>
              </a>
              <a href="#what" className="iv-arrow">
                {c.whatCta} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <aside className="iv-plan" aria-label={c.planLabel}>
            <p className="eyebrow">{c.planLabel}</p>
            <p className="num iv-year" aria-hidden="true">
              2027
            </p>
            {c.heroLede.slice(2).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </aside>
        </div>
      </section>

      {/* Why I invest: his line on pine, the jury photo, the reason */}
      <section id="why" className="iv-why" aria-labelledby="why-title">
        <div className="wrap">
          <div className="iv-grid iv-head">
            <div className="iv-heading">
              <p className="eyebrow iv-muted">{c.whyLabel}</p>
              <h2 id="why-title" data-m="lines">
                {c.whyTitle}
              </h2>
            </div>
          </div>
          <div className="iv-grid iv-why-grid">
            <figure className="iv-statement">
              <blockquote>“{c.quote}”</blockquote>
              <figcaption>{c.quoteBy}</figcaption>
            </figure>
            <figure className="iv-jury">
              <div className="iv-photo" data-m="photo">
                <Image
                  src="/photos/jury-albanian-skills-2024.jpg"
                  alt={c.juryAlt}
                  width={1400}
                  height={1131}
                  quality={85}
                  sizes="(min-width: 1440px) 560px, (min-width: 780px) 40vw, 80vw"
                  style={{ objectPosition: '50% 42%' }}
                />
              </div>
              <figcaption className="iv-caption">{c.juryCaption}</figcaption>
            </figure>
            <div className="iv-why-copy">
              {c.whyBody.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What I invest in: three ruled rows */}
      <section id="what" className="iv-what" aria-labelledby="what-title">
        <div className="wrap">
          <div className="iv-grid iv-head">
            <div className="iv-heading">
              <p className="eyebrow iv-muted">{c.whatLabel}</p>
              <h2 id="what-title" data-m="lines">
                {c.whatTitle}
              </h2>
            </div>
            <p className="iv-summary">{c.categoriesNote}</p>
          </div>
          <ol className="iv-rows">
            {c.categories.map((x, i) => (
              <li key={x.title} className="iv-row">
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Where: built here, sold abroad */}
      <section id="where" className="iv-where" aria-labelledby="where-title">
        <div className="wrap iv-grid">
          <figure className="iv-where-photo">
            <div className="iv-photo" data-m="photo">
              <Image
                src="/photos/adc-audience.jpg"
                alt={c.whereImageAlt}
                width={1600}
                height={1200}
                quality={85}
                sizes="(min-width: 780px) 40vw, 92vw"
              />
            </div>
          </figure>
          <div className="iv-where-copy">
            <p className="eyebrow iv-muted">{c.whereLabel}</p>
            <h2 id="where-title" data-m="lines">
              {c.whereTitle}
            </h2>
            {c.whereBody.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What comes with the money */}
      <section id="brings" className="iv-brings" aria-labelledby="brings-title">
        <div className="wrap">
          <div className="iv-grid iv-brings-head">
            <div className="iv-heading">
              <p className="eyebrow iv-muted">{c.bringsLabel}</p>
              <h2 id="brings-title" data-m="lines">
                {c.bringsTitle}
              </h2>
              <p className="iv-brings-intro">{c.bringsIntro}</p>
            </div>
            <figure className="iv-brings-photo">
              <div className="iv-photo" data-m="photo">
                <Image
                  src="/photos/studio-profile.jpg"
                  alt={c.bringsImageAlt}
                  width={2000}
                  height={1500}
                  quality={85}
                  sizes="(min-width: 780px) 36vw, 92vw"
                  style={{ objectPosition: '48% 46%' }}
                />
              </div>
            </figure>
          </div>
          <ol className="iv-brings-list">
            {c.brings.map((x, i) => (
              <li key={x.title}>
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </li>
            ))}
          </ol>
          <p className="iv-playbook">{c.playbook}</p>
        </div>
      </section>

      {/* What I look for, beside where I'm least useful */}
      <section className="iv-fit" aria-label={`${c.lookLabel} · ${c.notForLabel}`}>
        <div className="wrap iv-grid">
          <div id="look-for" className="iv-look">
            <p className="eyebrow iv-muted">{c.lookLabel}</p>
            <h2 data-m="lines">{c.lookTitle}</h2>
            <ol>
              {c.lookingFor.map((body, i) => (
                <li key={body}>
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <div className="iv-actions">
              <a href="#apply" className="btn btn-primary">
                {c.lookCta} <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="iv-note">{c.lookNote}</p>
          </div>
          <aside id="not-for" className="iv-notfor">
            <p className="eyebrow iv-muted">{c.notForLabel}</p>
            <h2>{c.notForTitle}</h2>
            <p className="iv-notfor-intro">{c.notForIntro}</p>
            <ul>
              {c.notFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="iv-apply" aria-labelledby="apply-title">
        <div className="wrap iv-grid">
          <div className="iv-apply-copy">
            <p className="eyebrow iv-muted">{c.applyLabel}</p>
            <h2 id="apply-title" data-m="lines">
              {c.applyTitle}
            </h2>
            <ol>
              {c.applyBody.map((p, i) => (
                <li key={i}>
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="iv-form-panel">
            <InvestForm locale={locale} />
          </div>
        </div>
      </section>
      <InvestApplyBar locale={locale} />
      <Motion />
    </main>
  );
}
