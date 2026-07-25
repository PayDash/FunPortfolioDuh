"use client"

import { useEffect, useRef } from "react"

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onDown = () => cursorRef.current?.classList.add("scale-50")
    const onUp = () => cursorRef.current?.classList.remove("scale-50")

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mousedown", onDown)
    window.addEventListener("mouseup", onUp)

    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.15
      pos.current.y += (mouse.current.y - pos.current.y) * 0.15

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 12}px, ${pos.current.y - 12}px)`
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${mouse.current.x - 2}px, ${mouse.current.y - 2}px)`
      }
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-[99999] size-6 rounded-full border border-violet-400 transition-all duration-200"
        style={{ mixBlendMode: "difference" }}
      />
      <div
        ref={trailRef}
        className="pointer-events-none fixed z-[99998] size-1 rounded-full bg-violet-400"
        style={{ mixBlendMode: "difference" }}
      />
    </>
  )
}
