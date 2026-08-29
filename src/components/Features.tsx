import { Gauge, ShieldCheck, Wallet, Headphones } from "lucide-react"
import { useTilt } from "@/hooks/useTilt"
import { useInView } from "@/hooks/useInView"
import { SplitReveal } from "@/components/SplitReveal"
import { cn } from "@/lib/utils"

const FEATURES = [
  {
    icon: Gauge,
    title: "Benchmarked, not guessed",
    body: "Every pick is latency-tested and compared against gear 3x the price before it makes the list.",
  },
  {
    icon: Wallet,
    title: "Zero brand markup",
    body: "We strip out the premium you pay for a logo and point you to the OEM factories doing the same work.",
  },
  {
    icon: ShieldCheck,
    title: "Durability checked",
    body: "Switches, hinges, and cables get a stress pass so 'budget' never means 'disposable.'",
  },
  {
    icon: Headphones,
    title: "Built for both worlds",
    body: "Picks work double duty — competitive gaming at night, video calls and deep work during the day.",
  },
]

function FeatureCard({ icon: Icon, title, body, index }: (typeof FEATURES)[number] & { index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 6, scale: 1.015 })
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.2 })

  const setRefs = (node: HTMLDivElement | null) => {
    tiltRef.current = node
    viewRef.current = node
  }

  return (
    <div
      ref={setRefs}
      className={cn(
        "liquid-glass rounded-2xl p-7",
        inView && "animate-fade-rise"
      )}
      style={{ opacity: inView ? undefined : 0, animationDelay: `${index * 100}ms` }}
    >
      <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
    </div>
  )
}

export function Features() {
  return (
    <section className="relative py-28">
      <div className="container">
        <div className="max-w-xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 block">
            Why trust the list
          </span>
          <SplitReveal
            text="Max performance doesn't require max spend."
            as="h2"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
