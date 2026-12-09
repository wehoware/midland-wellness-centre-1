import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';
import { fetchServices, fetchBlogs } from '@/lib/api';
import { getLocalServices } from '@/lib/localServices';

// Regenerate at most every 15 minutes so newly-published CMS content is
// guaranteed to appear in the sitemap quickly — the main way Google
// discovers new URLs on a small site.
export const revalidate = 900;

export async function GET() {
  const baseUrl = SITE_URL;
  const currentDate = new Date().toISOString().split('T')[0];

  interface SitemapEntry {
    url: string;
    lastmod?: string;
    changeFrequency: string;
    priority: number;
  }

  const staticPages: SitemapEntry[] = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact-us`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/appointments`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  // Dynamic service pages — remote API with local fallback.
  // lastmod uses the CMS updated_at timestamp so Google can trust it.
  let services: { slug: string; updated_at?: string }[] = [];
  try {
    const response = await fetchServices({ limit: 100 });
    services = response.data
      .filter((s) => s.slug)
      .map((s) => ({ slug: s.slug, updated_at: s.updated_at }));
  } catch {
    services = [];
  }
  if (services.length === 0) {
    services = getLocalServices().map((s) => ({ slug: s.slug }));
  }

  // Dynamic blog posts. On transient CMS failure, rethrow so ISR keeps
  // serving the last good sitemap — regenerating without blog URLs teaches
  // Google the posts are gone. Only tolerate failure at build time.
  let blogs: { slug: string; updated_at?: string }[] = [];
  try {
    const response = await fetchBlogs({ limit: 100 });
    blogs = response.data
      .filter((b) => b.slug)
      .map((b) => ({ slug: b.slug, updated_at: b.updated_at }));
  } catch (err) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
    blogs = [];
  }

  const dynamicPages: SitemapEntry[] = [
    ...services.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastmod: s.updated_at,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastmod: b.updated_at,
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
  ];

  const allPages = [...staticPages, ...dynamicPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map((page) => {
    const lastmod = page.lastmod
      ? new Date(page.lastmod).toISOString().split('T')[0]
      : currentDate;
    return `  <url>
    <loc>${page.url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
