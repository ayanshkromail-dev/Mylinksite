import { gearCategories } from "@/data/gear"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border py-16">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <span className="font-display font-extrabold text-lg tracking-tight block mb-3">
              Nexora Tech<span className="text-primary">™</span>
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Independent gaming &amp; work tech recommendations, benchmarked on camera and posted
              to YouTube every week.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Gear categories</h4>
            <ul className="space-y-2.5">
              {gearCategories.map((category) => (
                <li key={category}>
                  <a
                    href="#gear"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Channel</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  YouTube channel
                </a>
              </li>
              <li>
                <a href="#top" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Latest tests
                </a>
              </li>
              <li>
                <a href="#gear" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  All recommendations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Disclosure</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              As an Amazon Associate, Nexora Tech may earn from qualifying purchases. Ratings and
              picks are never influenced by affiliate commission.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Nexora Tech. All rights reserved.</span>
          <span>Not affiliated with or endorsed by Amazon.com, Inc.</span>
        </div>
      </div>
    </footer>
  )
}
