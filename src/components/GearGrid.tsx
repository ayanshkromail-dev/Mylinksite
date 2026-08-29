import { useMemo, useState } from "react"
import { ExternalLink, Star } from "lucide-react"
import { gearCategories, gearItems, type GearCategory } from "@/data/gear"
import { useTilt } from "@/hooks/useTilt"
import { useInView } from "@/hooks/useInView"
import { SplitReveal } from "@/components/SplitReveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Filter = GearCategory | "All"

function GearCard({ item, index }: { item: (typeof gearItems)[number]; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 7, scale: 1.02 })
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.15 })

  const setRefs = (node: HTMLDivElement | null) => {
    tiltRef.current = node
    viewRef.current = node
  }

  return (
    <div
      ref={setRefs}
      className={cn(
        "liquid-glass rounded-2xl overflow-hidden flex flex-col",
        inView && "animate-fade-rise"
      )}
      style={{ opacity: inView ? undefined : 0, animationDelay: `${(index % 6) * 80}ms` }}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-background/85 backdrop-blur px-3 py-1 text-[11px] font-semibold text-foreground">
          {item.badge}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h3 className="font-bold leading-snug">{item.title}</h3>
          <span className="shrink-0 font-display font-extrabold text-primary">{item.price}</span>
        </div>

        <div className="flex items-center gap-1 mb-3 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-primary text-primary" />
          {item.rating.toFixed(1)} performance rating
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <Button variant="outline" size="sm" className="mt-auto w-full" asChild>
          <a href={item.amazonUrl} target="_blank" rel="noreferrer sponsored">
            View on Amazon
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </div>
  )
}

export function GearGrid() {
  const [filter, setFilter] = useState<Filter>("All")

  const filtered = useMemo(
    () => (filter === "All" ? gearItems : gearItems.filter((item) => item.category === filter)),
    [filter]
  )

  return (
    <section id="gear" className="relative py-28">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 block">
              The recommendations
            </span>
            <SplitReveal
              text="Every product we'd actually put on our own desk."
              as="h2"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", ...gearCategories] as Filter[]).map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  filter === category
                    ? "bg-primary text-primary-foreground"
                    : "liquid-glass text-muted-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <GearCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
