import { useEffect, useRef } from "react"

/**
 * Applies a translateY(scrollY * speed) transform to the returned ref element.
 * Disabled entirely on mobile viewports (< 768px) to keep scroll perf smooth.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(speed: number) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.innerWidth < 768) return

    let rafId = 0
    let latestY = window.scrollY

    const apply = () => {
      if (ref.current) {
        ref.current.style.transform = `translateY(${latestY * speed}px)`
      }
      rafId = 0
    }

    const onScroll = () => {
      latestY = window.scrollY
      if (!rafId) {
        rafId = requestAnimationFrame(apply)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [speed])

  return ref
}
