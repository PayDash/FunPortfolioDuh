"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"

export function AnimatedCounter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    let raf: number
    const start = performance.now()
    const dur = 1500
    const go = (now: number) => {
      const t = Math.min((now - start) / dur, 1)
      setVal(t * to)
      if (t < 1) raf = requestAnimationFrame(go)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return <>{val.toFixed(decimals)}{suffix}</>
}

export function BarChart({ data, max = 100, color = "#a78bfa", height = 8 }: {
  data: { label: string; value: number }[]
  max?: number
  color?: string
  height?: number
}) {
  return (
    <div className="space-y-2">
      {data.map((d) => (
        <div key={d.label} className="space-y-1">
          <div className="flex justify-between text-xs font-mono text-zinc-500">
            <span>{d.label}</span>
            <span>{d.value}%</span>
          </div>
          <div className="relative w-full overflow-hidden rounded-full bg-white/5" style={{ height }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(d.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 60, damping: 12 }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${color}, ${color}88)`,
                boxShadow: `0 0 12px ${color}44`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export function VerticalBarChart({ data, max, color = "#a78bfa" }: {
  data: { label: string; value: number }[]
  max?: number
  color?: string
}) {
  const mx = max ?? Math.max(...data.map((d) => d.value))
  return (
    <div className="flex items-end justify-between gap-1.5 h-32">
      {data.map((d, i) => (
        <div key={`${d.label}-${i}`} className="flex flex-col items-center flex-1 h-full justify-end">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: `${(d.value / mx) * 100}%` }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 50, damping: 10 }}
            className="w-full rounded-t-md"
            style={{
              background: `linear-gradient(180deg, ${color}, ${color}44)`,
              boxShadow: `0 0 8px ${color}44`,
            }}
          />
          <span className="text-[10px] font-mono text-zinc-600 mt-1 truncate w-full text-center">
            {d.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export function RadialProgress({ value, size = 80, stroke = 6, color = "#a78bfa", label }: {
  value: number
  size?: number
  stroke?: number
  color?: string
  label?: string
}) {
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const [offset, setOffset] = useState(circ)
  const ref = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setTimeout(() => setOffset(circ - (value / 100) * circ), 200)
          obs.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [circ, value])

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
        <circle
          ref={ref}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-mono font-bold" style={{ color }}>
          <AnimatedCounter to={value} suffix="%" decimals={0} />
        </span>
      </div>
      {label && (
        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-mono text-zinc-600 whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  )
}

export function MiniHeatmap({ data, cols = 20, cellSize = 8, gap = 2 }: {
  data: number[]
  cols?: number
  cellSize?: number
  gap?: number
}) {
  const intensity = (v: number) => {
    if (v > 0.75) return "bg-emerald-400"
    if (v > 0.5) return "bg-emerald-500/70"
    if (v > 0.25) return "bg-emerald-600/40"
    if (v > 0) return "bg-emerald-700/20"
    return "bg-white/5"
  }

  return (
    <div className="flex flex-wrap" style={{ gap, maxWidth: cols * (cellSize + gap) }}>
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.005, duration: 0.15 }}
          className={`rounded-sm ${intensity(v)} transition-colors`}
          style={{ width: cellSize, height: cellSize }}
        />
      ))}
    </div>
  )
}

export function GaugeMeter({ value, label, color = "#a78bfa" }: {
  value: number
  label: string
  color?: string
}) {
  const angle = (value / 100) * 180
  const rad = (angle * Math.PI) / 180
  const r = 40
  const cx = 50
  const cy = 50
  const x1 = cx - r * Math.cos(rad)
  const y1 = cy - r * Math.sin(rad)

  return (
    <div className="flex flex-col items-center">
      <svg width="100" height="60" viewBox="0 0 100 60">
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: value / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        />
        <motion.circle
          initial={{ cx: cx - r, cy }}
          animate={{ cx: x1, cy: y1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
          r="4"
          fill={color}
        />
      </svg>
      <span className="text-lg font-black font-mono" style={{ color }}>
        <AnimatedCounter to={value} suffix="%" decimals={0} />
      </span>
      <span className="text-[10px] font-mono text-zinc-600">{label}</span>
    </div>
  )
}

export function DoughnutChart({ data, size = 120, stroke = 16 }: {
  data: { label: string; value: number; color: string }[]
  size?: number
  stroke?: number
}) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const r = (size - stroke) / 2
  const segments = data.reduce<{ label: string; color: string; startAngle: number; angle: number }[]>(
    (acc, d) => {
      const start = acc.length > 0 ? acc[acc.length - 1].startAngle + acc[acc.length - 1].angle : 0
      acc.push({ label: d.label, color: d.color, startAngle: start, angle: (d.value / total) * 360 })
      return acc
    },
    [],
  )

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <g>
          {segments.map((seg) => {
            const startRad = (seg.startAngle * Math.PI) / 180
            const endRad = ((seg.startAngle + seg.angle) * Math.PI) / 180
            const x1 = size / 2 + r * Math.cos(startRad)
            const y1 = size / 2 + r * Math.sin(startRad)
            const x2 = size / 2 + r * Math.cos(endRad)
            const y2 = size / 2 + r * Math.sin(endRad)
            const large = seg.angle > 180 ? 1 : 0
            return (
              <motion.path
                key={seg.label}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                d={`M ${size / 2} ${size / 2} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`}
                fill={seg.color}
                opacity={0.85}
              />
            )
          })}
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs font-mono text-zinc-400">{total}</span>
        <span className="text-[9px] font-mono text-zinc-600">total</span>
      </div>
    </div>
  )
}

export function RadarChart({ data, size = 180, max = 100 }: {
  data: { label: string; value: number }[]
  size?: number
  max?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    const cx = size / 2
    const cy = size / 2
    const r = size / 2 - 20
    const n = data.length
    const slice = (2 * Math.PI) / n

    let progress = 0
    let raf: number

    const draw = () => {
      progress = Math.min(progress + 0.02, 1)
      ctx.clearRect(0, 0, size, size)

      for (let i = 0; i <= 4; i++) {
        const lr = (r / 4) * i
        ctx.beginPath()
        for (let j = 0; j < n; j++) {
          const angle = -Math.PI / 2 + j * slice
          const x = cx + lr * Math.cos(angle)
          const y = cy + lr * Math.sin(angle)
          if (j === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.strokeStyle = "rgba(255,255,255,0.05)"
        ctx.lineWidth = 1
        ctx.stroke()
      }

      const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r)
      grad.addColorStop(0, "rgba(167,139,250,0.3)")
      grad.addColorStop(0.5, "rgba(232,121,249,0.3)")
      grad.addColorStop(1, "rgba(34,211,238,0.3)")

      ctx.beginPath()
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + i * slice
        const val = (data[i].value / max) * r * progress
        const x = cx + val * Math.cos(angle)
        const y = cy + val * Math.sin(angle)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()
      ctx.strokeStyle = "#a78bfa"
      ctx.lineWidth = 2
      ctx.stroke()

      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + i * slice
        const val = (data[i].value / max) * r * progress
        const x = cx + val * Math.cos(angle)
        const y = cy + val * Math.sin(angle)
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fillStyle = data[i].value > 80 ? "#22d3ee" : data[i].value > 60 ? "#a78bfa" : "#e879f9"
        ctx.fill()
      }

      if (progress < 1) raf = requestAnimationFrame(draw)
    }

    const obs = new IntersectionObserver(
      (e) => { if (e[0].isIntersecting) { draw(); obs.disconnect() } },
      { threshold: 0.3 },
    )
    obs.observe(canvas)
    return () => { cancelAnimationFrame(raf); obs.disconnect() }
  }, [data, size, max])

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <canvas ref={canvasRef} style={{ width: size, height: size }} />
      {data.map((d, i) => {
        const slice = (2 * Math.PI) / data.length
        const angle = -Math.PI / 2 + i * slice
        const lr = size / 2 - 20
        const labelR = lr + 16
        const x = size / 2 + labelR * Math.cos(angle)
        const y = size / 2 + labelR * Math.sin(angle)
        return (
          <span
            key={d.label}
            className="absolute text-[8px] font-mono text-zinc-500 pointer-events-none"
            style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
          >
            {d.label}
          </span>
        )
      })}
    </div>
  )
}

export function GlitchCounter({ value, label, color = "#a78bfa" }: {
  value: string
  label: string
  color?: string
}) {
  return (
    <motion.div
      className="text-center relative group"
      whileHover={{ scale: 1.1 }}
    >
      <motion.span
        className="text-3xl font-black font-mono tracking-tighter block relative"
        style={{ color }}
        animate={{
          textShadow: [
            `0 0 8px ${color}44, 0 0 20px ${color}22`,
            `2px 0 4px #e879f966, -2px 0 4px #22d3ee66, 0 0 12px ${color}44`,
            `-1px 0 4px #e879f966, 1px 0 4px #22d3ee66, 0 0 8px ${color}44`,
            `0 0 8px ${color}44, 0 0 20px ${color}22`,
          ],
        }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        {value}
        <motion.span
          className="absolute -inset-1 opacity-20 pointer-events-none"
          style={{ color }}
          animate={{
            clipPath: [
              "inset(0 0 80% 0)",
              "inset(20% 0 60% 0)",
              "inset(40% 0 40% 0)",
              "inset(60% 0 20% 0)",
              "inset(80% 0 0 0)",
              "inset(0 0 80% 0)",
            ],
            x: [-2, 2, -1, 1, -2],
          }}
          transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
        >
          {value}
        </motion.span>
      </motion.span>
      <span className="text-[10px] font-mono text-zinc-600">{label}</span>
    </motion.div>
  )
}
