<script setup lang="ts">
/** Sticky section: the active pipeline step follows scroll position. */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { pipeline } from '../content/site'
import { home } from '../content/copy'
import { findProduct } from '../content/products'

const el = ref<HTMLElement | null>(null)
const active = ref(0)
const prog = ref(0)
let raf = 0
const update = () => {
  raf = 0
  if (!el.value) return
  const r = el.value.getBoundingClientRect()
  const total = r.height - window.innerHeight
  const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)))
  prog.value = p
  active.value = Math.min(pipeline.length - 1, Math.floor(p * pipeline.length))
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => { update(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll) })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) })
const name = (slug: string) => findProduct(slug)?.name ?? ''
</script>

<template>
  <section ref="el" class="pipe" :style="{ '--steps': pipeline.length }">
    <div class="stick">
      <div class="wrap wide grid">
        <div class="left">
          <div class="eyebrow">{{ home.pipeline.eyebrow }}</div>
          <h2 class="h2">{{ home.pipeline.title }}</h2>
          <p class="sub">{{ home.pipeline.sub }}</p>
          <ol class="steps">
            <li v-for="(s, i) in pipeline" :key="s.k" :class="{ on: i === active, done: i < active }">
              <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="k">{{ s.k }}</span>
            </li>
          </ol>
          <div class="track"><div class="fill" :style="{ transform: `scaleX(${prog})` }" /></div>
        </div>
        <div class="right">
          <div v-for="(s, i) in pipeline" :key="s.k" class="card" :class="{ on: i === active }">
            <span class="mono">{{ String(i + 1).padStart(2, '0') }} / {{ s.k }}</span>
            <h3 class="ttl">{{ s.title }}</h3>
            <p>{{ s.body }}</p>
            <div class="fig">
              <div class="stat">{{ s.stat }}</div>
              <div><div class="unit">{{ s.unit }}</div><div class="note">{{ s.note }}</div></div>
            </div>
            <div class="foot">
              <div class="tags"><span v-for="t in s.tags" :key="t">{{ t }}</span></div>
              <RouterLink :to="`/products/${s.ref}`" class="link-arrow">{{ name(s.ref) }}</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pipe { height: calc(var(--steps) * 70vh + 100vh); position: relative; border-top: 1px solid var(--line); }
.stick { position: sticky; top: 0; height: 100vh; display: flex; align-items: center; overflow: hidden; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; width: 100%; }
.left { display: grid; gap: 28px; align-content: start; }
.steps { list-style: none; margin: 8px 0 0; padding: 0; display: grid; }
.steps li { display: flex; gap: 20px; align-items: baseline; padding: 14px 0; border-top: 1px solid var(--line); color: var(--ink-3); transition: color .4s; }
.steps li:last-child { border-bottom: 1px solid var(--line); }
.steps .n { font-family: var(--mono); font-size: 11px; }
.steps .k { font-size: 20px; letter-spacing: -0.02em; }
.steps li.done { color: var(--ink-2); }
.steps li.on { color: var(--ink); }
.steps li.on .n { color: var(--accent); }
.track { height: 1px; background: var(--line); }
.fill { height: 100%; background: var(--accent); transform-origin: left; }
.right { position: relative; height: 440px; }
.card {
  position: absolute; inset: 0; display: grid; align-content: center; gap: 14px; padding: 44px;
  border: 1px solid var(--line); border-radius: var(--radius);
  background: radial-gradient(120% 80% at 100% 0%, rgba(63, 224, 140, 0.07), transparent 60%), var(--bg-2);
  opacity: 0; transform: translateY(24px); filter: blur(6px); transition: opacity .6s var(--ease), transform .6s var(--ease), filter .6s var(--ease);
  pointer-events: none;
}
.card.on { opacity: 1; transform: none; filter: none; pointer-events: auto; }
.sub { margin: -12px 0 0; color: var(--ink-3); font-size: 14px; max-width: 380px; }
.ttl { margin: 6px 0 0; font-size: 24px; font-weight: 500; letter-spacing: -0.03em; }
.card p { color: var(--ink-2); margin: 0; max-width: 480px; font-size: 14px; }
.fig { display: flex; align-items: flex-end; gap: 20px; padding: 22px 0; margin-top: 6px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.stat { font-size: clamp(48px, 5.6vw, 76px); font-weight: 500; letter-spacing: -0.05em; line-height: .9; }
.unit { font-family: var(--mono); font-size: 12px; color: var(--accent); letter-spacing: .04em; }
.note { font-family: var(--mono); font-size: 11px; color: var(--ink-3); margin-top: 4px; }
.foot { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.tags { display: flex; gap: 6px; flex-wrap: wrap; }
.tags span { font-family: var(--mono); font-size: 10.5px; color: var(--ink-3); padding: 4px 9px; border: 1px solid var(--line); border-radius: 999px; }
@media (max-width: 900px) {
  .pipe { height: auto; }
  .stick { position: static; height: auto; padding: 80px 0; }
  .grid { grid-template-columns: 1fr; gap: 32px; }
  .steps, .track { display: none; }
  .right { height: auto; display: grid; gap: 12px; }
  .card { position: static; opacity: 1; transform: none; filter: none; padding: 28px; pointer-events: auto; }
}
</style>
