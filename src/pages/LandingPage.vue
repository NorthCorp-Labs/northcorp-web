<script setup lang="ts">
import { computed, onMounted } from 'vue'
import AppNav from '../components/AppNav.vue'
import { useSiteData } from '../composables/useSiteData'

const { data } = useSiteData()

// Only the projects list is dynamic for now — the rest of the landing
// copy stays hardcoded in this template.
const projects = computed(() => data.value?.projects ?? [])

onMounted(() => {
  // staggered reveal for elements already on screen
  const els = document.querySelectorAll('.reveal') as NodeListOf<HTMLElement>
  els.forEach((el, i) => {
    el.style.transitionDelay = i * 90 + 'ms'
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')))
  })
  // intersection-observer reveals for sections
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
    { threshold: 0.1 },
  )
  document.querySelectorAll('section, .work-row, .cap, .stat').forEach((el) => {
    el.classList.add('reveal')
    io.observe(el)
  })
})
</script>

<template>
  <div class="wrap">
    <AppNav variant="landing" cta-label="Start a project" />

    <!-- HERO -->
    <header class="hero">
      <div class="eyebrow reveal"><span class="dot"></span> AI infrastructure · Est. 2026 · Islamabad</div>
      <h1 class="display reveal">
        Building the<br />
        <em>next layer</em> of<br />
        <span class="accent">artificial intelligence.</span>
      </h1>
      <div class="hero-grid">
        <div>
          <p class="hero-sub reveal">
            The first layer of AI brought awareness. The next brings
            <span style="color: var(--ink)">autonomy and precision.</span>
            NorthCorp Labs builds the infrastructure, agents, and architectures that make
            the transition possible — minimalist, high-performance, production-grade.
          </p>
          <div class="hero-cta reveal">
            <a class="btn btn-primary" href="#contact">Begin engagement <span class="arr">→</span></a>
            <a class="btn btn-ghost" href="#work">View case studies</a>
          </div>
        </div>
        <div class="hero-meta reveal">
          <div class="row"><span>Index</span><b>NC—2026.04</b></div>
          <div class="row"><span>Active projects</span><b>{{ projects.length }}</b></div>
          <div class="row"><span>Founded</span><b>2026</b></div>
          <div class="row"><span>Headquarters</span><b>Islamabad, PK</b></div>
        </div>
      </div>

      <div class="ticker">
        <div class="ticker-track">
          <span v-for="t in tickerTerms" :key="t">{{ t }}</span>
        </div>
      </div>
    </header>

    <!-- CAPABILITIES -->
    <section id="capabilities">
      <div class="section-head">
        <div class="section-tag">01 / Capabilities</div>
        <h2 class="section-title">A full-stack AI practice <em>— from research to production deployment.</em></h2>
      </div>

      <div class="caps">
        <div v-for="(c, i) in capabilities" :key="c.title" class="cap">
          <div class="cap-num">C—{{ String(i + 1).padStart(2, '0') }}</div>
          <div class="cap-icon" v-html="c.icon" />
          <h3>{{ c.title }}</h3>
          <p>{{ c.body }}</p>
          <div class="more">Read briefing →</div>
        </div>
      </div>
    </section>

    <!-- MANIFESTO -->
    <section class="manifesto" id="approach">
      <div class="section-head">
        <div class="section-tag">02 / Approach</div>
        <h2 class="section-title">Quiet machines. <em>Loud results.</em></h2>
      </div>
      <div class="manifesto-grid">
        <div class="manifesto-mark">
          <span class="corner c1">N · 33°42'</span>
          <span class="corner c2">E · 73°02'</span>
          <span class="corner c3">REV.01</span>
          <span class="corner c4">2026</span>
          <img src="/assets/northcorp-mark.png" alt="NorthCorp Labs mark" />
        </div>
        <div>
          <p class="lead">
            We don't sell hype. We build <span class="accent">the systems beneath the systems</span> —
            the unseen layer that turns model output into reliable, autonomous work.
          </p>
          <p class="body">
            The first layer of AI brought us awareness — chat interfaces, copilots, generative tools.
            The next layer is harder, quieter, and more consequential: autonomy and precision. Agents
            that plan. Pipelines that reason. Architectures that integrate seamlessly into complex
            environments and handle the heavy lifting of data, reasoning, and execution. NorthCorp Labs
            is committed to minimalist, high-performance designs that prioritize functionality over
            noise. Every system we ship is measurable, observable, and deployable on day one.
          </p>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section style="padding-top: 0">
      <div class="stats">
        <div class="stat"><div class="v">{{ projects.length }}</div><div class="l">Active projects</div></div>
        <div class="stat"><div class="v">2026<sup>est</sup></div><div class="l">Founded</div></div>
        <div class="stat"><div class="v">∞</div><div class="l">Tokens orchestrated</div></div>
        <div class="stat"><div class="v">1<sup>HQ</sup></div><div class="l">Islamabad, Pakistan</div></div>
      </div>
    </section>

    <!-- WORK -->
    <section id="work">
      <div class="section-head">
        <div class="section-tag">03 / Selected Work</div>
        <h2 class="section-title">Programs in flight, <em>shipped, and shipping.</em></h2>
      </div>

      <div class="work-list">
        <component
          v-for="p in projects"
          :key="p.id"
          :is="p.href ? 'router-link' : 'div'"
          :to="p.href"
          class="work-row"
        >
          <div class="num">{{ p.num }}</div>
          <div class="thumb"><img :src="p.thumb" alt="" /></div>
          <div class="title">{{ p.title }}</div>
          <div class="desc">{{ p.desc }}</div>
          <div class="meta">{{ p.meta }}</div>
          <div class="arr">→</div>
        </component>
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="about-sec">
      <div class="section-head">
        <div class="section-tag">04 / About</div>
        <h2 class="section-title">A small team <em>building the next layer.</em></h2>
      </div>

      <div class="about-grid">
        <div class="about-col">
          <div class="about-tag">— Mandate</div>
          <p class="about-body">
            NorthCorp Labs is a next-generation AI firm dedicated to building the infrastructure and
            practical tools that define the next layer of artificial intelligence. We bridge theoretical
            potential and industrial reality — developing high-impact products and specialised services
            that integrate seamlessly into complex environments.
          </p>
        </div>
        <div class="about-col">
          <div class="about-tag">— Method</div>
          <p class="about-body">
            Our approach moves beyond basic automation. We focus on systems and advanced architectures
            that handle the heavy lifting of data, reasoning, and execution — minimalist, performant,
            and observable. Functionality over hype. Always.
          </p>
        </div>
        <div class="about-col">
          <div class="about-tag">— Posture</div>
          <p class="about-body">
            Headquartered in Islamabad, Pakistan. Founded 2026. Independent. Selectively engaged with
            operators, founders, and research teams who are serious about shipping autonomous systems
            into production.
          </p>
        </div>
      </div>

      <!-- FOUNDER -->
      <div class="founder">
        <div class="founder-photo">
          <img src="/assets/ahsen-nazir.png" alt="Ahsen Nazir, Founder" />
          <span class="founder-corner c1">— Founder</span>
          <span class="founder-corner c2">001</span>
        </div>
        <div class="founder-body">
          <div class="founder-tag">— Leadership</div>
          <h3 class="founder-name">Ahsen Nazir</h3>
          <div class="founder-role">Founder · AI Engineer</div>
          <p class="founder-quote">
            "The interesting work isn't in the model anymore. It's in the layer above — where reasoning
            becomes execution, and execution becomes <span class="accent">trust.</span>"
          </p>
          <div class="founder-meta">
            <div class="row"><span>Based in</span><b>Islamabad · PK</b></div>
            <div class="row"><span>Focus</span><b>Agents · Inference · Reasoning</b></div>
            <div class="row"><span>Founded NorthCorp Labs</span><b>2026</b></div>
          </div>
        </div>
      </div>
    </section>

    <section style="padding-top: 0">
      <div class="cta-block" id="contact">
        <h2>Building something <em>that needs the next layer?</em></h2>
        <div class="cta-side">
          <p>
            Engagements begin with a 30-minute call and a written technical brief. We respond to every
            serious inbound within two business days.
          </p>
          <a class="btn btn-primary" href="mailto:hello@ncorplabs.com">Begin engagement <span class="arr">→</span></a>
        </div>
      </div>
    </section>

    <footer>
      <div class="foot-grid">
        <div class="about">
          <h4>NorthCorp Labs</h4>
          <p>
            A next-generation AI firm building the infrastructure and tools that define the next layer
            of artificial intelligence. Headquartered in Islamabad, Pakistan.
          </p>
        </div>
        <div>
          <h4>Practice</h4>
          <ul>
            <li><a href="#capabilities">Capabilities</a></li>
            <li><a href="#approach">Approach</a></li>
            <li><a href="#work">Selected Work</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Research</a></li>
            <li><a href="#">Notes</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="https://www.ncorplabs.com">ncorplabs.com</a></li>
            <li><a href="mailto:hello@ncorplabs.com">hello@ncorplabs.com</a></li>
            <li><a href="#">Islamabad, PK</a></li>
            <li><a href="#">@northcorplabs</a></li>
          </ul>
        </div>
      </div>

      <div class="foot-mark">NORTHCORP</div>

      <div class="foot-base">
        <div>© 2026 NorthCorp Labs · Islamabad, Pakistan</div>
        <div>NC—2026.04 · ncorplabs.com</div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts">
const tickerTerms = [
  'Agentic systems', 'Reasoning engines', 'Inference infrastructure',
  'Retrieval & memory', 'Model orchestration', 'Evaluation & safety',
  'Agentic systems', 'Reasoning engines', 'Inference infrastructure',
  'Retrieval & memory', 'Model orchestration', 'Evaluation & safety',
]

const capabilities = [
  {
    title: 'Agentic systems',
    body: 'Multi-agent architectures with planning, tool-use, and recovery. Production-grade autonomy that handles long-horizon tasks reliably.',
    icon: `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M18 3 L33 12 L33 24 L18 33 L3 24 L3 12 Z"/><path d="M18 3 L18 33 M3 12 L33 24 M3 24 L33 12"/></svg>`,
  },
  {
    title: 'Inference infrastructure',
    body: 'High-throughput, low-latency serving stacks. Routing, batching, caching and quantisation for cost-efficient model deployment at scale.',
    icon: `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="6" width="24" height="24"/><rect x="12" y="12" width="12" height="12"/><path d="M6 18 L30 18 M18 6 L18 30"/></svg>`,
  },
  {
    title: 'Retrieval & memory',
    body: 'Hybrid retrieval, vector indexing, and persistent memory layers. Grounded reasoning over private knowledge bases at any scale.',
    icon: `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="18" cy="18" r="12"/><circle cx="18" cy="18" r="6"/><path d="M18 6 L18 0 M18 36 L18 30 M6 18 L0 18 M36 18 L30 18"/></svg>`,
  },
  {
    title: 'Model engineering',
    body: 'Fine-tuning, distillation, and post-training pipelines. Domain-specialised models that outperform general-purpose baselines.',
    icon: `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 30 L18 6 L33 30 Z"/><path d="M11 30 L18 18 L25 30"/></svg>`,
  },
  {
    title: 'Evaluation & safety',
    body: 'Rigorous offline and online evals, red-team harnesses, and guardrails. Measurable behaviour before, during and after deployment.',
    icon: `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 6 L30 6 L30 30 L6 30 Z"/><path d="M6 14 L30 14 M14 14 L14 30 M22 14 L22 30"/></svg>`,
  },
  {
    title: 'Applied research',
    body: 'Embedded research engagements with ambitious teams. From novel architectures to internal tooling that compounds over time.',
    icon: `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M18 3 C8 12 8 24 18 33 C28 24 28 12 18 3 Z"/><path d="M8 18 L28 18"/></svg>`,
  },
]
</script>

<style scoped>
/* hero */
.hero { padding: 96px 0 80px; position: relative; }
.eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.18em; text-transform: uppercase;
  padding: 6px 12px; border: 1px solid var(--line-2); border-radius: 99px;
  margin-bottom: 40px;
}
.eyebrow .dot {
  width: 6px; height: 6px; border-radius: 99px;
  background: var(--accent); box-shadow: 0 0 0 3px rgba(37, 211, 230, 0.18);
}
h1.display {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: clamp(56px, 9vw, 132px); line-height: 0.95; letter-spacing: -0.045em;
  margin: 0 0 40px; max-width: 1200px; text-wrap: balance;
}
h1.display em {
  font-style: normal; font-weight: 300; color: var(--ink-2); font-family: 'Geist', sans-serif;
}
h1.display .accent {
  color: var(--accent); font-style: italic; font-weight: 300; font-family: 'Geist', sans-serif;
}
.hero-grid {
  display: grid; grid-template-columns: 1.6fr 1fr; gap: 64px; align-items: end;
  padding-top: 24px; border-top: 1px solid var(--line);
}
.hero-sub { font-size: 18px; line-height: 1.55; color: var(--ink-2); max-width: 520px; padding-top: 24px; }
.hero-meta {
  padding-top: 24px; display: grid; gap: 18px;
  font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-3);
}
.hero-meta .row {
  display: flex; justify-content: space-between; gap: 24px;
  border-bottom: 1px dashed var(--line); padding-bottom: 14px;
}
.hero-meta .row:last-child { border: none; }
.hero-meta .row b { color: var(--ink); font-weight: 500; }
.hero-cta { display: flex; gap: 12px; margin-top: 40px; align-items: center; }

/* ticker */
.ticker {
  margin-top: 120px; padding: 20px 0;
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
  overflow: hidden; position: relative;
}
.ticker-track {
  display: flex; gap: 64px; animation: scroll 60s linear infinite;
  width: max-content; align-items: center;
}
.ticker-track span {
  font-family: 'Geist', sans-serif; font-size: 14px; color: var(--ink-3);
  letter-spacing: 0.02em; white-space: nowrap;
  display: inline-flex; align-items: center; gap: 64px;
}
.ticker-track span::after { content: '◇'; color: var(--accent); font-size: 10px; margin-left: 64px; }
@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* section base */
section { padding: 120px 0; position: relative; }
.section-head {
  display: grid; grid-template-columns: 200px 1fr; gap: 64px; margin-bottom: 80px; align-items: start;
}
.section-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 11px;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-3);
  padding-top: 14px; border-top: 1px solid var(--line-2);
}
.section-title {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: clamp(38px, 4.6vw, 64px); line-height: 1.02; letter-spacing: -0.035em;
  margin: 0; max-width: 900px; text-wrap: balance;
}
.section-title em { font-style: normal; color: var(--ink-3); font-weight: 300; }

/* capabilities */
.caps { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); }
.cap {
  padding: 40px 32px 48px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line);
  position: relative; transition: background 0.3s;
}
.cap:nth-child(3n) { border-right: none; }
.cap:hover { background: var(--hover-tint); }
.cap-num {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.18em; margin-bottom: 64px;
}
.cap-icon { width: 36px; height: 36px; margin-bottom: 24px; color: var(--accent); display: grid; place-items: center; }
.cap h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 22px; letter-spacing: -0.02em; margin: 0 0 12px; color: var(--ink); }
.cap p { font-size: 14px; line-height: 1.6; color: var(--ink-2); margin: 0; max-width: 36ch; }
.cap .more {
  margin-top: 24px; display: inline-flex; gap: 8px; align-items: center;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.1em; text-transform: uppercase;
}

/* manifesto */
.manifesto { padding: 160px 0; border-top: 1px solid var(--line); }
.manifesto-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 96px; align-items: start; }
.manifesto-mark {
  aspect-ratio: 1; background: var(--mark-bg); border: 1px solid var(--line-2);
  display: grid; place-items: center; padding: 48px; position: relative; overflow: hidden;
}
.manifesto-mark::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, transparent 40%, rgba(37, 211, 230, 0.08) 50%, transparent 60%);
}
.manifesto-mark img { width: 80%; height: auto; position: relative; z-index: 1; }
.manifesto-mark .corner {
  position: absolute; font-family: 'JetBrains Mono', monospace; font-size: 10px;
  color: var(--ink-3); letter-spacing: 0.15em;
}
.manifesto-mark .c1 { top: 16px; left: 16px; }
.manifesto-mark .c2 { top: 16px; right: 16px; }
.manifesto-mark .c3 { bottom: 16px; left: 16px; }
.manifesto-mark .c4 { bottom: 16px; right: 16px; }
.manifesto p.lead {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(24px, 2.2vw, 32px); line-height: 1.32; letter-spacing: -0.02em;
  color: var(--ink); margin: 0 0 32px;
}
.manifesto p.lead .accent { color: var(--accent); font-style: italic; }
.manifesto .body { color: var(--ink-2); font-size: 16px; line-height: 1.7; max-width: 52ch; }

/* stats */
.stats { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.stat { padding: 48px 32px; border-right: 1px solid var(--line); }
.stat:last-child { border-right: none; }
.stat .v {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(48px, 5vw, 72px); line-height: 1; letter-spacing: -0.04em;
  color: var(--ink); margin-bottom: 16px;
}
.stat .v sup {
  font-size: 0.5em; color: var(--accent); font-weight: 400; letter-spacing: 0;
  vertical-align: top; margin-left: 4px; font-family: 'JetBrains Mono', monospace;
}
.stat .l {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.18em; text-transform: uppercase;
}

/* work */
.work-list { border-top: 1px solid var(--line); }
.work-row {
  display: grid; grid-template-columns: 60px 96px 1fr 1.2fr 180px 32px;
  gap: 28px; align-items: center;
  text-decoration: none; color: inherit;
  padding: 32px 16px; border-bottom: 1px solid var(--line);
  cursor: pointer; transition: background 0.2s, padding 0.2s; position: relative;
}
.work-row:hover { background: var(--hover-tint-2); padding-left: 24px; }
.work-row .num { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-3); letter-spacing: 0.1em; }
.work-row .thumb {
  width: 96px; height: 64px; overflow: hidden; position: relative;
  background: var(--mark-bg); border: 1px solid var(--line-2);
}
.work-row .thumb img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  filter: grayscale(1) contrast(1.05) brightness(0.85) sepia(0.4) hue-rotate(180deg) saturate(1.4);
  transition: filter 0.4s ease, transform 0.4s ease;
}
:global([data-theme='light']) .work-row .thumb img {
  filter: grayscale(1) contrast(1.05) brightness(1.05) sepia(0.3) hue-rotate(180deg) saturate(0.9);
}
.work-row:hover .thumb img {
  transform: scale(1.04);
  filter: grayscale(0.6) contrast(1.1) sepia(0.3) hue-rotate(180deg) saturate(1.6);
}
.work-row .title { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 22px; letter-spacing: -0.02em; }
.work-row .desc { font-size: 14px; color: var(--ink-2); line-height: 1.5; }
.work-row .meta {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.12em; text-transform: uppercase; text-align: right;
}
.work-row .arr {
  font-family: 'JetBrains Mono', monospace; color: var(--ink-3);
  transition: transform 0.2s, color 0.2s; text-align: right;
}
.work-row:hover .arr { color: var(--accent); transform: translateX(4px); }

/* about */
.about-sec { padding-top: 120px; }
.about-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 0;
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
  margin-bottom: 96px;
}
.about-col { padding: 40px 32px 48px; border-right: 1px solid var(--line); }
.about-col:last-child { border-right: none; }
.about-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 11px;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 32px;
}
.about-body { font-size: 15px; line-height: 1.65; color: var(--ink-2); margin: 0; max-width: 42ch; }

.founder { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 80px; align-items: start; padding-top: 24px; }
.founder-photo {
  aspect-ratio: 1; background: var(--mark-bg); border: 1px solid var(--line-2);
  position: relative; overflow: hidden;
}
.founder-photo img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  filter: grayscale(0.15) contrast(1.02);
  transition: filter 0.6s ease, transform 0.6s ease;
}
.founder-photo:hover img { filter: none; transform: scale(1.02); }
.founder-photo::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, transparent 60%, var(--cta-grad-a));
}
.founder-corner {
  position: absolute; z-index: 2;
  font-family: 'JetBrains Mono', monospace; font-size: 10px;
  color: var(--ink-2); letter-spacing: 0.18em;
  background: var(--corner-bg); padding: 6px 10px; border: 1px solid var(--line-2);
}
.founder-corner.c1 { top: 14px; left: 14px; }
.founder-corner.c2 { top: 14px; right: 14px; }

.founder-body { padding-top: 8px; }
.founder-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 11px;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-3);
  margin-bottom: 24px; padding-top: 14px; border-top: 1px solid var(--line-2);
  display: inline-block; padding-right: 24px;
}
.founder-name {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: clamp(48px, 5.4vw, 80px); line-height: 0.98; letter-spacing: -0.04em;
  margin: 0 0 8px; color: var(--ink);
}
.founder-role {
  font-family: 'JetBrains Mono', monospace; font-size: 13px;
  color: var(--accent); letter-spacing: 0.08em; margin-bottom: 36px;
}
.founder-quote {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(20px, 1.7vw, 26px); line-height: 1.4; letter-spacing: -0.015em;
  color: var(--ink); margin: 0 0 40px; max-width: 48ch;
}
.founder-quote .accent { color: var(--accent); font-style: italic; }
.founder-meta {
  display: grid; gap: 14px; max-width: 480px;
  font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-3);
}
.founder-meta .row {
  display: flex; justify-content: space-between; gap: 24px; padding-bottom: 12px;
  border-bottom: 1px dashed var(--line);
}
.founder-meta .row:last-child { border: none; }
.founder-meta .row b { color: var(--ink); font-weight: 500; }

/* cta */
.cta-block {
  margin-top: 120px;
  border: 1px solid var(--line-2); padding: 80px 64px;
  display: grid; grid-template-columns: 1.5fr 1fr; gap: 64px; align-items: end;
  position: relative; overflow: hidden;
  background: linear-gradient(180deg, var(--cta-grad-a), var(--cta-grad-b));
}
.cta-block::before {
  content: ''; position: absolute; top: -2px; left: -2px; width: 24px; height: 24px;
  border-top: 1px solid var(--accent); border-left: 1px solid var(--accent);
}
.cta-block::after {
  content: ''; position: absolute; bottom: -2px; right: -2px; width: 24px; height: 24px;
  border-bottom: 1px solid var(--accent); border-right: 1px solid var(--accent);
}
.cta-block h2 {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(40px, 5vw, 72px); line-height: 0.98; letter-spacing: -0.04em;
  margin: 0; max-width: 900px;
}
.cta-block h2 em { font-style: italic; color: var(--accent); font-weight: 300; }
.cta-side { display: flex; flex-direction: column; gap: 24px; align-items: flex-start; }
.cta-side p { color: var(--ink-2); font-size: 14px; line-height: 1.6; margin: 0; max-width: 36ch; }

/* footer */
footer { margin-top: 120px; padding: 64px 0 32px; border-top: 1px solid var(--line); }
.foot-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 64px; margin-bottom: 64px; }
.foot-grid h4 {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3); margin: 0 0 20px; font-weight: 400;
}
.foot-grid ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.foot-grid a { color: var(--ink-2); text-decoration: none; font-size: 14px; transition: color 0.2s; }
.foot-grid a:hover { color: var(--ink); }
.foot-grid .about p { color: var(--ink-2); font-size: 14px; line-height: 1.6; max-width: 36ch; margin: 0; }
.foot-base {
  padding-top: 32px; border-top: 1px solid var(--line);
  display: flex; justify-content: space-between; align-items: center;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.12em; text-transform: uppercase;
}
.foot-mark {
  font-family: 'Geist', sans-serif; font-weight: 600; font-size: clamp(80px, 18vw, 280px);
  line-height: 0.85; letter-spacing: -0.06em; color: transparent;
  -webkit-text-stroke: 1px var(--line-2); margin: 32px 0; text-align: center;
}

@media (max-width: 900px) {
  .hero-grid { grid-template-columns: 1fr; gap: 32px; }
  .section-head { grid-template-columns: 1fr; gap: 24px; }
  .caps { grid-template-columns: 1fr; }
  .cap { border-right: none; }
  .stats { grid-template-columns: repeat(2, 1fr); }
  .stat:nth-child(2) { border-right: none; }
  .manifesto-grid { grid-template-columns: 1fr; gap: 48px; }
  .work-row { grid-template-columns: 48px 64px 1fr 24px; gap: 14px; }
  .work-row .thumb { width: 64px; height: 44px; }
  .work-row .desc, .work-row .meta { display: none; }
  .cta-block { grid-template-columns: 1fr; padding: 48px 32px; }
  .foot-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
  .foot-grid .about { grid-column: 1 / -1; }
  .about-grid { grid-template-columns: 1fr; }
  .about-col { border-right: none; border-bottom: 1px solid var(--line); }
  .about-col:last-child { border-bottom: none; }
  .founder { grid-template-columns: 1fr; gap: 32px; }
}
</style>
