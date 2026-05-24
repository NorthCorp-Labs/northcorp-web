import { ref } from 'vue'

const KEY = 'ncl-theme'
export type Theme = 'light' | 'dark'

export const theme = ref<Theme>('dark')

function _apply(next: Theme) {
  const root = document.documentElement
  root.setAttribute('data-theme', next)
  // Declare color-scheme explicitly so the browser (notably Chrome's
  // "Auto Dark Mode for Web Contents" flag) doesn't overlay its own
  // forced-dark filter when we ask for light. Without this, toggling
  // to light at runtime produces a desaturated grayscale render.
  root.style.colorScheme = next
}

export function initTheme() {
  const saved = (localStorage.getItem(KEY) as Theme | null) || 'dark'
  theme.value = saved
  _apply(saved)
}

export function setTheme(next: Theme) {
  theme.value = next
  // Suppress CSS transitions for the duration of the swap so we don't
  // animate every colour through an intermediate grey state.
  const root = document.documentElement
  root.classList.add('no-theme-transition')
  _apply(next)
  localStorage.setItem(KEY, next)
  // Re-enable after two frames so the new computed values are committed.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove('no-theme-transition')
    })
  })
}
