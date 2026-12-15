<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { company, regions } from '../content/site'
import { products } from '../content/products'

const route = useRoute()

const topics = ['A new AI product or system', 'Offshore engineering team', ...products.filter((p) => p.kind !== 'Client solution').map((p) => p.name), 'Something else']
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
  <div class="wrap">
    <AppNav current="contact" />

    <header class="page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Contact</span></div>
      <h1 class="page-title">Let's build <em>the next layer</em><span class="accent">.</span></h1>
      <p class="lede">
        Tell us what you're working on. Every serious enquiry gets a reply within two business days,
        and we'll schedule the first call in your time zone.
      </p>
      <a class="big-mail" :href="`mailto:${company.email}`"><span class="mono">Email us directly</span>{{ company.email }} <span class="arr">→</span></a>
    </header>

    <section class="sec contact">
      <form class="form" @submit.prevent>
        <div class="field-row">
          <label><span>Your name</span><input v-model="name" autocomplete="name" required /></label>
          <label><span>Company</span><input v-model="org" autocomplete="organization" /></label>
        </div>
        <label><span>Work email</span><input v-model="email" type="email" autocomplete="email" required /></label>
        <label>
          <span>What's this about?</span>
          <select v-model="topic"><option v-for="t in topics" :key="t">{{ t }}</option></select>
        </label>
        <label>
          <span>Project details</span>
          <textarea v-model="message" rows="6" placeholder="Goals, timeline, data you're working with…" required />
        </label>
        <a class="btn btn-primary" :class="{ disabled: !valid }" :href="valid ? mailto : undefined" :aria-disabled="!valid">
          Send enquiry <span class="arr">→</span>
        </a>
        <p class="hint">Opens your email app with the message ready to send to {{ company.email }}.</p>
      </form>

      <aside class="side">
        <div class="kv">
          <div class="row"><span>Email</span><b><a :href="`mailto:${company.email}`">{{ company.email }}</a></b></div>
          <div class="row"><span>Headquarters</span><b>{{ company.hq }}</b></div>
          <div class="row"><span>Response time</span><b>Within 2 business days</b></div>
          <div class="row"><span>Delivery</span><b>{{ regions.slice(1).map((r) => r.name).join(' · ') }}</b></div>
        </div>
        <div class="note">
          <span class="mono">What happens next</span>
          <ol>
            <li>We reply with a few questions and times for a call.</li>
            <li>A 30-minute call to understand the problem.</li>
            <li>A written technical brief with scope and a fixed first milestone.</li>
          </ol>
        </div>
      </aside>
    </section>

    <SiteFooter />
  </div>
</template>

<style scoped>
.big-mail {
  display: inline-flex; align-items: baseline; gap: 14px; flex-wrap: wrap; margin-top: 28px;
  font-family: 'Geist', sans-serif; font-size: 22px; letter-spacing: -0.015em; color: var(--accent); text-decoration: none;
}
.big-mail .arr { font-family: 'JetBrains Mono', monospace; font-size: 14px; transition: transform .2s; }
.big-mail:hover .arr { transform: translateX(4px); }
.contact { display: grid; grid-template-columns: 1.3fr 1fr; gap: 64px; padding-top: 56px; }
.form { display: grid; gap: 22px; }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
label { display: grid; gap: 10px; }
label span { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--ink-3); }
input, select, textarea {
  font: inherit; font-size: 15px; color: var(--ink); background: var(--panel);
  border: 1px solid var(--line-2); border-radius: var(--radius); padding: 11px 14px; width: 100%;
  transition: border-color .2s;
}
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--accent); }
textarea { resize: vertical; min-height: 140px; }
select option { background: var(--bg); }
.btn { justify-self: start; margin-top: 8px; }
.btn.disabled { opacity: .45; pointer-events: none; }
.hint { margin: 0; font-size: 13px; color: var(--ink-3); }
.side { display: grid; gap: 48px; align-content: start; }
.side a { color: var(--accent); text-decoration: none; }
.note { border: 1px solid var(--line-2); padding: 24px; background: var(--panel); }
.note ol { margin: 20px 0 0; padding-left: 20px; display: grid; gap: 10px; color: var(--ink-2); font-size: 14px; line-height: 1.55; }
@media (max-width: 900px) {
  .contact { grid-template-columns: 1fr; gap: 56px; padding-top: 48px; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
