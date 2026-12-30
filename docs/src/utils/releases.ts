import snapshot from '../data/release.json'

export interface ApkDownloadItem {
  abi: 'arm64-v8a' | 'armeabi-v7a' | 'x86_64' | 'universal'
  fileName: string
  sizeBytes: number
  sizeLabel: string
  downloadUrl: string
  recommended?: boolean
}

export interface ReleaseInfo {
  tagName: string
  publishedAt: string
  htmlUrl: string
  sha256SumsUrl: string | null
  apks: ApkDownloadItem[]
  isFallback: boolean
}

export interface GitHubAssetPayload {
  name: string
  size: number
  browser_download_url: string
}

export interface GitHubReleasePayload {
  tag_name?: string
  published_at?: string
  html_url?: string
  assets?: GitHubAssetPayload[]
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—'
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(1)} MB`
}

export function detectAbiFromFilename(fileName: string): ApkDownloadItem['abi'] | null {
  if (!fileName.toLowerCase().endsWith('.apk')) return null
  if (fileName.includes('arm64-v8a')) return 'arm64-v8a'
  if (fileName.includes('armeabi-v7a')) return 'armeabi-v7a'
  if (fileName.includes('x86_64')) return 'x86_64'
  if (fileName.includes('universal')) return 'universal'
  return null
}

const ABI_ORDER: Record<ApkDownloadItem['abi'], number> = {
  'arm64-v8a': 0,
  'armeabi-v7a': 1,
  'x86_64': 2,
  universal: 3,
}

function normalizeRelease(payload: GitHubReleasePayload | null | undefined): ReleaseInfo | null {
  if (!payload || !payload.tag_name || !Array.isArray(payload.assets)) {
    return null
  }

  const apks: ApkDownloadItem[] = []
  let sha256SumsUrl: string | null = null

  for (const asset of payload.assets) {
    if (!asset?.name || !asset?.browser_download_url) continue
    if (asset.name === 'SHA256SUMS') {
      sha256SumsUrl = asset.browser_download_url
      continue
    }
    const abi = detectAbiFromFilename(asset.name)
    if (!abi) continue
    apks.push({
      abi,
      fileName: asset.name,
      sizeBytes: Number(asset.size) || 0,
      sizeLabel: formatBytes(Number(asset.size) || 0),
      downloadUrl: asset.browser_download_url,
      recommended: abi === 'arm64-v8a',
    })
  }

  if (apks.length === 0) {
    return null
  }

  apks.sort((a, b) => ABI_ORDER[a.abi] - ABI_ORDER[b.abi])

  return {
    tagName: payload.tag_name,
    publishedAt: payload.published_at ? payload.published_at.slice(0, 10) : '',
    htmlUrl: payload.html_url || `https://github.com/theyusa/V4War/releases/tag/${payload.tag_name}`,
    sha256SumsUrl,
    apks,
    isFallback: false,
  }
}

const bundled = normalizeRelease(snapshot)
if (!bundled) throw new Error('Invalid release snapshot')
export const FALLBACK_RELEASE: ReleaseInfo = { ...bundled, isFallback: true }

export function parseGitHubRelease(payload: GitHubReleasePayload | null | undefined): ReleaseInfo {
  return normalizeRelease(payload) ?? FALLBACK_RELEASE
}

export async function fetchLatestRelease(
  fetchImpl: typeof fetch = globalThis.fetch,
): Promise<ReleaseInfo> {
  if (typeof fetchImpl !== 'function') {
    return FALLBACK_RELEASE
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), 5000) : null

  try {
    const response = await fetchImpl('https://api.github.com/repos/theyusa/V4War/releases/latest', {
      cache: 'no-cache',
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller?.signal,
    })
    if (!response.ok) {
      return FALLBACK_RELEASE
    }
    const data = (await response.json()) as GitHubReleasePayload
    return parseGitHubRelease(data)
  } catch {
    return FALLBACK_RELEASE
  } finally {
    if (timer) clearTimeout(timer)
  }
}
