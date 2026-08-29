import { useCountUp } from "@/hooks/useCountUp"
import { useInView } from "@/hooks/useInView"

const STATS = [
  { end: 100, prefix: "", suffix: "+", label: "Products benchmarked" },
  { end: 0, prefix: "", suffix: "%", label: "Paid bias" },
  { end: 100, prefix: "< $", suffix: "", label: "Avg price" },
  { end: 50, prefix: "", suffix: "k+", label: "Viewers" },
]

function StatBlock({ end, prefix, suffix, label, start }: (typeof STATS)[number] & { start: boolean }) {
  const value = useCountUp(end, start)
  return (
    <div className={start ? "animate-counter-bounce" : undefined}>
      <div className="font-display text-4xl sm:text-5xl font-extrabold text-primary mb-2 tabular-nums">
        {prefix}
        {value}
        {suffix}
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

export function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 })

  return (
    <section className="relative py-24">
      <div className="container">
        <div
          ref={ref}
          className="liquid-glass rounded-3xl px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center"
        >
          {STATS.map((stat) => (
            <StatBlock key={stat.label} {...stat} start={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
