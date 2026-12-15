import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { VENTURES } from '@/lib/ventures';
import { PROOF } from '@/lib/proof';
import { ClientLogos, Num, PageIntro, SectionHead } from '@/components/site/Blocks';

/* Companies (docs/redesign-2026-12/pages/companies.html). */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';
const FOUNDER = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Engjell Rraklli',
  url: siteUrl,
} as const;

export const metadata: Metadata = createMetadata({
  title: 'Companies: division5 and divisionAI',
  description:
    'The companies Engjell Rraklli built in Tirana: division5, engineers from across the Balkans working with companies in Europe since 2015, and divisionAI, founded in 2025.',
  path: '/ventures',
});

// What each company is, beyond the one-line description the Organization
// schema carries (brand platform wording, docs/redesign-2026-12).
const DETAIL: Record<string, string> = {
  division5: 'Started with no money and no connections, and built one happy client at a time.',
  divisionAI: 'division5 runs on its own system, built by divisionAI.',
};

const D5_FACTS = [
  { n: String(PROOF.peopleToday), t: 'People today' },
  { n: PROOF.employedAlongTheWay, t: 'Employed along the way' },
  { n: PROOF.clients, t: 'Clients served' },
  { n: `${PROOF.profitableWithinYears} years`, t: 'To profitable' },
];

export default function Ventures() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Companies', url: '/ventures' }]} />
      {VENTURES.map((v) => (
        <StructuredData
          key={v.name}
          type="Organization"
          data={{
            '@id': v.entityId,
            name: v.name,
            url: v.url,
            // Same string the page renders, so schema and page never diverge.
            description: v.description,
            foundingDate: String(v.since),
            founder: FOUNDER,
          }}
        />
      ))}

      <PageIntro
        eyebrow="Companies"
        title="Companies built to last."
        lede="Two companies, both from Tirana. One has been delivering for eleven years; the other is just getting started."
      />

      <section className="sec-paper" aria-label="The companies">
        <div className="wrap flex flex-col gap-6 pb-[clamp(80px,10vw,120px)]">
          {VENTURES.map((v) => {
            const lead = v.name === 'division5';
            const host = v.url.replace(/^https?:\/\//, '');
            return (
              <article
                key={v.name}
                className={`${lead ? 'sec-forest border-forest' : 'border-stone bg-card'} flex flex-col gap-8 rounded-card border p-[clamp(28px,4vw,48px)]`}
              >
                <div className="flex flex-wrap justify-between gap-4">
                  <p className={`eyebrow ${lead ? '!text-forest-mint !tracking-[0.12em]' : 'eyebrow-muted'}`}>
                    Founded {v.since} · Tirana
                  </p>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule text-[15px]">
                    {host} ↗
                  </a>
                </div>
                <h2 className="text-[clamp(44px,5vw,64px)] font-medium leading-none tracking-[-0.03em]">{v.name}</h2>
                <p className="max-w-[720px] text-[clamp(18px,1.7vw,21px)] leading-normal text-[var(--text)]">
                  {v.description} {DETAIL[v.name]}
                </p>
                {lead && (
                  <dl className="flex flex-wrap gap-x-8 gap-y-6">
                    {D5_FACTS.map((f) => (
                      <div key={f.t} className="flex flex-[1_1_150px] flex-col gap-1.5 border-t border-[#2F7D60] pt-3.5">
                        <dt className="sr-only">{f.t}</dt>
                        <dd className="flex flex-col gap-1.5">
                          <Num className="text-[44px] !text-white">{f.n}</Num>
                          <span aria-hidden="true" className="text-[15px] text-forest-mint">
                            {f.t}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="sec-sand" aria-labelledby="clients">
        <div className="wrap flex flex-col gap-8 py-[clamp(80px,9vw,112px)]">
          <SectionHead eyebrow="Clients" title="Some of the companies division5 works with." id="clients" />
          <ClientLogos />
        </div>
      </section>

      <section className="sec-paper" aria-labelledby="team">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 py-[clamp(80px,9vw,112px)]">
          <SectionHead
            eyebrow="Work with division5"
            title="Need an engineering team?"
            lede="A dedicated team of engineers from division5, built around your product."
            id="team"
            className="max-w-[720px]"
          />
          <Link href="/work#contact" className="btn btn-primary self-start">
            Talk to division5
          </Link>
        </div>
      </section>
    </main>
  );
}
