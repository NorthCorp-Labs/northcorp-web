<script setup lang="ts">
/** Animates the numeric part of a figure like "−42%", "6.3×" or "1,000+" when it scrolls into view. */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ value: string }>()
const m = props.value.match(/^([^\d]*)([\d.,]+)(.*)$/)
const shown = ref(props.value)
const el = ref<HTMLElement | null>(null)
let io: IntersectionObserver | null = null

onMounted(() => {
  if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const [, pre, num, post] = m
  const target = parseFloat(num.replace(/,/g, ''))
  const dec = (num.split('.')[1] || '').length
  const commas = num.includes(',')
  const fmt = (v: number) => {
    const s = v.toFixed(dec)
    return pre + (commas ? Number(s).toLocaleString('en-US', { minimumFractionDigits: dec }) : s) + post
  }
  shown.value = fmt(0)
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    io?.disconnect()
    const t0 = performance.now(), dur = 1400
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur)
      shown.value = k < 1 ? fmt(target * (1 - Math.pow(1 - k, 4))) : props.value
      if (k < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.6 })
  io.observe(el.value!)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template><span ref="el" class="count">{{ shown }}</span></template>

<style scoped>.count { font-variant-numeric: tabular-nums; }</style>
