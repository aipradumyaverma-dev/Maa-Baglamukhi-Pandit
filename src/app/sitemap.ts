import { MetadataRoute } from 'next';
import { DEFAULT_ARTICLES, DEFAULT_SERVICES } from '@/lib/defaultSeed';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://baglamukhinalkheda.org';

  const staticRoutes = [
    '',
    '/about-temple',
    '/maa-baglamukhi',
    '/pandit-ji',
    '/puja-havan',
    '/vishesh-anushthan',
    '/havan-booking',
    '/knowledge-center',
    '/temple-timings',
    '/how-to-reach',
    '/gallery',
    '/festivals',
    '/faq',
    '/contact',
  ];

  const serviceRoutes = DEFAULT_SERVICES.map((s) => `/puja-havan/${s.slug}`);
  const articleRoutes = DEFAULT_ARTICLES.map((a) => `/knowledge-center/${a.slug}`);

  const allRoutes = [...staticRoutes, ...serviceRoutes, ...articleRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority:
      route === ''
        ? 1.0
        : route === '/havan-booking' || route === '/puja-havan' || route === '/pandit-ji'
        ? 0.9
        : 0.8,
  }));
}
