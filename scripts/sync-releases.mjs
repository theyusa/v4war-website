import { writeFile } from 'node:fs/promises'

// Keep the offline data usable even if one of the upstream requests fails.
async function sync(url, file, serialize) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(12000) })
    if (!response.ok) throw new Error(String(response.status))
    const content = serialize(await response.text())
    if (!content) throw new Error('Unexpected response')
    await writeFile('docs/src/data/' + file, content.trimEnd() + '\n')
  } catch (error) {
    console.warn('Keeping bundled ' + file, error.message)
  }
}

await Promise.all([
  sync('https://api.github.com/repos/theyusa/V4War/releases/latest', 'release.json', text => {
    const { tag_name, published_at, html_url, assets } = JSON.parse(text)
    if (!tag_name || !assets.some(a => a.name.endsWith('.apk'))) return
    return JSON.stringify({
      tag_name, published_at, html_url,
      assets: assets.filter(a => a.name.endsWith('.apk') || a.name === 'SHA256SUMS')
        .map(({ name, size, browser_download_url }) => ({ name, size, browser_download_url })),
    }, null, 2)
  }),
  sync('https://raw.githubusercontent.com/theyusa/V4War/main/CHANGELOG.md', 'changelog.md',
    text => /^#### v?\d+\.\d+\./m.test(text) && text),
])
