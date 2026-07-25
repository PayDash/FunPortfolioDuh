"use client"

import { motion, AnimatePresence } from "motion/react"
import { useState, useEffect } from "react"

const navItems = [
  { label: "~/whoami", href: "#about" },
  { label: "~/skills", href: "#skills" },
  { label: "~/projects", href: "#projects" },
  { label: "~/chaos", href: "#chaos" },
  { label: "~/ping", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-xl border-b border-violet-500/20" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
          className="text-xl font-black tracking-tighter rainbow-text"
        >
          $_
        </motion.a>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden md:block text-[10px] font-mono text-zinc-700 tabular-nums tracking-wider"
        >
          <motion.span
            className="inline-block size-1.5 rounded-full bg-emerald-500 mr-1.5"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          {time}
        </motion.span>

        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(167,139,250,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="relative px-4 py-2 text-xs font-mono text-zinc-400 hover:text-violet-300 rounded-full border border-transparent hover:border-violet-500/30 transition-colors"
            >
              <motion.span
                className="inline-block"
                whileHover={{ rotate: [0, -5, 5, 0] }}
              >
                {item.label}
              </motion.span>
            </motion.a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex md:hidden size-10 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10"
        >
          <div className="flex flex-col gap-1">
            <motion.span animate={open ? { rotate: 45, y: 5 } : {}} className="block h-0.5 w-5 bg-violet-400" />
            <motion.span animate={open ? { opacity: 0 } : {}} className="block h-0.5 w-5 bg-violet-400" />
            <motion.span animate={open ? { rotate: -45, y: -5 } : {}} className="block h-0.5 w-5 bg-violet-400" />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-violet-500/20 bg-black/95 md:hidden"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 text-sm font-mono text-zinc-400 hover:text-violet-300 hover:bg-violet-500/5"
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
