import { useInView } from "@/hooks/useInView"
import { SplitReveal } from "@/components/SplitReveal"
import { cn } from "@/lib/utils"

const STEPS = [
  {
    number: "01",
    title: "Latency testing",
    body: "Every keyboard, mouse, and headset gets run through polling-rate and input-lag benchmarks against gear at every price point.",
  },
  {
    number: "02",
    title: "Eliminating brand markup",
    body: "We trace products back to shared OEM manufacturing lines to find where you're paying for engineering versus paying for a logo.",
  },
  {
    number: "03",
    title: "Checking durability",
    body: "Switches get cycle-tested, cables get flex-tested, and hinges get stress-tested so budget doesn't mean short-lived.",
  },
  {
    number: "04",
    title: "Linking directly to Amazon",
    body: "No affiliate mazes or redirect chains — every recommendation links straight to the exact listing we tested.",
  },
]

function Step({ number, title, body, index }: (typeof STEPS)[number] & { index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 })
  return (
    <div
      ref={ref}
      className={cn("flex gap-6 lg:gap-10", inView && "animate-slide-in-left")}
      style={{ opacity: inView ? undefined : 0, animationDelay: `${index * 120}ms` }}
    >
      <div className="flex flex-col items-center">
        <span className="font-display text-2xl font-extrabold text-primary/40">{number}</span>
        {index < STEPS.length - 1 && <span className="w-px flex-1 bg-border mt-3" />}
      </div>
      <div className="pb-14">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed max-w-xl">{body}</p>
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section className="relative py-28">
      <div className="container">
        <div className="max-w-xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 block">
            Our process
          </span>
          <SplitReveal
            text="How we pick gear that actually holds up."
            as="h2"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          />
        </div>

        <div className="max-w-2xl">
          {STEPS.map((step, i) => (
            <Step key={step.number} {...step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
