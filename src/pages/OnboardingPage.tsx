import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Globe, Radar, ShieldCheck, Plane, ChevronRight, ChevronLeft, Fingerprint } from "lucide-react";

const steps = [
  { title: "How It Works", icon: Radar },
  { title: "Travel DNA", icon: Fingerprint },
  { title: "Autonomy Level", icon: ShieldCheck },
];

const howItWorksCards = [
  {
    icon: Globe,
    title: "Global Radar Scanning",
    desc: "Our AI agents continuously scan 400+ sources across airlines, OTAs, and private deals in real-time.",
  },
  {
    icon: Radar,
    title: "Autonomous Catching",
    desc: "When a price drops below your threshold, the agent locks it in—no hesitation, no missed deals.",
  },
  {
    icon: ShieldCheck,
    title: "Disruption Shield",
    desc: "Flight cancelled? The agent auto-rebooks, files EU261 compensation, and notifies you after it's resolved.",
  },
];

const autonomyLevels = [
  { label: "Manual", desc: "Full control. Agent suggests, you confirm every action.", value: 0 },
  { label: "Semi-Auto", desc: "Agent books within your guardrails. Alerts on exceptions.", value: 50 },
  { label: "Full Agentic", desc: "Zero-touch. Agent handles everything autonomously.", value: 100 },
];

const OnboardingPage = () => {
  const [step, setStep] = useState(0);
  const [homeAirport, setHomeAirport] = useState("");
  const [ffNumber, setFfNumber] = useState("");
  const [passportCountry, setPassportCountry] = useState("");
  const [autonomy, setAutonomy] = useState([50]);

  const currentLevel = autonomyLevels.reduce((prev, curr) =>
    Math.abs(curr.value - autonomy[0]) < Math.abs(prev.value - autonomy[0]) ? curr : prev
  );

  const handleFinish = () => {
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 radar-grid opacity-20" />

      {/* Progress bar */}
      <div className="relative z-10 w-full px-6 pt-6">
        <div className="max-w-2xl mx-auto flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className={`flex items-center gap-2 text-xs font-mono ${i <= step ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${i <= step ? "border-primary bg-primary/10 neon-shadow" : "border-border bg-secondary"}`}>
                  <s.icon className="w-4 h-4" />
                </div>
                <span className="hidden sm:inline">{s.title}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-3 ${i < step ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center relative z-10 px-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold font-display gradient-neon-text mb-2">Agent Calibration</h2>
                  <p className="text-muted-foreground text-sm font-mono">Understanding how your AI pilot operates</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {howItWorksCards.map((card, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.15 }}
                      className="glass-surface rounded-xl p-6 border-glow group hover:border-primary/40 transition-all cursor-default"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:neon-shadow transition-all">
                        <card.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold font-display text-foreground text-sm mb-2">{card.title}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed">{card.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold font-display gradient-neon-text mb-2">Travel DNA</h2>
                  <p className="text-muted-foreground text-sm font-mono">Configure your agent's knowledge base</p>
                </div>

                <div className="glass-surface rounded-xl p-8 space-y-6 border-glow max-w-lg mx-auto">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                      <Plane className="w-3 h-3 text-primary" /> Home Airport
                    </label>
                    <input
                      value={homeAirport}
                      onChange={(e) => setHomeAirport(e.target.value)}
                      placeholder="e.g. JFK, LHR, NRT"
                      className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Frequent Flyer #</label>
                    <input
                      value={ffNumber}
                      onChange={(e) => setFfNumber(e.target.value)}
                      placeholder="e.g. AA-123456789"
                      className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                      <ShieldCheck className="w-3 h-3 text-primary" /> Passport Country
                    </label>
                    <input
                      value={passportCountry}
                      onChange={(e) => setPassportCountry(e.target.value)}
                      placeholder="e.g. United States"
                      className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                    <p className="text-xs text-muted-foreground/60 font-mono">Data encrypted • Used for visa checks only</p>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold font-display gradient-neon-text mb-2">Autonomy Level</h2>
                  <p className="text-muted-foreground text-sm font-mono">Set your agent's permission boundary</p>
                </div>

                <div className="glass-surface rounded-xl p-8 space-y-8 border-glow max-w-lg mx-auto">
                  <div className="space-y-4">
                    <Slider
                      value={autonomy}
                      onValueChange={setAutonomy}
                      min={0}
                      max={100}
                      step={50}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs font-mono text-muted-foreground">
                      <span>Manual</span>
                      <span>Semi-Auto</span>
                      <span>Full Agentic</span>
                    </div>
                  </div>

                  <motion.div
                    key={currentLevel.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-6 rounded-xl bg-primary/5 border border-primary/20"
                  >
                    <h3 className="text-xl font-bold text-primary font-display mb-2">{currentLevel.label}</h3>
                    <p className="text-sm text-muted-foreground">{currentLevel.desc}</p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="relative z-10 px-6 pb-8">
        <div className="max-w-2xl mx-auto flex justify-between">
          <Button
            variant="glass"
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>

          {step < 2 ? (
            <Button variant="neon" onClick={() => setStep(s => s + 1)} className="gap-2">
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button variant="neon" onClick={handleFinish} className="gap-2">
              Launch Agent <Plane className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
