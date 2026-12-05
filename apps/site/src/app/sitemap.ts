import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/pricing', '/about', '/contact', '/privacy', '/terms'].map((p) => ({ url: `https://travetic.com${p}` }));
}
