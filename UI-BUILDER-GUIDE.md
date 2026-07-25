# UI Builder Guide — Motion + Anime.js + KokonutUI + Bklit

A decision-tree reference for AI agents building React/Next.js UIs. For each UI need, this tells you **which library** to use and **the exact API pattern**.

---

## Quick Reference — Which Library for What

| UI Need | Library | Why |
|---|---|---|
| Component layout, cards, navbars, inputs | **KokonutUI** | Pre-built React/Tailwind components with Motion animation built in |
| Charts, stat cards, dashboards, KPIs | **Bklit** | Chart components with sparklines, area/line/bar/choropleth charts |
| Scroll animations, layout animations, gestures, exit animations | **Motion** | `motion.div`, `whileInView`, `layout`, `AnimatePresence` |
| Complex JS-driven timelines, SVG morph, text scramble, stagger | **Anime.js** | `animate()`, `createTimeline()`, `utils.stagger()`, `splitText`, `scrambleText` |

---

## 1. Motion — React Component Animations

**Import:** `import { motion, AnimatePresence } from "motion/react"`

### Pattern Library

```tsx
// ENTRY ANIMATION — animate in on mount
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
/>

// SCROLL REVEAL — animate when element enters viewport
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6 }}
/>

// HOVER + TAP — micro-interactions
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
/>

// ACTIVE NAV LINK PILL — animated indicator
{isActive && (
  <motion.span
    layoutId="nav-pill"
    className="absolute inset-0 bg-white/10 rounded-full"
    transition={{ type: "spring", stiffness: 300, damping: 30 }}
  />
)}

// EXIT ANIMATION — animate out before unmounting
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
    />
  )}
</AnimatePresence>

// LAYOUT ANIMATION — smooth size/position changes
<motion.div layout transition={{ type: "spring", stiffness: 100, damping: 20 }}>

// STAGGER CHILDREN
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ staggerChildren: 0.1 }}
>
  {items.map(item => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    />
  ))}
</motion.div>

// SCROLL-LINKED PROGRESS
const { scrollYProgress } = useScroll()
return <motion.div style={{ scaleX: scrollYProgress }} />

// SPRING PHYSICS (default for physical props like x, scale)
transition={{ type: "spring", stiffness: 300, damping: 30 }}

// TWEEN (default for visual props like opacity)
transition={{ duration: 0.5, ease: "easeOut" }}
```

---

## 2. Anime.js — Complex JS Animations

**Import:** `import { animate, createTimeline, utils, text, svg } from "animejs"`

### Pattern Library

```tsx
// BASIC ANIMATION (replaces anime({ targets: ..., }))
useEffect(() => {
  animate(".selector", {
    translateX: [60, 0],
    opacity: [0, 1],
    duration: 400,
    easing: "easeOutQuad",
  })
}, [])

// STAGGER
animate(".items", {
  translateY: [30, 0],
  opacity: [0, 1],
  delay: utils.stagger(60, { start: 800 }),
  duration: 400,
  easing: "easeOutQuad",
})

// KEYFRAMES
animate(el, {
  rotate: [
    { value: 360, duration: 12000, easing: "linear" },
  ],
  loop: true,
})

// TIMELINE — sequenced animations
const tl = createTimeline({ defaults: { duration: 500, easing: "easeOutQuad" } })
tl.add(".step-1", { translateX: 100 })
  .add(".step-2", { translateX: 100 }, "-=200")
  .add(".step-3", { translateX: 100 })

// TEXT SCRAMBLE EFFECT
// (split text into chars first)
import { text } from "animejs"
const splitter = text.splitText(headingEl, { chars: true })
animate(splitter.chars, {
  opacity: [0, 1],
  translateY: [20, 0],
  delay: utils.stagger(30),
  easing: "easeOutElastic(1, 0.5)",
})

// SCRAMBLE TEXT (cyber/glitch reveal)
// animejs v4 has text.scrambleText()
text.scrambleText(el, {
  text: "Final Text",
  duration: 2000,
  revealRate: 0.1,
  chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
})

// SVG MORPH
svg.morphTo(".path", "M...")

// SPRING EASING
easing: "spring(1, 80, 12, 0)"

// ELASTIC
easing: "easeOutElastic(1, 0.5)"

// UTILITIES
utils.stagger(60, { start: 800, from: "center", grid: [3, 3], axis: "x" })
utils.random(min, max)
utils.randomPick(array)
utils.mapRange(value, inMin, inMax, outMin, outMax)
```

---

## 3. KokonutUI — UI Component Patterns

KokonutUI components use **Motion** under the hood. Install via shadcn:
```
npx shadcn@latest add @kokonutui/<component-name>
```

### Available Components & When to Use

| Category | Components | Use Case |
|---|---|---|
| **Nav** | `morphic-navbar`, `toolbar`, `smooth-tab`, `profile-dropdown`, `action-search-bar`, `smooth-drawer` | Navigation shells, command palettes, mobile drawers |
| **Hero BG** | `beams-background`, `background-paths`, `shape-hero`, `flow-field` | Full-screen hero section backgrounds with canvas particles |
| **Cards** | `bento-grid`, `spotlight-cards`, `card-flip`, `liquid-glass-card`, `mouse-effect-card`, `tweet-card`, `carousel-cards`, `card-stack` | Feature grids, portfolios, testimonials, pricing |
| **Buttons** | `particle-button`, `magnet-button`, `gradient-button`, `hold-button`, `slide-text-button`, `social-button` | CTAs with particle burst on click, magnetic hover |
| **Text** | `glitch-text`, `typing-text`, `matrix-text`, `scroll-text`, `shimmer-text`, `sliced-text`, `swoosh-text`, `dynamic-text` | Hero headings, section titles, animated labels |
| **Inputs** | `file-upload`, `avatar-picker`, `team-selector`, `loader` | Forms, file drop zones, loading states |
| **AI** | `ai-input-selector`, `ai-input-search`, `ai-loading`, `ai-text-loading`, `ai-voice` | AI chat inputs, loading skeletons, voice recording |

### Design Patterns

```tsx
// DARK THEME DEFAULT — KokonutUI uses black bg with subtle white borders
className="bg-black text-white"

// GLASS EFFECT
className="bg-white/[0.02] border border-white/5 backdrop-blur-xl"

// GRADIENT TEXT
className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent"

// PILL TAG
className="inline-block rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-400"

// SECTION LAYOUT
<section className="relative py-32 px-6">
  <div className="mx-auto max-w-6xl">
    {/* center content */}
  </div>
</section>

// BENTO GRID
<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
  {/* cards with col-span-1, col-span-2, row-span-1 etc */}
</div>

// SPOTLIGHT CARD — gradient overlay on hover
<div className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-6">
  <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
  <div className="relative z-10">{/* content */}</div>
</div>

// MORPHIC NAVBAR
<header className={`fixed top-0 z-50 transition-all ${
  scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
}`}>
  {/* nav content */}
</header>
```

---

## 4. Bklit — Chart & Stat Block Patterns

Bklit provides chart components and pre-built dashboard blocks. Install via shadcn:
```
npx shadcn@latest add @bklit/<component-name>
```

### Available Charts

| Chart | Use Case |
|---|---|
| `area-chart` | Time series with filled area |
| `line-chart` | Sparklines, trend lines |
| `bar-chart` | Comparisons, histograms |
| `pie-chart`, `ring-chart` | Proportions, donuts |
| `radar-chart` | Multi-dimension comparison |
| `scatter-chart` | Distribution, correlation |
| `heatmap-chart` | Density, calendar activity |
| `candlestick-chart` | Financial OHLC data |
| `choropleth-chart` | Geographic maps |
| `gauge-chart` | Single value KPIs |
| `funnel-chart` | Conversion funnels |
| `sankey-chart` | Flow between nodes |
| `sunburst-chart` | Hierarchical data |
| `composed-chart` | Combined chart types |
| `profit-loss-line` | Financial P&L |
| `live-line-chart` | Real-time streaming data |

### Pre-built Blocks (Stat Cards)

Bklit stat cards follow this pattern — implement them with canvas or SVG:

```tsx
// STAT CARD PATTERN
<div className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6">
  <div className="flex items-center justify-between">
    <span className="text-sm text-zinc-400">{label}</span>
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium
      {positive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}">
      {trend}
    </span>
  </div>
  <div className="text-3xl font-bold">{value}</div>
  {/* sparkline chart here — use canvas or SVG */}
  <canvas ref={canvasRef} className="h-12 w-full rounded-lg" />
</div>
```

### Canvas Sparkline Pattern

```tsx
useEffect(() => {
  const canvas = canvasRef.current
  if (!canvas) return
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const dpr = window.devicePixelRatio || 1
  canvas.width = canvas.offsetWidth * dpr
  canvas.height = canvas.offsetHeight * dpr
  ctx.scale(dpr, dpr)

  const width = canvas.offsetWidth
  const height = canvas.offsetHeight

  let progress = 0
  const animate = () => {
    progress = Math.min(progress + 0.02, 1)
    ctx.clearRect(0, 0, width, height)

    ctx.beginPath()
    const drawLen = Math.floor(data.length * progress)
    data.slice(0, drawLen).forEach((val, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((val - min) / range) * height
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    })
    ctx.strokeStyle = gradient
    ctx.lineWidth = 1.5
    ctx.stroke()

    if (progress < 1) requestAnimationFrame(animate)
  }
  animate()
}, [data])
```

---

## 5. Project Setup

```bash
# Create Next.js project
npx create-next-app@latest my-app --typescript --tailwind --app --src-dir
cd my-app

# Install dependencies
npm install motion animejs

# Install KokonutUI components (shadcn style)
npx shadcn@latest add @kokonutui/morphic-navbar
npx shadcn@latest add @kokonutui/bento-grid
npx shadcn@latest add @kokonutui/particle-button
# ... etc, one at a time

# Install Bklit components
npx shadcn@latest add @bklit/stat-card-area-01
npx shadcn@latest add @bklit/line-chart
# ... etc
```

### Imports Cheatsheet

```tsx
// Motion (React)
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react"

// Anime.js (vanilla JS)
import { animate, createTimeline, utils, text, svg } from "animejs"

// Bklit
import { AreaChart } from "@bklit/area-chart"
import { StatCardArea } from "@bklit/stat-card-area-01"

// KokonutUI — copy/paste from their site (installed via shadcn)
// Components go into src/components/ui/ automatically
```

---

## 6. Decision Flowchart

```
What are you building?
│
├── A layout/shell → KokonutUI (navbar, drawer, tabs)
├── A hero section → KokonutUI (beams/flow-field/paths bg + glitch/typing text)
├── Feature cards → KokonutUI (bento-grid, spotlight-cards)
├── A CTA button → KokonutUI (particle-button, magnet-button)
├── Charts / dashboards → Bklit (stat cards, area/line/bar charts)
├── Scroll-triggered reveals → Motion (whileInView, initial/animate)
├── Shared layout transitions → Motion (layoutId, layout prop)
├── Complex timeline → Anime.js (createTimeline)
├── Text scramble / split → Anime.js (text.splitText, text.scrambleText)
├── SVG morph / motion path → Anime.js (svg.morphTo, svg.createMotionPath)
├── Micro-interactions (hover, tap, drag) → Motion (whileHover, whileTap, drag)
└── Draggable / sortable → Anime.js (createDraggable)

Combine freely:
  Motion wraps everything (scroll + layout + gestures)
  KokonutUI gives you pre-built dark-theme components
  Bklit gives you data viz blocks
  Anime.js handles anything Motion can't (timelines, SVG, text effects)
```
