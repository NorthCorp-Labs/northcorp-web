<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head nf">
      <div class="crumbs"><span>404</span></div>
      <h1 class="display">Page not found.</h1>
      <p class="lede">The link may be out of date.</p>
      <div class="acts">
        <RouterLink class="btn btn-primary" to="/">Home <span class="arr">→</span></RouterLink>
        <RouterLink class="btn btn-ghost" to="/products">Products</RouterLink>
      </div>
    </header>
    <SiteFooter />
  </main>
</template>

<style scoped>
.nf { padding-bottom: 160px; }
.acts { display: flex; gap: 10px; margin-top: 32px; flex-wrap: wrap; }
</style>
