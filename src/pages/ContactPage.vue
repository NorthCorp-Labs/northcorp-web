<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import { company, regions } from '../content/site'
import { products } from '../content/products'

const route = useRoute()

const topics = ['A new AI system', 'Inference performance', 'Engineering team', ...products.filter((p) => p.kind !== 'Client solution').map((p) => p.name), 'Something else']
const initial = String(route.query.topic || '')

const name = ref('')
const org = ref('')
const email = ref('')
const topic = ref(topics.includes(initial) ? initial : initial ? 'Something else' : topics[0])
const message = ref(initial && !topics.includes(initial) ? `Regarding ${initial}: ` : '')

const valid = computed(() => name.value.trim() && email.value.includes('@') && message.value.trim().length > 10)

/** No form backend: compose a ready-to-send email in the visitor's mail client. */
const mailto = computed(() => {
  const subject = `[${topic.value}] Enquiry from ${org.value || name.value}`
  const body = `Name: ${name.value}\nCompany: ${org.value}\nEmail: ${email.value}\nTopic: ${topic.value}\n\n${message.value}`
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Contact</span></div>
      <h1 class="display">Contact.</h1>
      <p class="lede">Describe the workload and the constraint: latency, cost, accuracy or scale. We reply within two business days.</p>
    </header>

    <section class="wrap wide contact">
      <form class="form" @submit.prevent>
        <div class="field-row">
          <label><span>Name</span><input v-model="name" autocomplete="name" required /></label>
          <label><span>Company</span><input v-model="org" autocomplete="organization" /></label>
        </div>
        <label><span>Work email</span><input v-model="email" type="email" autocomplete="email" required /></label>
        <label>
          <span>Topic</span>
          <select v-model="topic"><option v-for="t in topics" :key="t">{{ t }}</option></select>
        </label>
        <label>
          <span>Details</span>
          <textarea v-model="message" rows="6" placeholder="Workload, timeline, current setup" required />
        </label>
        <a class="btn btn-primary" :class="{ disabled: !valid }" :href="valid ? mailto : undefined" :aria-disabled="!valid">
          Send <span class="arr">→</span>
        </a>
        <p class="hint">Opens your email app with the message addressed to {{ company.email }}.</p>
      </form>

      <aside class="kv side">
        <div class="row"><span>Email</span><b><a :href="`mailto:${company.email}`">{{ company.email }}</a></b></div>
        <div class="row"><span>Headquarters</span><b>{{ company.hq }}</b></div>
        <div class="row"><span>Delivery</span><b>{{ regions.slice(1).map((r) => r.name).join(', ') }}</b></div>
        <div class="row"><span>Response</span><b>Two business days</b></div>
      </aside>
    </section>

    <SiteFooter />
  </main>
</template>

<style scoped>
.contact { display: grid; grid-template-columns: 1.4fr 1fr; gap: 80px; padding-bottom: 140px; align-items: start; }
.form { display: grid; gap: 20px; }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
label { display: grid; gap: 8px; }
label span { font-family: var(--mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
input, select, textarea {
  font: inherit; font-size: 14.5px; color: var(--ink); background: var(--bg-2);
  border: 1px solid var(--line-2); border-radius: var(--radius-sm); padding: 11px 13px; width: 100%; transition: border-color .2s;
}
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--accent); }
textarea { resize: vertical; min-height: 140px; }
select option { background: var(--bg); }
.btn { justify-self: start; margin-top: 4px; }
.hint { margin: 0; font-size: 12.5px; color: var(--ink-3); }
.side a { color: var(--accent); text-decoration: none; }
@media (max-width: 900px) {
  .contact { grid-template-columns: 1fr; gap: 48px; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
