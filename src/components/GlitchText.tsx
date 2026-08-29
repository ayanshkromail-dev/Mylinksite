import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  text: string
  className?: string
  gradient?: boolean
  as?: "span" | "h1" | "h2" | "h3"
}

export function GlitchText({ text, className, gradient = false, as = "span" }: GlitchTextProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 })
  const Tag = as

  return (
    <Tag
      ref={ref as never}
      className={cn("relative inline-block group", className)}
    >
      <span className={cn(gradient && "gradient-flow-text animate-gradient-flow")}>
        {text}
      </span>
      {inView && (
        <>
          <span
            aria-hidden
            className="absolute inset-0 animate-glitch text-primary/70 mix-blend-multiply dark:mix-blend-screen"
            style={{ animationDuration: "2.4s", animationIterationCount: 3 }}
          >
            {text}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 animate-glitch text-[#7dd8ff]/60 mix-blend-multiply dark:mix-blend-screen"
            style={{ animationDuration: "2.8s", animationDirection: "reverse", animationIterationCount: 3 }}
          >
            {text}
          </span>
        </>
      )}
    </Tag>
  )
}
