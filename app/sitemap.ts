import { MetadataRoute } from 'next';
import { getBlogs } from '@/lib/data';
import { toCategorySlug } from '@/lib/category-slug';
import { journalPageCount } from '@/lib/site';
import { ESSAY_THEME, NOTE_THEMES } from '@/lib/notes-themes';
import { SQ_ESSAYS } from '@/lib/sq';

// Essays come from the d5 API (lib/data/blogs.ts), which the Docker build
// can't reach without its key, so a build-time sitemap would have no blog
// routes, and ISR revalidation is wedged in the deployed environment (see
// app/journal/page.tsx). Generate per request instead; sitemap traffic is
// rare enough that the fetch cost is negligible.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

  // Static routes, omit lastModified so the timestamp doesn't churn on every build.
  // For /journal and /podcast we derive lastModified from real content below.
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1,
      // /sq is the Albanian home (16 Dec 2026), so the two homes name each other.
      alternates: { languages: { en: baseUrl, sq: `${baseUrl}/sq` } },
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/press`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ventures`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/speaking`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/playbook`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/building-in-albania`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/invest`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { en: `${baseUrl}/invest`, sq: `${baseUrl}/sq/investim` } },
    },
    {
      url: `${baseUrl}/work`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/founder-questions`,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { en: `${baseUrl}/founder-questions`, sq: `${baseUrl}/sq/pyetje-per-themeluesit` } },
    },
    // The Albanian pages (lib/sq.ts), each naming its English original.
    {
      url: `${baseUrl}/sq`,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { en: baseUrl, sq: `${baseUrl}/sq` } },
    },
    {
      url: `${baseUrl}/sq/investim`,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { en: `${baseUrl}/invest`, sq: `${baseUrl}/sq/investim` } },
    },
    {
      url: `${baseUrl}/sq/pyetje-per-themeluesit`,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { en: `${baseUrl}/founder-questions`, sq: `${baseUrl}/sq/pyetje-per-themeluesit` } },
    },
    ...SQ_ESSAYS.map((e) => ({
      url: `${baseUrl}/sq/shkrime/${e.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: { en: `${baseUrl}/journal/${e.enSlug}`, sq: `${baseUrl}/sq/shkrime/${e.slug}` } },
    })),
  ];

  // Dynamic blog routes, derive lastModified from real content. getBlogs
  // returns an empty list when the d5 API is unreachable, so the sitemap
  // still lists every static page.
  try {
    const blogs = await getBlogs();
    const publishedBlogs = blogs.filter((blog: any) => blog.published);

    const blogRoutes: MetadataRoute.Sitemap = publishedBlogs.map((blog: any) => ({
      url: `${baseUrl}/journal/${blog.slug}`,
      lastModified: blog.updatedAt ? new Date(blog.updatedAt) : blog.publishedAt ? new Date(blog.publishedAt) : undefined,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

    // Most-recent blog timestamp drives lastModified for /journal and /podcast listings
    const latestBlogDate = publishedBlogs.reduce<Date | undefined>((latest, b: any) => {
      const candidate = b.updatedAt ? new Date(b.updatedAt) : b.publishedAt ? new Date(b.publishedAt) : null;
      if (!candidate) return latest;
      if (!latest || candidate > latest) return candidate;
      return latest;
    }, undefined);

    // /journal lists every essay on one page (Notes Open Spread, 16 Dec 2026)
    // and old ?page= URLs redirect there, so journalPageCount is 1 and no
    // ?page= URLs are emitted.
    const journalPages = journalPageCount(publishedBlogs.map((b: any) => b.slug));

    const dynamicListingRoutes: MetadataRoute.Sitemap = [
      {
        url: `${baseUrl}/journal`,
        lastModified: latestBlogDate,
        changeFrequency: 'daily',
        priority: 0.9,
      },
      ...Array.from({ length: journalPages - 1 }, (_, i) => ({
        url: `${baseUrl}/journal?page=${i + 2}`,
        lastModified: latestBlogDate,
        changeFrequency: 'weekly' as const,
        priority: 0.5,
      })),
      {
        url: `${baseUrl}/podcast`,
        changeFrequency: 'weekly',
        priority: 0.8,
      },
    ];

    // The four Notes themes (lib/notes-themes.ts) are the category pages to
    // index; the older DB category URLs still render but are left out. A theme
    // with no essays 404s, so it is listed only once it has one. Its
    // lastModified is its most recent essay's update time.
    const latestOf = (b: any) =>
      b.updatedAt ? new Date(b.updatedAt) : b.publishedAt ? new Date(b.publishedAt) : undefined;
    const categoryRoutes: MetadataRoute.Sitemap = NOTE_THEMES.flatMap((theme) => {
      const posts = publishedBlogs.filter((b: any) => {
        const key = ESSAY_THEME[b.slug];
        return key ? key === theme.key : toCategorySlug(b.category) === theme.slug;
      });
      if (posts.length === 0) return [];
      const lastModified = posts.reduce<Date | undefined>((latest, b: any) => {
        const candidate = latestOf(b);
        return candidate && (!latest || candidate > latest) ? candidate : latest;
      }, undefined);
      return [
        {
          url: `${baseUrl}/journal/category/${theme.slug}`,
          lastModified,
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        },
      ];
    });

    return [...staticRoutes, ...dynamicListingRoutes, ...categoryRoutes, ...blogRoutes];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return [
      ...staticRoutes,
      { url: `${baseUrl}/journal`, changeFrequency: 'daily', priority: 0.9 },
      { url: `${baseUrl}/podcast`, changeFrequency: 'weekly', priority: 0.8 },
    ];
  }
}
