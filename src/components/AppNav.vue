<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'

defineProps<{
  current?: 'products' | 'achievements' | 'company' | 'contact'
}>()

const links = [
  { to: '/products', key: 'products', label: 'Products' },
  { to: '/achievements', key: 'achievements', label: 'Achievements' },
  { to: '/company', key: 'company', label: 'Company' },
  { to: '/contact', key: 'contact', label: 'Contact' },
] as const

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <nav class="app-nav">
    <RouterLink class="brand" to="/" aria-label="NorthCorp Labs home">
      <div class="mark"><img src="/assets/northcorp-mark.png" alt="" /></div>
      <div class="name">NorthCorp<span> Labs</span></div>
    </RouterLink>
    <div class="nav-right">
      <div class="nav-links">
        <RouterLink v-for="l in links" :key="l.key" :to="l.to" :class="{ current: current === l.key }">
          {{ l.label }}
        </RouterLink>
      </div>
      <ThemeToggle />
      <RouterLink class="nav-cta" to="/contact">Start a project <span class="arr">→</span></RouterLink>
      <button class="burger" :aria-expanded="open" aria-label="Menu" @click="open = !open">
        <span /><span />
      </button>
    </div>
  </nav>
  <div v-if="open" class="mobile-menu">
    <RouterLink v-for="l in links" :key="l.key" :to="l.to">{{ l.label }} <span>→</span></RouterLink>
  </div>
</template>

<style scoped>
.burger {
  display: none; width: 38px; height: 38px; padding: 0; background: transparent;
  border: 1px solid var(--line-2); border-radius: 99px; cursor: pointer;
  flex-direction: column; align-items: center; justify-content: center; gap: 5px;
}
.burger span { display: block; width: 14px; height: 1px; background: var(--ink); }
.mobile-menu { display: none; }

@media (max-width: 900px) {
  .burger { display: inline-flex; }
  .nav-cta { display: none; }
  .mobile-menu {
    display: grid; border-bottom: 1px solid var(--line);
  }
  .mobile-menu a {
    display: flex; justify-content: space-between; padding: 18px 0;
    border-bottom: 1px solid var(--line); text-decoration: none; color: var(--ink);
    font-family: 'Geist', sans-serif; font-size: 22px; letter-spacing: -0.02em;
  }
  .mobile-menu a:last-child { border-bottom: none; }
  .mobile-menu a span { color: var(--accent); font-family: 'JetBrains Mono', monospace; font-size: 14px; }
}
</style>
