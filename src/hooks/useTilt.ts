import { useEffect, useRef } from "react"
import VanillaTilt from "vanilla-tilt"

interface TiltOptions {
  max?: number
  speed?: number
  glare?: boolean
  "max-glare"?: number
  scale?: number
}

const DEFAULT_OPTIONS: TiltOptions = {
  max: 8,
  speed: 400,
  glare: true,
  "max-glare": 0.15,
  scale: 1.02,
}

export function useTilt<T extends HTMLElement = HTMLDivElement>(options: TiltOptions = {}) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    VanillaTilt.init(node, { ...DEFAULT_OPTIONS, ...options })

    return () => {
      const tiltNode = node as T & { vanillaTilt?: { destroy: () => void } }
      tiltNode.vanillaTilt?.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}
