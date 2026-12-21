<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import AppNav from './components/AppNav.vue'
import AccessKeyModal from './components/AccessKeyModal.vue'

const router = useRouter()
const busy = ref(false)
let t: number | undefined
const stopBefore = router.beforeEach(() => { window.clearTimeout(t); t = window.setTimeout(() => (busy.value = true), 120) })
const stopAfter = router.afterEach(() => { window.clearTimeout(t); busy.value = false })
onUnmounted(() => { stopBefore(); stopAfter(); window.clearTimeout(t) })
</script>

<template>
  <div class="route-progress" :class="{ on: busy }" aria-hidden="true" />
  <AppNav />
  <RouterView />
  <AccessKeyModal />
</template>

<style scoped>
.route-progress {
  position: fixed; top: 0; left: 0; height: 1px; width: 0; z-index: 9999; pointer-events: none;
  background: var(--accent); opacity: 0; transition: width .6s var(--ease), opacity .3s;
}
.route-progress.on { width: 70%; opacity: 1; }
</style>
