<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'

const props = defineProps<{
  variant?: 'landing' | 'subpage'
  current?: 'capabilities' | 'approach' | 'work' | 'about' | 'contact'
  ctaLabel?: string
}>()

function sectionTarget(hash: string) {
  return props.variant === 'subpage'
    ? { path: '/', hash: `#${hash}` }
    : { hash: `#${hash}` }
}
</script>

<template>
  <nav class="app-nav">
    <RouterLink class="brand" to="/">
      <div class="mark"><img src="/assets/northcorp-mark.png" alt="" /></div>
      <div class="name">NorthCorp<span> Labs</span></div>
    </RouterLink>
    <div class="nav-right">
      <div class="nav-links">
        <RouterLink :to="sectionTarget('capabilities')" :class="{ current: current === 'capabilities' }">Capabilities</RouterLink>
        <RouterLink :to="sectionTarget('approach')" :class="{ current: current === 'approach' }">Approach</RouterLink>
        <RouterLink :to="sectionTarget('work')" :class="{ current: current === 'work' }">Work</RouterLink>
        <RouterLink :to="sectionTarget('about')" :class="{ current: current === 'about' }">About</RouterLink>
        <RouterLink :to="sectionTarget('contact')" :class="{ current: current === 'contact' }">Contact</RouterLink>
      </div>
      <ThemeToggle />
      <RouterLink class="nav-cta" :to="sectionTarget('contact')">
        {{ ctaLabel || 'Start a project' }} <span class="arr">→</span>
      </RouterLink>
    </div>
  </nav>
</template>
