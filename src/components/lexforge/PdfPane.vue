<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as pdfjsLib from 'pdfjs-dist'
// Vite worker — bundled at build time, served as a separate URL.
import PdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?worker'
import type { RefItem } from '../../composables/useApi'

pdfjsLib.GlobalWorkerOptions.workerPort = new PdfWorker()

const props = withDefaults(defineProps<{
  src?: string
  filename?: string
}>(), {})

const emit = defineEmits<{ (e: 'ready'): void }>()

const containerRef = ref<HTMLDivElement | null>(null)
const pageInd = ref('- / -')
const totalPages = ref(0)

// Per-page wrappers we created during render — used to drive scroll + search.
const pageRoots: HTMLElement[] = []

async function loadAndRender() {
  const root = containerRef.value
  if (!root) return
  root.innerHTML = ''
  pageRoots.length = 0

  const src = props.src || '/apple-10K.pdf'
  const pdf = await pdfjsLib.getDocument(src).promise
  totalPages.value = pdf.numPages
  pageInd.value = `1 / ${pdf.numPages}`

  // Width available inside the scrollable pane (subtract padding + room for
  // the scrollbar so we never overflow horizontally).
  const cs = window.getComputedStyle(root)
  const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)
  const targetWidth = Math.max(160, root.clientWidth - padX - 12)

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    // Compute a scale that makes this page fit the pane width exactly.
    const baseViewport = page.getViewport({ scale: 1 })
    const fitScale = targetWidth / baseViewport.width
    const viewport = page.getViewport({ scale: fitScale })

    // Page wrapper (sized to page) → canvas + text-layer overlay.
    const wrap = document.createElement('div')
    wrap.className = 'pdf-page'
    wrap.dataset.page = String(i)
    wrap.style.width = `${viewport.width}px`
    wrap.style.height = `${viewport.height}px`

    const canvas = document.createElement('canvas')
    canvas.width = viewport.width
    canvas.height = viewport.height
    canvas.className = 'pdf-canvas'
    wrap.appendChild(canvas)

    const textLayer = document.createElement('div')
    textLayer.className = 'pdf-text-layer'
    textLayer.style.width = `${viewport.width}px`
    textLayer.style.height = `${viewport.height}px`
    wrap.appendChild(textLayer)

    root.appendChild(wrap)
    pageRoots.push(wrap)

    const ctx = canvas.getContext('2d')!
    await page.render({ canvasContext: ctx, viewport }).promise

    const textContent = await page.getTextContent()
    // PDF.js v4 ships a TextLayer class that handles positioning + RTL.
    const tl = new (pdfjsLib as any).TextLayer({
      textContentSource: textContent,
      container: textLayer,
      viewport,
    })
    await tl.render()
  }

  emit('ready')

  // Scroll-spy: update the page indicator as the user scrolls.
  root.addEventListener('scroll', updatePageIndicator)
  updatePageIndicator()
}

function updatePageIndicator() {
  const root = containerRef.value
  if (!root) return
  const top = root.scrollTop + 80
  let cur = 1
  for (const p of pageRoots) {
    if (p.offsetTop <= top) cur = Number(p.dataset.page || cur)
  }
  pageInd.value = `${cur} / ${totalPages.value || '-'}`
}

// ───────── highlight / scroll API exposed to parent ─────────

function clearHighlights() {
  pageRoots.forEach((p) => {
    p.querySelectorAll('.pdf-highlight').forEach((el) => el.classList.remove('pdf-highlight'))
  })
}

function _norm(s: string): string {
  return (s || '').replace(/\s+/g, ' ').trim().toLowerCase()
}

/** Find spans on `pageEl` whose text matches `needle` (case- and
 *  whitespace-insensitive substring). Returns the matched elements. */
function _findOnPage(pageEl: HTMLElement, needle: string): HTMLElement[] {
  const want = _norm(needle)
  if (!want || want.length < 3) return []
  const out: HTMLElement[] = []
  const spans = pageEl.querySelectorAll<HTMLElement>('.pdf-text-layer span, .pdf-text-layer div')
  spans.forEach((s) => {
    const t = _norm(s.textContent || '')
    if (t && (t.includes(want) || want.includes(t) && t.length >= 6)) {
      out.push(s)
    }
  })
  return out
}

/**
 * Highlight every reference's heading on its page; smooth-scroll to ref #1.
 *
 * For each ref we use `heading` (the leaf section title) as the search string
 * and `page` to scope the search. If no page is given we scan the whole doc.
 */
function highlightRefs(refs: RefItem[]) {
  clearHighlights()
  if (!refs?.length) return

  let firstHit: HTMLElement | null = null
  for (let i = 0; i < refs.length; i++) {
    const ref = refs[i]
    const needle = (ref.heading || ref.label.split('>').pop() || '').trim()
    if (!needle) continue

    const pages: HTMLElement[] = ref.page && ref.page > 0 && ref.page <= pageRoots.length
      ? [pageRoots[ref.page - 1]]
      : pageRoots

    for (const pageEl of pages) {
      const hits = _findOnPage(pageEl, needle)
      // Highlight intentionally disabled — scroll-only.
      if (!firstHit && hits.length) firstHit = hits[0]
    }
  }

  if (firstHit) {
    firstHit.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

defineExpose({ highlightRefs, clearHighlights })

onMounted(() => { loadAndRender().catch((e) => console.warn('pdf load failed', e)) })
onBeforeUnmount(() => {
  containerRef.value?.removeEventListener('scroll', updatePageIndicator)
})
</script>

<template>
  <div class="pane">
    <div class="pdf-toolbar">
      <div class="filename">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
        {{ filename || 'apple-10K.pdf' }}
      </div>
      <div class="ctrls">
        <span>{{ pageInd }}</span>
        <a class="open-ext" :href="src || '/apple-10K.pdf'" target="_blank" rel="noopener" title="Open in new tab">↗</a>
      </div>
    </div>
    <div ref="containerRef" class="pane-body" />
  </div>
</template>

<style scoped>
.pane {
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 1px solid var(--panel-line); border-radius: 4px;
  display: flex; flex-direction: column; overflow: hidden; position: relative;
  backdrop-filter: blur(10px); height: 100%;
}
.pane-body {
  flex: 1; min-height: 0; overflow: auto;
  padding: 18px; display: flex; flex-direction: column; gap: 18px; align-items: center;
  background: var(--bg-2);
}
.pane-body::-webkit-scrollbar { width: 8px; }
.pane-body::-webkit-scrollbar-track { background: transparent; }
.pane-body::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 99px; }

.pdf-toolbar {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 10px 18px; border-bottom: 1px solid var(--panel-line);
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
}
.filename {
  display: flex; align-items: center; gap: 8px;
  color: var(--ink-2); text-transform: none; letter-spacing: 0;
}
.filename svg { width: 12px; height: 12px; color: var(--accent); }
.ctrls { display: flex; align-items: center; gap: 12px; }
.open-ext {
  display: grid; place-items: center; width: 22px; height: 22px;
  border: 1px solid var(--line-2); border-radius: 2px;
  color: var(--ink-2); text-decoration: none; font-size: 12px; line-height: 1;
  transition: color 0.2s, border-color 0.2s;
}
.open-ext:hover { color: var(--accent); border-color: var(--accent); }
</style>

<style>
/* Global — PDF.js text-layer styles can't be scoped because the spans
   are created imperatively after Vue scope-id rewriting runs. */
.pdf-page {
  position: relative;
  background: #fff;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35), 0 1px 0 var(--line-2);
  max-width: 100%;
}
.pdf-canvas { max-width: 100%; height: auto; }
[data-theme='light'] .pdf-page { box-shadow: 0 8px 24px rgba(10, 18, 48, 0.12); }
.pdf-canvas { display: block; }
.pdf-text-layer {
  position: absolute; inset: 0;
  overflow: hidden;
  opacity: 1;
  line-height: 1;
}
.pdf-text-layer > span,
.pdf-text-layer > div {
  color: transparent;          /* invisible — only needed for selection / search */
  position: absolute;
  white-space: pre;
  cursor: text;
  transform-origin: 0% 0%;
}
/* Search highlight overlay — cyan accent, slightly inflated so it reads
   as a marker pen swipe over the underlying text. */
.pdf-text-layer .pdf-highlight {
  background: rgba(37, 211, 230, 0.45);
  border-radius: 2px;
  box-shadow: 0 0 0 1px rgba(37, 211, 230, 0.6);
  color: transparent;
}
[data-theme='light'] .pdf-text-layer .pdf-highlight {
  background: rgba(13, 111, 126, 0.35);
  box-shadow: 0 0 0 1px rgba(13, 111, 126, 0.5);
}
</style>
