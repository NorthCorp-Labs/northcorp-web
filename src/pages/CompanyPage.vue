<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import { useReveal } from '../composables/useReveal'
import { capabilities, company, customerLine, operatingModel, regions } from '../content/site'
import { products } from '../content/products'

useReveal()

const principles = [
  { t: 'Measure first', b: 'Every claim has a benchmark behind it.' },
  { t: 'Code decides', b: 'Models suggest. Deterministic code validates and acts.' },
  { t: 'Efficient by default', b: 'Fewer kernels, fewer tokens, fewer round trips.' },
  { t: 'Private by design', b: 'Self-hosted and on-device inference for sensitive data.' },
]
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Company</span></div>
      <h1 class="display">{{ company.tagline.split('. ')[0] }}.<br /><span class="dim">{{ company.tagline.split('. ')[1] }}</span></h1>
      <p class="lede">NorthCorp Labs is a software company in Islamabad. We build AI products and inference systems, and engineer them for clients in {{ regions.length - 1 }} countries.</p>
    </header>

    <section class="wrap wide">
      <div class="kv facts" data-reveal>
        <div class="row"><span>Founded</span><b>{{ company.founded }}</b></div>
        <div class="row"><span>Headquarters</span><b>{{ company.hq }}</b></div>
        <div class="row"><span>Systems shipped</span><b>{{ products.length }}</b></div>
        <div class="row"><span>Customers</span><b>{{ customerLine() }}</b></div>
        <div class="row"><span>Email</span><b><a :href="`mailto:${company.email}`">{{ company.email }}</a></b></div>
      </div>
    </section>

    <section class="wrap wide sec">
      <div class="sec-head"><div><div class="eyebrow">Capabilities</div><h2 class="h2">What we build.</h2></div></div>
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
        <div><div class="eyebrow">Principles</div><h2 class="h2">How we work.</h2></div>
        <div class="kv">
          <div v-for="p in principles" :key="p.t" class="row" data-reveal><span>{{ p.t }}</span><b>{{ p.b }}</b></div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">Engagement</div><h2 class="h2">Three steps.</h2></div>
        <div class="model">
          <div v-for="m in operatingModel" :key="m.step" class="step" data-reveal>
            <span class="mono">{{ m.step }}</span><h3 class="h3">{{ m.title }}</h3><p>{{ m.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">Locations</div><h2 class="h2">Where we operate.</h2></div>
        <div class="kv">
          <div v-for="r in regions" :key="r.name" class="row" data-reveal><span>{{ r.role }}</span><b>{{ r.name }}</b></div>
        </div>
      </div>
    </section>

    <section class="wrap wide sec rule">
      <div class="split">
        <div><div class="eyebrow">Leadership</div><h2 class="h2">Leadership.</h2></div>
        <div class="kv" data-reveal>
          <div class="row"><span>Founder & CEO</span><b>Ahsen Nazir</b></div>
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
.split { display: grid; grid-template-columns: 1fr 1.4fr; gap: 64px; align-items: start; }
.model { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.step { display: grid; gap: 8px; padding-top: 16px; border-top: 1px solid var(--line); }
.step .mono { color: var(--accent); }
.step p { margin: 0; font-size: 13.5px; color: var(--ink-2); }
@media (max-width: 900px) {
  .caps, .split, .model { grid-template-columns: 1fr; }
  .split { gap: 28px; }
  .cap { padding: 24px; }
}
</style>
