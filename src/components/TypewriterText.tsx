import { useEffect, useState } from "react"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

interface TypewriterTextProps {
  text: string
  className?: string
  speedMs?: number
  cursorClassName?: string
}

export function TypewriterText({
  text,
  className,
  speedMs = 38,
  cursorClassName,
}: TypewriterTextProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.5 })
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (chars >= text.length) return

    const timer = setTimeout(() => setChars((c) => c + 1), speedMs)
    return () => clearTimeout(timer)
  }, [inView, chars, text.length, speedMs])

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {text.slice(0, chars)}
      <span
        className={cn(
          "inline-block w-[2px] h-[1em] bg-current align-middle ml-0.5 animate-cursor-blink",
          cursorClassName
        )}
      />
    </span>
  )
}
