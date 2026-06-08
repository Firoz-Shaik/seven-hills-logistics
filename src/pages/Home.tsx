import { useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import {
  Package, Zap, Truck, PackageCheck, RotateCcw, Crown,
  ShieldCheck, MapPin, Clock, Boxes, Timer, ArrowRight,
} from "lucide-react";
import { SiFlipkart } from "react-icons/si";

function HeroGraphic() {
  return (
    <div className="relative aspect-square max-w-lg mx-auto">
      <div className="absolute inset-0 rounded-3xl bg-gradient-brand opacity-20 blur-3xl" />
      <svg viewBox="0 0 500 500" className="relative w-full h-full">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.43 0.07 232)" />
            <stop offset="1" stopColor="oklch(0.65 0.09 230)" />
          </linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="oklch(0.65 0.09 230 / 0)" />
            <stop offset="1" stopColor="oklch(0.65 0.09 230 / 0.8)" />
          </linearGradient>
        </defs>
        <circle cx="250" cy="250" r="220" fill="none" stroke="oklch(0.32 0.08 248 / 0.08)" strokeWidth="1" />
        <circle cx="250" cy="250" r="160" fill="none" stroke="oklch(0.32 0.08 248 / 0.10)" strokeWidth="1" />
        <circle cx="250" cy="250" r="100" fill="none" stroke="oklch(0.32 0.08 248 / 0.12)" strokeWidth="1" />
        <path d="M60 380 Q 250 100 440 200" fill="none" stroke="url(#g2)" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M80 120 Q 250 350 440 320" fill="none" stroke="url(#g2)" strokeWidth="2" strokeDasharray="4 6" />
        <g>
          <rect x="170" y="200" width="160" height="100" rx="18" fill="oklch(1 0 0)" stroke="oklch(0.32 0.08 248 / 0.2)" />
          <rect x="170" y="200" width="160" height="100" rx="18" fill="url(#g1)" opacity="0.15" />
          <circle cx="250" cy="240" r="18" fill="url(#g1)" />
          <path d="M242 240 l5 5 l11 -11" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="200" y="270" width="100" height="6" rx="3" fill="oklch(0.32 0.08 248 / 0.2)" />
          <rect x="215" y="282" width="70" height="5" rx="2.5" fill="oklch(0.32 0.08 248 / 0.12)" />
        </g>
        {[
          { x: 60, y: 380 },
          { x: 440, y: 200 },
          { x: 80, y: 120 },
          { x: 440, y: 320 },
          { x: 250, y: 70 },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="14" fill="oklch(0.55 0.11 232 / 0.18)" />
            <circle cx={p.x} cy={p.y} r="6" fill="oklch(0.55 0.11 232)" />
          </g>
        ))}
        <g transform="translate(340 90)">
          <rect width="120" height="44" rx="10" fill="oklch(1 0 0)" stroke="oklch(0.32 0.08 248 / 0.15)" />
          <rect x="10" y="14" width="16" height="16" rx="4" fill="oklch(0.55 0.11 232)" />
          <rect x="34" y="16" width="60" height="5" rx="2.5" fill="oklch(0.32 0.08 248 / 0.25)" />
          <rect x="34" y="25" width="40" height="4" rx="2" fill="oklch(0.32 0.08 248 / 0.15)" />
        </g>
      </svg>
    </div>
  );
}

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const STATS = [
  { value: 23, suffix: " Lakh+", label: "Yearly Deliveries" },
  { value: 1000, suffix: "+", label: "Pincodes in Andhra Pradesh" },
  { value: 400, suffix: "+", label: "Team Members" },
  { value: 98, suffix: "%+", label: "On-Time Delivery Rate" },
  { value: 100, suffix: "%", label: "Secure Transit", static: true },
];

function StatsCounter({
  value,
  suffix,
  label,
  static: isStatic,
}: {
  value: number;
  suffix: string;
  label: string;
  static?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const count = useCountUp(value, 2000, started && !isStatic);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const display = isStatic ? `${value}${suffix}` : `${count}${suffix}`;

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl md:text-4xl font-semibold text-white tracking-tight">
        {display}
      </div>
      <div className="font-sans text-xs text-blue-200 mt-1">{label}</div>
    </div>
  );
}

const PARTNERS = [
  { name: "Flipkart", icon: <SiFlipkart size={18} /> },
  { name: "Amazon", icon: null },
];

const SERVICES = [
  {
    icon: Package,
    title: "E-commerce & D2C",
    desc: "End-to-end delivery services, from standard shipping to same-day and next-day delivery, designed for D2C and E-commerce brands.",
  },
  {
    icon: Zap,
    title: "Hyperlocal Delivery",
    desc: "Rapid deliveries within hours or flexible slots for same-day service. Groceries, medicines and essentials — with real-time tracking across your city.",
  },
  {
    icon: Truck,
    title: "SME & Personal Courier",
    desc: "On-demand pickup and drop within the city for individuals and small businesses. Affordable, reliable, last-mile fleet.",
  },
];

const SOLUTIONS = [
  {
    icon: PackageCheck,
    title: "Express Parcel",
    desc: "Fast, tracked parcel movement across our multi-state node network.",
  },
  {
    icon: RotateCcw,
    title: "Reverse Logistics",
    desc: "Pickup, inspection and re-induction handled with auditable visibility.",
  },
  {
    icon: Crown,
    title: "Prime Delivery",
    desc: "Premium SLA tier for high-value, time-critical orders.",
  },
  {
    icon: Boxes,
    title: "Heavy Goods",
    desc: "Specialised handling for bulky, fragile and oversized shipments.",
  },
  {
    icon: Timer,
    title: "Critical Transit",
    desc: "Time-bound corridors with priority routing and live escalation.",
  },
  {
    icon: MapPin,
    title: "Hyper Local",
    desc: "Low-cost point-to-point courier for groceries, pharma and meals within your city.",
  },
];

const WHY_CARDS = [
  {
    icon: ShieldCheck,
    title: "100% Secure Transit",
    desc: "CCTV-audited hubs and chain-of-custody scans on every leg.",
  },
  {
    icon: MapPin,
    title: "Hyper Local",
    desc: "Dense node coverage across key e-commerce corridors in Andhra Pradesh.",
  },
  {
    icon: Clock,
    title: "Quick Delivery SLAs",
    desc: "Express tiers tuned for D2C and hyperlocal delivery needs.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Reporting",
    desc: "Operational dashboards and predictable escalations.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-sans uppercase tracking-[0.22em] text-accent mb-3">{children}</p>
  );
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [showStickyCta, setShowStickyCta] = useState(true);
  const goContact = () => setLocation("/contact");

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyCta(!entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen select-none">

      <section className="relative overflow-hidden bg-gradient-hero">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.32 0.08 248 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(0.32 0.08 248 / 0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative container-x py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shrink-0" />
              Trusted by India's top e-commerce brands
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              India's trusted Network for {" "}
              <span className="text-gradient">Fast E-commerce Delivery</span>{" "}
               
            </h1>

            <p className="mt-6 text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed">
              From first-mile pickup to last-mile delivery, Seven Hills Logistics powers D2C and
              e-commerce brands with a hyperlocal network, smart tech, and proven scale —
              23 Lakh+ deliveries and counting.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                onClick={goContact}
                data-testid="button-ship-with-us"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-brand text-brand-foreground font-medium shadow-elevated hover:opacity-90 transition"
              >
                Ship with Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>
              <button
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-explore-services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-border text-foreground hover:bg-surface transition"
              >
                Explore Services
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" />
                Same-day &amp; next-day
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                Hyperlocal coverage
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                100% secure transit
              </div>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <HeroGraphic />
          </div>
        </div>
      </section>

      <section className="bg-gradient-brand py-14">
        <div className="container-x">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {STATS.map((s) => (
              <StatsCounter key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface overflow-hidden">
        <div className="container-x mb-10 text-center">
          <Eyebrow>Trusted By</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground">
            India's Biggest E-commerce Platforms
          </h2>
        </div>
        <div className="relative">
          <div className="flex overflow-hidden">
            <div className="flex gap-4 animate-marquee pause-marquee whitespace-nowrap">
              {[...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS].map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 bg-card border border-border rounded-xl px-7 py-3.5 shrink-0 hover:border-accent/50 transition-all shadow-card"
                >
                  {p.icon && <span className="text-accent">{p.icon}</span>}
                  <span className="font-display font-semibold text-sm text-card-foreground">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
        </div>
      </section>

      <section id="services" className="py-24">
        <div className="container-x">
          <div className="text-center mb-16">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
              End-to-End Logistics Solutions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <div
                key={i}
                className="group bg-card border border-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-300 shadow-card hover:shadow-elevated hover:-translate-y-1 flex flex-col"
                data-testid={`card-service-${i}`}
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-200">
                  <svc.icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-3">{svc.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">{svc.desc}</p>
                <button
                  onClick={goContact}
                  data-testid={`button-know-more-${i}`}
                  className="mt-6 text-accent font-medium text-sm flex items-center gap-1 group/btn"
                >
                  Discuss requirements
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="key-solutions" className="py-24 bg-surface">
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <Eyebrow>02 — Specialised</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
                Our Key Solutions
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-md lg:text-right leading-relaxed">
              Specific handling profiles built into our network — pick the SLA that fits your shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTIONS.map((sol, i) => (
              <div
                key={sol.title}
                className="bg-card border border-border rounded-2xl p-7 shadow-card hover:border-accent/50 hover:shadow-elevated transition-all flex flex-col"
                data-testid={`card-solution-${i}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                    <sol.icon size={18} />
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-card-foreground text-[15px] mb-2">
                  {sol.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-seven-hills" className="py-24">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <Eyebrow>03 — Why Seven Hills</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground leading-tight mb-5">
                Built for businesses that can't afford to slow down.
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                We've grown by doing the basics ruthlessly well — speed, scan, security and
                transparency. Every shipment is auditable, every partner brand gets the same
                operational rigor.
              </p>
              <button
                onClick={goContact}
                data-testid="button-discovery-call"
                className="mt-8 group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-brand text-brand-foreground font-medium shadow-elevated hover:opacity-90 transition"
              >
                Book a discovery call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CARDS.map((card, i) => (
                <div
                  key={card.title}
                  className="bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent/50 hover:shadow-elevated transition-all"
                  data-testid={`card-trust-${i}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                    <card.icon size={18} />
                  </div>
                  <h3 className="font-display font-semibold text-card-foreground text-[15px] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-brand shadow-elevated">
            <div
              className="absolute inset-0 opacity-[0.12] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(oklch(1 0 0 / 0.4) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.4) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative px-8 py-12 md:px-14 md:py-16 max-w-2xl">
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-brand-foreground mb-4 leading-tight">
                Ready to scale your delivery operations?
              </h2>
              <p className="text-blue-100/90 text-sm md:text-base leading-relaxed mb-8">
                Talk to our team — we'll map a network plan tailored to your volume, geography and
                SLA needs.
              </p>
              <button
                onClick={goContact}
                data-testid="button-cta-bottom"
                className="group inline-flex items-center gap-2 bg-white hover:bg-surface text-primary font-display font-semibold px-8 py-3.5 rounded-xl text-sm transition-all shadow-elevated"
              >
                Ship with Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {showStickyCta && (
        <div className="fixed bottom-0 left-0 right-0 md:hidden z-40 bg-background border-t border-border p-4 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
          <span className="font-display font-semibold text-foreground text-sm">Ready to Ship?</span>
          <button
            onClick={goContact}
            data-testid="button-sticky-cta"
            className="bg-gradient-brand text-brand-foreground font-semibold px-6 py-2 rounded-lg text-sm shadow-elevated transition-all"
          >
            Contact Us
          </button>
        </div>
      )}
    </div>
  );
}
