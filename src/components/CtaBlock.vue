<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { company } from '../content/site'

withDefaults(defineProps<{ title?: string; sub?: string }>(), {
  title: 'Build with NorthCorp.',
  sub: 'Tell us the workload. We reply within two business days.',
})
</script>

<template>
  <section class="cta-block sec">
    <div class="wrap wide inner" data-reveal>
      <h2 class="h2">{{ title }}</h2>
      <p class="lede">{{ sub }}</p>
      <div class="acts">
        <RouterLink class="btn btn-primary" to="/contact">Start a conversation <span class="arr">→</span></RouterLink>
        <a class="btn btn-ghost" :href="`mailto:${company.email}`">{{ company.email }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-block { border-top: 1px solid var(--line); position: relative; overflow: hidden; }
.cta-block::before {
  content: ''; position: absolute; left: 50%; bottom: -320px; width: 900px; height: 500px; translate: -50% 0;
  background: radial-gradient(closest-side, rgba(63, 224, 140, 0.10), transparent); pointer-events: none;
}
.inner { display: grid; justify-items: center; text-align: center; gap: 16px; }
.acts { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 12px; }
</style>
