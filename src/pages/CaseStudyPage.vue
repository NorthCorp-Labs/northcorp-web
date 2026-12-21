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
    <header class="wrap wide page-head">
      <div class="crumbs">
        <RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span>
        <RouterLink to="/products">{{ copy.crumb }}</RouterLink><span>/</span>
        <span>{{ product.name }}</span>
      </div>
      <div class="head">
        <div>
          <div class="kick">
            <span class="mono">{{ product.code }} · {{ product.kind }}</span>
            <span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span>
          </div>
          <h1 class="display">{{ product.name }}</h1>
          <p class="lede">{{ product.tagline }}</p>
          <div v-if="product.workspace" class="acts">
            <RouterLink class="btn btn-primary" :to="product.workspace">{{ copy.workspace }} <span class="arr">→</span></RouterLink>
            <RouterLink class="btn btn-ghost" :to="{ path: '/contact', query: { topic: product.name } }">{{ copy.requestAccess }}</RouterLink>
          </div>
        </div>
        <div class="kv">
          <div class="row"><span>{{ copy.facts.domain }}</span><b>{{ product.domain }}</b></div>
          <div class="row"><span>{{ copy.facts.platform }}</span><b>{{ product.platform }}</b></div>
          <div class="row"><span>{{ copy.facts.stage }}</span><b>{{ product.status.stage }}</b></div>
          <div v-if="product.status.customers" class="row"><span>{{ copy.facts.customers }}</span><b>{{ product.status.customers }} {{ copy.facts.customersSuffix }}</b></div>
          <div v-if="product.status.since" class="row"><span>{{ copy.facts.since }}</span><b>{{ product.status.since }}</b></div>
        </div>
      </div>
    </header>

    <figure class="wrap wide cover" data-reveal>
      <div class="frame"><ProductCover :product="product" eager /></div>
    </figure>

    <section class="wrap wide sec tight">
      <div class="metrics" :style="{ '--n': Math.min(product.metrics.length, 4) }">
        <div v-for="m in product.metrics" :key="m.label" class="m" data-reveal>
          <div class="v"><CountUp :value="m.value" /></div>
          <div class="l">{{ m.label }}</div>
          <div v-if="m.note" class="note">{{ m.note }}</div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec tight">
      <div class="rows">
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
      </div>
    </section>

    <section v-if="shots.length" class="wrap wide sec tight">
      <div class="gallery">
        <figure v-for="g in shots" :key="g.src" :class="{ light: g.light }" data-reveal>
          <div class="frame nc-cover"><img :src="g.src" :alt="g.caption" loading="lazy" decoding="async" /></div>
          <figcaption>{{ g.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <nav class="wrap wide pn" :aria-label="copy.moreLabel">
      <RouterLink :to="`/products/${prev.slug}`"><span class="mono">{{ copy.prev }}</span><b>{{ prev.name }}</b></RouterLink>
      <RouterLink :to="`/products/${next.slug}`" class="right"><span class="mono">{{ copy.next }}</span><b>{{ next.name }}</b></RouterLink>
    </nav>

    <CtaBlock />
    <SiteFooter />
  </main>
</template>

<style scoped>
.head { display: grid; grid-template-columns: 1.4fr 1fr; gap: 64px; align-items: end; }
.kick { display: flex; gap: 16px; align-items: center; margin-top: 28px; }
.head .display { margin: 16px 0; }
.acts { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 28px; }
.cover { margin: 0 auto; }
.frame { border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: var(--bg-2); }
.cover .frame { aspect-ratio: 16 / 8; }
.metrics { display: grid; grid-template-columns: repeat(var(--n), 1fr); border-top: 1px solid var(--line); }
.m { padding: 28px 24px 0 0; }
.m + .m { padding-left: 24px; border-left: 1px solid var(--line); }
.m .v { font-size: clamp(34px, 3.6vw, 52px); font-weight: 500; letter-spacing: -0.05em; line-height: 1; }
.m .l { margin-top: 14px; font-size: 13.5px; font-weight: 500; }
.m .note { font-family: var(--mono); font-size: 11px; color: var(--ink-3); margin-top: 4px; }
.rows { border-top: 1px solid var(--line); }
.r { display: grid; grid-template-columns: 220px 1fr; gap: 32px; padding: 36px 0; border-bottom: 1px solid var(--line); }
.r > :last-child { max-width: 780px; }
.big { margin: 0; font-size: 20px; line-height: 1.5; letter-spacing: -0.015em; }
.body { margin: 0; }
.body.ink { color: var(--ink); }
.status { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.status p { margin: 8px 0 0; font-size: 13.5px; color: var(--ink-2); line-height: 1.6; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
.steps li { display: grid; grid-template-columns: 36px 1fr; }
.steps .n { font-family: var(--mono); font-size: 11px; color: var(--accent); padding-top: 4px; }
.steps p { margin: 0; color: var(--ink-2); }
.gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
.gallery figure { margin: 0; }
.gallery figure:only-child, .gallery figure:first-child:nth-last-child(odd) { grid-column: 1 / -1; }
.gallery img { width: 100%; display: block; }
.gallery .light .frame { background: #fff; }
figcaption { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); }
.pn { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; padding-top: 48px; padding-bottom: 48px; }
.pn a { display: grid; gap: 6px; text-decoration: none; padding: 24px 0; border-top: 1px solid var(--line); }
.pn a b { font-size: 18px; font-weight: 500; letter-spacing: -0.02em; transition: color .2s; }
.pn a:hover b { color: var(--accent); }
.pn .right { text-align: right; }
@media (max-width: 900px) {
  .head, .status, .gallery { grid-template-columns: 1fr; }
  .head { gap: 32px; }
  .cover .frame { aspect-ratio: 4 / 3; }
  .metrics { grid-template-columns: 1fr 1fr; }
  .m:nth-child(odd) { padding-left: 0; border-left: 0; }
  .m { padding-bottom: 24px; }
  .r { grid-template-columns: 1fr; gap: 14px; }
}
</style>
