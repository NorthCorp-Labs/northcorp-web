<script setup lang="ts">
import { RouterLink } from 'vue-router'
import NcLogo from './NcLogo.vue'
import { company } from '../content/site'
import { footer } from '../content/copy'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="foot">
    <div class="wrap wide">
      <div class="top">
        <div class="brand">
          <NcLogo />
          <p>{{ company.tagline }}</p>
          <a class="mail" :href="`mailto:${company.email}`">{{ company.email }}</a>
        </div>
        <div v-for="c in footer.columns" :key="c.heading" class="col">
          <h4>{{ c.heading }}</h4>
          <RouterLink v-for="l in c.links" :key="l.to" :to="l.to">{{ l.label }}</RouterLink>
        </div>
      </div>
      <div class="bottom">
        <span>© {{ year }} {{ company.legal }}</span>
        <span>{{ company.hq }}</span>
        <span>{{ company.domain }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot { border-top: 1px solid var(--line); padding: 64px 0 28px; position: relative; z-index: 3; }
.top { display: grid; grid-template-columns: 1fr auto; gap: 40px; }
.col { min-width: 160px; }
.brand p { color: var(--ink-3); font-size: 13px; margin: 16px 0 6px; }
.mail { font-size: 13px; color: var(--ink-2); text-decoration: none; }
.mail:hover { color: var(--accent); }
.col { display: grid; align-content: start; gap: 10px; }
.col h4 { margin: 0 0 4px; font-family: var(--mono); font-size: 11px; font-weight: 400; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
.col a { font-size: 13px; color: var(--ink-2); text-decoration: none; }
.col a:hover { color: var(--ink); }
.bottom { margin-top: 56px; padding-top: 20px; border-top: 1px solid var(--line); display: flex; gap: 24px; font-family: var(--mono); font-size: 11px; color: var(--ink-3); }
.bottom span:first-child { margin-right: auto; }
@media (max-width: 760px) {
  .top { grid-template-columns: 1fr; }
  .bottom { flex-wrap: wrap; gap: 8px 16px; }
}
</style>
