import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Luggage, ShieldCheck, DollarSign, Check } from "lucide-react";
import type { Flight } from "@/lib/flights";

interface PreFlightModalProps {
  open: boolean;
  onClose: () => void;
  flight?: Flight;
}

const PreFlightModal = ({ open, onClose, flight }: PreFlightModalProps) => {
  const route = flight ? `${flight.from} → ${flight.to}` : "JFK → LHR";
  const flightLabel = flight ? `${flight.flight} • ${route}` : "DL 402 • JFK → LHR";
  const price = flight?.price ?? 489;
  const [checks, setChecks] = useState({ bags: false, visa: false, price: false });
  const [booked, setBooked] = useState(false);
  const allChecked = checks.bags && checks.visa && checks.price;

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setChecks({ bags: false, visa: false, price: false });
      onClose();
    }, 3000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Ready to book?</DialogTitle>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {!booked ? (
            <motion.div key="checklist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5 py-2">
              <p className="text-sm text-muted-foreground">Please confirm these details before booking:</p>

              {[
                { key: "bags" as const, icon: Luggage, label: "Bags included", detail: "1 checked bag (23kg)" },
                { key: "visa" as const, icon: ShieldCheck, label: "Visa verified", detail: "US → UK: No visa needed" },
                { key: "price" as const, icon: DollarSign, label: "Price locked", detail: `$${price} for 15 minutes` },
              ].map(item => (
                <label key={item.key} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-all cursor-pointer">
                  <Checkbox
                    checked={checks[item.key]}
                    onCheckedChange={(v) => setChecks(prev => ({ ...prev, [item.key]: !!v }))}
                    className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground w-5 h-5"
                  />
                  <div className="flex items-center gap-3 flex-1">
                    <item.icon className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                  </div>
                </label>
              ))}

              <div className="bg-secondary/50 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{flightLabel}</p>
                  <p className="text-2xl font-extrabold text-primary">${price}</p>
                </div>
                <Luggage className="w-8 h-8 text-muted-foreground/30" />
              </div>

              <Button className="w-full" disabled={!allChecked} onClick={handleBook}>
                Book This Flight
              </Button>
            </motion.div>
          ) : (
            <motion.div key="booked" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                <Check className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Flight Booked! ✈️</h3>
              <p className="text-sm text-muted-foreground">Confirmation sent to your email</p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default PreFlightModal;
