<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductCover from './ProductCover.vue'
import { stageClass } from '../composables/stage'
import type { Product } from '../content/products'

defineProps<{ product: Product }>()
</script>

<template>
  <RouterLink :to="`/products/${product.slug}`" class="card">
    <div class="media"><ProductCover :product="product" /></div>
    <div class="meta">
      <span class="mono">{{ product.code }} · {{ product.domain }}</span>
      <span class="stage" :class="stageClass(product.status.stage)">{{ product.status.stage }}</span>
    </div>
    <h3 class="h3">{{ product.name }}</h3>
    <p>{{ product.tagline }}</p>
  </RouterLink>
</template>

<style scoped>
.card { display: grid; gap: 12px; text-decoration: none; color: inherit; }
.media { aspect-ratio: 16 / 10; border-radius: var(--radius); overflow: hidden; border: 1px solid var(--line); transition: border-color .3s; }
.media :deep(img) { filter: saturate(.85) brightness(.9); transition: transform .8s var(--ease), filter .4s; }
.card:hover .media { border-color: var(--line-2); }
.card:hover .media :deep(img) { transform: scale(1.025); filter: none; }
.meta { display: flex; justify-content: space-between; gap: 12px; margin-top: 6px; }
.meta .mono { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
p { margin: -4px 0 0; font-size: 13.5px; color: var(--ink-2); line-height: 1.55; }
</style>
