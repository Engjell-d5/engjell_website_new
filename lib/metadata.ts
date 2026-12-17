import { Metadata } from 'next';
import { ONE_LINE } from '@/lib/bio';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';
const siteName = 'Engjell Rraklli';
// Picked 2026-12-15 to match the header tagline (lib/bio.ts TAGLINE). It was
// "Engjell Rraklli: AI Integration, Building from Albania".
const defaultTitle = 'Engjell Rraklli: Entrepreneur, Investor, Founder of division5';
// The one idea from lib/bio.ts, so a page without its own description still says it.
const defaultDescription = ONE_LINE;

export function createMetadata({
  title,
  description,
  path = '',
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
  locale = 'en_US',
  languages,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** Open Graph locale, e.g. 'sq_AL' on the Albanian pages. */
  locale?: string;
  /** hreflang alternates as { en: '/about', sq: '/sq' }; paths, made absolute here. */
  languages?: Record<string, string>;
}): Metadata {
  // Append the brand suffix only when the title doesn't already carry the
  // name, avoids "About Engjell Rraklli | ... | Engjell Rraklli". Keep page
  // titles short: Google truncates around 60 characters.
  const pageTitle = title
    ? title.includes('Rraklli') // either spelling: Engjell or Engjëll
      ? title
      : `${title} | ${siteName}`
    : defaultTitle;
  const pageDescription = description || defaultDescription;
  const pageUrl = `${siteUrl}${path}`;

  // Ensure image URL is absolute
  let pageImage: string;
  if (image) {
    if (image.startsWith('http://') || image.startsWith('https://')) {
      pageImage = image;
    } else if (image.startsWith('/')) {
      pageImage = `${siteUrl}${image}`;
    } else {
      pageImage = `${siteUrl}/${image}`;
    }
  } else {
    // Pine share card with "Build what lasts." (16 Dec 2026; source in
    // docs/redesign-2026-12/brand-book/social/share-image*.html). The
    // Albanian pages get the same card with the role in Albanian.
    pageImage = `${siteUrl}/${locale === 'sq_AL' ? 'og-image-2027-sq.png' : 'og-image-2027.png'}`;
  }

  return {
    metadataBase: new URL(siteUrl),
    title: pageTitle,
    description: pageDescription,
    authors: [{ name: 'Engjell Rraklli' }],
    creator: 'Engjell Rraklli',
    publisher: 'Engjell Rraklli',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type,
      locale,
      url: pageUrl,
      title: pageTitle,
      description: pageDescription,
      siteName,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: title || 'Engjell Rraklli',
        },
      ],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
      creator: '@RraklliEngjell',
      site: '@RraklliEngjell',
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    // A noindex page should not declare a canonical. Explicit null is required
    // to unset the value inherited from the root layout's metadata.
    // Translated pages name each other (hreflang), so search shows the
    // Albanian page to Albanian searchers instead of treating it as a copy.
    alternates: noindex
      ? null
      : {
          canonical: pageUrl,
          ...(languages && {
            languages: Object.fromEntries(
              Object.entries(languages).map(([lang, p]) => [lang, `${siteUrl}${p}`]),
            ),
          }),
        },
    icons: {
      icon: [
        // The white ER on the signal red square (Swiss Modernist, 17 Dec 2026).
        { url: '/brand/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '32x32' },
        { url: '/android-launchericon-192-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/android-launchericon-512-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [
        { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
        { url: '/android-launchericon-192-192.png', sizes: '192x192', type: 'image/png' },
      ],
    },
    manifest: '/manifest.json',
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: siteName,
    },
  };
}
