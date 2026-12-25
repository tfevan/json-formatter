import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { FAQ_ITEMS } from '@/data/faq'

const root = process.cwd()
const read = (file: string): string => readFileSync(resolve(root, file), 'utf-8')

const html = read('index.html')
const SITE_URL = 'https://json.talhaf.com/'

const jsonLd = (): Record<string, unknown>[] =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1])
  )

describe('SEO files', () => {
  it('uses one canonical URL across the page, sitemap and domain file', () => {
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}" />`)
    expect(html).toContain(`<meta property="og:url" content="${SITE_URL}" />`)
    expect(read('public/sitemap.xml')).toContain(`<loc>${SITE_URL}</loc>`)
    expect(read('public/CNAME').trim()).toBe('json.talhaf.com')
  })

  it('points robots.txt at the sitemap', () => {
    expect(read('public/robots.txt')).toContain(`Sitemap: ${SITE_URL}sitemap.xml`)
  })

  it('keeps the title and description within search result limits', () => {
    const title = html.match(/<title>([^<]+)<\/title>/)![1].replace(/&amp;/g, '&')
    const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)![1]
    expect(title.length).toBeLessThanOrEqual(60)
    expect(description.length).toBeLessThanOrEqual(160)
  })

  it('references social and icon images that exist in public/', () => {
    const files = ['og-image.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
    for (const file of files) expect(existsSync(resolve(root, 'public', file))).toBe(true)
    expect(html).toContain(`content="${SITE_URL}og-image.png"`)
  })

  it('declares a valid web app manifest', () => {
    const manifest = JSON.parse(read('public/site.webmanifest'))
    expect(manifest.start_url).toBe('/')
    expect(manifest.icons.length).toBeGreaterThan(0)
  })
})

describe('structured data', () => {
  it('contains a WebApplication and a FAQPage', () => {
    expect(jsonLd().map((data) => data['@type'])).toEqual(['WebApplication', 'FAQPage'])
  })

  it('keeps the FAQPage in sync with the questions shown on the page', () => {
    const faq = jsonLd().find((data) => data['@type'] === 'FAQPage') as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[]
    }
    const fromStructuredData = faq.mainEntity.map((entry) => ({
      question: entry.name,
      answer: entry.acceptedAnswer.text
    }))
    expect(fromStructuredData).toEqual([...FAQ_ITEMS])
  })
})
