"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { GitBranch, MessageCircle, Radio, Rocket } from "lucide-react"
import MagneticElement from "./magnetic"
import ConfettiBurst from "./confetti"

export default function ContactSection() {
  const [confetti, setConfetti] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const cmdRef = useRef<HTMLPreElement>(null)

  useEffect(() => {
    if (!headingRef.current) return
    const chars = "!<>-_/[]{}—=+*^?#$@&%".split("")
    let interval: ReturnType<typeof setInterval>
    let iter = 0

    const txt = "PING ME"
    const scramble = () => {
      clearInterval(interval)
      iter = 0
      interval = setInterval(() => {
        headingRef.current!.textContent = txt
          .split("")
          .map((c, i) => (i < iter ? c : chars[Math.floor(Math.random() * chars.length)]))
          .join("")
        if (iter >= txt.length) clearInterval(interval)
        iter += 0.3
      }, 40)
    }

    const obs = new IntersectionObserver(
      (e) => { if (e[0].isIntersecting) scramble() },
      { threshold: 0.5 }
    )
    if (headingRef.current) obs.observe(headingRef.current)
    return () => { clearInterval(interval); obs.disconnect() }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setConfetti(true)
    setTimeout(() => setConfetti(false), 100)
  }

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <ConfettiBurst on={confetti} />

      <motion.div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 size-[600px] rounded-full opacity-20"
        animate={{
          background: [
            "radial-gradient(circle, #a78bfa, transparent)",
            "radial-gradient(circle, #e879f9, transparent)",
            "radial-gradient(circle, #22d3ee, transparent)",
            "radial-gradient(circle, #a78bfa, transparent)",
          ],
          scale: [1, 1.2, 1],
        }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      <div className="mx-auto max-w-2xl relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mb-12 text-center"
        >
            <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-mono text-violet-400 mb-4 animate-pulse-glow">
              <Radio className="inline-block size-3.5 mr-1" /> PING
            </span>
          <h2
            ref={headingRef}
            className="text-5xl sm:text-7xl font-black tracking-tighter"
          >
            PING ME
          </h2>
        </motion.div>

        <pre
          ref={cmdRef}
          className="text-center text-xs font-mono text-zinc-600 mb-8"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            $
          </motion.span>{" "}
          nc -v vibez.dev 8080
        </pre>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            whileHover={{ scale: 1.01 }}
          >
            <motion.div className="group relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-600">$</span>
              <input
                placeholder="name"
                className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-8 py-4 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono focus:border-violet-500/50 focus:bg-violet-500/5"
              />
            </motion.div>
            <motion.div className="group relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-600">&gt;</span>
              <input
                placeholder="email"
                type="email"
                className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-8 py-4 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono focus:border-violet-500/50 focus:bg-violet-500/5"
              />
            </motion.div>
          </motion.div>
          <motion.div className="group relative">
            <span className="absolute left-4 top-4 text-xs font-mono text-zinc-600">#</span>
            <textarea
              placeholder="message"
              rows={5}
              className="w-full resize-none rounded-xl border border-white/5 bg-white/[0.02] px-8 py-4 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono focus:border-violet-500/50 focus:bg-violet-500/5"
            />
          </motion.div>

          <div className="flex justify-center pt-4">
            <MagneticElement strength={0.5}>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 px-10 py-4 font-bold text-white"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-200%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                />
                <span className="relative z-10 flex items-center gap-2">SEND <Rocket className="size-4" /></span>
              </motion.button>
            </MagneticElement>
          </div>
        </motion.form>

        <div className="flex justify-center gap-4 mt-12">
          {[
            { Icon: GitBranch, label: "GitHub", href: "https://github.com/PayDash" },
            { Icon: MessageCircle, label: "Discord", href: "https://discord.com/users/nohan.exe" },
          ].map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-5 py-3 text-xs font-mono text-zinc-500 hover:text-violet-300 hover:border-violet-500/30 transition-all"
            >
              <link.Icon className="size-4" /> {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
