import { useEffect, useState } from "react"
import { Moon, Sun, Sparkles } from "lucide-react"
import { useTheme } from "@/hooks/useTheme"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { label: "Top Recommendations", href: "#gear" },
  { label: "Keyboards", href: "#gear?cat=Keyboards" },
  { label: "Audio", href: "#gear?cat=Audio" },
  { label: "Mice", href: "#gear?cat=Mice" },
  { label: "Desk Setup", href: "#gear?cat=Desk%20Setup" },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-30 transition-all duration-300",
        scrolled ? "liquid-glass border-b border-border py-3" : "py-5 bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="font-display font-extrabold text-lg tracking-tight">
            Nexora Tech<span className="text-primary">™</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full liquid-glass px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" />
            YouTube Vault
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="relative h-10 w-10 rounded-full liquid-glass flex items-center justify-center transition-transform hover:scale-105"
          >
            <Sun
              className={cn(
                "h-[18px] w-[18px] absolute transition-all duration-300",
                theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
              )}
            />
            <Moon
              className={cn(
                "h-[18px] w-[18px] absolute transition-all duration-300",
                theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"
              )}
            />
          </button>
          <Button variant="glass" size="sm" className="hidden sm:inline-flex animate-glow-pulse" asChild>
            <a href="#gear">View All Gear</a>
          </Button>
        </div>
      </nav>
    </header>
  )
}
