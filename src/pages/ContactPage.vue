<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import { company } from '../content/site'
import { crumbsRoot, contactPage as copy } from '../content/copy'
import { useFormSubmit } from '../composables/useFormSubmit'

const route = useRoute()
const topics = copy.topics
const initial = String(route.query.topic || '')

const name = ref('')
const org = ref('')
const email = ref('')
const topic = ref(topics.includes(initial) ? initial : initial ? copy.fallbackTopic : topics[0])
const message = ref(initial && !topics.includes(initial) ? copy.regarding(initial) : '')

const valid = computed(() => name.value.trim() && email.value.includes('@') && message.value.trim().length > 10)
const bot = ref('')
const { state, submit, reset } = useFormSubmit('contact')

function send() {
  if (!valid.value || state.value === 'sending') return
  void submit({ name: name.value, company: org.value, email: email.value, topic: topic.value, message: message.value, 'bot-field': bot.value })
}
function again() {
  name.value = org.value = email.value = message.value = ''
  reset()
}
const sideValue = (k?: 'email' | 'hq') => (k === 'email' ? company.email : k === 'hq' ? company.hq : '')
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">{{ crumbsRoot }}</RouterLink><span>/</span><span>{{ copy.crumb }}</span></div>
      <h1 class="display">{{ copy.title }}</h1>
      <p class="lede">{{ copy.lede }}</p>
    </header>

    <section class="wrap wide contact">
      <div v-if="state === 'sent'" class="done">
        <h2 class="h2">{{ copy.sent.title }}</h2>
        <p class="lede">{{ copy.sent.body }}</p>
        <button type="button" class="btn btn-ghost" @click="again">{{ copy.sent.again }}</button>
      </div>
      <form v-else class="form" @submit.prevent="send">
        <input v-model="bot" name="bot-field" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <div class="field-row">
          <label><span>{{ copy.fields.name }}</span><input v-model="name" autocomplete="name" required /></label>
          <label><span>{{ copy.fields.org }}</span><input v-model="org" autocomplete="organization" /></label>
        </div>
        <label><span>{{ copy.fields.email }}</span><input v-model="email" type="email" autocomplete="email" required /></label>
        <label>
          <span>{{ copy.fields.topic }}</span>
          <select v-model="topic"><option v-for="t in topics" :key="t">{{ t }}</option></select>
        </label>
        <label>
          <span>{{ copy.fields.details }}</span>
          <textarea v-model="message" rows="6" :placeholder="copy.placeholder" required />
        </label>
        <button type="submit" class="btn btn-primary" :class="{ disabled: !valid || state === 'sending' }" :disabled="!valid || state === 'sending'">
          {{ state === 'sending' ? copy.sending : copy.submit }} <span class="arr">→</span>
        </button>
        <p v-if="state === 'error'" class="err">{{ copy.error(company.email) }}</p>
      </form>

      <aside class="kv side">
        <div v-for="r in copy.side" :key="r.label" class="row">
          <span>{{ r.label }}</span>
          <b v-if="r.value === 'email'"><a :href="`mailto:${company.email}`">{{ company.email }}</a></b>
          <b v-else>{{ r.text ?? sideValue(r.value) }}</b>
        </div>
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
.err { margin: 0; font-size: 13px; color: var(--risk-high); }
.hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.done { display: grid; gap: 16px; justify-items: start; padding: 32px 0; border-top: 1px solid var(--line); }
.side a { color: var(--accent); text-decoration: none; }
@media (max-width: 900px) {
  .contact { grid-template-columns: 1fr; gap: 48px; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
