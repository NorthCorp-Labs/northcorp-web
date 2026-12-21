<script setup lang="ts">
/** A statement whose words light up as it scrolls through the viewport. */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ text: string; accent?: string[] }>()
const el = ref<HTMLElement | null>(null)
const progress = ref(0)
const words = computed(() => props.text.split(' '))
const hot = (w: string) => props.accent?.some((a) => w.toLowerCase().startsWith(a.toLowerCase()))

let raf = 0
const update = () => {
  raf = 0
  if (!el.value) return
  const r = el.value.getBoundingClientRect(), vh = window.innerHeight
  progress.value = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { progress.value = 1; return }
  update(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) })
</script>

<template>
  <p ref="el" class="words">
    <template v-for="(w, i) in words" :key="i"
      ><span :class="{ on: i / words.length < progress, hot: hot(w) }">{{ w }}</span>{{ ' ' }}</template
    >
  </p>
</template>

<style scoped>
.words {
  margin: 0; max-width: 1040px; font-size: clamp(26px, 3.4vw, 46px); line-height: 1.2;
  letter-spacing: -0.035em; font-weight: 500; text-wrap: balance;
}
span { color: rgba(236, 238, 241, 0.13); transition: color .5s var(--ease); }
span.on { color: var(--ink); }
span.hot.on { color: var(--accent); }
</style>
