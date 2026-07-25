"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { animate } from "animejs"
import { Bug, FileText, Rabbit, Atom, Gamepad, Diamond, Cloud, Triangle, Database, Ship, HardDrive, TrendingUp, TrendingDown } from "lucide-react"
import { RadialProgress } from "./charts"

const skills = [
  { name: "Rust", level: 95, Icon: Bug, color: "#DEA584", desc: "Borrow check me, daddy", trend: "up" },
  { name: "TypeScript", level: 92, Icon: FileText, color: "#3178C6", desc: "Any, lol", trend: "up" },
  { name: "Go", level: 85, Icon: Rabbit, color: "#00ADD8", desc: "Simple & fast", trend: "up" },
  { name: "React", level: 93, Icon: Atom, color: "#61DAFB", desc: "Hooks go brrr", trend: "stable" },
  { name: "Python", level: 80, Icon: Gamepad, color: "#3776AB", desc: "import antigravity", trend: "down" },
  { name: "Kubernetes", level: 78, Icon: Ship, color: "#326CE5", desc: "It works on my cluster", trend: "up" },
  { name: "Next.js", level: 90, Icon: Triangle, color: "#000000", desc: "SSR is life", trend: "up" },
  { name: "PostgreSQL", level: 82, Icon: Database, color: "#4169E1", desc: "SELECT * FROM pain", trend: "stable" },
  { name: "Docker", level: 85, Icon: HardDrive, color: "#2496ED", desc: "Container brain", trend: "stable" },
  { name: "WebGPU", level: 65, Icon: Gamepad, color: "#F472B6", desc: "Compute go brr", trend: "up" },
  { name: "GraphQL", level: 80, Icon: Diamond, color: "#E10098", desc: "Ask for exactly what you want", trend: "down" },
  { name: "AWS", level: 76, Icon: Cloud, color: "#FF9900", desc: "45 services, 3 I know", trend: "up" },
]

const topSkills = skills.filter((s) => s.level >= 85).slice(0, 6)

export default function SkillsSection() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!barRef.current) return
    const bars = barRef.current.querySelectorAll(".skill-bar-fill")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const w = el.dataset.width
            animate(el, { width: [0, `${w}%`], duration: 1200, easing: "easeOutElastic(1, 0.6)" })
          }
        })
      },
      { threshold: 0.1 }
    )
    bars.forEach((b) => observer.observe(b))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-mono text-orange-400 mb-4 animate-wiggle">
            Skills
          </span>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter">
            STACK
          </h2>
          <p className="mt-2 text-zinc-500 font-mono text-xs">
            {'// Warning: may contain traces of JavaScript'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-12 pb-8 border-b border-white/5"
        >
          {topSkills.map((s) => (
            <motion.div
              key={s.name}
              whileHover={{ scale: 1.15, y: -4 }}
              className="flex flex-col items-center gap-2"
            >
              <RadialProgress value={s.level} size={60} stroke={5} color={s.color} />
              <span className="text-[10px] font-mono text-zinc-500">{s.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <div ref={barRef} className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-4 overflow-hidden hover:border-white/10 transition-all"
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, ${skill.color}08, transparent)`,
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <motion.span
                      className="text-lg"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}
                    >
                      <skill.Icon className="size-5" style={{ color: skill.color }} />
                    </motion.span>
                    <span className="font-bold text-sm">{skill.name}</span>
                    {skill.trend === "up" && <TrendingUp className="size-3 text-emerald-400" />}
                    {skill.trend === "down" && <TrendingDown className="size-3 text-red-400" />}
                  </div>
                  <motion.span
                    className="text-xs font-mono text-zinc-500"
                    whileHover={{ scale: 1.2, color: skill.color }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="skill-bar-fill h-full rounded-full"
                    data-width={skill.level}
                    style={{
                      width: "0%",
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                      boxShadow: `0 0 10px ${skill.color}40`,
                    }}
                  />
                </div>
                <p className="mt-1 text-[10px] text-zinc-600 font-mono">{skill.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
