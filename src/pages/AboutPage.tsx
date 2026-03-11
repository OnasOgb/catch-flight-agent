import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plane, Radar, User, Shield, Scroll, Scale, Brain, Lock } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const AboutPage = () => (
  <div className="min-h-screen bg-background">
    <header className="flex items-center justify-between px-6 py-3 border-b border-border glass-surface">
      <a href="/dashboard" className="flex items-center gap-3">
        <Plane className="w-5 h-5 text-primary" />
        <span className="font-bold font-display text-lg gradient-neon-text">Catch Flights</span>
      </a>
      <nav className="flex items-center gap-1">
        {[
          { label: "Dashboard", href: "/dashboard", icon: Radar },
          { label: "Profile", href: "/profile", icon: User },
          { label: "About", href: "/about", icon: Shield },
        ].map(item => (
          <a key={item.label} href={item.href}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${item.href === "/about" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
            <item.icon className="w-3.5 h-3.5" />{item.label}
          </a>
        ))}
      </nav>
    </header>

    <div className="max-w-3xl mx-auto px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display gradient-neon-text mb-2">About Catch Flights</h1>
        <p className="text-muted-foreground text-sm font-mono mb-8">Autonomous AI Travel • Established 2026</p>
      </motion.div>

      <Tabs defaultValue="mission" className="space-y-6">
        <TabsList className="bg-secondary/50 border border-border">
          <TabsTrigger value="mission" className="font-mono text-xs"><Plane className="w-3.5 h-3.5 mr-1.5" />Mission</TabsTrigger>
          <TabsTrigger value="tos" className="font-mono text-xs"><Scroll className="w-3.5 h-3.5 mr-1.5" />Terms of Service</TabsTrigger>
          <TabsTrigger value="governance" className="font-mono text-xs"><Lock className="w-3.5 h-3.5 mr-1.5" />Governance</TabsTrigger>
        </TabsList>

        <TabsContent value="mission" className="space-y-6">
          <div className="gradient-card rounded-xl p-8 border border-border space-y-6">
            <h2 className="text-2xl font-bold font-display text-foreground">Zero-Touch Travel</h2>
            <p className="text-muted-foreground leading-relaxed">
              Catch Flights was built on a single belief: <span className="text-primary font-semibold">travel should execute itself</span>. 
              Our agentic AI doesn't just search—it catches, books, and manages your entire travel lifecycle autonomously.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              {[
                { stat: "400+", label: "Sources Scanned" },
                { stat: "< 3s", label: "Avg. Catch Time" },
                { stat: "99.2%", label: "Uptime SLA" },
              ].map((s, i) => (
                <div key={i} className="text-center p-4 bg-secondary/50 rounded-xl border border-border">
                  <p className="text-2xl font-bold text-primary font-display">{s.stat}</p>
                  <p className="text-xs text-muted-foreground font-mono">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tos">
          <div className="gradient-card rounded-xl p-8 border border-border">
            <h2 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary" /> AI-Native Terms of Service
            </h2>
            <Accordion type="single" collapsible className="space-y-2">
              {[
                {
                  title: "Agentic Mandate",
                  icon: Brain,
                  content: "By setting your Autonomy Level to 'Semi-Auto' or 'Full Agentic,' you grant Catch Flights limited Power of Attorney to execute bookings, modifications, and cancellations on your behalf within the guardrails you define. This mandate is revocable at any time."
                },
                {
                  title: "Hallucination Disclaimer",
                  icon: Shield,
                  content: "While our agents achieve 99.7% factual accuracy, AI systems may occasionally produce inaccurate information. You must verify the Pre-Flight Checklist (baggage, visa, schedule) before confirming any booking. Catch Flights is not liable for unverified information."
                },
                {
                  title: "Liability & EU AI Act Compliance",
                  icon: Scale,
                  content: "Catch Flights operates as a 'high-risk AI system' under the EU AI Act for financial transactions. We maintain full audit trails, human oversight mechanisms, and model transparency. For transactions exceeding €5,000, human confirmation is mandatory regardless of autonomy settings."
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-lg px-4 bg-secondary/30">
                  <AccordionTrigger className="text-sm font-display text-foreground hover:no-underline">
                    <span className="flex items-center gap-2"><item.icon className="w-4 h-4 text-primary" />{item.title}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </TabsContent>

        <TabsContent value="governance">
          <div className="gradient-card rounded-xl p-8 border border-border space-y-6">
            <h2 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" /> Model Governance
            </h2>
            <div className="space-y-4">
              {[
                { title: "Data Isolation", desc: "Your travel data is never used for model training. All inference runs in isolated containers with no cross-tenant data access." },
                { title: "Model Transparency", desc: "Every AI decision is logged in your Security Audit with the model used, timestamp, and reasoning chain. Full XAI (Explainable AI) is available on every recommendation." },
                { title: "NHI Governance", desc: "Non-Human Identity profiles are governed by industry-standard credential rotation, least-privilege access, and real-time anomaly detection for financial transactions." },
              ].map((item, i) => (
                <div key={i} className="p-4 bg-secondary/50 rounded-xl border border-border">
                  <h3 className="text-sm font-semibold font-display text-foreground mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  </div>
);

export default AboutPage;
