import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ChevronDown, ChevronUp } from "lucide-react";

const logEntries = [
  { time: "14:02:31", msg: "Initializing radar scan for JFK → LHR routes...", type: "info" },
  { time: "14:02:32", msg: "Querying 412 sources across 6 GDS providers", type: "info" },
  { time: "14:02:34", msg: "Evaluating baggage compliance against Travel DNA", type: "process" },
  { time: "14:02:35", msg: "DL 402: Checked bag INCLUDED ✓", type: "success" },
  { time: "14:02:35", msg: "N0 102: Checked bag NOT included — flagged", type: "warn" },
  { time: "14:02:36", msg: "Authenticating via NHI Profile for loyalty rates", type: "process" },
  { time: "14:02:37", msg: "Routing analysis through Edge SLM (eco-mode)", type: "info" },
  { time: "14:02:38", msg: "3 flights caught. Best value: DL 402 @ $489", type: "success" },
];

const ReasoningLog = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-2 hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <Terminal className="w-3.5 h-3.5 text-terminal" />
          <span>Reasoning Log</span>
          <span className="text-terminal">•</span>
          <span className="text-terminal">{logEntries.length} steps</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[hsl(var(--charcoal-deep))] border-t border-border"
          >
            <div className="p-4 space-y-1 max-h-48 overflow-y-auto">
              {logEntries.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-3 text-xs font-mono"
                >
                  <span className="text-muted-foreground shrink-0">{entry.time}</span>
                  <span className={
                    entry.type === "success" ? "text-terminal" :
                    entry.type === "warn" ? "text-warning" :
                    entry.type === "process" ? "text-primary" :
                    "text-muted-foreground"
                  }>
                    {entry.msg}
                  </span>
                </motion.div>
              ))}
              <div className="flex items-center gap-1 text-xs font-mono text-terminal mt-2">
                <span className="animate-typing-cursor">▊</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReasoningLog;
