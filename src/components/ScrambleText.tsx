import { useEffect, useState } from "react"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%"

interface ScrambleTextProps {
  text: string
  className?: string
  duration?: number
}

export function ScrambleText({ text, className, duration = 900 }: ScrambleTextProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 })
  const [display, setDisplay] = useState(() => text.replace(/[^\s]/g, ""))

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text)
      return
    }

    const totalFrames = Math.round(duration / 32)
    let frame = 0
    let rafId: number
    let last = performance.now()

    const step = (now: number) => {
      if (now - last < 32) {
        rafId = requestAnimationFrame(step)
        return
      }
      last = now
      frame += 1
      const revealCount = Math.floor((frame / totalFrames) * text.length)

      const next = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " "
          if (i < revealCount) return text[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join("")

      setDisplay(next)

      if (frame < totalFrames) {
        rafId = requestAnimationFrame(step)
      } else {
        setDisplay(text)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, text, duration])

  return (
    <span ref={ref} className={cn("inline-block font-mono tabular-nums", className)}>
      {display}
    </span>
  )
}
