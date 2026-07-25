"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { animate, utils } from "animejs"
import { Zap, Flame, Rocket, Monitor, Atom, RefreshCw, Globe, Bot, Bug, Satellite } from "lucide-react"
import MagneticElement from "./magnetic"
import ConfettiBurst from "./confetti"

const floatingIcons = [Zap, Flame, Rocket, Monitor, Atom, RefreshCw, Globe, Bot, Bug, Satellite]
const emojiPositions = floatingIcons.map((_, i) => ({
  left: `${5 + ((i * 137) % 90)}%`,
  top: `${10 + ((i * 73) % 80)}%`,
}))

export default function Hero() {
  const codeRef = useRef<HTMLPreElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [confetti, setConfetti] = useState(false)
  const emojisRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!codeRef.current) return
    animate(codeRef.current.querySelectorAll(".code-line"), {
      translateX: [80, 0],
      opacity: [0, 1],
      delay: utils.stagger(40, { start: 500 }),
      duration: 400,
      easing: "easeOutQuad",
    })
  }, [])

  useEffect(() => {
    if (!headingRef.current) return
    const chars = "!<>-_/[]{}—=+*^?#$@&%".split("")
    let interval: ReturnType<typeof setInterval>
    let iter = 0

    const txt = headingRef.current.dataset.text || ""

    const scramble = () => {
      clearInterval(interval)
      iter = 0
      interval = setInterval(() => {
        headingRef.current!.textContent = txt
          .split("")
          .map((c, i) => (i < iter ? c : chars[Math.floor(Math.random() * chars.length)]))
          .join("")
        if (iter >= txt.length) clearInterval(interval)
        iter += 0.25
      }, 30)
    }

    const obs = new IntersectionObserver(
      (e) => { if (e[0].isIntersecting) scramble() },
      { threshold: 0.5 }
    )
    if (headingRef.current) obs.observe(headingRef.current)
    return () => { clearInterval(interval); obs.disconnect() }
  }, [])

  useEffect(() => {
    if (!emojisRef.current) return
    const els = emojisRef.current.querySelectorAll<HTMLSpanElement>(".float-emoji")
    els.forEach((el, i) => {
      animate(el, {
        translateY: [
          { value: [0, -(20 + Math.random() * 40)], duration: 2000 + Math.random() * 3000 },
        ],
        rotate: [
          { value: [0, Math.random() > 0.5 ? 360 : -360], duration: 3000 + Math.random() * 4000 },
        ],
        loop: true,
        direction: "alternate",
        easing: "easeInOutSine",
        delay: i * 200,
      })
    })
  }, [])

  const codeLines = [
    { n: "$ whoami", c: "text-green-400" },
    { n: "> vibez", c: "text-violet-300" },
    { n: "$ uname -a", c: "text-green-400" },
    { n: "> Darwin pwn-machine 24.0", c: "text-cyan-300" },
    { n: "$ ps aux | grep me", c: "text-green-400" },
    { n: "> BUILDING SYSTEMS", c: "text-yellow-300" },
    { n: "$ ./deploy --chaos", c: "text-green-400" },
    { n: "> deployed to prod", c: "text-pink-400" },
    { n: "$ bat /dev/brain", c: "text-green-400" },
    { n: "> // TODO: sleep", c: "text-zinc-500 italic" },
    { n: "$ curl -s https://vibez.dev", c: "text-green-400" },
    { n: "> \"LET'S GO\"", c: "animate-pulse text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text font-bold" },
  ]

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      <ConfettiBurst on={confetti} />

      <div className="relative z-10 mx-auto max-w-6xl w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >

            </motion.div>

            <motion.h1
              ref={headingRef}
              data-text="BUILD SYSTEMS."
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-6xl sm:text-8xl font-black tracking-tighter leading-none mb-4"
            >
              BUILD SYSTEMS.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-zinc-400 font-mono mb-8"
            >
              <motion.span
                className="inline-block"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                █
              </motion.span>{" "}
              I break things, then build them faster &mdash;{" "}
              <span className="text-violet-400">Rust • TS • Go • Chaos</span>
            </motion.p>

            <div className="flex gap-4">
              <MagneticElement strength={0.4}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setConfetti(true)
                    setTimeout(() => setConfetti(false), 100)
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-bold text-white text-sm"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-200%", "200%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  />
                  <span className="relative z-10 flex items-center gap-2"><Rocket className="size-4" /> DEPLOY</span>
                </motion.button>
              </MagneticElement>

              <MagneticElement strength={0.3}>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05, borderColor: "rgba(167,139,250,0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 rounded-full border border-zinc-700 px-8 py-4 text-sm font-mono text-zinc-400 hover:text-violet-300 transition-colors"
                >
                  <span className="text-violet-400">$</span> ping me
                </motion.a>
              </MagneticElement>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: 45 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
            className="flex-1 w-full max-lg:max-w-md perspective-1000"
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-2xl"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              />
              <pre
                ref={codeRef}
                className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-black/70 p-6 backdrop-blur-sm"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-violet-500/10">
                  <motion.span
                    className="size-3 rounded-full bg-red-500"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                  />
                  <motion.span
                    className="size-3 rounded-full bg-yellow-500"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
                  />
                  <motion.span
                    className="size-3 rounded-full bg-green-500"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
                  />
                  <span className="ml-2 text-xs font-mono text-zinc-600">terminal — zsh</span>
                </div>
                {codeLines.map((line, i) => (
                  <div key={i} className="code-line font-mono text-xs leading-6">
                    <span className="text-zinc-700 select-none w-6 inline-block">{i + 1}</span>
                    <span className={line.c}>{line.n}</span>
                  </div>
                ))}
              </pre>
            </div>
          </motion.div>
        </div>

        <div ref={emojisRef} className="hidden lg:block">
          {floatingIcons.map((Icon, i) => (
            <span
              key={i}
              className="float-emoji pointer-events-none fixed text-2xl opacity-20"
              style={emojiPositions[i]}
            >
              <Icon className="size-6" />
            </span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-16"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-violet-500/50 hover:text-violet-400 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
