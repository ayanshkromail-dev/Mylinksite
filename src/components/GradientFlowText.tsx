import { cn } from "@/lib/utils"

interface GradientFlowTextProps {
  text: string
  className?: string
  as?: "span" | "h1" | "h2" | "h3"
}

export function GradientFlowText({ text, className, as = "span" }: GradientFlowTextProps) {
  const Tag = as
  return (
    <Tag className={cn("gradient-flow-text animate-gradient-flow", className)}>
      {text}
    </Tag>
  )
}
