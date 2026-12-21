<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import NcLogo from './NcLogo.vue'

const links = [
  { to: '/products', label: 'Products' },
  { to: '/achievements', label: 'Results' },
  { to: '/company', label: 'Company' },
]
const route = useRoute()
const scrolled = ref(false)
const open = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 8)
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => (open.value = false))
const isActive = (to: string) => route.path === to || route.path.startsWith(to + '/')
</script>

<template>
  <header class="nav" :class="{ solid: scrolled || open }">
    <div class="wrap wide bar">
      <RouterLink to="/" class="home" aria-label="NorthCorp Labs home"><NcLogo /></RouterLink>
      <nav class="links" aria-label="Primary">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to" :class="{ on: isActive(l.to) }">{{ l.label }}</RouterLink>
      </nav>
      <div class="right">
        <RouterLink to="/contact" class="cta">Contact</RouterLink>
        <button class="burger" :class="{ x: open }" :aria-expanded="open" aria-label="Menu" @click="open = !open"><i /><i /></button>
      </div>
    </div>
    <nav v-if="open" class="sheet wrap wide" aria-label="Mobile">
      <RouterLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: fixed; inset: 0 0 auto; z-index: 100; border-bottom: 1px solid transparent;
  transition: background .3s, border-color .3s, backdrop-filter .3s;
}
.nav.solid { background: rgba(4, 5, 6, 0.72); backdrop-filter: blur(14px) saturate(140%); border-color: var(--line); }
.bar { height: var(--nav-h); display: flex; align-items: center; gap: 40px; }
.home { text-decoration: none; }
.links { display: flex; gap: 28px; }
.links a { font-size: 13.5px; color: var(--ink-2); text-decoration: none; transition: color .2s; }
.links a:hover, .links a.on { color: var(--ink); }
.right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
.cta {
  font-size: 13px; font-weight: 500; text-decoration: none; color: var(--ink);
  height: 32px; padding: 0 14px; display: inline-flex; align-items: center;
  border: 1px solid var(--line-2); border-radius: 999px; transition: border-color .2s, background .2s;
}
.cta:hover { border-color: var(--accent); }
.burger { display: none; width: 32px; height: 32px; background: none; border: 0; cursor: pointer; position: relative; }
.burger i { position: absolute; left: 8px; right: 8px; height: 1px; background: var(--ink); transition: transform .3s var(--ease); }
.burger i:first-child { top: 12px; } .burger i:last-child { top: 19px; }
.burger.x i:first-child { transform: translateY(3.5px) rotate(45deg); }
.burger.x i:last-child { transform: translateY(-3.5px) rotate(-45deg); }
.sheet { display: grid; padding-bottom: 20px; }
.sheet a { padding: 14px 0; border-top: 1px solid var(--line); color: var(--ink); text-decoration: none; font-size: 15px; }
@media (max-width: 760px) {
  .links, .cta { display: none; }
  .burger { display: block; }
}
</style>
