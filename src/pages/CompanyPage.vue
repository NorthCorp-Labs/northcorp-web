<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import { useReveal } from '../composables/useReveal'
import { company, customerLine, operatingModel, regions } from '../content/site'
import { products } from '../content/products'

useReveal()

const principles = [
  { t: 'Functionality over hype', b: 'We ship systems that do a measurable job. If we can\'t measure it, we don\'t claim it.' },
  { t: 'Deterministic where it matters', b: 'LLMs suggest; code decides. Every agent we build can be traced, replayed and audited.' },
  { t: 'Web-native by default', b: 'Our products run in the browser and the cloud, so customers anywhere can start with a link.' },
  { t: 'Private by design', b: 'Self-hosted models and on-device inference wherever customer data is sensitive.' },
]
</script>

<template>
  <div class="wrap">
    <AppNav current="company" />

    <header class="page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Company</span></div>
      <h1 class="page-title">An internet company <em>building the next layer of AI</em><span class="accent">.</span></h1>
      <p class="lede">
        NorthCorp Labs designs, builds and runs AI products on the web, and provides offshore
        engineering for customers who need production AI without building a team from scratch.
      </p>
    </header>

    <section class="sec manifesto">
      <div class="m-grid">
        <div class="mark" data-reveal>
          <span class="corner c1">N · 33°42'</span>
          <span class="corner c2">E · 73°02'</span>
          <span class="corner c3">EST. {{ company.founded }}</span>
          <span class="corner c4">ISLAMABAD</span>
          <img src="/assets/northcorp-mark.png" alt="NorthCorp Labs mark" />
        </div>
        <div data-reveal>
          <p class="lead">
            The first layer of AI brought awareness. The next brings
            <span class="accent">autonomy and precision</span>, and we build the systems beneath it.
          </p>
          <p class="body">
            We bridge research and industrial reality. Our team runs the full stack: GPU serving and
            inference routing, retrieval and agent orchestration, and the web interfaces people use
            every day. Every system we ship is measurable, observable and deployable on day one.
          </p>
          <div class="kv facts">
            <div class="row"><span>Type</span><b>Internet company · AI products</b></div>
            <div class="row"><span>Founded</span><b>{{ company.founded }}</b></div>
            <div class="row"><span>Headquarters</span><b>{{ company.hq }}</b></div>
            <div class="row"><span>Shipped</span><b>{{ products.length }} products & systems</b></div>
            <div class="row"><span>Customers</span><b>{{ customerLine() }}</b></div>
            <div class="row"><span>Email</span><b><a class="mail" :href="`mailto:${company.email}`">{{ company.email }}</a></b></div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">01 / Principles</div>
        <h2 class="section-title">How we <em>build.</em></h2>
      </div>
      <div class="principles">
        <div v-for="(p, i) in principles" :key="p.t" class="pr" data-reveal>
          <span class="mono">P-{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ p.t }}</h3>
          <p>{{ p.b }}</p>
        </div>
      </div>
    </section>

    <section id="offshore" class="sec rule">
      <div class="section-head">
        <div class="section-tag">02 / Offshore</div>
        <h2 class="section-title">Built in Islamabad. <em>Delivered worldwide.</em></h2>
      </div>
      <div class="regions">
        <div v-for="(r, i) in regions" :key="r.name" class="region" data-reveal>
          <span class="mono">{{ i === 0 ? 'Headquarters' : 'Offshore delivery' }}</span>
          <h3>{{ r.name }}</h3>
          <p>{{ r.detail }}</p>
        </div>
      </div>
      <div class="model">
        <div v-for="m in operatingModel" :key="m.step" class="step" data-reveal>
          <span class="n">/{{ m.step }}</span>
          <h3>{{ m.title }}</h3>
          <p>{{ m.body }}</p>
        </div>
      </div>
    </section>

    <section class="sec rule">
      <div class="section-head">
        <div class="section-tag">03 / Leadership</div>
        <h2 class="section-title">Led by engineers <em>who ship.</em></h2>
      </div>
      <div class="leader" data-reveal>
        <div class="monogram" aria-hidden="true">AN</div>
        <div>
          <h3>Ahsen Nazir</h3>
          <div class="role">Founder & CEO</div>
          <p class="quote">
            "The interesting work isn't in the model anymore. It's in the layer above, where reasoning
            becomes execution and execution becomes <span class="accent">trust</span>."
          </p>
          <p class="bio">
            Leads product and engineering at NorthCorp Labs, with more than five years of production AI
            across computer vision, NLP, generative AI and distributed LLM inference.
          </p>
        </div>
      </div>
    </section>

    <CtaBlock title="Work with" accent="NorthCorp Labs." />
    <SiteFooter />
  </div>
</template>

<style scoped>
.manifesto { padding-top: 64px; }
.m-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 64px; align-items: start; }
.mark {
  aspect-ratio: 1; background: var(--mark-bg); border: 1px solid var(--line-2);
  display: grid; place-items: center; padding: 48px; position: relative; overflow: hidden;
}
.mark::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, transparent 40%, rgba(37, 211, 230, .08) 50%, transparent 60%); }
.mark { background: #000; }
.mark img { width: 80%; position: relative; z-index: 1; mix-blend-mode: lighten; }
.corner { position: absolute; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--ink-3); letter-spacing: .15em; }
.mail { color: var(--accent); text-decoration: none; }
.c1 { top: 16px; left: 16px; } .c2 { top: 16px; right: 16px; } .c3 { bottom: 16px; left: 16px; } .c4 { bottom: 16px; right: 16px; }
.lead { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(20px, 1.8vw, 24px); line-height: 1.4; letter-spacing: -0.015em; margin: 0 0 20px; }
.lead .accent { color: var(--accent); font-style: italic; }
.body { color: var(--ink-2); font-size: 15px; line-height: 1.7; max-width: 60ch; margin: 0 0 28px; }

.principles { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); }
.pr { padding: 24px 22px 28px; border-right: 1px solid var(--line); }
.pr:last-child { border-right: none; }
.pr h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 16px; letter-spacing: -0.01em; margin: 22px 0 8px; }
.pr p { color: var(--ink-2); font-size: 14px; line-height: 1.6; margin: 0; }

.regions { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.region { padding: 24px 22px 28px; border-right: 1px solid var(--line); }
.region:last-child { border-right: none; }
.region h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 20px; letter-spacing: -0.02em; margin: 18px 0 6px; }
.region p { color: var(--ink-2); font-size: 14px; line-height: 1.55; margin: 0; }
.model { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 32px; }
.step { border: 1px solid var(--line-2); padding: 24px; background: var(--panel); }
.step .n { font-family: 'JetBrains Mono', monospace; color: var(--accent); font-size: 12px; }
.step h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 18px; letter-spacing: -0.015em; margin: 14px 0 8px; }
.step p { color: var(--ink-2); font-size: 14px; line-height: 1.6; margin: 0; }

.leader { display: grid; grid-template-columns: 140px 1fr; gap: 40px; align-items: start; }
.monogram {
  aspect-ratio: 1; border: 1px solid var(--line-2); display: grid; place-items: center;
  font-family: 'Geist', sans-serif; font-weight: 300; font-size: 44px; letter-spacing: -0.04em; color: var(--accent);
  background: radial-gradient(circle at 30% 20%, var(--grad-a), transparent 70%), var(--panel);
}
.leader h3 { font-family: 'Geist', sans-serif; font-weight: 400; font-size: clamp(24px, 2.2vw, 30px); letter-spacing: -0.02em; margin: 0 0 6px; line-height: 1.1; }
.role { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent); letter-spacing: .08em; margin-bottom: 18px; }
.quote { font-family: 'Geist', sans-serif; font-weight: 300; font-size: clamp(17px, 1.4vw, 19px); line-height: 1.5; margin: 0 0 16px; max-width: 56ch; }
.quote .accent { color: var(--accent); font-style: italic; }
.bio { color: var(--ink-2); font-size: 15px; line-height: 1.65; margin: 0; max-width: 60ch; }

@media (max-width: 900px) {
  .m-grid, .leader { grid-template-columns: 1fr; gap: 28px; }
  .mark { max-width: 320px; }
  .monogram { width: 100px; font-size: 32px; }
  .principles, .regions { grid-template-columns: 1fr 1fr; }
  .pr, .region { border-bottom: 1px solid var(--line); }
  .pr:nth-child(2n), .region:nth-child(2n) { border-right: none; }
  .model { grid-template-columns: 1fr; }
}
</style>
