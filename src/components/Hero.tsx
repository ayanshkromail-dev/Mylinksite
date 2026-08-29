import { ArrowRight, PlayCircle } from "lucide-react"
import { useParallax } from "@/hooks/useParallax"
import { GlitchText } from "@/components/GlitchText"
import { ParticleField } from "@/components/ParticleField"
import { Button } from "@/components/ui/button"

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwlXH07IWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"

export function Hero() {
  const videoRef = useParallax<HTMLDivElement>(0.15)
  const badgeRef = useParallax<HTMLDivElement>(0.25)
  const headingRef = useParallax<HTMLHeadingElement>(0.35)
  const subtextRef = useParallax<HTMLParagraphElement>(0.45)
  const ctaRef = useParallax<HTMLDivElement>(0.55)
  const proofRef = useParallax<HTMLDivElement>(0.65)

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Video background layer */}
      <div ref={videoRef} className="absolute inset-0 w-full h-full z-0 will-change-transform">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="absolute inset-0" style={{ background: "var(--video-overlay)" }} />
      </div>

      {/* Particle field */}
      <ParticleField />

      {/* Content */}
      <div className="container relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">
          <div ref={badgeRef} className="will-change-transform">
            <span className="inline-flex items-center gap-2 rounded-full liquid-glass px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6 animate-fade-rise">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-glow-pulse" />
              Tested Gaming &amp; Work Gear Recommendations
            </span>
          </div>

          <h1
            ref={headingRef}
            className="will-change-transform text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
          >
            <GlitchText text="Low cost gear for" as="h1" className="block" />
            <GlitchText text="max performance." as="h1" gradient className="block" />
          </h1>

          <p
            ref={subtextRef}
            className="will-change-transform text-lg text-muted-foreground max-w-xl mb-9 animate-fade-rise"
            style={{ animationDelay: "150ms" }}
          >
            Our honest YouTube picks for keyboards, headsets, and mice that deliver premium
            performance without breaking the bank. Direct Amazon links included.
          </p>

          <div ref={ctaRef} className="will-change-transform flex flex-wrap items-center gap-4 mb-14">
            <Button size="lg" className="animate-glow-pulse" asChild>
              <a href="#gear">
                Explore Recommended Gear
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="glass" asChild>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
              >
                <PlayCircle className="h-4 w-4" />
                Watch YouTube Tests
              </a>
            </Button>
          </div>

          <div ref={proofRef} className="will-change-transform flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {["A", "B", "C", "D"].map((letter) => (
                <span
                  key={letter}
                  className="h-8 w-8 rounded-full liquid-glass flex items-center justify-center text-xs font-semibold text-foreground"
                >
                  {letter}
                </span>
              ))}
            </div>
            <span>Trusted by 50k+ viewers picking gear on a budget</span>
          </div>
        </div>
      </div>
    </section>
  )
}
