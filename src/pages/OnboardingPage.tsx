import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Globe, Search, ShieldCheck, Plane, ChevronRight, ChevronLeft, Hand, Handshake, Sparkles, User, MapPin, Phone, Flag, Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const howItWorksCards = [
  { icon: Globe, title: "We scan everything", desc: "Our AI checks 400+ airlines and travel sites to find you the best deals." },
  { icon: Search, title: "We catch the best price", desc: "When a great deal appears, we lock it in for you instantly." },
  { icon: ShieldCheck, title: "We handle problems", desc: "Flight cancelled? We rebook you and file for compensation automatically." },
];

const autonomyLevels = [
  { label: "I decide everything", desc: "We suggest options, you make all the choices.", value: 0, icon: Hand },
  { label: "Help me decide", desc: "We book within your preferences. You approve exceptions.", value: 50, icon: Handshake },
  { label: "Handle it all", desc: "We take care of everything automatically.", value: 100, icon: Sparkles },
];

const profileFields = [
  { key: "name", label: "Full Name", placeholder: "Alex Johnson", icon: User },
  { key: "phone", label: "Phone", placeholder: "+1 (555) 123-4567", icon: Phone },
  { key: "nationality", label: "Nationality", placeholder: "United States", icon: Flag },
  { key: "location", label: "Location", placeholder: "New York, NY", icon: MapPin },
  { key: "homeAirport", label: "Home Airport", placeholder: "e.g. JFK, LAX, LHR", icon: Plane },
];

const OnboardingPage = () => {
  const [step, setStep] = useState(0);
  const [autonomy, setAutonomy] = useState(50);
  const [profile, setProfile] = useState<Record<string, string>>({
    name: "", phone: "", nationality: "", location: "", homeAirport: "",
  });
  const [avatarPreview, setAvatarPreview] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarPreview(URL.createObjectURL(file));
    }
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
                  <h2 className="text-2xl font-extrabold text-foreground mb-2">How Catch a Flight works</h2>
                  <p className="text-muted-foreground">Here's what your AI travel assistant does for you</p>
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
                  <h2 className="text-2xl font-extrabold text-foreground mb-2">Tell us about yourself</h2>
                  <p className="text-muted-foreground">We'll use this to personalize your experience</p>
                </div>

                {/* Avatar */}
                <div className="flex justify-center">
                  <button onClick={() => fileInputRef.current?.click()} className="relative group">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={avatarPreview} />
                      <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                        {profile.name ? profile.name.split(" ").map(n => n[0]).join("") : <User className="w-8 h-8" />}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </button>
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
                  <h2 className="text-2xl font-extrabold text-foreground mb-2">How much help do you want?</h2>
                  <p className="text-muted-foreground">You can change this anytime</p>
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
              Get Started <Plane className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;