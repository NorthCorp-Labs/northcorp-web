<script setup lang="ts">
/**
 * Hero "operations" visual: a rotating dot globe with live links from Islamabad
 * to delivery regions. Under the cursor: a faint feature-map lens and a trail of bits.
 * Pure canvas, no dependencies. Pauses offscreen and honours reduced motion.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { LAND_B64, LAND_H, LAND_W } from '../lib/landmask'

const props = defineProps<{ host?: HTMLElement | null }>()

const globeEl = ref<HTMLCanvasElement | null>(null)
const trailEl = ref<HTMLCanvasElement | null>(null)

type V3 = [number, number, number]
const RAD = Math.PI / 180
const toV = (lat: number, lon: number): V3 => {
  const p = lat * RAD, l = lon * RAD
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]
}

const NODES = [
  { id: 'ISB', name: 'Islamabad', lat: 33.69, lon: 73.05, hq: true },
  { id: 'NYC', name: 'New York', lat: 40.71, lon: -74.0 },
  { id: 'SFO', name: 'San Francisco', lat: 37.77, lon: -122.42 },
  { id: 'TYO', name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { id: 'KUL', name: 'Kuala Lumpur', lat: 3.14, lon: 101.69 },
]
const nodeV = NODES.map((n) => toV(n.lat, n.lon))

/** Great-circle path between two unit vectors, lifted off the surface. */
function arcPoints(a: V3, b: V3, steps = 64): V3[] {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const om = Math.acos(dot), so = Math.sin(om)
  const lift = 0.08 + om * 0.12
  const out: V3[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const k1 = Math.sin((1 - t) * om) / so, k2 = Math.sin(t * om) / so
    const h = 1 + lift * Math.sin(Math.PI * t)
    out.push([(a[0] * k1 + b[0] * k2) * h, (a[1] * k1 + b[1] * k2) * h, (a[2] * k1 + b[2] * k2) * h])
  }
  return out
}
const ARCS = NODES.slice(1).map((_, i) => arcPoints(nodeV[0], nodeV[i + 1]))
// Two extra links between delivery regions, so traffic isn't only hub-and-spoke.
ARCS.push(arcPoints(nodeV[3], nodeV[4]), arcPoints(nodeV[1], nodeV[2]))

/** Land dots: a Fibonacci sphere filtered by the 1° land mask. */
function landDots(): V3[] {
  const bin = atob(LAND_B64)
  const isLand = (lat: number, lon: number) => {
    const y = Math.min(LAND_H - 1, Math.max(0, Math.floor(90 - lat)))
    const x = Math.min(LAND_W - 1, Math.max(0, Math.floor(lon + 180)))
    const i = y * LAND_W + x
    return (bin.charCodeAt(i >> 3) >> (i & 7)) & 1
  }
  const N = 16000, pts: V3[] = [], g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2
    const r = Math.sqrt(1 - y * y), th = g * i
    const v: V3 = [r * Math.sin(th), y, r * Math.cos(th)]
    const lat = Math.asin(y) / RAD, lon = Math.atan2(v[0], v[2]) / RAD
    if (lat > -60 && isLand(lat, lon)) pts.push(v)
  }
  return pts
}

const GLYPHS = ['0', '1', '0', '1', '01', '10', '011', '101', '1011', '0110', '0010', '1101']

let raf = 0
let running = false
let io: IntersectionObserver | null = null
const cleanup: (() => void)[] = []

onMounted(() => {
  const gc = globeEl.value!, tc = trailEl.value!
  const g = gc.getContext('2d')!, t = tc.getContext('2d')!
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const dots = landDots()
  const css = getComputedStyle(document.documentElement)
  const accent = css.getPropertyValue('--accent').trim() || '#3fe08c'
  const MONO = css.getPropertyValue('--mono').trim() || 'monospace'

  let last = performance.now()
  const t0 = last
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = gc.offsetWidth; H = gc.offsetHeight
    for (const c of [gc, tc]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr) }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); t.setTransform(dpr, 0, 0, dpr, 0, 0)
    const wide = W > 900
    R = wide ? Math.min(H * 0.42, W * 0.31) : Math.min(W * 0.62, H * 0.42)
    cx = wide ? W * 0.7 : W * 0.5
    cy = wide ? H * 0.56 : H * 0.62
    if (!running) draw(performance.now())
  }

  // Rotation: start with Islamabad facing slightly left of centre, spin east→west slowly.
  const tilt = -0.32
  const ct = Math.cos(tilt), st = Math.sin(tilt)
  let spin = -62 * RAD
  const project = (v: V3, cr: number, sr: number) => {
    // rotate around Y (spin), then around X (tilt)
    const x1 = v[0] * cr + v[2] * sr, z1 = -v[0] * sr + v[2] * cr
    const y2 = v[1] * ct - z1 * st, z2 = v[1] * st + z1 * ct
    return [cx + x1 * R, cy - y2 * R, z2] as const
  }

  function draw(now: number) {
    const dt = Math.min(64, now - last); last = now
    if (!reduce) spin += dt * 0.000055
    const cr = Math.cos(spin), sr = Math.sin(spin)
    g.clearRect(0, 0, W, H)
    g.globalAlpha = reduce ? 1 : Math.max(0, Math.min(1, (performance.now() - t0) / 1600))

    // body + rim
    const body = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R)
    body.addColorStop(0, 'rgba(255,255,255,0.035)'); body.addColorStop(1, 'rgba(255,255,255,0.008)')
    g.fillStyle = body; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill()
    const halo = g.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.25)
    halo.addColorStop(0, 'rgba(63,224,140,0.10)'); halo.addColorStop(1, 'rgba(63,224,140,0)')
    g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, R * 1.25, 0, Math.PI * 2); g.fill()
    g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 1
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke()

    // land dots
    const s = Math.max(1, R / 260)
    for (const v of dots) {
      const [x, y, z] = project(v, cr, sr)
      if (z <= 0) continue
      g.fillStyle = `rgba(214,222,230,${0.12 + z * 0.62})`
      g.fillRect(x - s * 0.75, y - s * 0.75, s * 1.5, s * 1.5)
    }

    // arcs + packets
    const time = Math.max(0, performance.now() - t0) / 1000
    ARCS.forEach((pts, ai) => {
      g.lineWidth = 1
      for (let i = 1; i < pts.length; i++) {
        const a = project(pts[i - 1], cr, sr), b = project(pts[i], cr, sr)
        if (a[2] < -0.05 || b[2] < -0.05) continue
        g.strokeStyle = `rgba(63,224,140,${0.18 + Math.max(0, b[2]) * 0.45})`
        g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke()
      }
      for (let k = 0; k < 2; k++) {
        const f = (time * 0.22 + ai * 0.37 + k * 0.5) % 1
        const idx = Math.floor(f * (pts.length - 1))
        const p = project(pts[idx], cr, sr)
        if (p[2] < 0) continue
        g.fillStyle = accent
        g.shadowColor = accent; g.shadowBlur = 8
        g.beginPath(); g.arc(p[0], p[1], 1.8, 0, Math.PI * 2); g.fill()
        g.shadowBlur = 0
      }
    })

    // nodes + labels
    g.font = `500 10px ${MONO}`
    NODES.forEach((n, i) => {
      const [x, y, z] = project(nodeV[i], cr, sr)
      if (z <= 0.05) return
      const pulse = (time * 0.8 + i * 0.3) % 1
      g.strokeStyle = `rgba(63,224,140,${(1 - pulse) * 0.6 * z})`
      g.beginPath(); g.arc(x, y, 3 + pulse * (n.hq ? 16 : 10), 0, Math.PI * 2); g.stroke()
      g.fillStyle = n.hq ? accent : '#eceef1'
      g.fillRect(x - 2.5, y - 2.5, 5, 5)
      g.fillStyle = `rgba(236,238,241,${0.35 + z * 0.5})`
      g.fillText(n.id, x + 9, y - 6)
    })
  }

  // ───── cursor: feature-map lens + bit trail ─────
  type P = { x: number; y: number; vy: number; life: number; txt: string }
  const parts: P[] = []
  let lx = -1, ly = -1
  let px = -1, py = -1 // pointer target
  let mx = -1, my = -1 // eased lens centre
  let inside = false, lens = 0
  const CELL = 12, OUTER = 120, PAD = 26
  // The parent's ref isn't set yet when this mounts, so find the hero section directly.
  const host = props.host || gc.closest('section') || document.body
  const hash = (a: number, b: number) => {
    const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
    return h - Math.floor(h)
  }
  const onMove = (e: PointerEvent) => {
    const r = tc.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    px = x; py = y; inside = true
    if (mx < 0) { mx = x; my = y }
    if (lx < 0) { lx = x; ly = y }
    const d = Math.hypot(x - lx, y - ly)
    const n = Math.min(3, Math.floor(d / 18))
    for (let i = 1; i <= n; i++) {
      parts.push({
        x: lx + ((x - lx) * i) / n + (Math.random() - 0.5) * 6,
        y: ly + ((y - ly) * i) / n + (Math.random() - 0.5) * 6,
        vy: 0.12 + Math.random() * 0.2,
        life: 1, txt: GLYPHS[(Math.random() * GLYPHS.length) | 0],
      })
    }
    if (n) { lx = x; ly = y }
    if (parts.length > 90) parts.splice(0, parts.length - 90)
    if (!running) start()
  }
  const onLeave = () => { lx = ly = -1; inside = false }
  const smooth = (e0: number, e1: number, v: number) => {
    const k = Math.min(1, Math.max(0, (v - e0) / (e1 - e0)))
    return k * k * (3 - 2 * k)
  }
  function drawTrail(dt: number) {
    t.clearRect(0, 0, W, H)

    // feature-map lens: a grid fixed to the page, revealed around the cursor with a clear centre
    lens += ((inside ? 1 : 0) - lens) * Math.min(1, dt / 220)
    if (px >= 0) { mx += (px - mx) * Math.min(1, dt / 90); my += (py - my) * Math.min(1, dt / 90) }
    if (lens > 0.01 && mx >= 0) {
      const time = performance.now() / 1000
      const c0 = Math.floor((mx - OUTER) / CELL), c1 = Math.ceil((mx + OUTER) / CELL)
      const r0 = Math.floor((my - OUTER) / CELL), r1 = Math.ceil((my + OUTER) / CELL)
      for (let cy = r0; cy <= r1; cy++) for (let cx = c0; cx <= c1; cx++) {
        const x = cx * CELL + CELL / 2, y = cy * CELL + CELL / 2
        const d = Math.hypot(x - mx, y - my)
        if (d > OUTER || d < PAD) continue
        const fall = smooth(PAD, PAD + 18, d) * (1 - smooth(OUTER * 0.55, OUTER, d))
        const base = hash(cx, cy)
        const act = Math.max(0, base * 0.75 + 0.25 * Math.sin(time * 1.4 + base * 12))
        const a = act * fall * lens
        if (a < 0.02) continue
        const sz = CELL - 4
        t.fillStyle = base > 0.93 ? `rgba(63,224,140,${a * 0.55})` : `rgba(236,238,241,${a * 0.16})`
        t.fillRect(x - sz / 2, y - sz / 2, sz, sz)
      }
    }

    // bit trail
    t.font = `400 10px ${MONO}`
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]
      p.life -= dt / 1300; p.y += p.vy * dt * 0.06
      if (p.life <= 0) { parts.splice(i, 1); continue }
      t.fillStyle = `rgba(236,238,241,${p.life * 0.45})`
      t.fillText(p.txt, p.x, p.y)
    }
  }

  let visible = true
  function frame(now: number) {
    const dt = Math.max(0, Math.min(64, now - last))
    draw(now)
    drawTrail(dt)
    if (visible && !reduce) raf = requestAnimationFrame(frame)
    else running = false
  }
  function start() {
    if (running || reduce) return
    running = true; last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  resize()
  const ro = new ResizeObserver(resize); ro.observe(gc)
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() })
  io.observe(gc)
  if (finePointer && !reduce) {
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    cleanup.push(() => { host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave) })
  }
  const onVis = () => { if (document.hidden) visible = false; else { visible = true; start() } }
  document.addEventListener('visibilitychange', onVis)
  cleanup.push(() => document.removeEventListener('visibilitychange', onVis), () => ro.disconnect())
  start()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
  cleanup.forEach((f) => f())
})
</script>

<template>
  <div class="hero-canvas" aria-hidden="true">
    <canvas ref="globeEl" class="globe" />
    <canvas ref="trailEl" class="trail" />
  </div>
</template>

<style scoped>
.hero-canvas { position: absolute; inset: 0; pointer-events: none; }
canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.trail { z-index: 2; } /* above the hero's gradient overlay, below the text */
</style>
