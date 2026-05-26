<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AppNav from '../components/AppNav.vue'
import PdfPane from '../components/lexforge/PdfPane.vue'
import ChatPane from '../components/lexforge/ChatPane.vue'
import RiskPane from '../components/lexforge/RiskPane.vue'
import type { DataFile, LexForgeData } from '../types/data'
import { rotateSession } from '../composables/useSession'
import { clearSession, fetchDocumentStats, type RefItem } from '../composables/useApi'

const data = ref<LexForgeData | null>(null)
const loadError = ref<string | null>(null)
const sessionId = ref<string>('')

// Imperative handle to the PDF pane so we can drive highlight + scroll
// from chat events.
const pdfRef = ref<InstanceType<typeof PdfPane> | null>(null)

// Footer eval string is derived from `data.metrics` so it stays in sync
// with the metric chips above (single source of truth = data.json).
const ragasScores = computed<string>(() => {
  const metrics = data.value?.metrics ?? []
  return metrics.filter((m) => m.sup === 'RAGAS').map((m) => m.value).join(' / ')
})

function onChatQueryStart() {
  pdfRef.value?.clearHighlights()
}
function onChatRefs(refs: RefItem[]) {
  pdfRef.value?.highlightRefs(refs)
}

const previousTitle = ref<string>('')
onMounted(() => {
  previousTitle.value = document.title
  document.title = 'LexForge - NorthCorp Labs'
})
onUnmounted(() => {
  if (previousTitle.value) document.title = previousTitle.value
})

onMounted(async () => {
  // Mint a fresh session for this mount; flush whatever the previous
  // session left on the server so the user starts "just like new".
  const { previous, current } = rotateSession()
  sessionId.value = current

  try {
    const res = await fetch('/data.json')
    const j: DataFile = await res.json()
    data.value = j.lexforge
  } catch (e) {
    console.warn('data.json failed to load', e)
    loadError.value = "Sorry, we couldn't load this page. Please refresh in a moment."
  }

  // Best-effort clear; pass both keys since memory may be keyed by either.
  if (data.value) {
    void clearSession({ sessionId: previous ?? undefined, documentId: data.value.documentId })
    // Refresh hero stats with real numbers from the backend.
    fetchDocumentStats(data.value.documentId)
      .then((s) => {
        if (!data.value) return
        data.value.hero.pages = s.pages || data.value.hero.pages
        data.value.hero.chunks = s.chunks || data.value.hero.chunks
        data.value.hero.citations = s.citations || data.value.hero.citations
      })
      .catch((e) => console.warn('document stats unavailable', e))
  } else if (previous) {
    void clearSession({ sessionId: previous })
  }
})
</script>

<template>
  <div class="wrap wide">
    <AppNav variant="subpage" current="work" cta-label="Request demo" />

    <header class="ph">
      <div class="crumbs">
        <a href="/">NorthCorp Labs</a>
        <span class="sep">/</span>
        <a href="/#work">Work</a>
        <span class="sep">/</span>
        <span>LexForge</span>
      </div>
      <div class="ph-grid">
        <div>
          <h1>Lex<em>Forge</em><span class="accent">.</span></h1>
          <p class="lede">
            An agentic system that reads, reasons over, and surfaces risk from financial and legal
            disclosures - 10-Ks, annual reports, and SEC filings at production speed and precision.
          </p>
          <div class="tags">
            <span class="tag live">Live</span>
            <span class="tag">Agents</span>
            <span class="tag">Advanced RAG</span>
            <span class="tag">Risk analysis</span>
            <span class="tag">RAGAS-evaluated</span>
          </div>
        </div>
        <div v-if="data" class="ph-meta">
          <div class="row"><span>Project</span><b>{{ data.header.project }}</b></div>
          <div class="row"><span>Status</span><b>{{ data.header.status }}</b></div>
          <div class="row"><span>Domain</span><b>{{ data.header.domain }}</b></div>
          <div class="row"><span>Stack</span><b>{{ data.header.stack }}</b></div>
          <div class="row"><span>Eval framework</span><b>{{ data.header.evalFramework }}</b></div>
        </div>
      </div>
    </header>

    <!-- BENCHMARK -->
    <section v-if="data" class="bench">
      <div v-for="(m, i) in data.metrics" :key="i" class="b">
        <div class="v">
          {{ m.value }}<sup v-if="m.sup">{{ m.sup }}</sup>
        </div>
        <div class="l">
          {{ m.label }}
          <span v-if="m.delta" class="delta">{{ m.delta }}</span>
        </div>
      </div>
    </section>

    <!-- DEMO -->
    <section v-if="data" class="demo">
      <div class="demo-head">
        <div>
          <div class="tag-row"><span class="dot"></span><span>Live demo · Project in action</span></div>
          <h2>
            {{ data.hero.docTitle }}
            <em>·</em>
            <span style="color: var(--ink-3)">{{ data.hero.docMeta }}</span>
          </h2>
        </div>
        <div class="tag-row" style="gap: 18px">
          <span>Document · {{ data.hero.pages }} pp</span><span>·</span>
          <span>Chunks · {{ data.hero.chunks.toLocaleString() }}</span><span>·</span>
          <span>Citations · {{ data.hero.citations }}</span>
        </div>
      </div>

      <div class="demo-grid">
        <PdfPane ref="pdfRef" />
        <ChatPane
          :document-id="data.documentId"
          :session-id="sessionId"
          :suggested="data.suggested"
          @query-start="onChatQueryStart"
          @refs="onChatRefs"
        />
        <RiskPane
          :document-id="data.documentId"
          :fallback-summary="data.risk.summary"
          :fallback-items="data.risk.items"
        />
      </div>

      <div class="demo-foot">
        <span>Engine · <b>LexForge v1.0</b></span>
        <span>Retrieval · <b>hybrid (BM25 + dense + reranker)</b></span>
        <span>Eval · <b>RAGAS {{ ragasScores }}</b></span>
        <span>Latency · <b>p95 1.8s</b></span>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="how">
      <div class="how-head">
        <div class="how-tag">How it works</div>
        <h2 class="how-title">Five stages from document <em>to defensible answer.</em></h2>
      </div>
      <div class="pipeline">
        <div class="step"><div class="n">/01</div><h4>Structural ingest</h4><p>Layout-aware parsing of 10-K, ARS and SEC filings. Tables, footnotes, exhibits and cross-references preserved as first-class objects.</p></div>
        <div class="step"><div class="n">/02</div><h4>Semantic chunking</h4><p>Section-grounded chunks sized by semantic density, not tokens. Statistical de-duplication strips boilerplate before embedding.</p></div>
        <div class="step"><div class="n">/03</div><h4>Hybrid retrieval</h4><p>BM25 + dense vectors + cross-encoder reranker. Domain-tuned scoring lifts financial terminology and regulatory phrasing.</p></div>
        <div class="step"><div class="n">/04</div><h4>Agentic reasoning</h4><p>Planner decomposes the query, routes sub-questions, verifies citations against the source span, and recovers when evidence is thin.</p></div>
        <div class="step"><div class="n">/05</div><h4>RAGAS-evaluated</h4><p>Continuous eval on faithfulness, relevancy, and context precision. Drift triggers re-tuning of the retrieval and rerank stack.</p></div>
      </div>
    </section>

    <footer>
      <div class="foot-row">
        <a class="back-link" href="/#work"><span class="a">←</span> Back to selected work</a>
        <a class="back-link" href="/#contact">Request a private demo <span class="a">→</span></a>
      </div>
      <div class="foot-base">
        <div>© 2026 NorthCorp Labs · LexForge</div>
        <div>NC-01 · ncorplabs.com</div>
      </div>
    </footer>

    <div v-if="loadError" class="err-banner">
      {{ loadError }}
    </div>
  </div>
</template>

<style scoped>
/* page header */
.ph { padding: 80px 0 56px; border-bottom: 1px solid var(--line); }
.ph .crumbs {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
  display: flex; gap: 14px; margin-bottom: 32px;
}
.ph .crumbs a { color: var(--ink-3); text-decoration: none; transition: color 0.2s; }
.ph .crumbs a:hover { color: var(--ink); }
.ph .crumbs .sep { color: var(--line-2); }
.ph-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 64px; align-items: end; }
.ph h1 {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(64px, 9vw, 128px); line-height: 0.94; letter-spacing: -0.045em;
  margin: 0 0 24px;
}
.ph h1 em { font-style: normal; color: var(--ink-2); font-weight: 300; }
.ph h1 .accent { color: var(--accent); font-style: italic; }
.ph .lede { font-size: 18px; line-height: 1.55; color: var(--ink-2); max-width: 560px; margin: 0 0 32px; }
.ph .tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tag {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--ink-2);
  border: 1px solid var(--line-2); padding: 6px 10px; border-radius: 99px;
}
.tag.live::before {
  content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 99px;
  background: var(--accent); margin-right: 8px; vertical-align: middle;
  box-shadow: 0 0 0 3px rgba(37, 211, 230, 0.18);
}
.ph-meta {
  display: grid; gap: 16px; padding-top: 8px;
  font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-3);
}
.ph-meta .row {
  display: flex; justify-content: space-between; gap: 24px;
  padding-bottom: 14px; border-bottom: 1px dashed var(--line);
}
.ph-meta .row:last-child { border: none; }
.ph-meta .row b { color: var(--ink); font-weight: 500; }

/* benchmark */
.bench { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid var(--line); }
.bench .b { padding: 32px 28px; border-right: 1px solid var(--line); }
.bench .b:last-child { border: none; }
.bench .v {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(36px, 4vw, 56px); line-height: 1; letter-spacing: -0.03em;
}
.bench .v sup {
  font-size: 0.45em; color: var(--accent); font-weight: 400; letter-spacing: 0;
  vertical-align: top; margin-left: 4px; font-family: 'JetBrains Mono', monospace;
}
.bench .l {
  margin-top: 12px; font-family: 'JetBrains Mono', monospace; font-size: 11px;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-3);
}
.bench .delta {
  display: inline-block; margin-left: 8px;
  font-family: 'JetBrains Mono', monospace; font-size: 11px;
  color: var(--accent); padding: 2px 6px; border: 1px solid var(--accent);
  border-radius: 2px; vertical-align: middle;
}

/* demo */
.demo { padding: 64px 0 96px; }
.demo-head {
  display: flex; justify-content: space-between; align-items: end;
  margin-bottom: 32px; gap: 32px; flex-wrap: wrap;
}
.demo-head .tag-row {
  display: flex; gap: 14px; align-items: center;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
}
.demo-head .dot {
  width: 8px; height: 8px; border-radius: 99px; background: var(--accent);
  box-shadow: 0 0 0 4px rgba(37, 211, 230, 0.15);
}
.demo-head h2 {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: clamp(32px, 3.4vw, 48px); line-height: 1.05; letter-spacing: -0.035em;
  margin: 8px 0 0; max-width: 680px;
}
.demo-head h2 em { color: var(--ink-3); font-style: normal; font-weight: 300; }

.demo-grid {
  display: grid; grid-template-columns: 1fr 0.95fr 1.15fr; gap: 18px;
  height: 760px;
}

.demo-foot {
  margin-top: 18px; display: flex; justify-content: space-between; gap: 18px;
  font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--ink-3);
  padding-top: 14px; border-top: 1px solid var(--line);
}
.demo-foot span b { color: var(--ink-2); font-weight: 500; }

/* how */
.how { padding: 96px 0; border-top: 1px solid var(--line); }
.how-head {
  display: grid; grid-template-columns: 200px 1fr; gap: 64px;
  margin-bottom: 64px; align-items: start;
}
.how-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
  padding-top: 14px; border-top: 1px solid var(--line-2);
}
.how-title {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: clamp(36px, 4.4vw, 60px); line-height: 1.02; letter-spacing: -0.035em;
  margin: 0; max-width: 900px;
}
.how-title em { color: var(--ink-3); font-style: normal; font-weight: 300; }

.pipeline {
  display: grid; grid-template-columns: repeat(5, 1fr);
  border: 1px solid var(--line); border-radius: 2px; overflow: hidden;
}
.step { padding: 28px 24px; border-right: 1px solid var(--line); position: relative; }
.step:last-child { border-right: none; }
.step .n { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--accent); letter-spacing: 0.18em; margin-bottom: 32px; }
.step h4 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 18px; letter-spacing: -0.02em; margin: 0 0 8px; color: var(--ink); }
.step p { font-size: 13px; line-height: 1.55; color: var(--ink-2); margin: 0; }

/* footer */
footer { margin-top: 96px; padding: 56px 0 32px; border-top: 1px solid var(--line); }
.foot-row {
  display: flex; justify-content: space-between; gap: 32px; flex-wrap: wrap;
  padding-bottom: 32px; border-bottom: 1px solid var(--line);
}
.foot-base {
  padding-top: 24px; display: flex; justify-content: space-between; align-items: center;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.12em; text-transform: uppercase;
}
.back-link {
  display: inline-flex; align-items: center; gap: 8px;
  color: var(--ink-2); text-decoration: none;
  font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: 0.1em;
  text-transform: uppercase;
}
.back-link:hover { color: var(--ink); }
.back-link .a { color: var(--accent); }

.err-banner {
  position: fixed; bottom: 16px; right: 16px;
  background: var(--risk-high); color: white;
  padding: 10px 14px; font-size: 12px; border-radius: 4px;
  z-index: 10;
}

@media (max-width: 1280px) {
  .demo-grid { grid-template-columns: 1fr 1fr; height: auto; }
  .demo-grid > :nth-child(1) { grid-column: 1 / -1; height: 600px; }
  .demo-grid > :nth-child(2) { height: 600px; }
  .demo-grid > :nth-child(3) { height: 700px; }
}
@media (max-width: 900px) {
  .ph-grid { grid-template-columns: 1fr; gap: 32px; }
  .bench { grid-template-columns: repeat(2, 1fr); }
  .bench .b:nth-child(2) { border-right: none; }
  .demo-grid { grid-template-columns: 1fr; }
  .demo-grid > * { grid-column: 1 / -1; height: 600px; }
  .pipeline { grid-template-columns: 1fr; }
  .step { border-right: none; border-bottom: 1px solid var(--line); }
  .how-head { grid-template-columns: 1fr; gap: 24px; }
}
</style>
