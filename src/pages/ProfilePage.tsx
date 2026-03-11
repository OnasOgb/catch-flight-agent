import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plane, CreditCard, Shield, Fingerprint, Eye, EyeOff, User, Radar, Luggage, Clock } from "lucide-react";
import { useState } from "react";

const ProfilePage = () => {
  const [showPassport, setShowPassport] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${item.href === "/profile" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              <item.icon className="w-3.5 h-3.5" />{item.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold font-display gradient-neon-text mb-2">Agent DNA</h1>
          <p className="text-muted-foreground text-sm font-mono mb-8">Your travel intelligence profile</p>
        </motion.div>

        <Tabs defaultValue="dna" className="space-y-6">
          <TabsList className="bg-secondary/50 border border-border">
            <TabsTrigger value="dna" className="font-mono text-xs"><Fingerprint className="w-3.5 h-3.5 mr-1.5" />Travel DNA</TabsTrigger>
            <TabsTrigger value="vault" className="font-mono text-xs"><CreditCard className="w-3.5 h-3.5 mr-1.5" />Financial Vault</TabsTrigger>
            <TabsTrigger value="audit" className="font-mono text-xs"><Shield className="w-3.5 h-3.5 mr-1.5" />Security Audit</TabsTrigger>
          </TabsList>

          <TabsContent value="dna" className="space-y-4">
            {[
              { label: "Home Airport", value: "JFK — John F. Kennedy International", icon: Plane },
              { label: "Frequent Flyer", value: "AA-••••••789 (American Airlines)", icon: User },
              { label: "Passport", value: showPassport ? "United States — Exp. 2031" : "•••••••• — Exp. ••••", icon: Shield,
                action: <button onClick={() => setShowPassport(!showPassport)} className="text-primary">{showPassport ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
              },
              { label: "Baggage Default", value: "1x Checked Bag (23kg)", icon: Luggage },
              { label: "Autonomy Level", value: "Semi-Auto", icon: Fingerprint },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="gradient-card rounded-xl p-4 border border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center"><item.icon className="w-4 h-4 text-primary" /></div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase">{item.label}</p>
                    <p className="text-sm font-display text-foreground">{item.value}</p>
                  </div>
                </div>
                {item.action}
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="vault" className="space-y-4">
            <div className="gradient-card rounded-xl p-5 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground">Linked Cards</h3>
                <Badge variant="outline" className="border-primary/30 text-primary text-xs font-mono gap-1">
                  <Shield className="w-3 h-3" /> NHI Governed
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-display text-foreground">•••• •••• •••• 4242</p>
                      <p className="text-xs font-mono text-muted-foreground">Visa • Exp 12/28</p>
                    </div>
                  </div>
                  <Badge className="bg-terminal/10 text-terminal border-terminal/20 text-xs font-mono">Primary</Badge>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="audit" className="space-y-3">
            {[
              { time: "14:02:38", action: "Flight search completed", model: "Edge SLM", api: "Amadeus GDS" },
              { time: "14:02:36", action: "Loyalty rate authenticated", model: "NHI Auth", api: "AA Connect" },
              { time: "14:02:34", action: "Baggage policy analyzed", model: "Edge SLM", api: "Internal DB" },
              { time: "13:45:12", action: "EU261 claim filed", model: "Gemini Pro", api: "AirHelp API" },
            ].map((entry, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-3 bg-secondary/30 rounded-lg border border-border text-xs font-mono">
                <span className="text-muted-foreground shrink-0">{entry.time}</span>
                <span className="text-foreground flex-1">{entry.action}</span>
                <Badge variant="outline" className="text-primary border-primary/20 text-xs">{entry.model}</Badge>
                <span className="text-muted-foreground shrink-0">{entry.api}</span>
                <Clock className="w-3 h-3 text-muted-foreground" />
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProfilePage;
