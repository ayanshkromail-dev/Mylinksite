import { ArrowRight } from "lucide-react"
import { useTilt } from "@/hooks/useTilt"
import { GradientFlowText } from "@/components/GradientFlowText"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  const tiltRef = useTilt<HTMLDivElement>({ max: 4, scale: 1.005 })

  return (
    <section className="relative py-24">
      <div className="container">
        <div
          ref={tiltRef}
          className="liquid-glass rounded-3xl px-8 py-16 sm:py-20 text-center max-w-3xl mx-auto animate-glow-pulse"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to upgrade without{" "}
            <GradientFlowText text="the markup?" as="span" />
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-9">
            Browse every tested pick and jump straight to the exact Amazon listing we benchmarked —
            no affiliate mazes, no guesswork.
          </p>
          <Button size="lg" asChild>
            <a href="#gear">
              Browse Amazon Picks
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
