<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import { notFoundPage as copy } from '../content/copy'
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head nf">
      <div class="crumbs"><span>{{ copy.crumb }}</span></div>
      <h1 class="display">{{ copy.title }}</h1>
      <p class="lede">{{ copy.lede }}</p>
      <div class="acts">
        <RouterLink class="btn btn-primary" :to="copy.primary.to">{{ copy.primary.label }} <span class="arr">→</span></RouterLink>
        <RouterLink class="btn btn-ghost" :to="copy.secondary.to">{{ copy.secondary.label }}</RouterLink>
      </div>
    </header>
    <SiteFooter />
  </main>
</template>

<style scoped>
.nf { padding-bottom: 160px; }
.acts { display: flex; gap: 10px; margin-top: 32px; flex-wrap: wrap; }
</style>
