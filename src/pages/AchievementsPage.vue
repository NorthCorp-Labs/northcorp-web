<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import CountUp from '../components/CountUp.vue'
import { useReveal } from '../composables/useReveal'
import { achievements, milestones } from '../content/site'
import { findProduct } from '../content/products'
import { crumbsRoot, resultsPage as copy } from '../content/copy'

useReveal()
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span><span>{{ copy.crumb }}</span></div>
      <h1 class="display">{{ copy.title }}</h1>
      <p class="lede">{{ copy.lede }}</p>
    </header>

    <section class="wrap wide">
      <div class="list">
        <component
          :is="a.source ? RouterLink : 'div'" v-for="a in achievements" :key="a.title"
          :to="a.source ? `/products/${a.source}` : undefined" class="row" data-reveal
        >
          <div class="v"><CountUp :value="a.value" /></div>
          <div class="t">{{ a.title }}</div>
          <p>{{ a.body }}</p>
          <span class="src mono">{{ a.source ? findProduct(a.source)?.name + ' →' : copy.noSource }}</span>
        </component>
      </div>
    </section>

    <section class="wrap wide sec">
      <div class="two">
        <div>
          <div class="eyebrow">{{ copy.timeline }}</div>
          <ol class="tl">
            <li v-for="m in milestones" :key="m.title" data-reveal>
              <span class="mono">{{ m.date }}</span>
              <div><b>{{ m.title }}</b><p>{{ m.body }}</p></div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <CtaBlock />
    <SiteFooter />
  </main>
</template>

<style scoped>
.list { border-top: 1px solid var(--line); }
.row {
  display: grid; grid-template-columns: 220px 1fr 1.4fr 160px; gap: 32px; align-items: baseline;
  padding: 28px 0; border-bottom: 1px solid var(--line); text-decoration: none; color: inherit;
}
.v { font-size: 40px; font-weight: 500; letter-spacing: -0.05em; line-height: 1; }
.t { font-size: 15px; font-weight: 500; }
.row p { margin: 0; font-size: 13.5px; color: var(--ink-2); }
.src { text-align: right; transition: color .2s; }
a.row:hover .src { color: var(--accent); }
.two { max-width: 860px; }
.tl { list-style: none; margin: 24px 0 0; padding: 0; }
.tl li { display: grid; grid-template-columns: 120px 1fr; gap: 24px; padding: 18px 0; border-top: 1px solid var(--line); }
.tl b { font-weight: 500; font-size: 14.5px; }
.tl p { margin: 4px 0 0; font-size: 13.5px; color: var(--ink-2); }
@media (max-width: 900px) {
  .row { grid-template-columns: 1fr; gap: 8px; }
  .src { text-align: left; }
  .two { grid-template-columns: 1fr; }
  .tl li { grid-template-columns: 1fr; gap: 4px; }
}
</style>
