import { nextTick, onBeforeUnmount, onMounted } from 'vue'

/** Fade-and-rise reveal for `[data-reveal]` elements as they enter the viewport. */
export function useReveal() {
  let io: IntersectionObserver | null = null
  const scan = () => {
    io?.disconnect()
    io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io?.unobserve(e.target)
          }
        }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    const vh = window.innerHeight
    document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)').forEach((el, i) => {
      el.classList.add('reveal')
      if (el.getBoundingClientRect().top < vh) {
        // Already on screen: reveal now with a short stagger.
        el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')))
      } else {
        io!.observe(el)
      }
    })
  }
  onMounted(() => nextTick(scan))
  onBeforeUnmount(() => io?.disconnect())
  return { rescan: () => nextTick(scan) }
}
