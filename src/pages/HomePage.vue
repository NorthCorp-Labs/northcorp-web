<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import ProductCard from '../components/ProductCard.vue'
import ProductCover from '../components/ProductCover.vue'
import { useReveal } from '../composables/useReveal'
import { stageClass } from '../composables/stage'
import { products, featuredProducts } from '../content/products'
import { achievements, capabilities, company, customerLine, headlineStats, regions, tickerTerms } from '../content/site'

useReveal()

const lead = featuredProducts[0]
const others = featuredProducts.slice(1)
const moreWork = products.filter((p) => p.kind === 'Client solution').slice(0, 5)
const topAchievements = achievements.slice(0, 3)
</script>

<template>
  <div class="wrap">
    <AppNav />

    <!-- HERO -->
    <header class="hero">
      <div class="eyebrow" data-reveal><span class="dot"></span> Internet company · Islamabad · Offshore</div>
      <h1 class="display" data-reveal>
        AI products,<br />
        <em>built for the web,</em><br />
        <span class="accent">shipped worldwide.</span>
      </h1>
      <div class="hero-grid">
        <div data-reveal>
          <p class="hero-sub">
            NorthCorp Labs builds and runs AI products on the web, from legal and financial intelligence
            to model performance tooling. We also deliver dedicated offshore engineering for
            <span class="ink">real customers in {{ regions.length }} countries</span>.
          </p>
          <div class="hero-cta">
            <RouterLink class="btn btn-primary" to="/products">Explore our products <span class="arr">→</span></RouterLink>
            <RouterLink class="btn btn-ghost" to="/contact">Start a project</RouterLink>
          </div>
        </div>
        <div class="kv hero-meta" data-reveal>
          <div class="row"><span>Products & systems</span><b>{{ products.length }} shipped</b></div>
          <div class="row"><span>Live on the web</span><b>{{ products.filter((p) => p.status.stage === 'Live').length }} products</b></div>
          <div class="row"><span>Customers</span><b>{{ customerLine() }}</b></div>
          <div class="row"><span>Headquarters</span><b>{{ company.hq }}</b></div>
          <div class="row"><span>Email</span><b><a class="mail" :href="`mailto:${company.email}`">{{ company.email }}</a></b></div>
        </div>
      </div>

      <div class="ticker" aria-hidden="true">
        <div class="ticker-track">
          <span v-for="(t, i) in [...tickerTerms, ...tickerTerms]" :key="i">{{ t }}</span>
        </div>
      </div>
    </header>

    <!-- STATS -->
    <section class="stats" data-reveal>
      <div v-for="s in headlineStats" :key="s.label" class="stat">
        <div class="v">{{ s.value }}<sup v-if="s.sup">{{ s.sup }}</sup></div>
        <div class="l">{{ s.label }}</div>
      </div>
    </section>

    <!-- FEATURED PRODUCT -->
    <section class="sec">
      <div class="section-head">
        <div class="section-tag">01 / Products</div>
        <h2 class="section-title">Our own products, <em>live and in use.</em></h2>
        <RouterLink class="section-link" to="/products">All {{ products.length }} →</RouterLink>
      </div>

      <RouterLink :to="`/products/${lead.slug}`" class="spotlight" data-reveal>
        <div class="spot-media"><ProductCover :product="lead" eager /></div>
        <div class="spot-body">
          <div class="spot-top">
            <span class="mono">{{ lead.code }} · Flagship</span>
            <span class="stage" :class="stageClass(lead.status.stage)">{{ lead.status.stage }}</span>
          </div>
          <h3>{{ lead.name }}</h3>
          <p class="spot-tag">{{ lead.tagline }}</p>
          <p class="spot-sum">{{ lead.summary }}</p>
          <div class="spot-metrics">
            <div v-for="m in lead.metrics.slice(0, 3)" :key="m.label">
              <b>{{ m.value }}</b><span>{{ m.label }}</span>
            </div>
          </div>
          <span class="read">Read the case study <span class="arr">→</span></span>
        </div>
      </RouterLink>

      <div class="pair">
        <div v-for="p in others" :key="p.slug" data-reveal><ProductCard :product="p" large /></div>
      </div>
    </section>

    <!-- CAPABILITIES -->
    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">02 / What we do</div>
        <h2 class="section-title">One company, <em>from GPU to browser tab.</em></h2>
      </div>
      <div class="caps">
        <div v-for="(c, i) in capabilities" :key="c.title" class="cap" data-reveal>
          <div class="cap-num">C-{{ String(i + 1).padStart(2, '0') }}</div>
          <div class="cap-icon" v-html="c.icon" />
          <h3>{{ c.title }}</h3>
          <p>{{ c.body }}</p>
        </div>
      </div>
    </section>

    <!-- CLIENT WORK -->
    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">03 / Client work</div>
        <h2 class="section-title">Delivered offshore, <em>in production for customers.</em></h2>
        <RouterLink class="section-link" to="/products?kind=Client%20solution">All client work →</RouterLink>
      </div>
      <div class="work-list">
        <RouterLink v-for="p in moreWork" :key="p.slug" :to="`/products/${p.slug}`" class="work-row" data-reveal>
          <div class="num">{{ p.code }}</div>
          <div class="thumb"><ProductCover :product="p" /></div>
          <div class="title">{{ p.name }}</div>
          <div class="desc">{{ p.tagline }}</div>
          <div class="meta"><span class="stage" :class="stageClass(p.status.stage)">{{ p.status.stage }}</span></div>
          <div class="arr">→</div>
        </RouterLink>
      </div>
    </section>

    <!-- ACHIEVEMENTS -->
    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">04 / Achievements</div>
        <h2 class="section-title">Measured results, <em>not marketing claims.</em></h2>
        <RouterLink class="section-link" to="/achievements">All achievements →</RouterLink>
      </div>
      <div class="ach-grid">
        <div v-for="a in topAchievements" :key="a.title" class="ach" data-reveal>
          <div class="ach-v">{{ a.value }}</div>
          <h3>{{ a.title }}</h3>
          <p>{{ a.body }}</p>
        </div>
      </div>
    </section>

    <!-- GLOBAL -->
    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">05 / Global</div>
        <h2 class="section-title">Headquartered in Islamabad. <em>Operating offshore.</em></h2>
        <RouterLink class="section-link" to="/company#offshore">How we work →</RouterLink>
      </div>
      <div class="regions">
        <div v-for="(r, i) in regions" :key="r.name" class="region" data-reveal>
          <span class="mono">{{ i === 0 ? 'HQ' : 'Delivery' }}</span>
          <h3>{{ r.name }}</h3>
          <p>{{ r.role }}</p>
        </div>
      </div>
    </section>

    <CtaBlock />
    <SiteFooter />
  </div>
</template>

<style scoped>
.hero { padding: 72px 0 0; }
.eyebrow { margin-bottom: 28px; }
h1.display {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: clamp(38px, 4.8vw, 64px); line-height: 1.05; letter-spacing: -0.035em;
  margin: 0 0 32px; max-width: 900px;
}
h1.display em { font-style: normal; font-weight: 300; color: var(--ink-2); }
h1.display .accent { color: var(--accent); font-style: italic; font-weight: 300; }
.hero-grid {
  display: grid; grid-template-columns: 1.6fr 1fr; gap: 56px; align-items: end;
  padding-top: 8px; border-top: 1px solid var(--line);
}
.hero-sub { font-size: 17px; line-height: 1.55; color: var(--ink-2); max-width: 560px; margin: 24px 0 0; }
.hero-sub .ink { color: var(--ink); }
.hero-cta { display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap; }
.hero-meta { padding-top: 24px; }
.mail { color: var(--accent); text-decoration: none; }
.mail:hover { text-decoration: underline; }

.ticker {
  margin-top: 72px; padding: 16px 0;
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); overflow: hidden;
}
.ticker-track { display: flex; gap: 64px; animation: scroll 50s linear infinite; width: max-content; }
.ticker-track span {
  font-family: 'Geist', sans-serif; font-size: 14px; color: var(--ink-3); white-space: nowrap;
  display: inline-flex; align-items: center;
}
.ticker-track span::after { content: '◇'; color: var(--accent); font-size: 10px; margin-left: 64px; }
@keyframes scroll { to { transform: translateX(-50%); } }

.stats { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid var(--line); }
.stat { padding: 32px 24px; border-right: 1px solid var(--line); }
.stat:last-child { border-right: none; }
.stat .v { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(30px, 2.8vw, 40px); line-height: 1; letter-spacing: -0.03em; margin-bottom: 10px; }
.stat .v sup { font-size: .4em; color: var(--accent); vertical-align: top; margin-left: 4px; font-family: 'JetBrains Mono', monospace; }
.stat .l { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3); letter-spacing: .18em; text-transform: uppercase; }

/* spotlight */
.spotlight {
  display: grid; grid-template-columns: 1.35fr 1fr; text-decoration: none; color: inherit;
  border: 1px solid var(--line-2); background: var(--panel); transition: border-color .25s;
}
.spotlight:hover { border-color: var(--accent); }
.spot-media { border-right: 1px solid var(--line); min-height: 340px; }
.spot-body { padding: 32px; display: flex; flex-direction: column; gap: 14px; }
.spot-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.spot-body h3 { font-family: 'Geist', sans-serif; font-weight: 400; font-size: clamp(28px, 2.6vw, 36px); letter-spacing: -0.03em; line-height: 1.1; margin: 0; }
.spot-tag { font-size: 16px; color: var(--ink); margin: 0; line-height: 1.4; }
.spot-sum { font-size: 15px; color: var(--ink-2); margin: 0; line-height: 1.6; }
.spot-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 20px 0; margin-top: 8px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.spot-metrics b { display: block; font-family: 'Geist', sans-serif; font-weight: 300; font-size: 24px; letter-spacing: -0.02em; color: var(--accent); }
.spot-metrics span { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--ink-3); }
.read { margin-top: auto; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .08em; color: var(--ink-2); }
.read .arr { color: var(--accent); display: inline-block; transition: transform .2s; }
.spotlight:hover .read .arr { transform: translateX(4px); }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }

/* capabilities */
.caps { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.cap { padding: 28px 24px 32px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); transition: background .3s; }
.cap:hover { background: var(--hover-tint); }
.cap-num { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3); letter-spacing: .18em; margin-bottom: 28px; }
.cap-icon { width: 28px; height: 28px; margin-bottom: 18px; color: var(--accent); }
.cap-icon :deep(svg) { width: 28px; height: 28px; }
.cap h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 17px; letter-spacing: -0.015em; margin: 0 0 8px; }
.cap p { font-size: 14px; line-height: 1.6; color: var(--ink-2); margin: 0; max-width: 38ch; }

/* work rows */
.work-list { border-top: 1px solid var(--line); }
.work-row {
  display: grid; grid-template-columns: 64px 96px 1fr 1.3fr 140px 20px; gap: 24px; align-items: center;
  text-decoration: none; color: inherit; padding: 18px 12px; border-bottom: 1px solid var(--line);
  transition: background .2s, padding .2s;
}
.work-row:hover { background: var(--hover-tint-2); padding-left: 18px; }
.work-row .num { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-3); letter-spacing: .1em; }
.work-row .thumb { width: 96px; height: 60px; border: 1px solid var(--line-2); overflow: hidden; }
.work-row .title { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 17px; letter-spacing: -0.015em; }
.work-row .desc { font-size: 14px; color: var(--ink-2); line-height: 1.5; }
.work-row .meta { text-align: right; }
.work-row .arr { font-family: 'JetBrains Mono', monospace; color: var(--ink-3); transition: transform .2s, color .2s; }
.work-row:hover .arr { color: var(--accent); transform: translateX(4px); }

/* achievements */
.ach-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border-top: 1px solid var(--line); }
.ach { padding: 28px 24px; border-right: 1px solid var(--line); }
.ach:last-child { border-right: none; }
.ach-v { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(32px, 3vw, 44px); letter-spacing: -0.03em; line-height: 1; color: var(--accent); margin-bottom: 18px; }
.ach h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 16px; letter-spacing: -0.01em; margin: 0 0 8px; }
.ach p { color: var(--ink-2); font-size: 14px; line-height: 1.6; margin: 0; }

/* regions */
.regions { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); }
.region { padding: 24px 24px 28px; border-right: 1px solid var(--line); }
.region:last-child { border-right: none; }
.region h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 20px; letter-spacing: -0.02em; margin: 18px 0 6px; }
.region p { color: var(--ink-2); font-size: 14px; margin: 0; }

@media (max-width: 1100px) {
  .spotlight { grid-template-columns: 1fr; }
  .spot-media { border-right: none; border-bottom: 1px solid var(--line); min-height: 0; aspect-ratio: 16 / 10; }
}
@media (max-width: 900px) {
  .hero { padding-top: 40px; }
  .hero-grid { grid-template-columns: 1fr; gap: 32px; }
  .ticker { margin-top: 48px; }
  .stats, .regions { grid-template-columns: 1fr 1fr; }
  .stat:nth-child(2n), .region:nth-child(2n) { border-right: none; }
  .stat, .region { border-bottom: 1px solid var(--line); }
  .spot-body { padding: 28px 24px; }
  .pair, .caps, .ach-grid { grid-template-columns: 1fr; }
  .ach { border-right: none; border-bottom: 1px solid var(--line); padding: 24px 0; }
  .work-row { grid-template-columns: 76px 1fr 20px; gap: 16px; }
  .work-row .num, .work-row .desc, .work-row .meta { display: none; }
  .work-row .thumb { width: 76px; height: 50px; }
}
</style>
