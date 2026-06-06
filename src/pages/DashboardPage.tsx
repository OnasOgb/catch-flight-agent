import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, AlertTriangle, MapPin, Bot, Users, Activity } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import PilotChat from "@/components/PilotChat";
import PreFlightModal from "@/components/PreFlightModal";
import FlightCard from "@/components/FlightCard";
import { generateFlights, type Flight } from "@/lib/flights";

const DashboardPage = () => {
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [flights, setFlights] = useState<Flight[] | null>(null);
  const [travelDetails, setTravelDetails] = useState<Record<string, string>>({});

  const handleSearchComplete = (details: Record<string, string>) => {
    setTravelDetails(details);
    setFlights(generateFlights(details));
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <AppHeader activePage="dashboard" />

      {/* Supervisor stats strip */}
      <div className="hidden md:flex items-center gap-6 px-6 py-3 border-b border-border bg-secondary/30 text-sm">
        <div className="flex items-center gap-2"><Bot className="w-4 h-4 text-primary" /><span className="font-semibold text-foreground">14</span><span className="text-muted-foreground">active AI chats</span></div>
        <div className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /><span className="font-semibold text-foreground">3</span><span className="text-muted-foreground">awaiting human</span></div>
        <div className="flex items-center gap-2"><Activity className="w-4 h-4 text-success" /><span className="font-semibold text-foreground">2.4s</span><span className="text-muted-foreground">avg response</span></div>
        <a href="/chat" className="ml-auto text-xs font-semibold text-primary hover:underline">Preview customer view ↗</a>
        <div className="text-xs text-muted-foreground">Supervising as <span className="font-semibold text-foreground">Sunrise Travel</span> · Autopilot mode</div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Live customer conversation */}
        <div className="w-full md:w-[380px] flex-shrink-0 border-r border-border flex flex-col">
          <div className="px-4 py-2 bg-primary/5 border-b border-border flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-semibold text-foreground">Live customer conversation</span>
            <span className="text-xs text-muted-foreground ml-auto">AI handling</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <PilotChat onSearchComplete={handleSearchComplete} />
          </div>
        </div>

        {/* Right: Content */}
        <div className="hidden md:block flex-1 overflow-y-auto">
          <Tabs defaultValue="flights" className="h-full flex flex-col">
            <div className="border-b border-border px-6 pt-4">
              <TabsList className="bg-secondary/50 h-11">
                <TabsTrigger value="flights" className="text-sm font-semibold px-5">
                  <Search className="w-4 h-4 mr-2" /> Options surfaced
                </TabsTrigger>
                <TabsTrigger value="trips" className="text-sm font-semibold px-5">
                  <MapPin className="w-4 h-4 mr-2" /> Booked trips
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="flights" className="flex-1 p-6">
              <div className="max-w-2xl mx-auto space-y-4">
                {!flights ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <Search className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-2">No active search</h2>
                    <p className="text-muted-foreground max-w-sm">
                      Watch your AI agent gather requirements from the customer on the left. Options it surfaces will appear here for you to supervise, override, or close.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      <h2 className="text-lg font-bold text-foreground">
                        {travelDetails.origin?.toUpperCase() || "JFK"} → {travelDetails.destination?.toUpperCase() || "LHR"}
                      </h2>
                      <Badge className="bg-primary/10 text-primary border-0 text-xs">
                        {flights.length} flights found
                      </Badge>
                    </div>

                    {travelDetails.dates && (
                      <p className="text-sm text-muted-foreground">
                        📅 {travelDetails.dates} • 👤 {travelDetails.passengers || "1 adult"} • 💺 {travelDetails.class || "Economy"}
                        {travelDetails.budget ? ` • 💰 ${travelDetails.budget}` : ""}
                      </p>
                    )}

                    {flights.map((flight, i) => (
                      <FlightCard
                        key={flight.id}
                        flight={flight}
                        index={i}
                        onSelect={setSelectedFlight}
                      />
                    ))}
                  </>
                )}
              </div>
            </TabsContent>

            <TabsContent value="trips" className="flex-1 p-6">
              <div className="max-w-2xl mx-auto space-y-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-card rounded-2xl p-5 border-2 border-warning/30 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-foreground">JFK → CDG</span>
                    <Badge className="bg-warning/10 text-warning border-0 text-xs font-semibold gap-1">
                      <AlertTriangle className="w-3 h-3" /> Delayed
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">AF 007 • Mar 15, 2026 • Delayed 2h 15m</p>
                  <div className="bg-warning/5 rounded-xl p-3">
                    <p className="text-sm text-warning font-semibold">
                      ⚡ Scanning alternatives & filing compensation...
                    </p>
                  </div>
                </motion.div>

                <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-foreground">LHR → NRT</span>
                    <Badge className="bg-success/10 text-success border-0 text-xs font-semibold">On Schedule</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">BA 5 • Apr 2, 2026 • Seat 14A</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <PreFlightModal
        open={selectedFlight !== null}
        flight={selectedFlight ?? undefined}
        onClose={() => setSelectedFlight(null)}
      />
    </div>
  );
};

export default DashboardPage;
