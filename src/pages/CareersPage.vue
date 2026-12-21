<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import { crumbsRoot, careersPage as copy } from '../content/copy'

const dept = ref(copy.departments[0].name)
const areas = computed(() => copy.departments.find((d) => d.name === dept.value)?.areas ?? [])
const area = ref(areas.value[0] ?? '')
watch(dept, () => (area.value = areas.value[0] ?? ''))

const name = ref('')
const email = ref('')
const link = ref('')
const note = ref('')

const valid = computed(() => name.value.trim() && email.value.includes('@') && (link.value.trim() || note.value.trim().length > 10))

/** No form backend: compose the application in the applicant's mail client. */
const mailto = computed(() => {
  const f = copy.fields
  const subject = copy.subject(dept.value, area.value, name.value)
  const body = [
    `${f.name}: ${name.value}`,
    `${f.email}: ${email.value}`,
    `${f.department}: ${dept.value}`,
    area.value ? `${f.area}: ${area.value}` : '',
    link.value ? `${f.link}: ${link.value}` : '',
    '',
    note.value,
  ].filter((l, i, a) => l !== '' || i === a.length - 2).join('\n')
  return `mailto:${copy.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span><span>{{ copy.crumb }}</span></div>
      <h1 class="display">{{ copy.title }}</h1>
      <p class="lede">{{ copy.lede }}</p>
    </header>

    <section class="wrap wide careers">
      <form class="form" @submit.prevent>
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

        <div class="field-row">
          <label><span>{{ copy.fields.name }}</span><input v-model="name" autocomplete="name" required /></label>
          <label><span>{{ copy.fields.email }}</span><input v-model="email" type="email" autocomplete="email" required /></label>
        </div>
        <label><span>{{ copy.fields.link }}</span><input v-model="link" type="url" :placeholder="copy.placeholders.link" /></label>
        <label><span>{{ copy.fields.note }}</span><textarea v-model="note" rows="4" :placeholder="copy.placeholders.note" /></label>

        <a class="btn btn-primary" :class="{ disabled: !valid }" :href="valid ? mailto : undefined" :aria-disabled="!valid">
          {{ copy.submit }} <span class="arr">→</span>
        </a>
        <p class="hint">{{ copy.hint(copy.email) }}</p>
      </form>

      <aside class="kv side">
        <div v-for="r in copy.side" :key="r.label" class="row"><span>{{ r.label }}</span><b>{{ r.text }}</b></div>
      </aside>
    </section>

    <SiteFooter />
  </main>
</template>

<style scoped>
.careers { display: grid; grid-template-columns: 1.4fr 1fr; gap: 80px; padding-bottom: 140px; align-items: start; }
.form { display: grid; gap: 20px; }
.group { display: grid; gap: 10px; }
.lbl, label span { font-family: var(--mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
.seg { display: flex; flex-wrap: wrap; gap: 6px; }
.seg button {
  font-family: var(--font); font-size: 13.5px; color: var(--ink-2); background: var(--bg-2); cursor: pointer;
  border: 1px solid var(--line-2); border-radius: 999px; height: 36px; padding: 0 16px; transition: color .2s, border-color .2s, background .2s;
}
.seg.small button { font-size: 12.5px; height: 32px; padding: 0 13px; }
.seg button:hover { color: var(--ink); }
.seg button.on { color: var(--ink); border-color: var(--accent); background: var(--accent-dim); }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
label { display: grid; gap: 8px; }
input, textarea {
  font: inherit; font-size: 14.5px; color: var(--ink); background: var(--bg-2);
  border: 1px solid var(--line-2); border-radius: var(--radius-sm); padding: 11px 13px; width: 100%; transition: border-color .2s;
}
input:focus, textarea:focus { outline: none; border-color: var(--accent); }
textarea { resize: vertical; min-height: 110px; }
.btn { justify-self: start; margin-top: 4px; }
.hint { margin: 0; font-size: 12.5px; color: var(--ink-3); }
@media (max-width: 900px) {
  .careers { grid-template-columns: 1fr; gap: 48px; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
