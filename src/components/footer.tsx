"use client"

import { motion } from "motion/react"
import { Flame, Coffee } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative border-t border-violet-500/10 py-8 px-6 overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #a78bfa 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="mx-auto relative z-10 flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <motion.a
          href="#home"
          whileHover={{ rotate: [0, -10, 10, 0] }}
          className="text-lg font-black rainbow-text"
        >
          $_
        </motion.a>
        <p className="text-xs font-mono text-zinc-600">
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            █
          </motion.span>{" "}
          Built with <Flame className="inline-block size-3.5" />, <Coffee className="inline-block size-3.5" />, and questionable decisions
        </p>
      </div>
    </footer>
  )
}
