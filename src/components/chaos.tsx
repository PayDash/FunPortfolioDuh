"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { animate } from "animejs"
import { Brain, Triangle, CreditCard, Globe } from "lucide-react"

const experiences = [
  { role: "Senior Systems Engineer", company: "Neuralink", period: "2024 — Pres", Icon: Brain, desc: "Real-time neural data pipelines. 10TB/day. Rust. Zero crashes.", color: "#a78bfa" },
  { role: "Infrastructure Lead", company: "Vercel", period: "2022 — 2024", Icon: Triangle, desc: "Edge infra. 87% cold start reduction. 2M req/s. Go brr.", color: "#22d3ee" },
  { role: "Full-Stack Dev", company: "Stripe", period: "2020 — 2022", Icon: CreditCard, desc: "$50B/year payment infra. Fraud ML. 34% chargeback reduction.", color: "#34d399" },
  { role: "OSS Contributor", company: "Various", period: "2018 — Pres", Icon: Globe, desc: "Bun, Rome, Turborepo. 25k+ stars. Maintaining is suffering.", color: "#f472b6" },
]

export default function ChaosSection() {
  const tlRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!tlRef.current) return
    const items = tlRef.current.querySelectorAll(".chaos-tl-item")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target
            animate(el, {
              translateX: [60, 0],
              opacity: [0, 1],
              duration: 600,
              easing: "easeOutElastic(1, 0.5)",
            })
          }
        })
      },
      { threshold: 0.2 }
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="chaos" className="relative py-32 px-6 overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ background: ["radial-gradient(circle at 20% 50%, #a78bfa15, transparent)", "radial-gradient(circle at 80% 50%, #e879f915, transparent)", "radial-gradient(circle at 20% 50%, #a78bfa15, transparent)"] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      <div className="mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 text-xs font-mono text-pink-400 mb-4 animate-pulse-glow">
            Chaos Log
          </span>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter">
            TIMELINE
          </h2>
          <p className="mt-2 text-zinc-500 font-mono text-xs">
            $ git log --oneline --since=2018
          </p>
        </motion.div>

        <div ref={tlRef} className="relative space-y-6">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-fuchsia-500/50 to-transparent max-lg:hidden" />

          {experiences.map((exp, i) => (
            <div key={exp.role} className="chaos-tl-item relative pl-0 lg:pl-20 opacity-0">
              <motion.div
                className="absolute left-[26px] top-2 hidden lg:flex size-6 items-center justify-center rounded-full border-2 text-xs"
                style={{ borderColor: exp.color, color: exp.color }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }}
              >
                <exp.Icon className="size-3" />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-white/10"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">
                        <exp.Icon className="size-5" style={{ color: exp.color }} />
                      </span>
                      <h3 className="text-lg font-bold">{exp.role}</h3>
                    </div>
                    <p className="text-sm font-mono" style={{ color: exp.color }}>
                      {exp.company}
                    </p>
                  </div>
                  <motion.span
                    className="text-xs font-mono text-zinc-600 whitespace-nowrap ml-4"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    {exp.period}
                  </motion.span>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{exp.desc}</p>
              </motion.div>
            </div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center pt-8"
          >
            <motion.span
              className="text-xs font-mono text-zinc-600"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              $ git log --continue
            </motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
