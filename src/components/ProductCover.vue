<script setup lang="ts">
import type { Product } from '../content/products'

defineProps<{ product: Product; eager?: boolean }>()
</script>

<template>
  <div class="cover nc-cover">
    <img
      :src="product.cover.src"
      :alt="product.cover.alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
  </div>
</template>

<style scoped>
.cover { position: relative; overflow: hidden; background: var(--mark-bg); width: 100%; height: 100%; }
img { width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block; transition: transform .6s ease; }
</style>
