import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Plane, Luggage, ShieldCheck, DollarSign, CreditCard } from "lucide-react";

interface PreFlightModalProps {
  open: boolean;
  onClose: () => void;
}

const PreFlightModal = ({ open, onClose }: PreFlightModalProps) => {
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
      <DialogContent className="glass-surface border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl gradient-neon-text">Pre-Flight Checklist</DialogTitle>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {!booked ? (
            <motion.div key="checklist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6 py-4">
              <div className="space-y-4">
                {[
                  { key: "bags" as const, icon: Luggage, label: "Bags Included", detail: "1x checked bag (23kg) confirmed" },
                  { key: "visa" as const, icon: ShieldCheck, label: "Visas Verified", detail: "US passport → UK: No visa required" },
                  { key: "price" as const, icon: DollarSign, label: "Price Frozen", detail: "$489 locked for 15 minutes" },
                ].map(item => (
                  <label
                    key={item.key}
                    className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-border hover:border-primary/30 transition-all cursor-pointer"
                  >
                    <Checkbox
                      checked={checks[item.key]}
                      onCheckedChange={(v) => setChecks(prev => ({ ...prev, [item.key]: !!v }))}
                      className="mt-0.5 border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <item.icon className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-foreground">{item.label}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 font-mono">{item.detail}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="gradient-card rounded-xl p-4 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">DL 402 • JFK → LHR</p>
                    <p className="text-2xl font-bold text-primary font-display">$489</p>
                  </div>
                  <Plane className="w-8 h-8 text-primary/30" />
                </div>
              </div>

              <Button variant="neon" className="w-full h-12 text-base" disabled={!allChecked} onClick={handleBook}>
                <CreditCard className="w-4 h-4 mr-2" />
                Catch This Flight
              </Button>
            </motion.div>
          ) : (
            <motion.div key="booked" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center space-y-6">
              <motion.div
                className="w-24 h-16 mx-auto rounded-xl bg-gradient-to-br from-primary/80 to-primary neon-shadow flex items-center justify-center"
                animate={{ rotateY: [90, 0], scale: [0.8, 1.05, 1] }}
                transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <CreditCard className="w-8 h-8 text-primary-foreground" />
              </motion.div>
              <div>
                <h3 className="text-xl font-bold font-display text-foreground mb-1">Flight Caught! ✈️</h3>
                <p className="text-sm text-muted-foreground font-mono">Virtual card minted • Bank-grade secured</p>
              </div>
              <p className="text-xs text-muted-foreground font-mono">Confirmation sent to your email</p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default PreFlightModal;
