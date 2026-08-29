import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

interface SplitRevealProps {
  text: string
  className?: string
  wordClassName?: string
  staggerMs?: number
  as?: "p" | "span" | "h2" | "h3"
}

export function SplitReveal({
  text,
  className,
  wordClassName,
  staggerMs = 60,
  as = "p",
}: SplitRevealProps) {
  const { ref, inView } = useInView<HTMLParagraphElement>({ threshold: 0.3 })
  const words = text.split(" ")
  const Tag = as

  return (
    <Tag ref={ref as never} className={cn("overflow-hidden", className)}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden mr-[0.28em]">
          <span
            className={cn(
              "inline-block will-change-transform",
              inView && "animate-fade-rise",
              wordClassName
            )}
            style={{
              opacity: inView ? undefined : 0,
              animationDelay: inView ? `${i * staggerMs}ms` : undefined,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  )
}
