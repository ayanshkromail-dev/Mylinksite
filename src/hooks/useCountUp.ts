import { useEffect, useState } from "react"

/**
 * Animates from 0 to `end` over `duration` ms once `start` becomes true.
 */
export function useCountUp(end: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return

    let rafId: number
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * end))

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setValue(end)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [start, end, duration])

  return value
}
