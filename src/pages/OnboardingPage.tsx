import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Palette, Database, Bot, MapPin, ChevronRight, ChevronLeft, Hand, Handshake, Sparkles, Building2, User, Globe, Briefcase, Users, Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const howItWorksCards = [
  { icon: Palette, title: "Brand it as yours", desc: "Your logo, colors, domain, and tone — applied across every customer touchpoint." },
  { icon: Database, title: "Connect your inventory", desc: "We plug into 400+ sources plus any GDS or supplier feeds you already use." },
  { icon: Bot, title: "Launch your AI fleet", desc: "Supervise hundreds of concurrent customer conversations from a single console." },
];

const autonomyLevels = [
  { label: "Suggest only", desc: "AI surfaces options; your agents close every booking.", value: 0, icon: Hand },
  { label: "Book within rules", desc: "AI books inside agency policy; humans approve exceptions.", value: 50, icon: Handshake },
  { label: "Full autopilot", desc: "AI books, rebooks, and files claims end-to-end.", value: 100, icon: Sparkles },
];

const profileFields = [
  { key: "agencyName", label: "Agency Name", placeholder: "Sunrise Travel", icon: Building2 },
  { key: "name", label: "Your Name", placeholder: "Alex Johnson", icon: User },
  { key: "role", label: "Your Role", placeholder: "Operations Lead", icon: Briefcase },
  { key: "website", label: "Agency Website", placeholder: "sunrisetravel.com", icon: Globe },
  { key: "teamSize", label: "Team Size", placeholder: "e.g. 12 agents", icon: Users },
  { key: "markets", label: "Primary Markets", placeholder: "e.g. US, EU, LatAm", icon: MapPin },
];

const OnboardingPage = () => {
  const [step, setStep] = useState(0);
  const [autonomy, setAutonomy] = useState(50);
  const [profile, setProfile] = useState<Record<string, string>>({
    agencyName: "", name: "", role: "", website: "", teamSize: "", markets: "",
  });
  const [avatarPreview, setAvatarPreview] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAvatarPreview(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />

      {/* Progress */}
      <div className="px-6 pt-8 pb-4">
        <div className="max-w-lg mx-auto flex gap-2">
          {[0, 1, 2].map(i => (
            <div key={i} className={`flex-1 h-2 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-secondary"}`} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="s0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl font-extrabold text-foreground mb-2">How Catch Flights works for your agency</h2>
                  <p className="text-muted-foreground">Three steps to a white-labeled AI fleet</p>
                </div>
                <div className="space-y-4">
                  {howItWorksCards.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
                      className="bg-card rounded-2xl p-5 border border-border shadow-sm flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <card.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground mb-1">{card.title}</h3>
                        <p className="text-sm text-muted-foreground">{card.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-extrabold text-foreground mb-2">Set up your agency</h2>
                  <p className="text-muted-foreground">We'll use this to brand and configure your console</p>
                </div>

                {/* Logo / Avatar */}
                <div className="flex flex-col items-center gap-2">
                  <button onClick={() => fileInputRef.current?.click()} className="relative group">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={avatarPreview} />
                      <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                        {profile.agencyName ? profile.agencyName.split(" ").map(n => n[0]).join("").slice(0, 2) : <Building2 className="w-8 h-8" />}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </button>
                  <p className="text-xs text-muted-foreground">Upload your agency logo</p>
                </div>

                {/* Fields */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm space-y-4">
                  {profileFields.map((field, i) => (
                    <motion.div key={field.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">{field.label}</label>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <field.icon className="w-4 h-4 text-primary" />
                        </div>
                        <input
                          value={profile[field.key]}
                          onChange={(e) => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                          placeholder={field.placeholder}
                          className="flex-1 h-11 px-4 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl font-extrabold text-foreground mb-2">Set your AI autonomy default</h2>
                  <p className="text-muted-foreground">How much should the AI do without a human in the loop? You can change this anytime per agent.</p>
                </div>
                <div className="space-y-3">
                  {autonomyLevels.map((level, i) => (
                    <motion.button
                      key={level.value}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      onClick={() => setAutonomy(level.value)}
                      className={`w-full text-left rounded-2xl p-5 border-2 transition-all flex items-start gap-4 ${
                        autonomy === level.value
                          ? "border-primary bg-primary/5 shadow-md"
                          : "border-border bg-card hover:border-primary/30"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        autonomy === level.value ? "bg-primary/15" : "bg-secondary"
                      }`}>
                        <level.icon className={`w-6 h-6 ${autonomy === level.value ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <div>
                        <h3 className={`font-bold mb-1 ${autonomy === level.value ? "text-primary" : "text-foreground"}`}>
                          {level.label}
                        </h3>
                        <p className="text-sm text-muted-foreground">{level.desc}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-6 pb-10">
        <div className="max-w-lg mx-auto flex justify-between">
          <Button variant="ghost" onClick={() => setStep(s => s - 1)} disabled={step === 0} className="gap-2">
            <ChevronLeft className="w-5 h-5" /> Back
          </Button>
          {step < 2 ? (
            <Button onClick={() => setStep(s => s + 1)} className="gap-2">
              Next <ChevronRight className="w-5 h-5" />
            </Button>
          ) : (
            <Button onClick={() => { window.location.href = "/dashboard"; }} className="gap-2">
              Launch Console <ChevronRight className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
