export const dynamic = 'force-static';

import { newsItems } from './news/data';

const siteUrl = 'https://wishcontract.dpdns.org';
const pages = [
  '',
  '/about/',
  '/games/',
  '/games/glitch-purple/',
  '/games/glitch-purple/features/',
  '/games/glitch-purple/world/',
  '/games/glitch-purple/roadmap/',
  '/games/glitch-purple/faq/',
  '/games/glitch-purple/characters/',
  '/creative/',
  '/news/',
  '/contact/',
];

export default function sitemap() {
  const staticPages = pages.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/games/glitch-purple/' ? 0.9 : 0.7,
  }));
  const newsPages = newsItems.map((item) => ({
    url: `${siteUrl}/news/${item.slug}/`,
    changeFrequency: 'yearly',
    priority: 0.5,
  }));
  return [...staticPages, ...newsPages];
}
