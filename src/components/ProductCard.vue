<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductCover from './ProductCover.vue'
import { stageClass } from '../composables/stage'
import type { Product } from '../content/products'

defineProps<{ product: Product; large?: boolean }>()
</script>

<template>
  <RouterLink :to="`/products/${product.slug}`" class="card" :class="{ large }">
    <div class="media"><ProductCover :product="product" /></div>
    <div class="body">
      <div class="top">
        <span class="mono">{{ product.code }} · {{ product.kind }}</span>
        <span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span>
      </div>
      <h3>{{ product.name }}</h3>
      <p class="tagline">{{ product.tagline }}</p>
      <p v-if="large" class="summary">{{ product.summary }}</p>
      <div class="foot">
        <span class="domain">{{ product.domain }}</span>
        <span class="read">Read case study <span class="arr">→</span></span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: flex; flex-direction: column; text-decoration: none; color: inherit;
  border: 1px solid var(--line); background: var(--panel); height: 100%;
  transition: border-color .25s, transform .25s, background .25s;
}
.card:hover { border-color: var(--line-2); background: var(--hover-tint-2); transform: translateY(-2px); }
.media { aspect-ratio: 16 / 10; border-bottom: 1px solid var(--line); overflow: hidden; }
.card:hover :deep(img) { transform: scale(1.03); }
.body { padding: 20px 20px 18px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 6px; }
.top .mono { font-size: 10px; }
h3 { font-family: 'Geist', sans-serif; font-weight: 500; font-size: 19px; letter-spacing: -0.015em; margin: 0; }
.large h3 { font-size: 22px; }
.tagline { margin: 0; color: var(--ink-2); font-size: 14px; line-height: 1.5; }
.summary { margin: 4px 0 0; color: var(--ink-3); font-size: 14px; line-height: 1.6; }
.foot {
  margin-top: auto; padding-top: 18px; display: flex; justify-content: space-between; gap: 12px;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .08em; color: var(--ink-3);
}
.read { color: var(--ink-2); white-space: nowrap; }
.read .arr { display: inline-block; transition: transform .2s; color: var(--accent); }
.card:hover .read .arr { transform: translateX(4px); }
</style>
