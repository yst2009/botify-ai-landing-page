import { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/schema'

type SitemapPage = {
  path: string
  priority: number
  changeFrequency: 'weekly' | 'monthly'
  lastModified: string
}

const PAGES: SitemapPage[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly', lastModified: '2026-12-30' },
  { path: '/whatsapp-bot-for-real-estate', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-30' },
  { path: '/real-estate-ai-sales-agent', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-30' },
  { path: '/whatsapp-automation-for-real-estate', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-30' },
  { path: '/pricing', priority: 0.8, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/security', priority: 0.7, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/demo', priority: 0.7, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly', lastModified: '2026-12-30' },
  { path: '/blog/whatsapp-sales-automation', priority: 0.7, changeFrequency: 'monthly', lastModified: '2026-12-23' },
  { path: '/blog/whatsapp-bot-buyer-guide', priority: 0.7, changeFrequency: 'monthly', lastModified: '2026-12-30' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: page.path === '/' ? SITE_URL : `${SITE_URL}${page.path}`,
    lastModified: new Date(page.lastModified),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}
