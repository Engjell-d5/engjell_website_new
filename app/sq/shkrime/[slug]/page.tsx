import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { readingTimeMinutes } from '@/lib/reading-time';
import { SQ_ESSAYS } from '@/lib/sq';
import { AI_GUIDE_PDFS } from '@/lib/ai-guide';
import { ESSAY_THEME } from '@/lib/notes-themes';
import EssayLayout from '@/components/site/EssayLayout';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

// Albanian translations of journal essays. They live in lib/sq.ts rather than
// the posts table so they never show up in the English journal, feed or
// sitemap pagination, and each names its English original (hreflang).
export const dynamicParams = false;

export function generateStaticParams() {
  return SQ_ESSAYS.map((e) => ({ slug: e.slug }));
}

type Params = Promise<{ slug: string }> | { slug: string };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await Promise.resolve(params);
  const essay = SQ_ESSAYS.find((e) => e.slug === slug);
  if (!essay) return createMetadata({ title: 'Nuk u gjet', path: `/sq/shkrime/${slug}`, noindex: true });
  return createMetadata({
    title: essay.title,
    description: essay.description,
    path: `/sq/shkrime/${essay.slug}`,
    image: `/og/journal/${essay.enSlug}`,
    type: 'article',
    locale: 'sq_AL',
    languages: { en: `/journal/${essay.enSlug}`, sq: `/sq/shkrime/${essay.slug}` },
  });
}

export default async function EssaySq({ params }: { params: Params }) {
  const { slug } = await Promise.resolve(params);
  const essay = SQ_ESSAYS.find((e) => e.slug === slug);
  if (!essay) notFound();

  const minutes = readingTimeMinutes(essay.html);
  const url = `${siteUrl}/sq/shkrime/${essay.slug}`;
  const articleData = {
    headline: essay.title,
    description: essay.description,
    image: `${siteUrl}/IMG_0425.JPG`,
    inLanguage: 'sq',
    translationOfWork: { '@type': 'BlogPosting', '@id': `${siteUrl}/journal/${essay.enSlug}` },
    author: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Engjëll Rraklli', url: siteUrl },
    publisher: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Engjell Rraklli', url: siteUrl },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    timeRequired: `PT${minutes}M`,
  };
  const others = SQ_ESSAYS.filter((e) => e.slug !== essay.slug);
  const isAi = ESSAY_THEME[essay.enSlug] === 'ai';

  const cta = isAi
    ? {
        eyebrow: 'Udhëzues falas · 10 faqe',
        title: 'A do ta bëjë AI biznesin tuaj x10?',
        text: 'Pesë hapa për ta futur AI-në në çdo biznes, në rendin që funksionon, dhe tri gjërat që e bëjnë të vështirë.',
        action: (
          <a href={AI_GUIDE_PDFS.sq} download className="btn btn-primary">
            Shkarkoni PDF-në
          </a>
        ),
      }
    : undefined;

  return (
    <>
      <StructuredData type="BlogPosting" data={articleData} />
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Shqip', url: '/sq' },
          { name: essay.title, url: `/sq/shkrime/${essay.slug}` },
        ]}
      />
      <EssayLayout
        lang="sq"
        trail={[{ name: 'Shkrime', url: '/sq#shkrime' }, { name: 'Ese' }]}
        title={essay.title}
        lede={essay.description}
        author="Engjëll Rraklli"
        readText={`${minutes} min lexim`}
        rail={[
          { label: 'Koha e leximit', value: `${minutes} min` },
          {
            label: 'Origjinali',
            value: (
              <Link href={`/journal/${essay.enSlug}`} hrefLang="en">
                Në anglisht
              </Link>
            ),
          },
        ]}
        shareUrl={url}
        shareLabel="Ndajeni"
        cta={cta}
        nextLabel="Më shumë në shqip"
        next={others.map((o) => ({
          href: `/sq/shkrime/${o.slug}`,
          title: o.title,
          meta: `Shqip · ${readingTimeMinutes(o.html)} min lexim`,
        }))}
        allHref="/sq#shkrime"
        allText="Të gjitha shkrimet"
      >
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: essay.html }} />
      </EssayLayout>
    </>
  );
}
