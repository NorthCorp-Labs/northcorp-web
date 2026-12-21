<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import { useReveal } from '../composables/useReveal'
import { capabilities, company, customerLine, operatingModel, regions } from '../content/site'
import { products } from '../content/products'
import { crumbsRoot, companyPage as copy } from '../content/copy'

useReveal()
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span><span>{{ copy.crumb }}</span></div>
      <h1 class="display">{{ company.tagline.split('. ')[0] }}.<br /><span class="dim">{{ company.tagline.split('. ')[1] }}</span></h1>
      <p class="lede">{{ copy.lede }}</p>
    </header>

    <section class="wrap wide">
      <div class="kv facts" data-reveal>
        <div class="row"><span>{{ copy.facts.founded }}</span><b>{{ company.founded }}</b></div>
        <div class="row"><span>{{ copy.facts.hq }}</span><b>{{ company.hq }}</b></div>
        <div class="row"><span>{{ copy.facts.shipped }}</span><b>{{ products.length }}</b></div>
        <div class="row"><span>{{ copy.facts.customers }}</span><b>{{ customerLine() }}</b></div>
        <div class="row"><span>{{ copy.facts.email }}</span><b><a :href="`mailto:${company.email}`">{{ company.email }}</a></b></div>
      </div>
    </section>

    <section class="wrap wide sec">
      <div class="split">
        <div><div class="eyebrow">{{ copy.about.eyebrow }}</div><h2 class="h2">{{ copy.about.title }}</h2></div>
        <div class="about" data-reveal>
          <p v-for="(t, i) in copy.about.intro" :key="i" :class="{ big: i === 0 }">{{ t }}</p>
          <h3 class="mono">{{ copy.about.whatWeDo.heading }}</h3>
          <div class="kv">
            <div v-for="w in copy.about.whatWeDo.items" :key="w.t" class="row"><span>{{ w.t }}</span><b>{{ w.b }}</b></div>
          </div>
          <h3 class="mono">{{ copy.about.results.heading }}</h3>
          <div class="res">
            <div v-for="r in copy.about.results.items" :key="r.v"><b>{{ r.v }}</b><span>{{ r.b }}</span></div>
          </div>
          <p class="closing">{{ copy.about.closing }}</p>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="sec-head"><div><div class="eyebrow">{{ copy.capabilities.eyebrow }}</div><h2 class="h2">{{ copy.capabilities.title }}</h2></div></div>
      <div class="caps">
        <div v-for="c in capabilities" :key="c.title" class="cap" data-reveal>
          <div class="ic" v-html="c.icon" />
          <h3 class="h3">{{ c.title }}</h3>
          <p>{{ c.body }}</p>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">{{ copy.principles.eyebrow }}</div><h2 class="h2">{{ copy.principles.title }}</h2></div>
        <div>
        <p class="lead">{{ copy.principles.lead }}</p>
        <div class="kv">
          <div v-for="p in copy.principles.items" :key="p.t" class="row" data-reveal><span>{{ p.t }}</span><b>{{ p.b }}</b></div>
        </div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">{{ copy.engagement.eyebrow }}</div><h2 class="h2">{{ copy.engagement.title }}</h2></div>
        <div class="model">
          <div v-for="m in operatingModel" :key="m.step" class="step" data-reveal>
            <span class="mono">{{ m.step }}</span><h3 class="h3">{{ m.title }}</h3><p>{{ m.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">{{ copy.locations.eyebrow }}</div><h2 class="h2">{{ copy.locations.title }}</h2></div>
        <div class="kv">
          <div v-for="r in regions" :key="r.name" class="row" data-reveal><span>{{ r.role }}</span><b>{{ r.name }}</b></div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">{{ copy.leadership.eyebrow }}</div><h2 class="h2">{{ copy.leadership.title }}</h2></div>
        <div class="kv" data-reveal>
          <div v-for="p in copy.leadership.people" :key="p.name" class="row"><span>{{ p.role }}</span><b>{{ p.name }}</b></div>
        </div>
      </div>
    </section>

    <CtaBlock />
    <SiteFooter />
  </main>
</template>

<style scoped>
.facts { max-width: 720px; }
.facts a { color: var(--accent); }
.caps { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.cap { padding: 32px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); display: grid; gap: 10px; align-content: start; }
.ic { width: 28px; height: 28px; color: var(--accent); margin-bottom: 14px; }
.ic :deep(svg) { width: 100%; height: 100%; }
.cap p { margin: 0; font-size: 13.5px; color: var(--ink-2); }
.about { display: grid; gap: 18px; }
.about p { margin: 0; color: var(--ink-2); max-width: 680px; }
.about p.big { color: var(--ink); font-size: 20px; line-height: 1.5; letter-spacing: -0.015em; }
.about h3.mono { margin: 22px 0 0; font-weight: 400; text-transform: uppercase; letter-spacing: .1em; }
.about .kv .row b { max-width: 70%; text-align: left; flex: 0 1 70%; }
.res { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line); }
.res > div { display: grid; gap: 6px; padding: 18px 18px 18px 0; border-bottom: 1px solid var(--line); }
.res b { font-size: 28px; font-weight: 500; letter-spacing: -0.04em; }
.res span { font-size: 13px; color: var(--ink-2); }
.about p.closing { margin-top: 10px; font-size: 13.5px; color: var(--ink-3); }
.lead { margin: 0 0 24px; color: var(--ink-2); max-width: 680px; }
.split { display: grid; grid-template-columns: 1fr 1.4fr; gap: 64px; align-items: start; }
.model { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.step { display: grid; gap: 8px; padding-top: 16px; border-top: 1px solid var(--line); }
.step .mono { color: var(--accent); }
.step p { margin: 0; font-size: 13.5px; color: var(--ink-2); }
@media (max-width: 900px) {
  .caps, .split, .model, .res { grid-template-columns: 1fr; }
  .split { gap: 28px; }
  .cap { padding: 24px; }
}
</style>
