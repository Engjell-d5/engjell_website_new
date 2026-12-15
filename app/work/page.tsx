import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import ContactForm from '@/components/ContactForm';
import { Num, PageIntro, SectionHead } from '@/components/site/Blocks';
import { createMetadata } from '@/lib/metadata';

/*
 * Work with me (docs/redesign-2026-12/pages/work.html): three ways to work
 * together and the contact form, which /contact now points to.
 */
export const metadata: Metadata = createMetadata({
  title: 'Work with Engjell Rraklli',
  description:
    'Work with Engjell Rraklli: an engineering team from division5, a talk at your event, or backing for your company. Or tell him what you are working on.',
  path: '/work',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const WAYS = [
  {
    title: 'An engineering team',
    body: 'A dedicated team of engineers from division5, built around your product.',
    points: ['Engineers from across the Balkans', '100+ clients served since 2015', 'Vetted by division5 before they join your team'],
    cta: { href: '#contact', label: 'Talk about a team →' },
  },
  {
    title: 'Speaking',
    body: 'Talks on building a company outside Silicon Valley, and what it cost. For conferences, universities and company events.',
    points: [
      'Services don’t scale, and other things I believed for ten years',
      'Building a tech company outside Silicon Valley',
      'Keynotes, panels and workshops',
    ],
    cta: { href: '/speaking', label: 'Book a talk →' },
  },
  {
    title: 'Investing',
    body: 'division5 is backing three companies in 2027. We bring office space, marketing and sales, mentoring and financing.',
    points: ['Early-stage founders welcome', 'Paying customers abroad are a strong signal', 'Albania and Kosovo first'],
    cta: { href: '/invest', label: 'Apply →' },
  },
];

export default function WorkPage() {
  const contactPageData = {
    name: 'Work with Engjell Rraklli',
    url: `${siteUrl}/work`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Engjell Rraklli',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'business inquiries',
        url: `${siteUrl}/work#contact`,
        email: 'info@engjellrraklli.com',
        availableLanguage: ['English', 'Albanian'],
      },
    },
  };

  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Work with me', url: '/work' }]} />
      <StructuredData type="ContactPage" data={contactPageData} />

      <PageIntro
        eyebrow="Work with me"
        title="Three ways to work together."
        lede="Most people come to me for an engineering team, a talk, or backing for their company. If it’s something else, tell me anyway."
      />

      <section className="sec-paper" aria-label="Ways to work together">
        <div className="wrap pb-[clamp(80px,9vw,112px)]">
          <ol className="grid gap-5 lg:grid-cols-3">
            {WAYS.map((w, i) => (
              <li key={w.title} className="flex flex-col gap-[18px] rounded-card border border-stone bg-card p-[clamp(28px,3vw,36px)]">
                <Num className="text-[56px] leading-[0.9] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <h2 className="text-[clamp(26px,2.4vw,32px)] font-medium leading-[1.1] tracking-[-0.02em]">{w.title}</h2>
                <p className="text-[18px] leading-[1.65] text-ink-2">{w.body}</p>
                <ul className="ruled">
                  {w.points.map((p) => (
                    <li key={p} className="py-3.5 text-[17px] leading-[1.45] text-ink">
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={w.cta.href} className="link-rule mt-auto">
                  {w.cta.label}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec-sand" aria-labelledby="contact-title">
        <div id="contact" className="wrap flex scroll-mt-24 flex-wrap gap-x-20 gap-y-12 py-[clamp(80px,9vw,112px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <SectionHead
              eyebrow="Contact"
              title="Tell me what you’re working on."
              lede="A few lines are enough to start."
              id="contact-title"
            />
            <p className="text-[15px] text-warm-muted">
              Or email{' '}
              <a href="mailto:info@engjellrraklli.com" className="text-ink underline underline-offset-4 hover:text-forest">
                info@engjellrraklli.com
              </a>
              . I read every message myself, in English or Albanian.
            </p>
          </div>
          <div className="min-w-0 flex-[1.3_1_520px]">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
