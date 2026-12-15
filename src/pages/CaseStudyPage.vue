<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import ProductCover from '../components/ProductCover.vue'
import NotFoundPage from './NotFoundPage.vue'
import { useReveal } from '../composables/useReveal'
import { stageClass, stageMeaning } from '../composables/stage'
import { products, findProduct } from '../content/products'

const route = useRoute()
const { rescan } = useReveal()

const product = computed(() => findProduct(String(route.params.slug)))
const index = computed(() => products.findIndex((p) => p.slug === product.value?.slug))
const prev = computed(() => products[(index.value - 1 + products.length) % products.length])
const next = computed(() => products[(index.value + 1) % products.length])
// Skip screenshots already shown as the hero image.
const shots = computed(() => product.value?.gallery.filter((g) => g.src !== product.value?.cover.src) ?? [])

watchEffect(() => {
  if (product.value) {
    document.title = `${product.value.name}: case study · NorthCorp Labs`
    rescan()
  }
})
</script>

<template>
  <NotFoundPage v-if="!product" />
  <div v-else :key="product.slug" class="wrap">
    <AppNav current="products" />

    <header class="page-head cs-head">
      <div class="crumbs">
        <RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span>
        <RouterLink to="/products">Products & work</RouterLink><span>/</span>
        <span>{{ product.name }}</span>
      </div>
      <div class="cs-grid">
        <div>
          <div class="cs-kicker">
            <span class="mono">{{ product.code }} · {{ product.kind }} · Case study</span>
            <span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span>
          </div>
          <h1 class="page-title">{{ product.name }}<span class="accent">.</span></h1>
          <p class="lede">{{ product.tagline }} {{ product.summary }}</p>
          <div v-if="product.workspace" class="cs-actions">
            <RouterLink class="btn btn-primary" :to="product.workspace">Open the live workspace <span class="arr">→</span></RouterLink>
            <RouterLink class="btn btn-ghost" :to="{ path: '/contact', query: { topic: product.name } }">Request team access</RouterLink>
          </div>
        </div>
        <div class="kv">
          <div class="row"><span>Domain</span><b>{{ product.domain }}</b></div>
          <div class="row"><span>Platform</span><b>{{ product.platform }}</b></div>
          <div class="row"><span>Stage</span><b>{{ product.status.stage }}</b></div>
          <div v-if="product.status.customers" class="row"><span>Customers</span><b>{{ product.status.customers }} real customers</b></div>
          <div v-if="product.status.since" class="row"><span>In use since</span><b>{{ product.status.since }}</b></div>
          <div class="row"><span>Built by</span><b>NorthCorp Labs</b></div>
        </div>
      </div>
    </header>

    <figure class="cs-hero" data-reveal>
      <ProductCover :product="product" eager />
    </figure>

    <!-- STATUS -->
    <section class="sec status-sec">
      <div class="section-head">
        <div class="section-tag">01 / Status today</div>
        <h2 class="section-title">Where {{ product.name }} <em>stands now.</em></h2>
      </div>
      <div class="status" data-reveal>
        <div class="st-cell">
          <span class="mono">Stage</span>
          <div class="st-big"><span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span></div>
          <p>{{ stageMeaning[product.status.stage] }}.</p>
        </div>
        <div class="st-cell">
          <span class="mono">Current development</span>
          <p class="st-text">{{ product.status.development }}</p>
        </div>
        <div class="st-cell">
          <span class="mono">In use</span>
          <div v-if="product.status.customers" class="st-num">
            {{ product.status.customers }}<small>real customers</small>
          </div>
          <p class="st-text">{{ product.status.usage }}</p>
        </div>
      </div>
    </section>

    <!-- STORY -->
    <section class="sec rule">
      <div class="story">
        <div class="story-block" data-reveal>
          <div class="section-tag">02 / The challenge</div>
          <p class="story-lead">{{ product.challenge }}</p>
        </div>
        <div class="story-block" data-reveal>
          <div class="section-tag">03 / What we built</div>
          <ol class="steps">
            <li v-for="(a, i) in product.approach" :key="i">
              <span class="n">/{{ String(i + 1).padStart(2, '0') }}</span>
              <p>{{ a }}</p>
            </li>
          </ol>
        </div>
        <div class="story-block" data-reveal>
          <div class="section-tag">04 / Outcome</div>
          <p class="story-lead accent-lead">{{ product.outcome }}</p>
        </div>
      </div>
    </section>

    <!-- METRICS -->
    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">05 / Results</div>
        <h2 class="section-title">The numbers <em>behind it.</em></h2>
      </div>
      <div class="metrics" :style="{ '--n': Math.min(product.metrics.length, 4) }">
        <div v-for="m in product.metrics" :key="m.label" class="metric" data-reveal>
          <div class="v">{{ m.value }}</div>
          <div class="l">{{ m.label }}</div>
          <div v-if="m.note" class="note">{{ m.note }}</div>
        </div>
      </div>
    </section>

    <!-- GALLERY -->
    <section v-if="shots.length" class="sec rule">
      <div class="section-head">
        <div class="section-tag">06 / Inside the product</div>
        <h2 class="section-title">Screens & <em>evidence.</em></h2>
      </div>
      <div class="gallery">
        <figure v-for="g in shots" :key="g.src" :class="{ light: g.light }" data-reveal>
          <div class="frame"><img :src="g.src" :alt="g.caption" loading="lazy" decoding="async" /></div>
          <figcaption>{{ g.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- FEATURES + STACK -->
    <section class="sec rule">
      <div class="two">
        <div data-reveal>
          <div class="section-tag">Highlights</div>
          <ul class="ticks">
            <li v-for="h in product.highlights" :key="h">{{ h }}</li>
          </ul>
        </div>
        <div data-reveal>
          <div class="section-tag">Technology</div>
          <div class="chips stack">
            <span v-for="s in product.stack" :key="s" class="chip">{{ s }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- PREV / NEXT -->
    <nav class="pn" aria-label="More case studies">
      <RouterLink :to="`/products/${prev.slug}`" class="pn-link">
        <span class="mono">← Previous</span><b>{{ prev.name }}</b>
      </RouterLink>
      <RouterLink :to="`/products/${next.slug}`" class="pn-link right">
        <span class="mono">Next →</span><b>{{ next.name }}</b>
      </RouterLink>
    </nav>

    <CtaBlock :topic="product.name" :title="`Want ${product.name}`" accent="for your team?" />
    <SiteFooter />
  </div>
</template>

<style scoped>
.cs-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 56px; align-items: end; }
.cs-kicker { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
.cs-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; }
.cs-head .kv { padding-bottom: 6px; }

.cs-hero { margin: 40px auto 0; border: 1px solid var(--line-2); aspect-ratio: 16 / 8.5; overflow: hidden; max-width: 1040px; }
.cs-hero :deep(img) { object-position: top center; }

.status-sec { padding-top: 72px; }
.status { display: grid; grid-template-columns: 0.8fr 1.2fr 1.2fr; border: 1px solid var(--line-2); background: var(--panel); }
.st-cell { padding: 24px; border-right: 1px solid var(--line); display: flex; flex-direction: column; gap: 16px; }
.st-cell:last-child { border-right: none; }
.st-big .stage { font-size: 11px; padding: 6px 12px; }
.st-cell p { margin: 0; color: var(--ink-3); font-size: 14px; line-height: 1.55; }
.st-cell .st-text { color: var(--ink); font-size: 15px; line-height: 1.6; }
.st-num { font-family: 'Geist', sans-serif; font-weight: 300; font-size: 36px; letter-spacing: -0.03em; color: var(--accent); line-height: 1; }
.st-num small { display: block; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-3); margin-top: 8px; }

.story { display: grid; gap: 56px; }
.story-block { display: grid; grid-template-columns: 180px 1fr; gap: 48px; }
.story-lead { margin: 0; font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(17px, 1.5vw, 20px); line-height: 1.6; letter-spacing: -0.01em; max-width: 40em; color: var(--ink-2); }
.accent-lead { color: var(--ink); border-left: 2px solid var(--accent); padding-left: 20px; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; border-top: 1px solid var(--line); }
.steps li { display: grid; grid-template-columns: 48px 1fr; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.steps .n { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent); padding-top: 3px; }
.steps p { margin: 0; color: var(--ink-2); font-size: 15px; line-height: 1.6; max-width: 70ch; }

.metrics { display: grid; grid-template-columns: repeat(var(--n), 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.metric { padding: 28px 24px; border-right: 1px solid var(--line); }
.metric:last-child { border-right: none; }
.metric .v { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(28px, 2.6vw, 38px); letter-spacing: -0.03em; line-height: 1; margin-bottom: 12px; }
.metric .l { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--ink-2); }
.metric .note { margin-top: 8px; font-size: 13px; color: var(--ink-3); }

.gallery { display: grid; gap: 40px; max-width: 1040px; margin: 0 auto; }
.gallery figure { margin: 0; }
.frame { border: 1px solid var(--line-2); background: var(--mark-bg); overflow: hidden; }
.gallery .light .frame { background: #fff; padding: 24px; }
.frame img { width: 100%; height: auto; display: block; }
figcaption { margin-top: 14px; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .04em; color: var(--ink-3); }

.two { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; }
.two .section-tag { margin-bottom: 18px; display: inline-block; padding-right: 32px; }
.ticks { list-style: none; margin: 0; padding: 0; display: grid; }
.ticks li { padding: 12px 0 12px 28px; border-bottom: 1px solid var(--line); position: relative; color: var(--ink); font-size: 15px; }
.ticks li::before { content: '◇'; position: absolute; left: 0; color: var(--accent); font-size: 12px; top: 15px; }
.stack .chip { font-size: 11px; padding: 6px 10px; }

.pn { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); margin: 24px 0 88px; }
.pn-link { padding: 24px 0; text-decoration: none; color: inherit; display: flex; flex-direction: column; gap: 10px; transition: color .2s; }
.pn-link.right { text-align: right; border-left: 1px solid var(--line); }
.pn-link b { font-family: 'Geist', sans-serif; font-weight: 500; font-size: clamp(18px, 1.8vw, 22px); letter-spacing: -0.015em; }
.pn-link:hover b { color: var(--accent); }

@media (max-width: 1000px) {
  .cs-grid { grid-template-columns: 1fr; gap: 40px; }
  .status { grid-template-columns: 1fr; }
  .st-cell { border-right: none; border-bottom: 1px solid var(--line); }
  .story-block { grid-template-columns: 1fr; gap: 16px; }
  .story { gap: 40px; }
  .metrics { grid-template-columns: 1fr 1fr; }
  .metric:nth-child(2n) { border-right: none; }
  .metric { border-bottom: 1px solid var(--line); }
  .two { grid-template-columns: 1fr; gap: 56px; }
  .cs-hero { aspect-ratio: 16 / 10; }
}
@media (max-width: 600px) {
  .pn-link b { font-size: 17px; }
  .pn-link.right { padding-left: 16px; }
}
</style>
