<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { company } from '../content/site'

withDefaults(defineProps<{ topic?: string; title?: string; accent?: string }>(), {
  title: 'Building something',
  accent: 'that needs the next layer?',
})
</script>

<template>
  <section class="sec tight">
    <div class="cta-block">
      <h2>{{ title }} <em>{{ accent }}</em></h2>
      <div class="cta-side">
        <p>
          Engagements begin with a 30-minute call and a written technical brief. We reply to every
          serious enquiry within two business days, in your time zone.
        </p>
        <RouterLink class="btn btn-primary" :to="topic ? { path: '/contact', query: { topic } } : '/contact'">
          Start a project <span class="arr">→</span>
        </RouterLink>
        <a class="mail" :href="`mailto:${company.email}`">or email <b>{{ company.email }}</b></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-block {
  border: 1px solid var(--line-2); padding: 48px 48px;
  display: grid; grid-template-columns: 1.4fr 1fr; gap: 48px; align-items: center;
  position: relative; overflow: hidden;
  background: linear-gradient(180deg, var(--cta-grad-a), var(--cta-grad-b));
}
.cta-block::before, .cta-block::after {
  content: ''; position: absolute; width: 24px; height: 24px;
}
.cta-block::before { top: -1px; left: -1px; border-top: 1px solid var(--accent); border-left: 1px solid var(--accent); }
.cta-block::after { bottom: -1px; right: -1px; border-bottom: 1px solid var(--accent); border-right: 1px solid var(--accent); }
h2 {
  font-family: 'Geist', sans-serif; font-weight: 300;
  font-size: clamp(26px, 2.6vw, 36px); line-height: 1.15; letter-spacing: -0.025em; margin: 0;
}
h2 em { font-style: italic; color: var(--accent); }
.cta-side { display: flex; flex-direction: column; gap: 18px; align-items: flex-start; }
.mail { font-size: 14px; color: var(--ink-3); text-decoration: none; }
.mail b { color: var(--accent); font-weight: 500; }
.mail:hover b { text-decoration: underline; }
.cta-side p { color: var(--ink-2); font-size: 14px; line-height: 1.6; margin: 0; max-width: 38ch; }
@media (max-width: 900px) {
  .cta-block { grid-template-columns: 1fr; padding: 32px 24px; gap: 24px; }
}
</style>
