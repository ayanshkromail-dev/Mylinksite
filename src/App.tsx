import { ThemeProvider } from "@/hooks/useTheme"
import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { GearGrid } from "@/components/GearGrid"
import { Stats } from "@/components/Stats"
import { HowItWorks } from "@/components/HowItWorks"
import { Testimonials } from "@/components/Testimonials"
import { FinalCTA } from "@/components/FinalCTA"
import { Footer } from "@/components/Footer"
import { ScanLine } from "@/components/ScanLine"

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        <ScanLine />
        <Navbar />
        <main>
          <Hero />
          <Features />
          <GearGrid />
          <Stats />
          <HowItWorks />
          <Testimonials />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
