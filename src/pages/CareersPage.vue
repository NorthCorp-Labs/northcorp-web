<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import { crumbsRoot, careersPage as copy } from '../content/copy'
import type { JobField, JobsFile, Opening } from '../types/jobs'
import { useFormSubmit } from '../composables/useFormSubmit'

// ── filter ──
const dept = ref(copy.departments[0].name)
const areas = computed(() => copy.departments.find((d) => d.name === dept.value)?.areas ?? [])
const area = ref(areas.value[0] ?? '')
watch(dept, () => { area.value = areas.value[0] ?? '' })

// ── openings from public/jobs.json ──
const data = ref<JobsFile | null>(null)
const loadState = ref<'loading' | 'ready' | 'error'>('loading')
onMounted(async () => {
  try {
    const res = await fetch(copy.source, { cache: 'no-cache' })
    if (!res.ok) throw new Error(String(res.status))
    const json = (await res.json()) as Partial<JobsFile>
    data.value = { defaultFields: json.defaultFields ?? [], openings: json.openings ?? [] }
    loadState.value = 'ready'
  } catch {
    loadState.value = 'error'
  }
})

const list = computed<Opening[]>(() =>
  (data.value?.openings ?? []).filter(
    (j) => j.department === dept.value && (!areas.value.length || j.area === area.value),
  ),
)

// ── application ──
const selected = ref<Opening | null>(null)
watch([dept, area], () => { selected.value = null })
const fields = computed<JobField[]>(() => selected.value?.fields ?? data.value?.defaultFields ?? [])
const values = reactive<Record<string, string>>({})
function open(j: Opening) {
  selected.value = selected.value?.id === j.id ? null : j
  Object.keys(values).forEach((k) => delete values[k])
}

const cv = ref<File | null>(null)
const cvError = ref(false)
function pickCv(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0] ?? null
  cvError.value = !!f && f.size > copy.maxCvMb * 1024 * 1024
  cv.value = cvError.value ? null : f
}
const bot = ref('')

const valid = computed(() =>
  !cvError.value &&
  fields.value.every((f) => {
    const v = (values[f.name] ?? '').trim()
    if (f.required && !v) return false
    if (f.type === 'email' && v && !v.includes('@')) return false
    return true
  }),
)

const { state, submit, reset } = useFormSubmit('careers')
watch(selected, () => { reset(); cv.value = null; cvError.value = false })

function send() {
  const j = selected.value
  if (!j || !valid.value || state.value === 'sending') return
  const emailField = fields.value.find((f) => f.type === 'email')?.name ?? 'email'
  const nameField = fields.value.find((f) => f.type === 'text')?.name ?? 'name'
  void submit({
    name: values[nameField] ?? '',
    email: values[emailField] ?? '',
    opening: `${j.title} (${j.id})`,
    department: [j.department, j.area].filter(Boolean).join(' / '),
    answers: fields.value.map((f) => `${f.label}: ${values[f.name] ?? ''}`).join('\n'),
    cv: cv.value,
    'bot-field': bot.value,
  })
}
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span><span>{{ copy.crumb }}</span></div>
      <h1 class="display">{{ copy.title }}</h1>
      <p class="lede">{{ copy.lede }}</p>
    </header>

    <section class="wrap wide careers">
      <div class="main">
        <div class="group">
          <span class="lbl">{{ copy.fields.department }}</span>
          <div class="seg" role="radiogroup" :aria-label="copy.fields.department">
            <button
              v-for="d in copy.departments" :key="d.name" type="button" role="radio"
              :aria-checked="dept === d.name" :class="{ on: dept === d.name }" @click="dept = d.name"
            >{{ d.name }}</button>
          </div>
        </div>

        <div v-if="areas.length" class="group">
          <span class="lbl">{{ copy.fields.area }}</span>
          <div class="seg small" role="radiogroup" :aria-label="copy.fields.area">
            <button
              v-for="a in areas" :key="a" type="button" role="radio"
              :aria-checked="area === a" :class="{ on: area === a }" @click="area = a"
            >{{ a }}</button>
          </div>
        </div>

        <div class="group">
          <span class="lbl">{{ copy.openingsHeading }}</span>

          <p v-if="loadState === 'loading'" class="empty">{{ copy.loading }}</p>
          <p v-else-if="loadState === 'error'" class="empty">{{ copy.loadError }}</p>
          <div v-else-if="!list.length" class="empty">
            <p>{{ copy.noOpenings }}</p>
            <p class="sub">{{ copy.noOpeningsHint(copy.email) }}</p>
          </div>

          <div v-else class="jobs">
            <div v-for="j in list" :key="j.id" class="job" :class="{ on: selected?.id === j.id }">
              <button type="button" class="job-head" :aria-expanded="selected?.id === j.id" @click="open(j)">
                <span class="jt">{{ j.title }}</span>
                <span class="jm mono">{{ [j.location, j.type].filter(Boolean).join(' · ') }}</span>
                <span class="go">{{ selected?.id === j.id ? '−' : '+' }}</span>
              </button>

              <div v-if="selected?.id === j.id" class="job-body">
                <p v-if="j.summary" class="summary">{{ j.summary }}</p>
                <ul v-if="j.requirements?.length" class="reqs">
                  <li v-for="r in j.requirements" :key="r">{{ r }}</li>
                </ul>

                <div v-if="state === 'sent'" class="done">
                  <b>{{ copy.sent.title }}</b>
                  <p>{{ copy.sent.body }}</p>
                </div>
                <form v-else class="form" @submit.prevent="send">
                  <input v-model="bot" name="bot-field" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
                  <label v-for="f in fields" :key="f.name">
                    <span>{{ f.label }}<i v-if="f.required">*</i></span>
                    <textarea v-if="f.type === 'textarea'" v-model="values[f.name]" rows="4" :placeholder="f.placeholder" :required="f.required" />
                    <select v-else-if="f.type === 'select'" v-model="values[f.name]" :required="f.required">
                      <option v-for="o in f.options ?? []" :key="o">{{ o }}</option>
                    </select>
                    <input v-else v-model="values[f.name]" :type="f.type" :placeholder="f.placeholder" :autocomplete="f.autocomplete" :required="f.required" />
                  </label>
                  <label>
                    <span>{{ copy.cv.label }}</span>
                    <input type="file" accept=".pdf,application/pdf" class="file" @change="pickCv" />
                    <small :class="{ bad: cvError }">{{ copy.cv.hint }}</small>
                  </label>
                  <button type="submit" class="btn btn-primary" :class="{ disabled: !valid || state === 'sending' }" :disabled="!valid || state === 'sending'">
                    {{ state === 'sending' ? copy.sending : copy.submit }} <span class="arr">→</span>
                  </button>
                  <p v-if="state === 'error'" class="err">{{ copy.error(copy.email) }}</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside class="kv side">
        <div v-for="r in copy.side" :key="r.label" class="row"><span>{{ r.label }}</span><b>{{ r.text }}</b></div>
      </aside>
    </section>

    <SiteFooter />
  </main>
</template>

<style scoped>
.careers { display: grid; grid-template-columns: 1.4fr 1fr; gap: 80px; padding-bottom: 140px; align-items: start; }
.main { display: grid; gap: 24px; }
.group { display: grid; gap: 10px; }
.lbl, label span { font-family: var(--mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
label span i { color: var(--accent); font-style: normal; margin-left: 3px; }
.seg { display: flex; flex-wrap: wrap; gap: 6px; }
.seg button {
  font-family: var(--font); font-size: 13.5px; color: var(--ink-2); background: var(--bg-2); cursor: pointer;
  border: 1px solid var(--line-2); border-radius: 999px; height: 36px; padding: 0 16px; transition: color .2s, border-color .2s, background .2s;
}
.seg.small button { font-size: 12.5px; height: 32px; padding: 0 13px; }
.seg button:hover { color: var(--ink); }
.seg button.on { color: var(--ink); border-color: var(--accent); background: var(--accent-dim); }

.empty { margin: 0; padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); color: var(--ink-2); }
.empty p { margin: 0; }
.empty .sub { margin-top: 6px; font-size: 13px; color: var(--ink-3); }

.jobs { border-top: 1px solid var(--line); }
.job { border-bottom: 1px solid var(--line); }
.job-head {
  width: 100%; display: grid; grid-template-columns: 1fr auto 20px; gap: 20px; align-items: center;
  padding: 18px 0; background: none; border: 0; color: inherit; cursor: pointer; text-align: left; font: inherit;
}
.jt { font-size: 16px; font-weight: 500; letter-spacing: -0.01em; transition: color .2s; }
.job-head:hover .jt, .job.on .jt { color: var(--accent); }
.go { color: var(--ink-3); font-family: var(--mono); text-align: right; }
.job-body { padding: 0 0 28px; display: grid; gap: 16px; }
.summary { margin: 0; color: var(--ink-2); }
.reqs { margin: 0; padding-left: 18px; color: var(--ink-2); font-size: 13.5px; display: grid; gap: 6px; }

.form { display: grid; gap: 18px; margin-top: 8px; }
label { display: grid; gap: 8px; }
input, textarea, select {
  font: inherit; font-size: 14.5px; color: var(--ink); background: var(--bg-2);
  border: 1px solid var(--line-2); border-radius: var(--radius-sm); padding: 11px 13px; width: 100%; transition: border-color .2s;
}
input:focus, textarea:focus, select:focus { outline: none; border-color: var(--accent); }
textarea { resize: vertical; min-height: 110px; }
select option { background: var(--bg); }
.btn { justify-self: start; margin-top: 4px; }
.err { margin: 0; font-size: 13px; color: var(--risk-high); }
.hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.file { padding: 9px 12px; font-size: 13px; color: var(--ink-2); }
.file::file-selector-button { font: inherit; font-size: 12.5px; color: var(--ink); background: var(--bg-3); border: 1px solid var(--line-2); border-radius: 999px; padding: 5px 12px; margin-right: 12px; cursor: pointer; }
label small { font-size: 12px; color: var(--ink-3); }
label small.bad { color: var(--risk-high); }
.done { display: grid; gap: 6px; padding: 20px; border: 1px solid var(--accent); border-radius: var(--radius); background: var(--accent-dim); }
.done p { margin: 0; color: var(--ink-2); font-size: 14px; }
@media (max-width: 900px) {
  .careers { grid-template-columns: 1fr; gap: 48px; }
  .job-head { grid-template-columns: 1fr 20px; }
  .jm { display: none; }
}
</style>
