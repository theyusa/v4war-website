import { describe, expect, it, vi, afterEach } from 'vitest'
import { languages, type Locale } from '../data/content'
import { getDocPages, searchDocs } from '../utils/docs'
import { fetchNotes, parseChangelog } from '../utils/changelog'
import { parseAppLocation } from '../utils/router'

describe('Localized guides', () => {
  const slugs = getDocPages('en').map(p => p.slug)
  for (const locale of Object.keys(languages) as Locale[]) {
    it('includes a complete guide set and internal links for ' + locale, () => {
      const pages = getDocPages(locale)
      expect(pages.map(p => p.slug)).toEqual(slugs)
      for (const page of pages) {
        expect(page.description).toBeTruthy()
        expect(page.headings.length).toBeGreaterThan(0)
        expect(page.githubEditUrl).toContain('v4war-website/edit/main/docs/content/' + locale)
        for (const [, slug] of page.markdown.matchAll(/\]\(\/docs\/([\w-]+)/g)) {
          expect(slugs).toContain(slug)
        }
      }
    })
  }

  it('uses localized profile screenshots and links to their lossless originals', () => {
    for (const code of Object.keys(languages) as Locale[]) {
      const page = getDocPages(code).find(p => p.slug === 'protocols-subscriptions')!
      const folder = code === 'en' ? '' : code + '/'
      const path = '/screenshots/' + folder + 'profiles-list.webp'
      expect(page.html).toContain('href="' + path)
      expect(page.html).toContain('src="' + path)
    }
  })

  it('finds local titles and prioritizes specific pages', () => {
    expect(searchDocs('tr', 'WARP')[0].slug).toBe('warp-endpoints')
    expect(searchDocs('fa', 'اشتراك محلي').some(p => p.slug === 'subscription-overrides')).toBe(true)
    expect(searchDocs('zh', '地区规则')[0].slug).toBe('regional-rules')
    expect(searchDocs('ru', 'ПОДПИСКИ')[0].slug).toBe('subscription-overrides')
  })
})

describe('Changelog', () => {
  afterEach(() => vi.unstubAllGlobals())
  it('recognizes both routes and preserves withdrawn labels', () => {
    expect(parseAppLocation('/docs/changelog').canonicalPath).toBe('/changelog')
    expect(parseAppLocation('/changelog').page).toBe('changelog')
    expect(parseChangelog('#### 3.1.2 (withdrawn)\r\n* **Update**\r\n#### 3.1.1\n- Fix')).toEqual([
      { version: '3.1.2 (withdrawn)', changes: ['Update'] },
      { version: '3.1.1', changes: ['Fix'] },
    ])
  })
  it('reads new versions and keeps the snapshot for invalid responses', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({ ok: true, text: async () => '#### 4.0.0\n* New feature' })
      .mockResolvedValueOnce({ ok: true, text: async () => '<html></html>' })
      .mockRejectedValueOnce(new Error('offline')))
    expect((await fetchNotes())?.[0].version).toBe('4.0.0')
    expect(await fetchNotes()).toBeNull()
    expect(await fetchNotes()).toBeNull()
  })
})
