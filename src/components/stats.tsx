"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { BarChart3, FileText, Coffee, Bomb, RefreshCw, Code2, GitCommit, Star, Users, Bug } from "lucide-react"
import { VerticalBarChart, RadarChart, GaugeMeter, MiniHeatmap, DoughnutChart, GlitchCounter, BarChart } from "./charts"

const stats = [
  { label: "Lines of Code", value: "127K", trend: "+12.4%", positive: true, chartData: [30, 45, 38, 52, 48, 65, 55, 72, 68, 85, 78, 92], Icon: FileText },
  { label: "Coffees Drank", value: "1,344", trend: "+8.2%", positive: true, chartData: [120, 180, 140, 220, 200, 280, 240, 310, 290, 350, 320, 380], Icon: Coffee },
  { label: "Prod Crashes", value: "47", trend: "-23.1%", positive: true, chartData: [120, 100, 85, 90, 70, 60, 55, 50, 48, 45, 47, 42], Icon: Bomb },
  { label: "PRs Merged", value: "892", trend: "+0.01%", positive: true, chartData: [40, 55, 48, 62, 58, 75, 65, 82, 78, 95, 88, 102], Icon: RefreshCw },
]

const weeklyCommits = [
  { label: "Mon", value: 23 }, { label: "Tue", value: 45 }, { label: "Wed", value: 38 },
  { label: "Thu", value: 52 }, { label: "Fri", value: 48 }, { label: "Sat", value: 12 },
  { label: "Sun", value: 8 },
]

const radarData = [
  { label: "Speed", value: 92 },
  { label: "Quality", value: 78 },
  { label: "Chaos", value: 97 },
  { label: "Debt", value: 88 },
  { label: "Docs", value: 23 },
  { label: "Testing", value: 45 },
]

const gaugeData = [
  { value: 97, label: "HYPE", color: "#a78bfa" },
  { value: 34, label: "SLEEP", color: "#22d3ee" },
  { value: 89, label: "CAFFEINE", color: "#34d399" },
  { value: 12, label: "PATIENCE", color: "#e879f9" },
]

const heatmapData = Array.from({ length: 140 }, (_, i) => {
  const n = Math.sin(i * 1.5 + i * i * 0.01) * 0.5 + 0.5
  return Math.min(1, Math.max(0, n))
})

const languageData = [
  { label: "Rust", value: 35, color: "#DEA584" },
  { label: "TS", value: 28, color: "#3178C6" },
  { label: "Go", value: 18, color: "#00ADD8" },
  { label: "Python", value: 12, color: "#3776AB" },
  { label: "Other", value: 7, color: "#a78bfa" },
]

export default function StatsSection() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-mono text-emerald-400 mb-4">
            <BarChart3 className="size-3.5" /> Metrics
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tighter rainbow-text">
            STATS
          </h2>
          <p className="text-xs font-mono text-zinc-600 mt-2">{'// numbers go brrr'}</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, i) => (
            <SparklineCard key={stat.label} {...stat} delay={i * 0.1} />
          ))}
        </div>

        <div className="grid gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <GitCommit className="size-4 text-violet-400" />
              <span className="text-xs font-mono text-zinc-500">WEEKLY COMMIT FREQUENCY</span>
            </div>
            <VerticalBarChart data={weeklyCommits} color="#a78bfa" />
          </motion.div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Star className="size-4 text-yellow-400" />
              <span className="text-xs font-mono text-zinc-500">DEVELOPER RADAR</span>
            </div>
            <div className="flex justify-center">
              <RadarChart data={radarData} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="size-4 text-cyan-400" />
              <span className="text-xs font-mono text-zinc-500">LANGUAGE BREAKDOWN</span>
            </div>
            <div className="flex flex-col items-center">
              <DoughnutChart data={languageData} />
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                {languageData.map((l) => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ backgroundColor: l.color }} />
                    <span className="text-[10px] font-mono text-zinc-500">{l.label} {l.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Users className="size-4 text-emerald-400" />
              <span className="text-xs font-mono text-zinc-500">LIFE METRICS</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {gaugeData.map((g) => (
                <GaugeMeter key={g.label} {...g} />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Bug className="size-4 text-pink-400" />
              <span className="text-xs font-mono text-zinc-500">DEVELOPER ATTRIBUTES</span>
            </div>
            <BarChart
              data={[
                { label: "shipping velocity", value: 96 },
                { label: "breaking prod", value: 84 },
                { label: "writing docs", value: 12 },
                { label: "git blaming", value: 78 },
                { label: "yak shaving", value: 91 },
              ]}
              color="#e879f9"
              height={6}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <GitCommit className="size-4 text-emerald-400" />
              <span className="text-xs font-mono text-zinc-500">CONTRIBUTION HEATMAP</span>
            </div>
            <MiniHeatmap data={heatmapData} cols={20} cellSize={10} gap={3} />
            <div className="flex items-center justify-end gap-1 mt-3">
              <span className="text-[9px] font-mono text-zinc-700">less</span>
              <div className="size-2.5 rounded-sm bg-white/5" />
              <div className="size-2.5 rounded-sm bg-emerald-700/20" />
              <div className="size-2.5 rounded-sm bg-emerald-600/40" />
              <div className="size-2.5 rounded-sm bg-emerald-500/70" />
              <div className="size-2.5 rounded-sm bg-emerald-400" />
              <span className="text-[9px] font-mono text-zinc-700">more</span>
            </div>
          </motion.div>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <GlitchCounter value="∞" label="will to live" color="#a78bfa" />
          <GlitchCounter value="4,721" label="coffee stains" color="#e879f9" />
          <GlitchCounter value="0" label="f's given" color="#22d3ee" />
          <GlitchCounter value="99.9%" label="uptime (prod)" color="#34d399" />
        </div>
      </div>
    </section>
  )
}

function SparklineCard({
  label, value, trend, positive, chartData, delay,
}: {
  label: string; value: string; trend: string; positive: boolean; chartData: number[]; delay: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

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
    const max = Math.max(...chartData) || 1
    const min = Math.min(...chartData)
    const range = max - min || 1

    let progress = 0
    const animate = () => {
      progress = Math.min(progress + 0.03, 1)
      ctx.clearRect(0, 0, width, height)

      const gradient = ctx.createLinearGradient(0, 0, width, 0)
      gradient.addColorStop(0, "#a78bfa")
      gradient.addColorStop(0.5, "#e879f9")
      gradient.addColorStop(1, "#22d3ee")

      ctx.beginPath()
      const drawLen = Math.floor(chartData.length * progress)
      chartData.slice(0, drawLen).forEach((val, i) => {
        const x = (i / (chartData.length - 1)) * width
        const y = height - ((val - min) / range) * height
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.strokeStyle = gradient
      ctx.lineWidth = 2
      ctx.stroke()

      if (progress < 1) requestAnimationFrame(animate)
    }
    animate()
  }, [chartData])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-violet-500/30"
    >
      <motion.div
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/5 via-fuchsia-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-mono text-zinc-400">{label}</span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-mono ${
              positive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
            }`}
          >
            {trend}
          </span>
        </div>
        <div className="flex items-end gap-2 mb-3">
          <span className="text-3xl font-black">{value}</span>
        </div>
        <canvas ref={canvasRef} className="h-10 w-full rounded-lg" />
      </div>
    </motion.div>
  )
}
