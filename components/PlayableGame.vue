<script setup lang="ts">
/** Minimal shape the playable demo needs — works for catalog games and freshly generated ones. */
interface Playable {
  id: string
  title: string
  branch: string
  seed: number
}

const props = defineProps<{ game: Playable, color: string }>()

interface Orb {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  hue: number
  alive: boolean
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
const wrapRef = ref<HTMLDivElement | null>(null)

const score = ref(0)
const time = ref(30)
const running = ref(false)
const over = ref(false)
const w = ref(600)
const h = ref(360)

let raf = 0
let orbs: Orb[] = []
let lastSpawn = 0
let tickHandle: ReturnType<typeof setInterval> | null = null
let ctx: CanvasRenderingContext2D | null = null

// Small seeded PRNG (mulberry32) so each game's demo is deterministic per seed.
function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let rand = rng(props.game.seed)

function resize() {
  if (!wrapRef.value) return
  const r = wrapRef.value.getBoundingClientRect()
  w.value = Math.max(320, Math.floor(r.width))
  h.value = Math.max(280, Math.floor(r.width * 0.6))
  if (canvasRef.value) {
    canvasRef.value.width = w.value
    canvasRef.value.height = h.value
  }
}

function spawnOrb(): Orb {
  const r = 12 + rand() * 16
  return {
    x: r + rand() * (w.value - 2 * r),
    y: -r,
    r,
    vx: (rand() - 0.5) * 1.4,
    vy: 0.6 + rand() * 1.6,
    hue: rand(),
    alive: true,
  }
}

function start() {
  rand = rng(props.game.seed)
  orbs = []
  score.value = 0
  time.value = 30
  over.value = false
  running.value = true
  lastSpawn = 0
  if (tickHandle) clearInterval(tickHandle)
  tickHandle = setInterval(() => {
    time.value--
    if (time.value <= 0) endGame()
  }, 1000)
  requestAnimationFrame(loop)
}

function endGame() {
  running.value = false
  over.value = true
  if (tickHandle) clearInterval(tickHandle)
  cancelAnimationFrame(raf)
  draw() // final frame
}

function loop(ts: number) {
  if (!running.value) return
  // Spawn cadence ~ every 600ms.
  if (ts - lastSpawn > 600) {
    orbs.push(spawnOrb())
    lastSpawn = ts
  }
  update()
  draw()
  raf = requestAnimationFrame(loop)
}

function update() {
  for (const o of orbs) {
    o.x += o.vx
    o.y += o.vy
    if (o.x < o.r || o.x > w.value - o.r) o.vx *= -1
    if (o.y > h.value + o.r) o.alive = false
  }
  orbs = orbs.filter(o => o.alive)
}

function pointer(e: PointerEvent) {
  if (!running.value || !canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  const px = e.clientX - rect.left
  const py = e.clientY - rect.top
  for (const o of orbs) {
    if (!o.alive) continue
    const dx = px - o.x
    const dy = py - o.y
    if (dx * dx + dy * dy < o.r * o.r) {
      o.alive = false
      score.value += Math.round(20 - o.r) // smaller = more points
    }
  }
}

function draw() {
  if (!ctx) return
  const c = ctx
  // Background
  c.fillStyle = '#FDFCFA'
  c.fillRect(0, 0, w.value, h.value)

  // Subtle grid
  c.strokeStyle = '#E6E1D6'
  c.lineWidth = 1
  for (let x = 0; x < w.value; x += 32) {
    c.beginPath()
    c.moveTo(x, 0)
    c.lineTo(x, h.value)
    c.stroke()
  }
  for (let y = 0; y < h.value; y += 32) {
    c.beginPath()
    c.moveTo(0, y)
    c.lineTo(w.value, y)
    c.stroke()
  }

  // Orbs
  for (const o of orbs) {
    c.beginPath()
    c.arc(o.x, o.y, o.r, 0, Math.PI * 2)
    c.fillStyle = o.alive ? props.color : '#D6D1C5'
    c.globalAlpha = 0.85
    c.fill()
    c.globalAlpha = 1
    c.lineWidth = 2
    c.strokeStyle = '#fff'
    c.stroke()
  }

  // HUD
  c.fillStyle = '#2B2A27'
  c.font = '600 14px Inter, sans-serif'
  c.fillText(`Score ${score.value}`, 16, 28)
  c.textAlign = 'right'
  c.fillText(`Time ${time.value}s`, w.value - 16, 28)
  c.textAlign = 'left'

  // Over / start overlay
  if (!running.value) {
    c.fillStyle = 'rgba(253,252,250,0.82)'
    c.fillRect(0, 0, w.value, h.value)
    c.textAlign = 'center'
    c.fillStyle = '#2B2A27'
    c.font = '800 28px Inter, sans-serif'
    c.fillText(over.value ? `Grew ${score.value} points` : 'Catch the falling seeds', w.value / 2, h.value / 2 - 10)
    c.font = '500 14px Inter, sans-serif'
    c.fillStyle = '#5C5A54'
    c.fillText(over.value ? 'Click play to grow again' : 'Click play to start', w.value / 2, h.value / 2 + 18)
    c.textAlign = 'left'
  }
}

onMounted(() => {
  ctx = canvasRef.value?.getContext('2d') ?? null
  resize()
  window.addEventListener('resize', resize)
  draw()
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  if (tickHandle) clearInterval(tickHandle)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <div
    ref="wrapRef"
    class="rounded-xl overflow-hidden bg-cream-50"
  >
    <canvas
      ref="canvasRef"
      class="w-full block cursor-crosshair touch-none"
      @pointerdown="pointer"
    />
    <div class="flex items-center justify-between px-4 py-3 bg-white border-t border-cream-200">
      <div class="text-small text-ink-soft">
        <span class="font-semibold text-ink">{{ game.title }}</span>
        <span class="text-ink-faint"> — catch the seeds</span>
      </div>
      <button
        class="btn-primary py-2 px-4 text-small"
        @click="start"
      >
        {{ over ? '↻ Play again' : running ? 'Restart' : '▶ Play' }}
      </button>
    </div>
  </div>
</template>
