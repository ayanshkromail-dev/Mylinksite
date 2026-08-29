import { Star } from "lucide-react"
import { useTilt } from "@/hooks/useTilt"
import { useInView } from "@/hooks/useInView"
import { SplitReveal } from "@/components/SplitReveal"
import { cn } from "@/lib/utils"

const REVIEWS = [
  {
    name: "Marcus T.",
    role: "Subscriber, 3 years",
    quote:
      "Swapped my $150 keyboard for the $55 pick from this list and genuinely can't tell the difference in a ranked match.",
  },
  {
    name: "Priya D.",
    role: "Work-from-home viewer",
    quote:
      "The desk setup episode saved me from buying a $400 standing desk. The $190 pick has lasted two years with zero issues.",
  },
  {
    name: "Owen R.",
    role: "Subscriber, 1 year",
    quote:
      "Appreciate that they show the actual benchmark numbers instead of just saying 'trust me.' Bought three items off this list.",
  },
]

function ReviewCard({ name, role, quote, index }: (typeof REVIEWS)[number] & { index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 5, scale: 1.01 })
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.2 })

  const setRefs = (node: HTMLDivElement | null) => {
    tiltRef.current = node
    viewRef.current = node
  }

  return (
    <div
      ref={setRefs}
      className={cn("liquid-glass rounded-2xl p-7 flex flex-col", inView && "animate-fade-rise")}
      style={{ opacity: inView ? undefined : 0, animationDelay: `${index * 100}ms` }}
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
        ))}
      </div>
      <p className="text-sm leading-relaxed mb-6 flex-1">&ldquo;{quote}&rdquo;</p>
      <div>
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-xs text-muted-foreground">{role}</p>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="container">
        <div className="max-w-xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 block">
            Viewer reviews
          </span>
          <SplitReveal
            text="Real feedback from people who bought the picks."
            as="h2"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <ReviewCard key={review.name} {...review} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
