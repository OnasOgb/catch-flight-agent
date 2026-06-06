import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Plane, ShieldCheck, Globe, Search } from "lucide-react";
import PilotChat from "@/components/PilotChat";
import PreFlightModal from "@/components/PreFlightModal";
import FlightCard from "@/components/FlightCard";
import { generateFlights, type Flight } from "@/lib/flights";

// Hard-coded demo agency branding. With a real backend this would come from the
// agency's onboarding profile (name, logo, colors, domain).
const AGENCY = { name: "Sunrise Travel", initials: "ST" };

const CustomerChatPage = () => {
  const [flights, setFlights] = useState<Flight[] | null>(null);
  const [travelDetails, setTravelDetails] = useState<Record<string, string>>({});
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);

  const handleSearchComplete = (details: Record<string, string>) => {
    setTravelDetails(details);
    setFlights(generateFlights(details));
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Agency-branded header (white-labeled — Catch Flights stays invisible) */}
      <header className="flex items-center justify-between px-4 md:px-6 h-16 border-b border-border bg-card flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center font-extrabold text-primary text-sm">
            {AGENCY.initials}
          </div>
          <div>
            <p className="font-extrabold text-foreground leading-tight">{AGENCY.name} Assistant</p>
            <p className="text-[10px] text-muted-foreground">powered by Catch Flights</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-success font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Online
        </span>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: the traveler's conversation with the AI */}
        <div className="w-full md:w-[420px] flex-shrink-0 md:border-r border-border flex flex-col">
          <PilotChat hideHeader onSearchComplete={handleSearchComplete} />
        </div>

        {/* Right: flight results the traveler can book */}
        <div className="hidden md:flex flex-1 overflow-y-auto bg-secondary/20">
          <div className="w-full max-w-2xl mx-auto p-6">
            {!flights ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-20"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <Plane className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Let's find your flight</h2>
                <p className="text-muted-foreground max-w-sm">
                  Answer a few quick questions on the left and {AGENCY.name} will search
                  400+ sources to surface your best options here.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                  {[
                    { icon: Globe, label: "400+ sources" },
                    { icon: Search, label: "Under 3 seconds" },
                    { icon: ShieldCheck, label: "Visa & baggage checked" },
                  ].map((f, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
                        <f.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-xs text-muted-foreground">{f.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Plane className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-foreground">
                    {travelDetails.origin?.toUpperCase() || "JFK"} → {travelDetails.destination?.toUpperCase() || "LHR"}
                  </h2>
                  <span className="text-xs font-semibold bg-primary/10 text-primary rounded-full px-2 py-0.5">
                    {flights.length} options
                  </span>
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
                    ctaLabel="Tap to review & book →"
                    onSelect={setSelectedFlight}
                  />
                ))}

                <p className="text-center text-xs text-muted-foreground pt-2">
                  <Bot className="w-3.5 h-3.5 inline mr-1 text-primary" />
                  Need a hand? Ask in the chat — a {AGENCY.name} agent can step in anytime.
                </p>
              </div>
            )}
          </div>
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

export default CustomerChatPage;
