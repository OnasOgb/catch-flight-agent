import { motion } from "framer-motion";
import { Plane, Clock, TrendingDown, Star, Info } from "lucide-react";
import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

const mockFlights = [
  {
    id: 1, airline: "Delta", flight: "DL 402", from: "JFK", to: "LHR",
    price: 489, originalPrice: 720, departure: "08:30", arrival: "20:15",
    duration: "7h 45m", onTime: 94, stops: 0, badge: "Best Value",
    xai: "Cheapest direct flight with 94% on-time history. 31% below avg.",
    ancillary: "Extra legroom Row 14 for +$20",
  },
  {
    id: 2, airline: "British Airways", flight: "BA 178", from: "JFK", to: "LHR",
    price: 542, originalPrice: 680, departure: "21:00", arrival: "09:05+1",
    duration: "8h 05m", onTime: 88, stops: 0, badge: "Red-Eye Deal",
    xai: "Premium carrier, overnight flight saves a hotel night. Lie-flat available.",
    ancillary: null,
  },
  {
    id: 3, airline: "Norse Atlantic", flight: "N0 102", from: "JFK", to: "LGW",
    price: 299, originalPrice: 450, departure: "17:30", arrival: "05:45+1",
    duration: "8h 15m", onTime: 79, stops: 0, badge: "Budget Catch",
    xai: "Lowest price. No frills. 79% on-time—acceptable for budget tier.",
    ancillary: "Checked bag +$55 (your DNA prefers included bags)",
  },
];

const RadarCanvas = () => {
  const [selectedFlight, setSelectedFlight] = useState<number | null>(null);

  return (
    <div className="h-full flex flex-col">
      {/* Radar header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full border border-primary/30" />
            <div className="absolute inset-1 rounded-full border border-primary/20" />
            <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-radar-sweep origin-center" />
            <div className="absolute inset-[10px] rounded-full bg-primary/20" />
          </div>
          <div>
            <h3 className="text-sm font-semibold font-display text-foreground">Flight Radar</h3>
            <p className="text-xs font-mono text-muted-foreground">JFK → LHR • 3 flights caught</p>
          </div>
        </div>
        <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary">
          LIVE
        </Badge>
      </div>

      {/* Flight cards */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 radar-grid">
        {mockFlights.map((flight, i) => (
          <motion.div
            key={flight.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.15 }}
            onClick={() => setSelectedFlight(selectedFlight === flight.id ? null : flight.id)}
            className={`gradient-card rounded-xl p-4 border cursor-pointer transition-all duration-300 ${
              selectedFlight === flight.id ? "border-primary/50 neon-shadow" : "border-border hover:border-primary/30"
            }`}
          >
            {/* Top row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">{flight.flight}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">{flight.airline}</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-mono">
                {flight.badge}
              </Badge>
            </div>

            {/* Route + time */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold font-display text-foreground">{flight.from}</p>
                  <p className="text-xs font-mono text-muted-foreground">{flight.departure}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-primary/40" />
                  <Plane className="w-4 h-4 text-primary -rotate-12" />
                  <div className="w-8 h-px bg-primary/40" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold font-display text-foreground">{flight.to}</p>
                  <p className="text-xs font-mono text-muted-foreground">{flight.arrival}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary font-display">${flight.price}</p>
                <p className="text-xs text-muted-foreground line-through font-mono">${flight.originalPrice}</p>
              </div>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{flight.duration}</span>
              <span className="flex items-center gap-1"><TrendingDown className="w-3 h-3 text-primary" />{flight.stops === 0 ? "Direct" : `${flight.stops} stop`}</span>
              <span className="flex items-center gap-1"><Star className="w-3 h-3" />{flight.onTime}% on-time</span>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-3 h-3 text-primary cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-card border-border text-foreground">
                  <p className="font-mono text-xs"><span className="text-primary">XAI:</span> {flight.xai}</p>
                </TooltipContent>
              </Tooltip>
            </div>

            {/* Ancillary */}
            {flight.ancillary && selectedFlight === flight.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-3 pt-3 border-t border-border"
              >
                <div className="flex items-center gap-2 text-xs">
                  <Badge variant="outline" className="border-warning text-warning font-mono text-xs">
                    Value Maximizer
                  </Badge>
                  <span className="text-muted-foreground">{flight.ancillary}</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RadarCanvas;
