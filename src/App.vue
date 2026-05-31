<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import AccessKeyModal from './components/AccessKeyModal.vue'

const router = useRouter()
const loading = ref(false)
const visible = ref(false)
let hideTimer: number | undefined

const stopBefore = router.beforeEach((_to, _from, next) => {
  visible.value = true
  loading.value = true
  next()
})
const stopAfter = router.afterEach(() => {
  loading.value = false
  window.clearTimeout(hideTimer)
  hideTimer = window.setTimeout(() => {
    visible.value = false
  }, 450)
})

onMounted(() => {
  // First-paint sweep so the bar also flashes on initial load.
  visible.value = true
  loading.value = true
  requestAnimationFrame(() => {
    loading.value = false
    hideTimer = window.setTimeout(() => { visible.value = false }, 450)
  })
})

onUnmounted(() => {
  stopBefore()
  stopAfter()
  window.clearTimeout(hideTimer)
})
</script>

<template>
  <div class="grid-overlay" />
  <div class="grain" />
  <div class="route-progress" :class="{ on: visible, done: !loading }" aria-hidden="true">
    <div class="bar" />
  </div>
  <RouterView />
  <AccessKeyModal />
</template>

<style scoped>
.route-progress {
  position: fixed; top: 0; left: 0; right: 0; height: 2px;
  z-index: 9999; pointer-events: none; opacity: 0;
  transition: opacity 0.25s ease;
}
.route-progress.on { opacity: 1; }
.route-progress .bar {
  height: 100%; width: 0%;
  background: linear-gradient(90deg, transparent, var(--accent) 40%, var(--accent-2) 60%, transparent);
  box-shadow:
    0 0 6px var(--accent),
    0 0 14px var(--accent),
    0 0 24px var(--accent-2);
  transition: width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.route-progress.on .bar { width: 78%; animation: shimmer 1.1s ease-in-out infinite; }
.route-progress.on.done .bar { width: 100%; animation: none; }

@keyframes shimmer {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.35); }
}
</style>
