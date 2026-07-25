"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number; y: number; vx: number; vy: number
  size: number; life: number; color: string; rotation: number
}

const COLORS = ["#a78bfa", "#f472b6", "#fb923c", "#34d399", "#38bdf8", "#e879f9", "#fbbf24"]

export default function ConfettiBurst({ on }: { on: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const frameRef = useRef(0)

  useEffect(() => {
    if (!on) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    for (let i = 0; i < 150; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 3 + Math.random() * 8
      particlesRef.current.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        size: 4 + Math.random() * 8,
        life: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particlesRef.current = particlesRef.current.filter(p => p.life > 0)

      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.15
        p.life -= 0.008
        p.rotation += 5

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.globalAlpha = p.life
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        ctx.restore()
      }

      ctx.globalAlpha = 1
      frameRef.current = requestAnimationFrame(animate)
    }
    animate()

    const timeout = setTimeout(() => {
      cancelAnimationFrame(frameRef.current)
      particlesRef.current = []
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }, 3000)

    return () => {
      cancelAnimationFrame(frameRef.current)
      clearTimeout(timeout)
      particlesRef.current = []
    }
  }, [on])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  )
}
