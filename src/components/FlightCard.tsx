import { motion } from "framer-motion";
import { Clock, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Flight } from "@/lib/flights";

interface FlightCardProps {
  flight: Flight;
  index?: number;
  onSelect?: (flight: Flight) => void;
  ctaLabel?: string;
}

const FlightCard = ({ flight, index = 0, onSelect, ctaLabel }: FlightCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="bg-card rounded-2xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    onClick={() => onSelect?.(flight)}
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
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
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

    {ctaLabel && (
      <div className="mt-4 text-center text-sm font-semibold text-primary border-t border-border pt-3">
        {ctaLabel}
      </div>
    )}
  </motion.div>
);

export default FlightCard;
