import { screenshotUrl } from './screenshots'
import { marked } from 'marked'
import { type Locale } from '../data/content'

export type DocGroupId =
  | 'get-started'
  | 'android'
  | 'hotspot'
  | 'tools-appearance'
  | 'routing-protocols'
  | 'advanced'
  | 'updates'

export interface DocGroupMeta {
  id: DocGroupId
  label: Record<Locale, string>
}

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export interface DocPage {
  slug: string
  fileName: string
  locale: Locale
  title: string
  description: string
  order: number
  group: DocGroupId
  markdown: string
  html: string
  headings: TocHeading[]
  plainText: string
  githubEditUrl: string
}

export const DOC_GROUPS: DocGroupMeta[] = [
  { id: 'get-started', label: { ru: 'Начало', zh: '入门', fa: 'شروع', en: 'Get Started', tr: 'Başlangıç' } },
  { id: 'android', label: { ru: 'Android и система', zh: 'Android 与系统', fa: 'اندروید و سیستم', en: 'Android & System', tr: 'Android ve Sistem' } },
  { id: 'hotspot', label: { ru: 'Раздача и прокси', zh: '热点与代理', fa: 'اشتراک و پروکسی', en: 'Hotspot & Proxy Share', tr: 'Hotspot ve Proxy Paylaşım' } },
  { id: 'tools-appearance', label: { ru: 'Инструменты и темы', zh: '工具与外观', fa: 'ابزارها و ظاهر', en: 'Toolbox & Appearance', tr: 'Ağ Araçları ve Görünüm' } },
  { id: 'routing-protocols', label: { ru: 'Маршруты и протоколы', zh: '路由与协议', fa: 'مسیریابی و پروتکل‌ها', en: 'Routing & Protocols', tr: 'Yönlendirme ve Protokoller' } },
  { id: 'advanced', label: { ru: 'Копии и диагностика', zh: '备份与诊断', fa: 'پشتیبان و عیب‌یابی', en: 'Backup & Troubleshooting', tr: 'Yedekleme ve Sorun Giderme' } },
  { id: 'updates', label: { en: '3.1.2 guides', tr: '3.1.2 rehberleri', ru: 'Гиды 3.1.2', zh: '3.1.2 指南', fa: 'راهنماهای ۳.۱.۲' } },
]

const rawDocs = import.meta.glob('../../content/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
}

function parseFrontmatter(raw: string): {
  meta: Record<string, string>
  body: string
} {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, body: normalized }
  }
  const endIdx = normalized.indexOf('\n---\n', 4)
  if (endIdx === -1) {
    return { meta: {}, body: normalized }
  }
  const frontBlock = normalized.slice(4, endIdx)
  const body = normalized.slice(endIdx + 5)
  const meta: Record<string, string> = {}
  for (const line of frontBlock.split('\n')) {
    const colon = line.indexOf(':')
    if (colon === -1) continue
    const key = line.slice(0, colon).trim()
    const val = line.slice(colon + 1).trim().replace(/^["']|["']$/g, '')
    meta[key] = val
  }
  return { meta, body }
}

function resolveDocMediaSrc(href: string): string {
  const baseUrl = import.meta.env.BASE_URL || '/'
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  const cleaned = href
    .replace(/^\.\.\/\.\.\/public\//, '')
    .replace(/^\.\//, '')
    .replace(/^\//, '')
  return `${normalizedBase}${cleaned}`
}

function renderMarkdown(markdown: string, locale: Locale): { html: string; headings: TocHeading[] } {
  const headings: TocHeading[] = []
  const seenIds = new Map<string, number>()
  let skippedTopH1 = false

  const renderer = new marked.Renderer()

  renderer.heading = ({ tokens, depth }) => {
    const innerHtml = marked.Parser.parseInline(tokens, { renderer })
    const plain = decodeHtmlEntities(innerHtml.replace(/<[^>]+>/g, '')).trim()

    if (depth === 1 && !skippedTopH1) {
      skippedTopH1 = true
      return ''
    }

    let id = slugifyHeading(plain) || `section-${headings.length + 1}`
    const count = seenIds.get(id) ?? 0
    seenIds.set(id, count + 1)
    if (count > 0) id = `${id}-${count}`

    if (depth === 2 || depth === 3) {
      headings.push({ id, text: plain, level: depth })
    }
    return `<h${depth} id="${id}" class="doc-h${depth}"><a href="#${id}" class="doc-anchor" aria-hidden="true">#</a>${innerHtml}</h${depth}>\n`
  }

  renderer.image = ({ href, text, title }) => {
    const resolvedSrc = href.includes('screenshots/') ? screenshotUrl(href, locale) : resolveDocMediaSrc(href)
    const shot = href.split('/').pop()?.replace(/\.webp$/, '') || ''
    const alt = escapeHtml(text || '')
    const caption = escapeHtml(title || text || '')
    return `<figure class="doc-figure"><a class="doc-figure-frame" data-shot="${escapeHtml(shot)}" href="${escapeHtml(resolvedSrc)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(resolvedSrc)}" alt="${alt}" width="1080" height="2340" loading="lazy" class="doc-screenshot" /></a>${caption ? `<figcaption class="doc-figcaption">${caption}</figcaption>` : ''}</figure>`
  }

  renderer.link = ({ href, tokens, title }) => {
    const text = marked.Parser.parseInline(tokens, { renderer })
    const rawHref = href || '#'
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''

    if (
      rawHref === '/' ||
      /^\/(docs|theme-studio|explore|download)(?:$|[/?#])/.test(rawHref)
    ) {
      const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
      const fullHref = `${base}${rawHref}`
      return `<a href="${escapeHtml(fullHref)}" data-internal-route="${escapeHtml(rawHref)}"${titleAttr}>${text}</a>`
    }

    if (rawHref.startsWith('http://') || rawHref.startsWith('https://')) {
      return `<a href="${escapeHtml(rawHref)}" target="_blank" rel="noopener noreferrer"${titleAttr}>${text}</a>`
    }

    return `<a href="${escapeHtml(rawHref)}"${titleAttr}>${text}</a>`
  }

  renderer.table = (token) => {
    const headerCells = token.header
      .map((cell) => {
        const content = marked.Parser.parseInline(cell.tokens, { renderer })
        return `<th>${content}</th>`
      })
      .join('')

    const bodyRows = token.rows
      .map((row) => {
        const cells = row
          .map((cell) => {
            const content = marked.Parser.parseInline(cell.tokens, { renderer })
            return `<td>${content}</td>`
          })
          .join('')
        return `<tr>${cells}</tr>`
      })
      .join('')

    return `<div class="doc-table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`
  }

  renderer.code = ({ text, lang }) => {
    const language = escapeHtml(lang || 'text')
    const escaped = escapeHtml(text)
    return `<div class="doc-code-wrap"><div class="doc-code-bar mono"><span>${language}</span></div><pre class="doc-pre mono"><code>${escaped}</code></pre></div>`
  }

  const html = marked.parse(markdown, { renderer, gfm: true, breaks: false }) as string
  return { html, headings }
}

function buildDocCollection(rawMap: Record<string, string>, locale: Locale): DocPage[] {
  const pages: DocPage[] = []
  for (const [path, raw] of Object.entries(rawMap)) {
    const fileName = path.split('/').pop() || ''
    const slug = fileName.replace(/^\d+-/, '').replace(/\.md$/i, '')
    const { meta, body } = parseFrontmatter(raw)
    const { html, headings } = renderMarkdown(body, locale)
    const plainText = body
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[#>*`|_-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

    pages.push({
      slug,
      fileName,
      locale,
      title: meta.title || slug,
      description: meta.description || '',
      order: Number(meta.order) || 99,
      group: (meta.group as DocGroupId) || 'get-started',
      markdown: body,
      html,
      headings,
      plainText,
      githubEditUrl: `https://github.com/theyusa/v4war-website/edit/main/docs/content/${locale}/${fileName}`,
    })
  }
  return pages.sort((a, b) => a.order - b.order)
}

const cache = new Map<Locale, DocPage[]>()

export function getDocPages(locale: Locale): DocPage[] {
  const cached = cache.get(locale)
  if (cached) return cached
  const entries = Object.entries(rawDocs).filter(([path]) => path.includes('/' + locale + '/'))
  const pages = buildDocCollection(Object.fromEntries(entries), locale)
  cache.set(locale, pages)
  return pages
}

export function getDocBySlug(locale: Locale, slug?: string): DocPage {
  const pages = getDocPages(locale)
  if (!slug) return pages[0]
  return pages.find((p) => p.slug === slug) ?? pages[0]
}

export function getPrevNextDocs(locale: Locale, slug: string): {
  prev: DocPage | null
  next: DocPage | null
} {
  const pages = getDocPages(locale)
  const idx = pages.findIndex((p) => p.slug === slug)
  if (idx === -1) {
    return { prev: null, next: pages[1] ?? null }
  }
  return {
    prev: idx > 0 ? pages[idx - 1] : null,
    next: idx < pages.length - 1 ? pages[idx + 1] : null,
  }
}

export function searchDocs(locale: Locale, query: string): DocPage[] {
  const normalize = (s: string) => s.toLocaleLowerCase(locale).normalize('NFKD')
    .replace(/\p{M}/gu, '').replace(/ı/g, 'i').replace(/ي/g, 'ی').replace(/ك/g, 'ک')
  const words = normalize(query.trim()).split(/\s+/)
  const rank = (page: DocPage) => {
    const title = normalize(page.title + ' ' + page.slug)
    return words.filter(word => title.includes(word)).length
  }
  return getDocPages(locale).filter(page => {
    const text = normalize([page.title, page.slug, page.description, page.plainText].join(' '))
    return words.every(word => text.includes(word))
  }).sort((a, b) => rank(b) - rank(a))
}
