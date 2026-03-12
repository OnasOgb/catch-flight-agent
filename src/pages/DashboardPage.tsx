import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plane, Search, AlertTriangle, Clock, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import AppHeader from "@/components/AppHeader";
import PilotChat from "@/components/PilotChat";
import PreFlightModal from "@/components/PreFlightModal";

const flights = [
  { id: 1, airline: "Delta", flight: "DL 402", from: "JFK", to: "LHR", price: 489, departure: "08:30", arrival: "20:15", duration: "7h 45m", onTime: 94, badge: "Best Value" },
  { id: 2, airline: "British Airways", flight: "BA 178", from: "JFK", to: "LHR", price: 542, departure: "21:00", arrival: "09:05+1", duration: "8h 05m", onTime: 88, badge: "Red-Eye" },
  { id: 3, airline: "Norse Atlantic", flight: "N0 102", from: "JFK", to: "LGW", price: 299, departure: "17:30", arrival: "05:45+1", duration: "8h 15m", onTime: 79, badge: "Budget" },
];

const DashboardPage = () => {
  const [showPreFlight, setShowPreFlight] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-background">
      <AppHeader activePage="dashboard" />

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Chat */}
        <div className="w-[380px] flex-shrink-0 border-r border-border">
          <PilotChat />
        </div>

        {/* Right: Content */}
        <div className="flex-1 overflow-y-auto">
          <Tabs defaultValue="flights" className="h-full flex flex-col">
            <div className="border-b border-border px-6 pt-4">
              <TabsList className="bg-secondary/50 h-11">
                <TabsTrigger value="flights" className="text-sm font-semibold px-5">
                  <Search className="w-4 h-4 mr-2" /> Find Flights
                </TabsTrigger>
                <TabsTrigger value="trips" className="text-sm font-semibold px-5">
                  <Plane className="w-4 h-4 mr-2" /> My Trips
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="flights" className="flex-1 p-6">
              <div className="max-w-2xl mx-auto space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-foreground">JFK → LHR</h2>
                  <Badge className="bg-primary/10 text-primary border-0 text-xs">3 flights found</Badge>
                </div>

                {flights.map((flight, i) => (
                  <motion.div
                    key={flight.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card rounded-2xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setShowPreFlight(true)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-muted-foreground">{flight.airline} • {flight.flight}</span>
                      <Badge className="bg-primary/10 text-primary border-0 text-xs font-semibold">{flight.badge}</Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-2xl font-extrabold text-foreground">{flight.from}</p>
                          <p className="text-sm text-muted-foreground">{flight.departure}</p>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-10 h-px bg-border" />
                          <Plane className="w-4 h-4 text-primary" />
                          <div className="w-10 h-px bg-border" />
                        </div>
                        <div>
                          <p className="text-2xl font-extrabold text-foreground">{flight.to}</p>
                          <p className="text-sm text-muted-foreground">{flight.arrival}</p>
                        </div>
                      </div>
                      <p className="text-3xl font-extrabold text-primary">${flight.price}</p>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {flight.duration}</span>
                      <span className="flex items-center gap-1"><Star className="w-4 h-4" /> {flight.onTime}% on-time</span>
                      <span>Direct</span>
                    </div>
                  </motion.div>
                ))}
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

      <PreFlightModal open={showPreFlight} onClose={() => setShowPreFlight(false)} />
    </div>
  );
};

export default DashboardPage;
