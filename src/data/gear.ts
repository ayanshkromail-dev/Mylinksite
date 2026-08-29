export type GearCategory = "Keyboards" | "Audio" | "Mice" | "Desk Setup"

export interface GearItem {
  id: string
  title: string
  category: GearCategory
  badge: string
  price: string
  rating: number
  image: string
  description: string
  tags: string[]
  amazonUrl: string
}

export const gearItems: GearItem[] = [
  {
    id: "kb-01",
    title: "Vortex 60% Mechanical Keyboard",
    category: "Keyboards",
    badge: "Best Value Keyboard",
    price: "$54.99",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    description:
      "Hot-swappable switches, 1ms polling, and a compact 60% layout that clears desk space without sacrificing travel feel.",
    tags: ["Hot-swap", "1ms polling", "RGB"],
    amazonUrl: "https://www.amazon.com/s?k=vortex+60+mechanical+keyboard",
  },
  {
    id: "kb-02",
    title: "Aetherboard TKL Wireless",
    category: "Keyboards",
    badge: "Best Wireless Pick",
    price: "$69.99",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1595225476474-1eb56e6b3a1b?auto=format&fit=crop&w=800&q=80",
    description:
      "Tenkeyless wireless board with a 2.4GHz low-latency dongle and a 4000mAh battery rated for 200+ hours.",
    tags: ["Wireless", "200hr battery", "TKL"],
    amazonUrl: "https://www.amazon.com/s?k=tkl+wireless+mechanical+keyboard",
  },
  {
    id: "kb-03",
    title: "Coreline Low-Profile Board",
    category: "Keyboards",
    badge: "Best for Work",
    price: "$44.99",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
    description:
      "Quiet, low-profile switches built for open offices and long writing sessions without the mechanical click.",
    tags: ["Quiet switches", "Slim profile"],
    amazonUrl: "https://www.amazon.com/s?k=low+profile+quiet+keyboard",
  },
  {
    id: "hs-01",
    title: "Frostbyte Pro Wireless Headset",
    category: "Audio",
    badge: "Best Value Headset",
    price: "$59.99",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=800&q=80",
    description:
      "50mm drivers, a detachable mic with noise gating, and 30-hour battery life for marathon sessions or back-to-back calls.",
    tags: ["30hr battery", "Noise-gated mic"],
    amazonUrl: "https://www.amazon.com/s?k=wireless+gaming+headset+under+60",
  },
  {
    id: "hs-02",
    title: "Nimbus ANC Studio Headphones",
    category: "Audio",
    badge: "Best for Focus Work",
    price: "$79.99",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
    description:
      "Active noise cancellation tuned for open offices, with a flat response that works equally well for calls and mixing.",
    tags: ["ANC", "40hr battery", "USB-C"],
    amazonUrl: "https://www.amazon.com/s?k=anc+headphones+work+from+home",
  },
  {
    id: "hs-03",
    title: "Circuit Lite Wired Headset",
    category: "Audio",
    badge: "Best Budget Pick",
    price: "$29.99",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
    description:
      "No dongle, no battery anxiety — a wired 3.5mm headset that punches well above its price for voice clarity.",
    tags: ["Wired", "Boom mic", "Under $30"],
    amazonUrl: "https://www.amazon.com/s?k=budget+wired+gaming+headset",
  },
  {
    id: "ms-01",
    title: "Raptor 26K Lightweight Mouse",
    category: "Mice",
    badge: "Pro Mouse Pick",
    price: "$39.99",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
    description:
      "A 63g shell with a 26,000 DPI optical sensor — the same sensor class used in podium-tier competitive mice.",
    tags: ["63g", "26K DPI", "Optical switches"],
    amazonUrl: "https://www.amazon.com/s?k=lightweight+gaming+mouse+26000+dpi",
  },
  {
    id: "ms-02",
    title: "Glidewell Ergo Work Mouse",
    category: "Mice",
    badge: "Best for Work",
    price: "$34.99",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
    description:
      "Vertical grip that keeps wrist strain down through long workdays, with silent clicks for shared spaces.",
    tags: ["Ergonomic", "Silent clicks"],
    amazonUrl: "https://www.amazon.com/s?k=ergonomic+vertical+mouse+silent",
  },
  {
    id: "ms-03",
    title: "Vantage Wireless Symmetrical",
    category: "Mice",
    badge: "Best Wireless Value",
    price: "$44.99",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
    description:
      "A symmetrical shape that suits claw and palm grips alike, paired with a 70-hour wireless battery life.",
    tags: ["Wireless", "70hr battery"],
    amazonUrl: "https://www.amazon.com/s?k=wireless+symmetrical+gaming+mouse",
  },
  {
    id: "ds-01",
    title: "Basalt Adjustable Standing Desk",
    category: "Desk Setup",
    badge: "Best Desk Upgrade",
    price: "$189.99",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80",
    description:
      "Dual-motor height adjustment from 24\" to 50\" with a memory controller for switching between sit and stand presets.",
    tags: ["Dual motor", "Memory presets"],
    amazonUrl: "https://www.amazon.com/s?k=affordable+standing+desk",
  },
  {
    id: "ds-02",
    title: "Anchorpoint Monitor Arm",
    category: "Desk Setup",
    badge: "Best Value Arm",
    price: "$32.99",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80",
    description:
      "Gas-spring arm that holds up to a 32\" display, freeing up desk space and fixing eye-level height in seconds.",
    tags: ["Gas spring", "Up to 32in"],
    amazonUrl: "https://www.amazon.com/s?k=gas+spring+monitor+arm",
  },
  {
    id: "ds-03",
    title: "Lumen Bar Screen Light",
    category: "Desk Setup",
    badge: "Best for Eye Strain",
    price: "$27.99",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1616763355603-9755a640a287?auto=format&fit=crop&w=800&q=80",
    description:
      "A clip-on monitor light bar with asymmetric optics that lights your desk without glaring back at the screen.",
    tags: ["Asymmetric optics", "USB-C powered"],
    amazonUrl: "https://www.amazon.com/s?k=monitor+light+bar",
  },
]

export const gearCategories: GearCategory[] = ["Keyboards", "Audio", "Mice", "Desk Setup"]
