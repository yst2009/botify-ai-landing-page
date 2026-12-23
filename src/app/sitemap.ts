import { MetadataRoute } from 'next'

const BASE_URL = 'https://www.dextrasolutions.tech'

const PAGES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/whatsapp-bot-for-real-estate', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/real-estate-ai-sales-agent', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/whatsapp-automation-for-real-estate', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/blog/whatsapp-sales-automation', priority: 0.7, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return PAGES.map((p) => ({
    url: `${BASE_URL}${p.path === '/' ? '' : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
}
