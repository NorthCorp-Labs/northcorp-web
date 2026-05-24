<script setup lang="ts">
import { theme, setTheme } from '../composables/useTheme'
</script>

<template>
  <div class="theme-toggle" role="group" aria-label="Theme">
    <button
      :class="{ on: theme === 'light' }"
      aria-label="Light mode"
      title="Light"
      @click="setTheme('light')"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
    <button
      :class="{ on: theme === 'dark' }"
      aria-label="Dark mode"
      title="Dark"
      @click="setTheme('dark')"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5z" />
      </svg>
    </button>
  </div>
</template>
