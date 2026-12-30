<script setup lang="ts">
import { computed, ref, shallowRef, onMounted } from 'vue'
import { History, Search } from 'lucide-vue-next'
import { labels, type Locale } from '../data/content'
import { fallbackNotes, fetchNotes } from '../utils/changelog'
import { buildHref } from '../utils/router'

defineProps<{ locale: Locale; versionTag: string }>()
defineEmits<{ navigate: [path: string] }>()
const notes = shallowRef(fallbackNotes)
const offline = ref(false)
const query = ref('')
const results = computed(() => {
  const q = query.value.trim().toLowerCase().replace(/^v(?=\d)/, '')
  return notes.value.filter(n => [n.version, ...n.changes].some(s => s.toLowerCase().includes(q)))
})
onMounted(async () => {
  const live = await fetchNotes()
  if (live) notes.value = live
  else offline.value = true
})
</script>

<template>
  <section class="container history">
    <a class="eyebrow" href="https://github.com/theyusa/V4War/blob/main/CHANGELOG.md">
      <History :size="16" /> GitHub · CHANGELOG.md ↗
    </a>
    <h1 class="section-title">{{ labels.history[locale] }}</h1>
    <a class="m3-btn m3-btn-tonal" :href="buildHref('/download')" @click.prevent="$emit('navigate', '/download')">
      {{ labels.release[locale] }} · {{ versionTag }} ↓
    </a>
    <p v-if="offline" role="status">{{ labels.saved[locale] }}</p>
    <label><Search :size="18" /><input type="search" v-model="query" :placeholder="labels.filter[locale]" :aria-label="labels.filter[locale]" /></label>
    <p v-if="!results.length">{{ labels.empty[locale] }}</p>
    <details v-for="(note, i) in results" :key="note.version" :open="i === 0 || !!query.trim()" class="m3-card">
      <summary><bdi class="mono">{{ note.version }}</bdi></summary>
      <ul dir="ltr" lang="en">
        <li v-for="(change, idx) in note.changes" :key="idx" dir="auto">{{ change }}</li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.history { max-width: 900px; padding-block: 64px; }
h1 { margin-block: 14px 24px }
label { display: flex; align-items: center; gap: 12px; margin-block: 26px; padding: 14px 18px; border-radius: 16px; background: var(--bg-pill); border: 1px solid var(--border-muted) }
input { flex: 1; min-width: 0; font: inherit; background: none; color: inherit; border: none }
details { margin-bottom: 12px; overflow-wrap: anywhere }
details[open] { border-color: var(--border-subtle) }
summary { cursor: pointer; padding: 20px 24px; font-size: 19px; color: var(--text-primary) }
summary::marker, li::marker { color: var(--seed-accent) }
ul { margin: 0 24px 24px; padding-left: 20px; line-height: 1.7; color: var(--text-secondary) }
li + li { margin-top: 12px }
</style>
