import { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/schema'

type SitemapPage = {
  path: string
  enPath?: string
  priority: number
  changeFrequency: 'weekly' | 'monthly'
  lastModified: string
}

const PAGES: SitemapPage[] = [
  { path: '/', enPath: '/en', priority: 1.0, changeFrequency: 'weekly', lastModified: '2027-01-01' },
  { path: '/pricing', enPath: '/en/pricing', priority: 0.8, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/security', enPath: '/en/security', priority: 0.7, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/demo', enPath: '/en/demo', priority: 0.7, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/contact', enPath: '/en/contact', priority: 0.8, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/privacy', enPath: '/en/privacy', priority: 0.4, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/terms', enPath: '/en/terms', priority: 0.4, changeFrequency: 'monthly', lastModified: '2027-01-01' },
  { path: '/whatsapp-bot-for-real-estate', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-30' },
  { path: '/real-estate-ai-sales-agent', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-30' },
  { path: '/whatsapp-automation-for-real-estate', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-30' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly', lastModified: '2026-12-30' },
  { path: '/blog/whatsapp-sales-automation', priority: 0.7, changeFrequency: 'monthly', lastModified: '2026-12-23' },
  { path: '/blog/whatsapp-bot-buyer-guide', priority: 0.7, changeFrequency: 'monthly', lastModified: '2026-12-30' },
]

function absolute(path: string) {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const page of PAGES) {
    if (page.enPath) {
      entries.push({
        url: absolute(page.enPath),
        lastModified: new Date(page.lastModified),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: {
            ar: absolute(page.path),
            en: absolute(page.enPath),
          },
        },
      })
    }
    entries.push({
      url: absolute(page.path),
      lastModified: new Date(page.lastModified),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: page.enPath
        ? {
            languages: {
              ar: absolute(page.path),
              en: absolute(page.enPath),
            },
          }
        : undefined,
    })
  }

  return entries
}
