import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Cpu, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type Message = { role: "user" | "agent"; content: string; model?: string };

const initialMessages: Message[] = [
  { role: "agent", content: "Agent online. I've detected 3 flights matching your JFK → LHR radar. The best value is DL 402 at $489—31% below average with 94% on-time.", model: "Edge SLM" },
];

const PilotChat = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [computeMode, setComputeMode] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "agent",
        content: "I've analyzed baggage policies for all 3 options. DL 402 includes 1 checked bag (23kg) in the fare. Norse requires a +$55 add-on. Shall I lock in DL 402 with the extra legroom upgrade?",
        model: computeMode ? "Gemini Pro" : "Edge SLM"
      }]);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold font-display text-foreground">Pilot AI</h3>
            <p className="text-xs font-mono text-muted-foreground">Semi-Auto Mode</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Cpu className="w-3 h-3 text-muted-foreground" />
          <Switch checked={computeMode} onCheckedChange={setComputeMode} />
          <Zap className="w-3 h-3 text-primary" />
          <span className="text-xs font-mono text-muted-foreground">
            {computeMode ? "Compute" : "Eco"}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
              msg.role === "agent" ? "bg-primary/10 border border-primary/30" : "bg-secondary border border-border"
            }`}>
              {msg.role === "agent" ? <Bot className="w-3.5 h-3.5 text-primary" /> : <User className="w-3.5 h-3.5 text-muted-foreground" />}
            </div>
            <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm ${
              msg.role === "agent" ? "glass-surface" : "bg-primary/10 border border-primary/20"
            }`}>
              <p className="text-foreground leading-relaxed">{msg.content}</p>
              {msg.model && (
                <p className="text-xs font-mono text-muted-foreground mt-2 flex items-center gap-1">
                  <Cpu className="w-3 h-3" /> {msg.model}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Constraint toggles */}
      <div className="px-4 py-2 border-t border-border flex gap-2 flex-wrap">
        {["Include Checked Bag", "Max 4h Layovers", "Transit Visa Check"].map(label => (
          <label key={label} className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-secondary rounded-md px-2 py-1 cursor-pointer hover:bg-secondary/80">
            <input type="checkbox" defaultChecked className="accent-[hsl(var(--primary))] w-3 h-3" />
            {label}
          </label>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask your pilot..."
            className="flex-1 h-10 px-4 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          <Button variant="neon" size="icon" onClick={handleSend} className="h-10 w-10">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PilotChat;
