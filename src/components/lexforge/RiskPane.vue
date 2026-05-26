<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { RiskItem, RiskSummary } from '../../types/data'
import { fetchRiskAnalysis } from '../../composables/useApi'

const props = defineProps<{
  documentId: string
  /** Static fallback summary + items (from data.json) shown until live analysis loads. */
  fallbackSummary: RiskSummary
  fallbackItems: RiskItem[]
}>()

const tabs = [
  { id: 'business_model', label: 'Business Model' },
  { id: 'revenue_quality', label: 'Revenue Quality' },
  { id: 'legal_regulatory', label: 'Legal & Regulatory' },
] as const
type ExpertId = (typeof tabs)[number]['id']

interface ExpertView {
  verdict: string
  score: number
  items: RiskItem[]
}

const summary = ref<RiskSummary>(props.fallbackSummary)
const activeTab = ref<ExpertId>('business_model')
const expertData = ref<Partial<Record<ExpertId, ExpertView>>>({})
const loadingMap = ref<Partial<Record<ExpertId, boolean>>>({})
const errors = ref<Partial<Record<ExpertId, string>>>({})
const openIdx = ref<number | null>(null)

function levelFromScore(s: number): RiskItem['level'] {
  if (s >= 7) return 'hi'
  if (s >= 4) return 'me'
  return 'lo'
}
function levelLabel(l: RiskItem['level']): string {
  if (l === 'hi') return 'High risk'
  if (l === 'me') return 'Moderate risk'
  return 'Low risk'
}

function cleanRefText(raw: string): string {
  const parts = (raw || '').split('-')
  const body = parts.length > 1 ? parts.slice(1).join('-') : (raw || '')
  const trimmed = body.trim()
  return trimmed.slice(0, 240) + (trimmed.length > 240 ? '…' : '')
}

const current = computed<ExpertView | undefined>(() => expertData.value[activeTab.value])
const currentItems = computed<RiskItem[]>(() => current.value?.items ?? props.fallbackItems)
const currentVerdict = computed<string>(() => current.value?.verdict ?? '')
const currentScore = computed<number>(() => current.value?.score ?? 0)
const currentLoading = computed<boolean>(() => loadingMap.value[activeTab.value] === true)
const currentError = computed<string | null>(() => errors.value[activeTab.value] ?? null)

/** Composite risk = mean of every loaded expert's verdict score. */
const overallScore = computed<number | null>(() => {
  const scores = Object.values(expertData.value)
    .filter((e): e is ExpertView => !!e)
    .map((e) => e.score)
  if (scores.length === 0) return null
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10
})
const overallScaleLabel = computed<string>(() => {
  const s = overallScore.value
  if (s == null) return summary.value.scale
  return levelLabel(levelFromScore(s))
})

async function loadExpert(key: ExpertId) {
  if (expertData.value[key] || loadingMap.value[key]) return
  loadingMap.value = { ...loadingMap.value, [key]: true }
  errors.value = { ...errors.value, [key]: undefined }
  try {
    const res = await fetchRiskAnalysis(props.documentId, key)
    const items: RiskItem[] = (res.questions ?? []).map((q, i) => {
      const itemScore = Math.max(0, Math.min(10, Math.round(q.score ?? 0)))
      const level = levelFromScore(itemScore)
      const cites = (q.results ?? []).slice(0, 3).map((r) => ({
        src: r.page != null ? `Doc · p.${r.page}` : `chunk ${r.chunk_id.slice(0, 6)}`,
        text: cleanRefText(r.text || ''),
      }))
      return {
        num: `P-${String(i + 1).padStart(2, '0')}`,
        title: (q.title && q.title.trim()) || q.question,
        question: q.question,
        summary: q.summary,
        level,
        meterFilled: Math.round(itemScore / 2),
        description: q.analysis || 'No analysis available for this parameter.',
        citations: cites,
      }
    })
    expertData.value = {
      ...expertData.value,
      [key]: {
        verdict: (res.verdict || '').trim(),
        score: Math.max(0, Math.min(10, res.score ?? 0)),
        items,
      },
    }
  } catch (e) {
    console.warn(`risk analysis (${key}) failed`, e)
    errors.value = {
      ...errors.value,
      [key]: "Sorry, couldn't reach the analysis service. Please try again in a moment.",
    }
  } finally {
    loadingMap.value = { ...loadingMap.value, [key]: false }
  }
}

watch(activeTab, (k) => {
  openIdx.value = null
  loadExpert(k)
})

function toggle(i: number) {
  openIdx.value = openIdx.value === i ? null : i
}

// Fire all expert analyses in parallel on mount so the composite score
// reflects every expert as soon as their /analyze calls return.
onMounted(() => {
  for (const t of tabs) loadExpert(t.id)
})
</script>

<template>
  <div class="pane">
    <div class="pane-head">
      <div class="ttl">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M12 2 L22 22 L2 22 Z" />
          <path d="M12 9 V14 M12 17 V18" />
        </svg>
        Risk Analysis
      </div>
      <div class="meta">
        <span v-if="currentLoading" class="loading-pill">analysing…</span>
        <span v-else-if="currentError" class="error-pill" :title="currentError">offline</span>
        <span v-else>{{ currentItems.length }} factors · {{ currentItems.reduce((n, i) => n + i.citations.length, 0) }} citations</span>
      </div>
    </div>
    <div class="pane-body">
      <div class="risk-summary">
        <div class="top">
          <div class="risk-score">
            <div class="v">
              {{ overallScore != null ? overallScore.toFixed(1) : summary.composite }}<span>/10</span>
            </div>
            <div class="l">Composite risk · {{ overallScaleLabel }}</div>
          </div>
          <div style="text-align: right">
            <div class="risk-legend">
              <span><i style="background: var(--risk-low)"></i>Low</span>
              <span><i style="background: var(--risk-med)"></i>Med</span>
              <span><i style="background: var(--risk-high)"></i>High</span>
            </div>
            <div class="delta-row">Δ vs FY2023 · {{ summary.delta }}</div>
          </div>
        </div>
        <div class="risk-bar">
          <i class="lo" :style="{ flex: summary.bar.lo }"></i>
          <i class="me" :style="{ flex: summary.bar.me }"></i>
          <i class="hi" :style="{ flex: summary.bar.hi }"></i>
        </div>
        <p v-if="summary.body" class="body">{{ summary.body }}</p>
      </div>

      <div class="risk-tabs" role="tablist">
        <button
          v-for="t in tabs"
          :key="t.id"
          :class="['risk-tab', activeTab === t.id ? 'active' : '']"
          role="tab"
          :aria-selected="activeTab === t.id"
          @click="activeTab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <div v-if="currentVerdict" :class="['risk-verdict', levelFromScore(currentScore)]">
        <div class="risk-verdict-head">
          <span class="risk-verdict-tag">{{ levelLabel(levelFromScore(currentScore)) }}</span>
          <span class="risk-verdict-score">{{ currentScore }}<i>/10</i></span>
        </div>
        <p>{{ currentVerdict }}</p>
      </div>

      <div class="risk-list">
        <div
          v-for="(it, i) in currentItems"
          :key="i"
          :class="['risk-item', openIdx === i ? 'open' : '']"
          @click="toggle(i)"
        >
          <div class="ri-row">
            <div class="ri-left">
              <div class="ri-num">{{ it.num }}</div>
              <div class="ri-title">{{ it.title }}</div>
            </div>
            <div class="ri-right">
              <div class="ri-meter">
                <i v-for="n in 5" :key="n" :class="[n <= it.meterFilled ? 'on' : '', it.level]"></i>
              </div>
              <div :class="['ri-badge', it.level]">
                {{ it.level === 'hi' ? 'High' : it.level === 'me' ? 'Medium' : 'Low' }}
              </div>
              <svg class="ri-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6l6 6-6 6" /></svg>
            </div>
          </div>
          <div class="ri-detail">
            <div class="ri-inner">
              <p class="ri-desc">{{ it.description }}</p>
              <div v-if="it.summary" class="ri-key">
                <span class="ri-key-tag">Summary of risk</span>
                <em>{{ it.summary }}</em>
              </div>
              <div v-if="it.citations.length" class="ri-cites">
                <div v-for="(c, j) in it.citations" :key="j" class="c">
                  <span class="src">{{ c.src }}</span>
                  <em>"{{ c.text }}"</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pane {
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 1px solid var(--panel-line); border-radius: 4px;
  display: flex; flex-direction: column; overflow: hidden; position: relative;
  backdrop-filter: blur(10px); height: 100%;
}
.pane-head {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 14px 18px; border-bottom: 1px solid var(--panel-line);
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
}
.ttl { display: flex; align-items: center; gap: 10px; color: var(--ink-2); }
.ttl svg { width: 14px; height: 14px; color: var(--accent); }
.pane-body { flex: 1; min-height: 0; overflow: auto; }
.pane-body::-webkit-scrollbar { width: 8px; }
.pane-body::-webkit-scrollbar-track { background: transparent; }
.pane-body::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 99px; }

.loading-pill {
  color: var(--accent);
  animation: pulse 1.1s ease-in-out infinite;
}
.error-pill { color: var(--risk-high); }
@keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }

.risk-verdict {
  margin: 16px 16px 0;
  padding: 14px 16px;
  border: 1px solid var(--panel-line);
  border-left: 2px solid var(--ink-3);
  border-radius: 4px;
  background: var(--bg-2);
  display: grid; gap: 10px;
}
.risk-verdict-head {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.risk-verdict-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
  padding: 2px 6px; border: 1px solid var(--ink-3); border-radius: 2px;
}
.risk-verdict-score {
  font-family: 'Geist', sans-serif; font-weight: 300; font-size: 28px; line-height: 1;
  letter-spacing: -0.03em; color: var(--ink);
}
.risk-verdict-score i {
  font-style: normal; font-family: 'JetBrains Mono', monospace;
  font-size: 11px; color: var(--ink-3); margin-left: 2px;
}
.risk-verdict p {
  margin: 0; font-size: 13px; line-height: 1.6; color: var(--ink);
}

/* Level variants — color the left edge, tag, and score */
.risk-verdict.lo { border-left-color: var(--risk-low); }
.risk-verdict.lo .risk-verdict-tag { color: var(--risk-low); border-color: var(--risk-low); }
.risk-verdict.lo .risk-verdict-score { color: var(--risk-low); }

.risk-verdict.me { border-left-color: var(--risk-med); }
.risk-verdict.me .risk-verdict-tag { color: var(--risk-med); border-color: var(--risk-med); }
.risk-verdict.me .risk-verdict-score { color: var(--risk-med); }

.risk-verdict.hi { border-left-color: var(--risk-high); }
.risk-verdict.hi .risk-verdict-tag { color: var(--risk-high); border-color: var(--risk-high); }
.risk-verdict.hi .risk-verdict-score { color: var(--risk-high); }

.risk-summary { padding: 18px 20px; border-bottom: 1px solid var(--panel-line); display: grid; gap: 14px; }
.risk-summary .top { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; }
.risk-score { display: flex; flex-direction: column; gap: 6px; }
.risk-score .v {
  font-family: 'Geist', sans-serif; font-weight: 300; font-size: 46px; line-height: 1;
  letter-spacing: -0.03em; color: var(--ink); display: flex; align-items: baseline; gap: 6px;
}
.risk-score .v span { font-family: 'JetBrains Mono', monospace; font-size: 14px; color: var(--risk-med); }
.risk-score .l {
  font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
}
.risk-summary .body { font-size: 12.5px; line-height: 1.6; color: var(--ink-2); margin: 0; }
.risk-bar {
  display: flex; height: 8px; border-radius: 99px; overflow: hidden;
  border: 1px solid var(--panel-line); background: var(--bg-2);
}
.risk-bar i { display: block; }
.risk-bar .lo { background: var(--risk-low); }
.risk-bar .me { background: var(--risk-med); }
.risk-bar .hi { background: var(--risk-high); }
.risk-legend {
  display: flex; gap: 14px; font-family: 'JetBrains Mono', monospace; font-size: 10px;
  color: var(--ink-3); letter-spacing: 0.1em;
}
.risk-legend i { display: inline-block; width: 8px; height: 8px; border-radius: 99px; margin-right: 6px; vertical-align: middle; }
.delta-row {
  font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.12em;
  color: var(--ink-3); margin-top: 8px;
}

.risk-tabs {
  display: flex; gap: 4px; padding: 10px 16px 0; border-bottom: 1px solid var(--panel-line);
}
.risk-tab {
  background: transparent; border: 0; cursor: pointer;
  padding: 8px 12px; margin-bottom: -1px;
  font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.16em;
  text-transform: uppercase; color: var(--ink-3);
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}
.risk-tab:hover { color: var(--ink-2); }
.risk-tab.active { color: var(--accent); border-bottom-color: var(--accent); }

.risk-list { padding: 8px 4px; }
.risk-item {
  border: 1px solid transparent; border-bottom: 1px solid var(--panel-line);
  padding: 14px 16px; cursor: pointer; transition: background 0.2s;
}
.risk-item:hover { background: var(--hover-tint); }
.risk-item.open { background: var(--hover-tint-2); border-color: var(--panel-line); }
.ri-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ri-left { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.ri-num { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--ink-3); letter-spacing: 0.1em; flex-shrink: 0; width: 28px; }
.ri-title {
  font-family: 'Geist', sans-serif; font-weight: 500; font-size: 14.5px; letter-spacing: -0.015em;
  color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.ri-right { display: flex; align-items: center; gap: 14px; flex-shrink: 0; }
.ri-meter { display: flex; gap: 2px; }
.ri-meter i { width: 5px; height: 14px; border-radius: 1px; background: var(--line-2); }
.ri-meter i.on.lo { background: var(--risk-low); }
.ri-meter i.on.me { background: var(--risk-med); }
.ri-meter i.on.hi { background: var(--risk-high); }
.ri-badge {
  font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.12em;
  text-transform: uppercase; padding: 3px 8px; border-radius: 99px; border: 1px solid currentColor;
}
.ri-badge.lo { color: var(--risk-low); }
.ri-badge.me { color: var(--risk-med); }
.ri-badge.hi { color: var(--risk-high); }
.ri-chev { width: 14px; color: var(--ink-3); transition: transform 0.25s; }
.risk-item.open .ri-chev { transform: rotate(90deg); color: var(--accent); }

.ri-detail {
  display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s ease;
}
.risk-item.open .ri-detail { grid-template-rows: 1fr; }
.ri-inner {
  overflow: hidden; min-height: 0;
  padding: 14px 0 4px 40px; display: grid; gap: 12px;
}
.ri-inner p { margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--ink-2); }
.ri-desc { color: var(--ink-2) !important; font-size: 12.5px !important; }
.ri-key {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 10px 12px; border-left: 2px solid var(--accent);
  background: var(--hover-tint);
  font-size: 12.5px; line-height: 1.55; color: var(--ink);
}
.ri-key em { font-style: italic; color: var(--ink); }
.ri-key-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--accent); flex-shrink: 0;
  padding: 2px 6px; border: 1px solid var(--accent); border-radius: 2px;
}
.ri-cites { display: flex; flex-direction: column; gap: 6px; }
.ri-cites .c {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 8px 10px; border: 1px solid var(--panel-line); border-radius: 3px;
  font-size: 11.5px; line-height: 1.5; color: var(--ink-2);
  background: var(--bg-2);
}
.ri-cites .c .src {
  font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.1em;
  color: var(--accent); flex-shrink: 0; padding: 2px 6px;
  border: 1px solid var(--accent); border-radius: 2px; text-transform: uppercase;
}
.ri-cites .c em { font-style: italic; color: var(--ink-3); }
</style>
