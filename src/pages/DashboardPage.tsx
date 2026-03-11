import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plane, Radar, User, AlertTriangle, Cpu, Shield } from "lucide-react";
import PilotChat from "@/components/PilotChat";
import RadarCanvas from "@/components/RadarCanvas";
import ReasoningLog from "@/components/ReasoningLog";
import PreFlightModal from "@/components/PreFlightModal";

const DashboardPage = () => {
  const [showPreFlight, setShowPreFlight] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-border glass-surface">
        <div className="flex items-center gap-3">
          <Plane className="w-5 h-5 text-primary" />
          <span className="font-bold font-display text-foreground text-lg gradient-neon-text">Catch Flights</span>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary gap-1">
            <Cpu className="w-3 h-3" /> Eco-Mode
          </Badge>

          <nav className="flex items-center gap-1">
            {[
              { label: "Dashboard", href: "/dashboard", icon: Radar },
              { label: "Profile", href: "/profile", icon: User },
              { label: "About", href: "/about", icon: Shield },
            ].map(item => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        <Tabs defaultValue="radar" className="flex-1 flex flex-col">
          <div className="border-b border-border px-4">
            <TabsList className="bg-transparent h-10">
              <TabsTrigger value="radar" className="font-mono text-xs data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                <Radar className="w-3.5 h-3.5 mr-1.5" /> Radar
              </TabsTrigger>
              <TabsTrigger value="trips" className="font-mono text-xs data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                <Plane className="w-3.5 h-3.5 mr-1.5" /> My Trips
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 flex overflow-hidden">
            {/* Left: Pilot */}
            <div className="w-[400px] flex-shrink-0 flex flex-col">
              <PilotChat />
              <ReasoningLog />
            </div>

            {/* Right: Radar / Trips */}
            <div className="flex-1 border-l border-border">
              <TabsContent value="radar" className="h-full m-0">
                <RadarCanvas />
              </TabsContent>
              <TabsContent value="trips" className="h-full m-0 p-6">
                <div className="space-y-4">
                  {/* Active trip with disruption */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="gradient-card rounded-xl p-5 border border-warning/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold text-foreground">JFK → CDG</span>
                        <Badge variant="outline" className="border-warning text-warning text-xs font-mono animate-pulse-glow">
                          <AlertTriangle className="w-3 h-3 mr-1" /> Delay Detected
                        </Badge>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">Mar 15, 2026</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">AF 007 • Delayed 2h 15m • Gate B42</p>
                    <div className="bg-warning/5 rounded-lg p-3 border border-warning/20">
                      <p className="text-xs font-mono text-warning">
                        ⚡ Auto-scanning alternatives + filing EU261 compensation claim...
                      </p>
                    </div>
                  </motion.div>

                  {/* Upcoming trip */}
                  <div className="gradient-card rounded-xl p-5 border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold text-foreground">LHR → NRT</span>
                        <Badge variant="outline" className="border-terminal text-terminal text-xs font-mono">
                          On Schedule
                        </Badge>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">Apr 2, 2026</span>
                    </div>
                    <p className="text-sm text-muted-foreground">BA 5 • Terminal 5 • Seat 14A</p>
                  </div>
                </div>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>

      {/* Catch button */}
      <div className="border-t border-border px-6 py-3 flex justify-end glass-surface">
        <button
          onClick={() => setShowPreFlight(true)}
          className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold font-display text-sm neon-shadow hover:shadow-[0_0_40px_hsl(var(--neon-teal)/0.4)] transition-all duration-300"
        >
          Catch This Flight →
        </button>
      </div>

      <PreFlightModal open={showPreFlight} onClose={() => setShowPreFlight(false)} />
    </div>
  );
};

export default DashboardPage;
