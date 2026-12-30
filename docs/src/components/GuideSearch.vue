<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { ArrowRight, Search, X } from 'lucide-vue-next'
import { labels, type Locale } from '../data/content'
import { searchDocs } from '../utils/docs'
import { buildHref } from '../utils/router'

const props = defineProps<{ locale: Locale }>()
const emit = defineEmits<{ navigate: [path: string] }>()
const dialog = ref<HTMLDialogElement>()
const field = ref<HTMLInputElement>()
const query = ref('')
const selected = ref(0)
const results = computed(() => searchDocs(props.locale, query.value))
function open() {
  query.value = ''
  selected.value = 0
  dialog.value?.showModal()
  field.value?.focus()
}
function shortcut(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    open()
  }
}
function go(slug?: string) {
  if (!slug) return
  dialog.value?.close()
  emit('navigate', '/docs/' + slug)
}
async function move(delta: number) {
  const n = results.value.length
  if (!n) return
  selected.value = (selected.value + delta + n) % n
  await nextTick()
  dialog.value?.querySelector('.picked')?.scrollIntoView({ block: 'nearest' })
}
onMounted(() => window.addEventListener('keydown', shortcut))
onUnmounted(() => window.removeEventListener('keydown', shortcut))
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" :aria-label="labels.search[locale]" @click.self="dialog?.close()">
    <div class="bar">
      <Search :size="20" />
      <input ref="field" v-model="query" :placeholder="labels.search[locale]" :aria-label="labels.search[locale]"
        @input="selected = 0" @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="go(results[selected]?.slug)" />
      <button aria-label="Esc" @click="dialog?.close()"><X :size="20" /></button>
    </div>
    <section>
      <p v-if="!results.length">{{ labels.empty[locale] }}</p>
      <a v-for="(page, index) in results" :key="page.slug" :class="{picked: selected === index}"
        :href="buildHref('/docs/' + page.slug)" @click.prevent="go(page.slug)">
        <div><strong>{{ page.title }}</strong><small>{{ page.description }}</small></div><ArrowRight :size="18" />
      </a>
    </section>
  </dialog>
</template>

<style scoped>
dialog { width: min(640px, 94vw); padding: 0; border-radius: 24px; background: var(--bg-surface-elevated); color: var(--text-primary); border: 1px solid var(--border-muted); box-shadow: var(--shadow-card) }
dialog::backdrop { background: #0009; backdrop-filter: blur(6px) }
.bar, a { display: flex; align-items: center; padding: 16px; gap: 12px }
.bar { border-bottom: 1px solid var(--border-muted) }
input { flex: 1; min-width: 0; background: none; color: inherit; border: 0; font: inherit; outline: none }
button { color: inherit; border: 0; background: transparent; cursor: pointer }
section { padding: 10px; max-height: 58dvh; overflow-y: auto }
a { justify-content: space-between; border-radius: 16px }
a.picked, a:hover { background: var(--bg-nested) }
small { display: block; line-height: 1.5; margin-top: 5px; color: var(--text-secondary) }
svg { flex-shrink: 0; color: var(--seed-accent) }
</style>
