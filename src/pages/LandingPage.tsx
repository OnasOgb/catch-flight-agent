import { motion } from "framer-motion";
import {
  Plane,
  Bot,
  Users,
  Building2,
  ShieldCheck,
  Headphones,
  Zap,
  ArrowRight,
  Check,
  MessageSquare,
  Globe,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const advantages = [
  {
    icon: Zap,
    title: "Match OTA speed without losing the human touch",
    desc: "An AI agent answers instantly, 24/7, searching 400+ sources in under 3 seconds. Your team stays in the loop to supervise, override, and close high-value bookings.",
  },
  {
    icon: Users,
    title: "Scale throughput without scaling headcount",
    desc: "One human supervises an AI fleet handling hundreds of simultaneous inquiries. Serve far more customers at a fraction of the operational cost.",
  },
  {
    icon: Building2,
    title: "Keep the brand and the customer relationship",
    desc: "Fully white-labeled under your agency's name, logo, and domain. You own the experience, the data, and the ongoing relationship — no leakage to OTAs.",
  },
  {
    icon: ShieldCheck,
    title: "Deliver expertise OTAs can't",
    desc: "Built-in visa eligibility, baggage rules, price locks, and full trip-lifecycle management — the consultative value travelers lose on DIY platforms.",
  },
  {
    icon: Headphones,
    title: "Win on accountability and support",
    desc: "When flights are delayed or canceled, a real agency stands behind the booking — powered by AI that proactively rebooks and files compensation claims.",
  },
];

const whiteLabelSteps = [
  { title: "Brand it as yours", desc: "Your logo, colors, domain, and tone of voice — applied across every touchpoint in minutes." },
  { title: "Connect your inventory", desc: "We plug into 400+ sources and any GDS or supplier feeds you already use." },
  { title: "Launch your AI fleet", desc: "Your team supervises the AI from a single dashboard. Override, intervene, or close bookings anytime." },
];

const chatMockup = [
  { role: "user", text: "Need NYC → Lisbon for 2, Oct 12–19, under $700pp." },
  { role: "agent", text: "Searching 400+ sources… found 3 great options. TAP nonstop $612, Delta 1-stop $589, United premium economy $898." },
  { role: "user", text: "Do we need a visa?" },
  { role: "agent", text: "US passport holders: no visa for stays under 90 days. ETIAS launches 2026 — I'll flag it then. Want me to lock $589?" },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Plane className="w-5 h-5 text-primary" />
            </div>
            <span className="font-extrabold text-lg text-foreground">Catch a Flight</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-muted-foreground">
            <a href="#problem" className="hover:text-foreground transition">Why now</a>
            <a href="#advantages" className="hover:text-foreground transition">Platform</a>
            <a href="#how" className="hover:text-foreground transition">White-label</a>
            <a href="#proof" className="hover:text-foreground transition">Results</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="/auth" className="hidden sm:inline-flex text-sm font-semibold text-muted-foreground hover:text-foreground px-3 py-2">
              Sign in
            </a>
            <Button asChild size="sm" className="h-10 px-4">
              <a href="#demo">Request demo <ArrowRight className="w-4 h-4 ml-1" /></a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="bg-primary/10 text-primary border-0 mb-5 font-semibold">
              <Sparkles className="w-3.5 h-3.5 mr-1" /> White-label AI for travel agencies
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
              The AI travel agent that works under your brand.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Catch a Flight gives traditional travel agencies the speed and scale of the biggest OTAs — without losing the trust, expertise, and human accountability that make you irreplaceable.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="h-12 px-6 text-base">
                <a href="#demo">Request a demo <ArrowRight className="w-5 h-5 ml-1" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <a href="/dashboard">See the live product</a>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Live in 2 weeks</span>
              <span className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Your brand, your domain</span>
            </div>
          </motion.div>

          {/* Chat mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="bg-card rounded-3xl border border-border shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-secondary/40">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Sunrise Travel Assistant</p>
                    <p className="text-[10px] text-muted-foreground">powered by Catch a Flight</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs text-success font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Online
                </span>
              </div>
              <div className="p-5 space-y-3 bg-background">
                {chatMockup.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="border-t border-border p-3 flex items-center gap-2 bg-card">
                <div className="flex-1 h-10 rounded-xl bg-secondary px-4 flex items-center text-sm text-muted-foreground">
                  Ask anything…
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card rounded-2xl border border-border shadow-lg px-4 py-3 hidden sm:flex items-center gap-3">
              <Globe className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Searched</p>
                <p className="text-sm font-bold text-foreground">412 sources · 2.4s</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="border-t border-border bg-secondary/30">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-20 text-center">
          <Badge variant="outline" className="mb-4 font-semibold">The problem</Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Agencies are losing to OTAs they can't outspend.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Booking.com, Expedia, Kayak, and Google Flights win on speed and scale. Traditional agencies win on trust and expertise — but only when a customer waits long enough to talk to a human. By then, most have already clicked "book" somewhere else.
          </p>
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {[
              { stat: "73%", label: "of travelers start on an OTA" },
              { stat: "< 60s", label: "average attention span before bouncing" },
              { stat: "1:1", label: "ratio agencies are stuck serving customers at" },
            ].map((s, i) => (
              <div key={i} className="bg-card rounded-2xl border border-border p-6">
                <p className="text-3xl font-extrabold text-foreground">{s.stat}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge variant="outline" className="mb-4 font-semibold">The platform</Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Five ways Catch a Flight makes your agency competitive again.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Built specifically to turn traditional agencies into AI-supervising operations that out-deliver OTAs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {advantages.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-card rounded-2xl border border-border p-7 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <a.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">{a.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
          <div className="bg-primary text-primary-foreground rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <Sparkles className="w-7 h-7 mb-4 opacity-90" />
              <h3 className="text-lg font-bold mb-2">See it in your brand.</h3>
              <p className="text-sm opacity-90 leading-relaxed">
                We'll spin up a branded demo using your logo, colors, and a sample of your inventory in under a week.
              </p>
            </div>
            <Button asChild variant="secondary" className="mt-6 self-start">
              <a href="#demo">Book a walkthrough <ArrowRight className="w-4 h-4 ml-1" /></a>
            </Button>
          </div>
        </div>
      </section>

      {/* How white-labeling works */}
      <section id="how" className="border-t border-border bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-4 font-semibold">How white-labeling works</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Your brand. Your domain. Our engine.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Catch a Flight deploys under your identity in three steps. We stay invisible — you stay accountable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {whiteLabelSteps.map((s, i) => (
              <div key={i} className="bg-card rounded-2xl border border-border p-7 relative">
                <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-extrabold text-lg mb-4">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof / stats */}
      <section id="proof" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-24">
        <div className="bg-card rounded-3xl border border-border p-10 md:p-14 text-center">
          <Badge variant="outline" className="mb-4 font-semibold">Built for OTA-grade performance</Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight max-w-2xl mx-auto">
            Numbers that move customers from "browsing" to "booked".
          </h2>
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {[
              { stat: "400+", label: "flight & inventory sources" },
              { stat: "< 3s", label: "average search response time" },
              { stat: "100s", label: "concurrent AI conversations per agent" },
            ].map((s, i) => (
              <div key={i} className="p-6">
                <p className="text-5xl font-extrabold text-primary">{s.stat}</p>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="demo" className="border-t border-border bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-20 md:py-24 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Ready to put your agency back on the front foot?
          </h2>
          <p className="mt-5 text-lg opacity-90 max-w-2xl mx-auto">
            Get a personalized demo with your logo, your colors, and a sample of your inventory. We'll show you exactly how Catch a Flight performs against the OTAs you compete with.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="h-12 px-7 text-base">
              <a href="mailto:demo@catchaflight.ai">Request a demo <ArrowRight className="w-5 h-5 ml-1" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href="/dashboard">Try the live product</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-primary" />
            <span className="font-extrabold text-foreground">Catch a Flight</span>
            <span className="text-sm text-muted-foreground ml-2">White-label AI for travel agencies.</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="/about" className="hover:text-foreground transition">About</a>
            <a href="/auth" className="hover:text-foreground transition">Sign in</a>
            <a href="mailto:demo@catchaflight.ai" className="hover:text-foreground transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
