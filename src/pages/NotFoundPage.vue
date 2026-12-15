<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
</script>

<template>
  <div class="wrap">
    <AppNav />
    <header class="page-head nf">
      <div class="crumbs"><span>Error 404</span></div>
      <h1 class="page-title">This page <em>doesn't exist</em><span class="accent">.</span></h1>
      <p class="lede">The link may be out of date. Here are some places to start instead.</p>
      <div class="actions">
        <RouterLink class="btn btn-primary" to="/">Home <span class="arr">→</span></RouterLink>
        <RouterLink class="btn btn-ghost" to="/products">Products & work</RouterLink>
      </div>
    </header>
    <SiteFooter />
  </div>
</template>

<style scoped>
.nf { padding-bottom: 120px; }
.actions { display: flex; gap: 12px; margin-top: 40px; flex-wrap: wrap; }
</style>
