<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import HeroCanvas from '../components/HeroCanvas.vue'
import ScrollWords from '../components/ScrollWords.vue'
import PipelineScroll from '../components/PipelineScroll.vue'
import CountUp from '../components/CountUp.vue'
import ProductCard from '../components/ProductCard.vue'
import CtaBlock from '../components/CtaBlock.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { useReveal } from '../composables/useReveal'
import { stageClass } from '../composables/stage'
import { products, featuredProducts } from '../content/products'
import { achievements, company, headlineStats, regions } from '../content/site'
import { home } from '../content/copy'

useReveal()
const hero = ref<HTMLElement | null>(null)
const more = products.filter((p) => !p.featured).slice(0, home.products.moreCount)
const results = achievements.slice(0, home.results.count)
</script>

<template>
  <main>
    <!-- HERO -->
    <section ref="hero" class="hero">
      <video v-if="company.heroVideo" class="hero-video" :src="company.heroVideo" autoplay muted loop playsinline />
      <HeroCanvas v-else :host="hero" />
      <div class="hero-fade" />
      <div class="wrap wide hero-inner">
        <div class="eyebrow" data-reveal>{{ home.hero.eyebrow }}</div>
        <h1 class="display" data-reveal>{{ home.hero.title[0] }}<br /><span class="dim">{{ home.hero.title[1] }}</span></h1>
        <p class="lede" data-reveal>{{ company.positioning }}</p>
        <div class="acts" data-reveal>
          <RouterLink class="btn btn-primary" :to="home.hero.primary.to">{{ home.hero.primary.label }} <span class="arr">→</span></RouterLink>
          <RouterLink class="btn btn-ghost" :to="home.hero.secondary.to">{{ home.hero.secondary.label }}</RouterLink>
        </div>
      </div>
      <div class="wrap wide hero-stats" data-reveal>
        <div v-for="s in headlineStats" :key="s.label" class="hs">
          <b>{{ s.value }}<small v-if="s.sup">{{ s.sup }}</small></b>
          <span>{{ s.label }}</span>
        </div>
      </div>
    </section>

    <!-- STATEMENT -->
    <section class="sec statement">
      <div class="wrap wide">
        <div class="eyebrow">{{ home.statement.eyebrow }}</div>
        <ScrollWords class="sw" :text="home.statement.text" :accent="home.statement.accent" />
      </div>
    </section>

    <!-- PRODUCTS -->
    <section class="sec rule">
      <div class="wrap wide">
        <div class="sec-head">
          <div>
            <div class="eyebrow">{{ home.products.eyebrow }}</div>
            <h2 class="h2">{{ home.products.title }}</h2>
          </div>
          <RouterLink class="link-arrow" to="/products">{{ home.products.allLabel }} {{ products.length }}</RouterLink>
        </div>
        <div class="cards">
          <div v-for="p in featuredProducts" :key="p.slug" data-reveal><ProductCard :product="p" /></div>
        </div>
        <div class="table" data-reveal>
          <RouterLink v-for="p in more" :key="p.slug" :to="`/products/${p.slug}`" class="tr">
            <span class="mono">{{ p.code }}</span>
            <span class="nm">{{ p.name }}</span>
            <span class="dm">{{ p.domain }}</span>
            <span class="stage" :class="stageClass(p.status.stage)">{{ p.status.stage }}</span>
            <span class="go">→</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- PIPELINE -->
    <PipelineScroll />

    <!-- RESULTS -->
    <section class="sec rule">
      <div class="wrap wide">
        <div class="sec-head">
          <div>
            <div class="eyebrow">{{ home.results.eyebrow }}</div>
            <h2 class="h2">{{ home.results.title }}</h2>
          </div>
          <RouterLink class="link-arrow" to="/achievements">{{ home.results.link }}</RouterLink>
        </div>
        <div class="metrics">
          <div v-for="a in results" :key="a.title" class="m" data-reveal>
            <div class="v"><CountUp :value="a.value" /></div>
            <div class="t">{{ a.title }}</div>
            <p>{{ a.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- OPERATIONS -->
    <section class="sec rule">
      <div class="wrap wide ops">
        <div>
          <div class="eyebrow">{{ home.operations.eyebrow }}</div>
          <h2 class="h2">{{ home.operations.title }}<br /><span class="dim">{{ home.operations.sub(regions.length) }}</span></h2>
        </div>
        <div class="kv" data-reveal>
          <div v-for="r in regions" :key="r.name" class="row">
            <span>{{ r.role }}</span>
            <b>{{ r.name }} <em>{{ r.detail }}</em></b>
          </div>
        </div>
      </div>
    </section>

    <CtaBlock />
    <SiteFooter />
  </main>
</template>

<style scoped>
.hero { position: relative; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
.hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .55; }
.hero-fade {
  position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(90deg, var(--bg) 0%, rgba(4,5,6,.75) 30%, transparent 60%),
    linear-gradient(0deg, var(--bg) 0%, transparent 25%);
}
.hero > .wrap { width: 100%; }
.hero-inner { display: grid; gap: 24px; padding-top: calc(var(--nav-h) + 40px); padding-bottom: 140px; justify-items: start; }
.hero .display { font-size: clamp(44px, 6.4vw, 92px); }
.hero .lede { max-width: 460px; }
.acts { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 8px; }
.hero-stats {
  position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--line);
}
.hs { padding: 22px 0 26px; display: grid; gap: 4px; }
.hs + .hs { padding-left: 24px; border-left: 1px solid var(--line); }
.hs b { font-size: 22px; font-weight: 500; letter-spacing: -0.03em; }
.hs small { font-size: 12px; color: var(--ink-3); margin-left: 3px; }
.hs span { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }

.statement { padding: 160px 0; }
.statement .eyebrow { margin-bottom: 28px; }

.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.table { margin-top: 64px; border-top: 1px solid var(--line); }
.tr {
  display: grid; grid-template-columns: 80px 1.2fr 1.4fr 140px 24px; gap: 20px; align-items: center;
  padding: 16px 0; border-bottom: 1px solid var(--line); text-decoration: none; color: inherit; transition: background .2s, padding .3s var(--ease);
}
.tr:hover { background: rgba(255,255,255,.02); padding-left: 10px; }
.tr .nm { font-size: 15px; font-weight: 500; letter-spacing: -0.01em; }
.tr .dm { font-size: 13px; color: var(--ink-3); }
.tr .go { color: var(--ink-3); transition: color .2s, transform .3s var(--ease); }
.tr:hover .go { color: var(--accent); transform: translateX(3px); }

.metrics { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); }
.m { padding: 32px 28px 8px 0; }
.m + .m { padding-left: 28px; border-left: 1px solid var(--line); }
.m .v { font-size: clamp(40px, 4.4vw, 60px); font-weight: 500; letter-spacing: -0.05em; line-height: 1; }
.m .t { margin-top: 18px; font-size: 14px; font-weight: 500; }
.m p { margin: 6px 0 0; font-size: 13px; color: var(--ink-3); line-height: 1.55; }

.ops { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
.ops .kv .row b { font-weight: 500; }
.ops .kv em { font-style: normal; color: var(--ink-3); font-weight: 400; margin-left: 10px; }

@media (max-width: 900px) {
  .hero-fade { background: linear-gradient(0deg, var(--bg) 0%, rgba(4,5,6,.6) 50%, rgba(4,5,6,.3) 100%); }
  .hero-inner { padding-bottom: 200px; }
  .hero-stats { grid-template-columns: 1fr 1fr; }
  .hs:nth-child(3) { padding-left: 0; border-left: 0; }
  .hs:nth-child(n + 3) { border-top: 1px solid var(--line); }
  .statement { padding: 96px 0; }
  .cards, .metrics, .ops { grid-template-columns: 1fr; }
  .m, .m + .m { padding: 24px 0; border-left: 0; border-bottom: 1px solid var(--line); }
  .tr { grid-template-columns: 56px 1fr auto; }
  .tr .dm, .tr .go { display: none; }
  .ops .kv em { display: block; margin: 2px 0 0; }
}
</style>
