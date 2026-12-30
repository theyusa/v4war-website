import snapshot from '../data/changelog.md?raw'

const url = 'https://raw.githubusercontent.com/theyusa/V4War/main/CHANGELOG.md'

export function parseChangelog(source: string) {
  return source.split(/^#{1,6}\s+(?=v?\d+\.\d+\.)/gm).slice(1).map(section => {
    const [version, ...lines] = section.trim().split(/\r?\n/)
    const changes = lines.map(line => line.trim().replace(/^[-*] /, '')
      .replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')).filter(Boolean)
    return { version: version.trim(), changes }
  }).filter(entry => entry.changes.length)
}

export const fallbackNotes = parseChangelog(snapshot)

export async function fetchNotes() {
  try {
    const response = await fetch(url, { cache: 'no-cache', signal: AbortSignal.timeout(8000) })
    if (!response.ok) return null
    const notes = parseChangelog(await response.text())
    return notes.length ? notes : null
  } catch {
    return null
  }
}
