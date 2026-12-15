<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import { useReveal } from '../composables/useReveal'
import { achievements, credentials, headlineStats, milestones } from '../content/site'
import { findProduct } from '../content/products'

useReveal()
</script>

<template>
  <div class="wrap">
    <AppNav current="achievements" />

    <header class="page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Achievements</span></div>
      <h1 class="page-title">Results we can <em>prove</em><span class="accent">.</span></h1>
      <p class="lede">
        Every figure here comes from a benchmark, a production deployment or a customer delivery,
        and links to the case study behind it.
      </p>
    </header>

    <section class="stats" data-reveal>
      <div v-for="s in headlineStats" :key="s.label" class="stat">
        <div class="v">{{ s.value }}<sup v-if="s.sup">{{ s.sup }}</sup></div>
        <div class="l">{{ s.label }}</div>
      </div>
    </section>

    <section class="sec">
      <div class="section-head">
        <div class="section-tag">01 / Highlights</div>
        <h2 class="section-title">Measured in production <em>and in the lab.</em></h2>
      </div>
      <div class="ach-grid">
        <component
          :is="a.source ? RouterLink : 'div'"
          v-for="a in achievements"
          :key="a.title"
          :to="a.source ? `/products/${a.source}` : undefined"
          class="ach"
          data-reveal
        >
          <div class="ach-v">{{ a.value }}</div>
          <h3>{{ a.title }}</h3>
          <p>{{ a.body }}</p>
          <span v-if="a.source" class="src">{{ findProduct(a.source)?.name }} case study →</span>
        </component>
      </div>
    </section>

    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">02 / Milestones</div>
        <h2 class="section-title">How we <em>got here.</em></h2>
      </div>
      <ol class="timeline">
        <li v-for="m in milestones" :key="m.title" data-reveal>
          <span class="date">{{ m.date }}</span>
          <div>
            <h3>{{ m.title }}</h3>
            <p>{{ m.body }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">03 / Credentials</div>
        <h2 class="section-title">Certified <em>team.</em></h2>
      </div>
      <div class="creds">
        <div v-for="c in credentials" :key="c.title" class="cred" data-reveal>
          <span class="mono">{{ c.issuer }}</span>
          <h3>{{ c.title }}</h3>
        </div>
      </div>
    </section>

    <CtaBlock title="Want results" accent="like these?" />
    <SiteFooter />
  </div>
</template>

<style scoped>
.stats { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid var(--line); }
.stat { padding: 32px 24px; border-right: 1px solid var(--line); }
.stat:last-child { border-right: none; }
.stat .v { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(30px, 2.8vw, 40px); line-height: 1; letter-spacing: -0.03em; margin-bottom: 10px; }
.stat .v sup { font-size: .4em; color: var(--accent); vertical-align: top; margin-left: 4px; font-family: 'JetBrains Mono', monospace; }
.stat .l { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3); letter-spacing: .18em; text-transform: uppercase; }

.ach-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.ach {
  padding: 28px 24px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line);
  text-decoration: none; color: inherit; display: flex; flex-direction: column; transition: background .25s;
}
a.ach:hover { background: var(--hover-tint-2); }
.ach-v { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(32px, 3vw, 44px); letter-spacing: -0.03em; line-height: 1; color: var(--accent); margin-bottom: 18px; }
.ach h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 16px; letter-spacing: -0.01em; margin: 0 0 8px; }
.ach p { color: var(--ink-2); font-size: 14px; line-height: 1.6; margin: 0 0 20px; }
.src { margin-top: auto; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .08em; color: var(--ink-3); }
a.ach:hover .src { color: var(--accent); }

.timeline { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.timeline li { display: grid; grid-template-columns: 180px 1fr; gap: 48px; padding: 20px 0; border-bottom: 1px solid var(--line); }
.date { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent); letter-spacing: .06em; padding-top: 3px; }
.timeline h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 18px; letter-spacing: -0.015em; margin: 0 0 6px; }
.timeline p { color: var(--ink-2); font-size: 15px; line-height: 1.6; margin: 0; max-width: 60ch; }

.creds { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.cred { border: 1px solid var(--line-2); padding: 24px; background: var(--panel); }
.cred h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 17px; letter-spacing: -0.01em; margin: 14px 0 0; }

@media (max-width: 900px) {
  .stats { grid-template-columns: 1fr 1fr; }
  .stat { border-bottom: 1px solid var(--line); }
  .stat:nth-child(2n) { border-right: none; }
  .ach-grid, .creds { grid-template-columns: 1fr; }
  .timeline li { grid-template-columns: 1fr; gap: 8px; }
}
</style>
