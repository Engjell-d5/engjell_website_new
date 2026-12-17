import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import SubscribeForm from '@/components/SubscribeForm';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import EssayLayout from '@/components/site/EssayLayout';
import { createMetadata } from '@/lib/metadata';
import { getBlogBySlug, getRelatedBlogs } from '@/lib/data';
import { toCategorySlug } from '@/lib/category-slug';
import { readingTimeMinutes } from '@/lib/reading-time';
import { formatDateLong, formatDateShort } from '@/lib/format';
import { SQ_ESSAYS } from '@/lib/sq';
import { AI_GUIDE_PDFS } from '@/lib/ai-guide';
import { themeOf } from '@/lib/notes-themes';

/** Posts filed under the AI category (/journal/category/ai). */
function isAiPost(blog: { category?: string | null }): boolean {
  return !!blog.category && toCategorySlug(blog.category) === 'ai';
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> | { slug: string } }
): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const blog = await getBlogBySlug(resolved.slug);

  if (!blog || !blog.published) {
    return createMetadata({
      title: 'Article Not Found',
      description: 'The article you are looking for could not be found.',
      path: `/journal/${resolved.slug}`,
      noindex: true,
    });
  }

  const seo = blog.seo || {};
  const title = seo.metaTitle || blog.title;
  const description = seo.metaDescription || blog.excerpt;
  // Default to the branded share card; an admin-set seo.ogImage still wins.
  const ogImage = seo.ogImage || `/og/journal/${blog.slug}`;
  // Essays with an Albanian translation (lib/sq.ts) name it as an alternate.
  const sq = SQ_ESSAYS.find((e) => e.enSlug === blog.slug);

  return createMetadata({
    title,
    description,
    path: `/journal/${blog.slug}`,
    image: ogImage,
    type: 'article',
    publishedTime: blog.publishedAt || undefined,
    modifiedTime: blog.updatedAt || undefined,
    ...(sq && { languages: { en: `/journal/${blog.slug}`, sq: `/sq/shkrime/${sq.slug}` } }),
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  // Handle both sync and async params (Next.js 14 vs 15)
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams.slug;

  // Fetch blog data server-side
  const blog = await getBlogBySlug(slug);

  // If blog doesn't exist or isn't published, show 404
  if (!blog || !blog.published) {
    notFound();
  }

  // Same-category posts first, and only the columns the cards render, this
  // previously loaded every blog row (content included) to pick two.
  const relatedBlogs = await getRelatedBlogs(slug, blog.category, 3);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

  // Shared with the listing cards so the two never disagree about a post's length.
  const readingTime = blog.content ? readingTimeMinutes(blog.content) : 1;

  // BlogPosting structured data; @id ties author/publisher to the site-wide
  // Person node declared in the root layout so Google merges them.
  const articleData = {
    headline: blog.title,
    description: blog.excerpt || '',
    // The branded share card, the same image the essay's metadata uses.
    image: `${siteUrl}/og/journal/${blog.slug}`,
    datePublished: blog.publishedAt || blog.createdAt,
    dateModified: blog.updatedAt,
    inLanguage: 'en',
    articleSection: blog.category || undefined,
    author: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Engjell Rraklli',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Engjell Rraklli',
      url: siteUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/journal/${blog.slug}`,
    },
    timeRequired: `PT${readingTime}M`,
  };

  const theme = themeOf(blog.slug);
  const categorySlug = blog.category ? toCategorySlug(blog.category) : '';
  const themeName = theme?.label ?? blog.category ?? '';
  const themeHref = theme ? `/journal/category/${theme.slug}` : categorySlug ? `/journal/category/${categorySlug}` : '';
  const isAi = theme ? theme.key === 'ai' : isAiPost(blog);
  const sq = SQ_ESSAYS.find((e) => e.enSlug === blog.slug);
  const dateIso = blog.publishedAt ? new Date(blog.publishedAt).toISOString() : null;
  const dateText = blog.publishedAt ? formatDateLong(blog.publishedAt) : null;

  const rail = [
    ...(themeName ? [{ label: 'Theme', value: themeHref ? <Link href={themeHref}>{themeName}</Link> : themeName }] : []),
    ...(dateText && dateIso ? [{ label: 'Published', value: <time dateTime={dateIso}>{dateText}</time> }] : []),
    { label: 'Reading time', value: `${readingTime} min` },
    ...(sq ? [{ label: 'Shqip', value: <Link href={`/sq/shkrime/${sq.slug}`} hrefLang="sq">Read in Albanian</Link> }] : []),
  ];

  // At the end is where a reader who finished the piece is ready for it.
  // AI essays get the AI guide; the rest the service-founder playbook.
  const cta = isAi
    ? {
        eyebrow: 'Free guide · 10 pages',
        title: 'Will AI 10x your business?',
        text: 'Five steps to bring AI into any business, in the order that works, and the three things that make it hard. Each step ends with something you write down about your own company.',
        action: (
          <a href={AI_GUIDE_PDFS.en} download className="btn btn-primary">
            Download the PDF
          </a>
        ),
      }
    : {
        eyebrow: 'Free playbook · 11 pages',
        title: 'Productize and Scale.',
        text: 'Eight steps to turn the work you redo for every client into something that runs without you. Each step ends with something you write down.',
        action: (
          <Link href="/playbook" className="btn btn-primary">
            Get the playbook
          </Link>
        ),
      };

  const next = relatedBlogs.map((r) => {
    const t = themeOf(r.slug);
    const label = t?.label ?? r.category;
    const date = r.publishedAt ? formatDateShort(r.publishedAt) : '';
    return { href: `/journal/${r.slug}`, title: r.title, meta: [label, date].filter(Boolean).join(' · ') };
  });

  return (
    <>
      <StructuredData type="BlogPosting" data={articleData} />
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Notes', url: '/journal' },
          { name: blog.title, url: `/journal/${blog.slug}` },
        ]}
      />
      <EssayLayout
        trail={[{ name: 'Notes', url: '/journal' }, ...(themeName ? [{ name: themeName, url: themeHref || undefined }] : []), { name: 'Essay' }]}
        title={blog.title}
        lede={blog.excerpt}
        author="Engjell Rraklli"
        dateIso={dateIso}
        dateText={dateText}
        readText={`${readingTime} min read`}
        coverYear={blog.publishedAt ? new Date(blog.publishedAt).getFullYear() : null}
        coverTheme={themeName || undefined}
        rail={rail}
        shareUrl={`${siteUrl}/journal/${blog.slug}`}
        shareLabel="Share this essay"
        hook={blog.hook}
        cta={cta}
        nextLabel="Related reading"
        next={next}
        allHref="/journal"
        allText="All notes"
      >
        <BlogContentWithSubscribe content={blog.content || ''} />
      </EssayLayout>
    </>
  );
}

// Component to render blog content with subscribe snippets
// This can remain a regular component since it doesn't need client-side state
function BlogContentWithSubscribe({ content }: { content: string }) {
  if (!content || typeof content !== 'string') {
    return (
      <div className="blog-content" dangerouslySetInnerHTML={{ __html: content || '' }} />
    );
  }

  // Decode HTML entities if needed (server-safe approach)
  const decodeHtml = (html: string) => {
    // Use consistent regex-based approach for both server and client
    return html.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  };

  // Body images are uploaded as full-size PNGs, often 8 to 10 MB each, so
  // send the ones next/image is allowed to fetch through its optimizer at the
  // width of the 44rem column. Anything else keeps its original src.
  const optimizeContentImages = (html: string) => {
    const optimizable = /^(\/api\/uploads\/|https:\/\/engjellrraklli\.com\/api\/uploads\/|https:\/\/app\.division5\.co\/api\/v1\/storage\/files\/)[^"']+\.(png|jpe?g|webp)$/i;
    const at = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&amp;w=${w}&amp;q=85`;
    return html
      .replace(/<img\b([^>]*?)\ssrc=(["'])([^"']+)\2/gi, (tag, before: string, q: string, src: string) => {
        if (!optimizable.test(src)) return tag;
        const srcset = [828, 1200, 1920].map((w) => `${at(src, w)} ${w}w`).join(', ');
        return `<img${before} src=${q}${at(src, 1200)}${q} srcset="${srcset}" sizes="(min-width: 768px) 44rem, 100vw"`;
      })
      .replace(/<img(\s)/gi, '<img loading="lazy" decoding="async"$1');
  };

  let decodedContent = content;
  const needsDecoding = content.includes('&lt;');
  if (needsDecoding) {
    decodedContent = decodeHtml(content);
  }
  decodedContent = optimizeContentImages(decodedContent);
  // Imported posts kept a few links to Blogger's own editor, which only
  // opened a sign-in page. A link that names division5 goes to division5.co;
  // any other such link is dropped and its text kept.
  decodedContent = decodedContent.replace(
    /<a\b[^>]*?href=(["'])https?:\/\/(?:www\.)?blogger\.com\/[^"']*\1[^>]*>([\s\S]*?)<\/a>/gi,
    (_m, _q: string, text: string) =>
      /division5/i.test(text.replace(/<[^>]+>/g, ''))
        ? `<a href="https://division5.co" target="_blank" rel="noopener noreferrer">${text}</a>`
        : text
  );
  // The page already renders the post title as the one <h1>. Some imported
  // bodies open with their own <h1> (service-vs-product did), which gave the
  // page two and made the post's real headline ambiguous to search engines.
  decodedContent = decodedContent.replace(/<(\/?)h1(?=[\s>])/gi, '<$1h2');

  // Define all possible placeholder formats (both regular and HTML-encoded)
  const inlinePlaceholderVariants = [
    '<div class="subscribe-snippet-placeholder-inline"></div>',
    '<div class=\'subscribe-snippet-placeholder-inline\'></div>',
    '<div class=subscribe-snippet-placeholder-inline></div>',
    '<div class="subscribe-snippet-placeholder-inline" data-subscribe-snippet="inline"></div>',
    '<div data-subscribe-snippet="inline" class="subscribe-snippet-placeholder-inline"></div>',
    '&lt;div class="subscribe-snippet-placeholder-inline"&gt;&lt;/div&gt;',
    '&lt;div class=\'subscribe-snippet-placeholder-inline\'&gt;&lt;/div&gt;',
  ];

  const fullPlaceholderVariants = [
    '<div class="subscribe-snippet-placeholder"></div>',
    '<div class=\'subscribe-snippet-placeholder\'></div>',
    '<div class=subscribe-snippet-placeholder></div>',
    '<div class="subscribe-snippet-placeholder" data-subscribe-snippet="full"></div>',
    '<div data-subscribe-snippet="full" class="subscribe-snippet-placeholder"></div>',
    '&lt;div class="subscribe-snippet-placeholder"&gt;&lt;/div&gt;',
    '&lt;div class=\'subscribe-snippet-placeholder\'&gt;&lt;/div&gt;',
  ];

  // Check both original content and decoded content for placeholders
  const contentToSearch = needsDecoding ? content : decodedContent;

  // Find which inline placeholder format is used (check in original first if encoded)
  let inlinePlaceholder: string | null = null;
  for (const variant of inlinePlaceholderVariants) {
    const searchContent = variant.includes('&lt;') ? contentToSearch : decodedContent;
    if (searchContent.includes(variant)) {
      inlinePlaceholder = variant.includes('&lt;') ? variant : variant;
      break;
    }
  }

  // Find which full placeholder format is used
  let fullPlaceholder: string | null = null;
  for (const variant of fullPlaceholderVariants) {
    const searchContent = variant.includes('&lt;') ? contentToSearch : decodedContent;
    if (searchContent.includes(variant)) {
      fullPlaceholder = variant.includes('&lt;') ? variant : variant;
      break;
    }
  }

  // If no placeholders found, render normally
  if (!inlinePlaceholder && !fullPlaceholder) {
    return <div className="blog-content" dangerouslySetInnerHTML={{ __html: decodedContent }} />;
  }

  // Create an array to store content segments and form types
  type Segment = { type: 'content' | 'inline' | 'full'; content: string };
  const segments: Segment[] = [];

  // Replace placeholders with unique markers to split on
  // Always use decoded content for replacements
  let workingContent = decodedContent;

  const inlineMarker = '___SUBSCRIBE_INLINE_MARKER___';
  const fullMarker = '___SUBSCRIBE_FULL_MARKER___';

  // Escape special regex characters in placeholders
  const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Normalize placeholders to decoded versions for replacement
  const normalizedInlinePlaceholder = inlinePlaceholder?.includes('&lt;')
    ? '<div class="subscribe-snippet-placeholder-inline"></div>'
    : inlinePlaceholder;
  const normalizedFullPlaceholder = fullPlaceholder?.includes('&lt;')
    ? '<div class="subscribe-snippet-placeholder"></div>'
    : fullPlaceholder;

  if (normalizedInlinePlaceholder) {
    workingContent = workingContent.replace(new RegExp(escapeRegex(normalizedInlinePlaceholder), 'g'), inlineMarker);
  }

  if (normalizedFullPlaceholder) {
    workingContent = workingContent.replace(new RegExp(escapeRegex(normalizedFullPlaceholder), 'g'), fullMarker);
  }

  // Split by both markers, keeping the markers in the result
  const parts = workingContent.split(/(___SUBSCRIBE_INLINE_MARKER___|___SUBSCRIBE_FULL_MARKER___)/);

  // Build segments array
  for (const part of parts) {
    if (part === inlineMarker) {
      segments.push({ type: 'inline', content: '' });
    } else if (part === fullMarker) {
      segments.push({ type: 'full', content: '' });
    } else if (part) {
      // Only add non-empty content segments
      segments.push({ type: 'content', content: part });
    }
  }

  // Render segments
  return (
    <div className="blog-content">
      {segments.map((segment, index) => (
        <React.Fragment key={index}>
          {segment.type === 'content' && (
            <div dangerouslySetInnerHTML={{ __html: segment.content }} />
          )}
          {segment.type === 'inline' && <SubscribeForm variant="inline" />}
          {segment.type === 'full' && <SubscribeForm />}
        </React.Fragment>
      ))}
    </div>
  );
}
