<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'

defineProps<{
  variant?: 'landing' | 'subpage'
  current?: 'capabilities' | 'approach' | 'work' | 'about' | 'contact'
  ctaLabel?: string
}>()
</script>

<template>
  <nav class="app-nav">
    <RouterLink class="brand" to="/">
      <div class="mark"><img src="/assets/northcorp-mark.png" alt="" /></div>
      <div class="name">NorthCorp<span> Labs</span></div>
    </RouterLink>
    <div class="nav-right">
      <div class="nav-links">
        <a :href="variant === 'subpage' ? '/#capabilities' : '#capabilities'" :class="{ current: current === 'capabilities' }">Capabilities</a>
        <a :href="variant === 'subpage' ? '/#approach' : '#approach'" :class="{ current: current === 'approach' }">Approach</a>
        <a :href="variant === 'subpage' ? '/#work' : '#work'" :class="{ current: current === 'work' }">Work</a>
        <a :href="variant === 'subpage' ? '/#about' : '#about'" :class="{ current: current === 'about' }">About</a>
        <a :href="variant === 'subpage' ? '/#contact' : '#contact'" :class="{ current: current === 'contact' }">Contact</a>
      </div>
      <ThemeToggle />
      <a class="nav-cta" :href="variant === 'subpage' ? '/#contact' : '#contact'">
        {{ ctaLabel || 'Start a project' }} <span class="arr">→</span>
      </a>
    </div>
  </nav>
</template>
