"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { animate } from "animejs"
import { Atom, Bug, RefreshCw, Bot, Cloud, Flame, Palette, Satellite, GitCommit, Code2 } from "lucide-react"
import { MiniHeatmap, BarChart } from "./charts"

const cards = [
  {
    Icon: Atom,
    title: "Systems",
    desc: "Kernel modules, microservices, distributed systems. I write code that doesn't crash. Usually.",
    color: "from-violet-500/20",
  },
  {
    Icon: Bug,
    title: "Rust Advocate",
    desc: "If it compiles, it ships. Borrow checker is my co-pilot. Zero-cost abstractions or bust.",
    color: "from-orange-500/20",
  },
  {
    Icon: RefreshCw,
    title: "Chaos Monkey",
    desc: "I break prod so you don't have to. Chaos engineering, fuzzing, and the occasional oopsie.",
    color: "from-cyan-500/20",
    span: "sm:col-span-2",
  },
  {
    Icon: Bot,
    title: "AI Whisperer",
    desc: "Fine-tuning, RAG pipelines, agents that actually work. I make the magic happen.",
    color: "from-pink-500/20",
  },
  {
    Icon: Cloud,
    title: "Cloud Native",
    desc: "Kubernetes, serverless, edge compute. If it scales, I've probably broken it at some point.",
    color: "from-blue-500/20",
  },
  {
    Icon: Flame,
    title: "Performance",
    desc: "Sub-millisecond latency or bust. I profile everything. Cache misses keep me up at night.",
    color: "from-red-500/20",
    span: "sm:col-span-2",
  },
  {
    Icon: Palette,
    title: "Full-Stack",
    desc: "From bare metal to browser. I can SSH into prod and fix the CSS in the same breath.",
    color: "from-emerald-500/20",
  },
  {
    Icon: Satellite,
    title: "Open Source",
    desc: "25k+ GitHub stars, 12+ active projects. I contribute because maintaining is suffering.",
    color: "from-violet-500/20",
  },
]

const heatmapData = Array.from({ length: 140 }, (_, i) => {
  const n = Math.sin(i * 1.5 + i * i * 0.01) * 0.5 + 0.5
  return Math.min(1, Math.max(0, n))
})

export default function AboutSection() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!gridRef.current) return
    const els = gridRef.current.querySelectorAll(".chaos-card")
    els.forEach((el, i) => {
      setTimeout(() => {
        animate(el, {
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 500,
          easing: "easeOutQuad",
        })
      }, i * 80)
    })
  }, [])

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-mono text-violet-400 mb-4 animate-pulse-glow">
            ~/whoami
          </span>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter">
            <span className="rainbow-text">Vibez</span>
          </h2>
          <p className="mt-4 text-zinc-500 font-mono text-sm">
            $ cat /etc/passwd | grep vibez
            <span className="text-violet-400"> &gt; root:x:0:0:root:/root:/bin/zsh</span>
          </p>
        </motion.div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              whileHover={{ scale: 1.03, rotate: [0, -1, 1, 0] }}
              className={`chaos-card group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-violet-500/30 hover:bg-white/[0.04] ${card.span || ""}`}
            >
              <motion.div
                className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${card.color} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative z-10">
                <motion.span
                  className="inline-block mb-3 text-violet-400"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, delay: i * 0.3 }}
                >
                  <card.Icon className="size-6" />
                </motion.span>
                <h3 className="text-lg font-bold mb-2 text-white">{card.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8"
        >
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2 mb-4">
              <GitCommit className="size-4 text-emerald-400" />
              <span className="text-xs font-mono text-zinc-500">CONTRIBUTION ACTIVITY (LAST 20 WEEKS)</span>
            </div>
            <MiniHeatmap data={heatmapData} cols={20} cellSize={12} gap={3} />
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="size-4 text-violet-400" />
              <span className="text-xs font-mono text-zinc-500">ACTIVITY BREAKDOWN</span>
            </div>
            <BarChart
              data={[
                { label: "code review", value: 85 },
                { label: "writing code", value: 92 },
                { label: "debugging", value: 78 },
                { label: "meetings", value: 15 },
                { label: "docs", value: 8 },
              ]}
              color="#a78bfa"
              height={6}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
