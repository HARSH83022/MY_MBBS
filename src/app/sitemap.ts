import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mymbbsguide.com';
  const currentDate = new Date().toISOString();

  const routes = ['', '/mbbs-in-india', '/mbbs-abroad', '/compare', '/rank-predictor'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
