"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { Gamepad, Globe, Hash, Star, GitFork, Eye, type LucideIcon } from "lucide-react"
import MagneticElement from "./magnetic"

const projects = [
  {
    title: "Roblox Hunt Badge Checker",
    Icon: Gamepad,
    desc: "Automated badge checker for Roblox events. Webhook-integrated, full source code, made in 3 hours. 2 stars and counting.",
    tags: ["Python", "Webhooks", "Roblox API", "JSON"],
    stats: ["2 stars", "3-hour build", "Open source"],
    gradient: "from-red-600",
    color: "#ef4444",
    href: "https://github.com/PayDash/Roblox-The-Hunt-Badge-Checker",
  },
  {
    title: "PayDash.github.io",
    Icon: Globe,
    desc: "Personal vibe site with particle effects, custom cursor trails, video background, audio player, and a questionable amount of CSS animations.",
    tags: ["JavaScript", "CSS Art", "Particles", "Madness"],
    stats: ["25 commits", "Custom cursor", "Typewriter effect"],
    gradient: "from-violet-600",
    color: "#a78bfa",
    href: "https://github.com/PayDash/PayDash.github.io",
  },
  {
    title: "is-a-dev Subdomain",
    Icon: Hash,
    desc: "Fork of is-a-dev/register — grab your own sweet-looking '.is-a.dev' subdomain. Infrastructure as code for domain registration.",
    tags: ["JavaScript", "DNS", "Automation", "Infra"],
    stats: ["Subdomain service", "Forked", "DNS mgmt"],
    gradient: "from-cyan-600",
    color: "#22d3ee",
    href: "https://github.com/PayDash/register",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #a78bfa, #e879f9, #22d3ee, transparent)",
        }}
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, rotateX: 90 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          transition={{ type: "spring", stiffness: 80 }}
          className="mb-16 text-center"
          style={{ perspective: 1000 }}
        >
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-mono text-cyan-400 mb-4">
            Projects
          </span>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter rainbow-text">
            SHIP IT
          </h2>
          <p className="mt-2 text-zinc-500 font-mono text-xs">
            {'// Things that survived the prod break'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <MagneticElement key={project.title} strength={0.15}>
              <motion.a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 80 }}
                whileHover={{ y: -8 }}
                className="group relative block overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-white/10"
              >
                <motion.div
                  className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${project.gradient}/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <motion.div
                  className="absolute -top-20 -right-20 size-40 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${project.color}, transparent)`,
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <motion.span
                      className="text-4xl text-violet-400"
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ repeat: Infinity, duration: 4, delay: i * 0.5 }}
                    >
                      <project.Icon className="size-8" />
                    </motion.span>
                    <motion.div
                      className="flex gap-1"
                      whileHover={{ scale: 1.1 }}
                    >
                      {[1, 2, 3].map((dot) => (
                        <motion.span
                          key={dot}
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: project.color }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.5, delay: dot * 0.2 }}
                        />
                      ))}
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-black mb-2">{project.title}</h3>
                  <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/5 bg-white/5 px-3 py-1 text-xs font-mono text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/5">
                    {project.stats.map((stat) => (
                      <div key={stat} className="project-stat text-center">
                        <span className="text-xs font-mono text-zinc-500">{stat}</span>
                      </div>
                    ))}
                  </div>
                  <GitHubSparkline color={project.color} />
                </div>
              </motion.a>
            </MagneticElement>
          ))}
        </div>
      </div>
    </section>
  )
}

const ghData = [
  { Icon: Star, data: [2, 3, 5, 3, 7, 4, 6], label: "stars" },
  { Icon: GitFork, data: [1, 1, 2, 1, 3, 2, 4], label: "forks" },
  { Icon: Eye, data: [5, 8, 6, 12, 9, 15, 11], label: "watchers" },
]

function GitHubSparkline({ color }: { color: string }) {
  return (
    <div className="flex gap-3 pt-3 mt-3 border-t border-white/5">
      {ghData.map(({ Icon, data, label }) => (
        <SparklineMini key={label} data={data} Icon={Icon} label={label} color={color} />
      ))}
    </div>
  )
}

function SparklineMini({ data, Icon, label, color }: {
  data: number[]; Icon: LucideIcon; label: string; color: string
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
    const w = canvas.offsetWidth
    const h = canvas.offsetHeight
    const max = Math.max(...data) || 1
    let p = 0
    const draw = () => {
      p = Math.min(p + 0.04, 1)
      ctx.clearRect(0, 0, w, h)
      ctx.beginPath()
      const len = Math.floor(data.length * p)
      data.slice(0, len).forEach((v, i) => {
        const x = (i / (data.length - 1)) * w
        const y = h - (v / max) * h
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      ctx.stroke()
      if (p < 1) requestAnimationFrame(draw)
    }
    draw()
  }, [data, color])

  return (
    <div className="flex-1 flex items-center gap-1.5">
      <Icon className="size-3 shrink-0" style={{ color }} />
      <canvas ref={canvasRef} className="h-4 flex-1 rounded" />
      <span className="text-[9px] font-mono text-zinc-600 w-10 text-right">{label}</span>
    </div>
  )
}
