<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import ProductCover from '../components/ProductCover.vue'
import CountUp from '../components/CountUp.vue'
import NotFoundPage from './NotFoundPage.vue'
import { useReveal } from '../composables/useReveal'
import { stageClass, stageMeaning } from '../composables/stage'
import { products, findProduct } from '../content/products'
import { crumbsRoot, caseStudy as copy } from '../content/copy'
import { company } from '../content/site'

const route = useRoute()
const { rescan } = useReveal()

const product = computed(() => findProduct(String(route.params.slug)))
const index = computed(() => products.findIndex((p) => p.slug === product.value?.slug))
const prev = computed(() => products[(index.value - 1 + products.length) % products.length])
const next = computed(() => products[(index.value + 1) % products.length])
const shots = computed(() => product.value?.gallery.filter((g) => g.src !== product.value?.cover.src) ?? [])

watchEffect(() => {
  if (product.value) {
    document.title = `${product.value.name} · ${company.name}`
    rescan()
  }
})
</script>

<template>
  <NotFoundPage v-if="!product" />
  <main v-else :key="product.slug" class="page">
    <div class="wrap wide crumbs-row">
      <div class="crumbs">
        <RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span>
        <RouterLink to="/products">{{ copy.crumb }}</RouterLink><span>/</span>
        <span>{{ product.name }}</span>
      </div>
    </div>

    <div class="wrap wide cs">
      <!-- left: pinned while the details scroll -->
      <aside class="side">
        <div class="kick">
          <span class="mono">{{ product.code }} · {{ product.kind }}</span>
          <span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span>
        </div>
        <h1 class="title">{{ product.name }}</h1>
        <p class="tagline">{{ product.tagline }}</p>
        <div class="frame cover"><ProductCover :product="product" eager /></div>
        <div class="kv">
          <div class="row"><span>{{ copy.facts.domain }}</span><b>{{ product.domain }}</b></div>
          <div class="row"><span>{{ copy.facts.platform }}</span><b>{{ product.platform }}</b></div>
          <div v-if="product.status.customers" class="row"><span>{{ copy.facts.customers }}</span><b>{{ product.status.customers }} {{ copy.facts.customersSuffix }}</b></div>
          <div v-if="product.status.since" class="row"><span>{{ copy.facts.since }}</span><b>{{ product.status.since }}</b></div>
        </div>
        <div v-if="product.workspace" class="acts">
          <RouterLink class="btn btn-primary" :to="product.workspace">{{ copy.workspace }} <span class="arr">→</span></RouterLink>
          <RouterLink class="btn btn-ghost" :to="{ path: '/contact', query: { topic: product.name } }">{{ copy.requestAccess }}</RouterLink>
        </div>
      </aside>

      <!-- right: scrolling detail -->
      <div class="detail">
        <div class="metrics">
          <div v-for="m in product.metrics" :key="m.label" class="m" data-reveal>
            <div class="v"><CountUp :value="m.value" /></div>
            <div class="l">{{ m.label }}</div>
            <div v-if="m.note" class="note">{{ m.note }}</div>
          </div>
        </div>

        <div class="r" data-reveal>
          <div class="eyebrow">{{ copy.sections.overview }}</div>
          <p class="big">{{ product.summary }}</p>
        </div>
        <div class="r" data-reveal>
          <div class="eyebrow">{{ copy.sections.status }}</div>
          <div class="status">
            <div><span class="mono">{{ copy.status.stage }}</span><p><span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span><br />{{ stageMeaning[product.status.stage] }}.</p></div>
            <div><span class="mono">{{ copy.status.work }}</span><p>{{ product.status.development }}</p></div>
            <div><span class="mono">{{ copy.status.usage }}</span><p>{{ product.status.usage }}</p></div>
          </div>
        </div>
        <div class="r" data-reveal>
          <div class="eyebrow">{{ copy.sections.problem }}</div>
          <p class="body">{{ product.challenge }}</p>
        </div>
        <div class="r" data-reveal>
          <div class="eyebrow">{{ copy.sections.build }}</div>
          <ol class="steps">
            <li v-for="(a, i) in product.approach" :key="i"><span class="n">{{ String(i + 1).padStart(2, '0') }}</span><p>{{ a }}</p></li>
          </ol>
        </div>
        <div class="r" data-reveal>
          <div class="eyebrow">{{ copy.sections.outcome }}</div>
          <p class="body ink">{{ product.outcome }}</p>
        </div>
        <div class="r" data-reveal>
          <div class="eyebrow">{{ copy.sections.stack }}</div>
          <div class="chips"><span v-for="s in product.stack" :key="s" class="chip">{{ s }}</span></div>
        </div>

        <div v-if="shots.length" class="gallery">
          <figure v-for="g in shots" :key="g.src" :class="{ light: g.light }" data-reveal>
            <div class="frame nc-cover"><img :src="g.src" :alt="g.caption" loading="lazy" decoding="async" /></div>
            <figcaption>{{ g.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </div>

    <nav class="wrap wide pn" :aria-label="copy.moreLabel">
      <RouterLink :to="`/products/${prev.slug}`"><span class="mono">{{ copy.prev }}</span><b>{{ prev.name }}</b></RouterLink>
      <RouterLink :to="`/products/${next.slug}`" class="right"><span class="mono">{{ copy.next }}</span><b>{{ next.name }}</b></RouterLink>
    </nav>

    <CtaBlock />
    <SiteFooter />
  </main>
</template>

<style scoped>
.crumbs-row { padding-top: 56px; padding-bottom: 32px; }
.cs { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; align-items: start; padding-bottom: 96px; }

.side { position: sticky; top: calc(var(--nav-h) + 24px); display: grid; gap: 16px; }
.kick { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
.title { margin: 0; font-size: clamp(32px, 3.4vw, 48px); font-weight: 500; letter-spacing: -0.045em; line-height: 1.05; }
.tagline { margin: 0; color: var(--ink-2); font-size: 15px; }
.frame { border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: var(--bg-2); }
.cover { aspect-ratio: 16 / 10; margin-top: 8px; }
.side .kv { font-size: 12.5px; }
.side .kv .row { padding: 9px 0; }
.acts { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; }

.detail { display: grid; min-width: 0; }
.metrics { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line); }
.m { padding: 24px 20px 24px 0; border-bottom: 1px solid var(--line); }
.m:nth-child(even) { padding-left: 24px; border-left: 1px solid var(--line); }
.m .v { font-size: clamp(32px, 3vw, 44px); font-weight: 500; letter-spacing: -0.05em; line-height: 1; }
.m .l { margin-top: 12px; font-size: 13.5px; font-weight: 500; }
.m .note { font-family: var(--mono); font-size: 11px; color: var(--ink-3); margin-top: 4px; }
.r { display: grid; gap: 14px; padding: 32px 0; border-bottom: 1px solid var(--line); }
.big { margin: 0; font-size: 19px; line-height: 1.5; letter-spacing: -0.015em; }
.body { margin: 0; }
.body.ink { color: var(--ink); }
.status { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.status p { margin: 8px 0 0; font-size: 13.5px; color: var(--ink-2); line-height: 1.6; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.steps li { display: grid; grid-template-columns: 36px 1fr; }
.steps .n { font-family: var(--mono); font-size: 11px; color: var(--accent); padding-top: 4px; }
.steps p { margin: 0; color: var(--ink-2); }
.gallery { display: grid; gap: 28px; padding-top: 40px; }
.gallery figure { margin: 0; }
.gallery img { width: 100%; display: block; }
.gallery .light .frame { background: #fff; }
figcaption { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); }

.pn { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; padding-bottom: 48px; }
.pn a { display: grid; gap: 6px; text-decoration: none; padding: 24px 0; border-top: 1px solid var(--line); }
.pn a b { font-size: 18px; font-weight: 500; letter-spacing: -0.02em; transition: color .2s; }
.pn a:hover b { color: var(--accent); }
.pn .right { text-align: right; }

/* Only pin the left column when it fits on screen. */
@media (max-height: 760px) { .side { position: static; } }
@media (max-width: 900px) {
  .crumbs-row { padding-top: 40px; padding-bottom: 20px; }
  .cs { grid-template-columns: 1fr; gap: 40px; }
  .side { position: static; }
  .status { grid-template-columns: 1fr; }
}
</style>
