import { useState, useRef, useEffect } from "react";

interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: Event) => void) | null;
  start(): void;
  stop(): void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => ISpeechRecognition;
    webkitSpeechRecognition: new () => ISpeechRecognition;
  }
}

import { motion } from "framer-motion";
import { Send, Bot, User, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

type Message = { role: "user" | "agent"; content: string };

type ConversationStep =
  | "greeting"
  | "origin"
  | "destination"
  | "dates"
  | "passengers"
  | "class"
  | "budget"
  | "searching"
  | "done";

const stepQuestions: Record<ConversationStep, string> = {
  greeting: "Hi! 👋 I'm your travel assistant. Let's find you the perfect flight. Where will you be flying from? (e.g. JFK, LAX, ORD)",
  origin: "",
  destination: "Got it! And where are you headed? (e.g. LHR, CDG, NRT)",
  dates: "When do you want to travel? Please share your departure date and return date if it's a round trip. (e.g. Apr 15 – Apr 22)",
  passengers: "How many passengers will be flying? (e.g. 1 adult, 2 adults + 1 child)",
  class: "What cabin class do you prefer?\n• Economy\n• Premium Economy\n• Business\n• First",
  budget: "Do you have a budget in mind per person? (e.g. under $500, flexible, no limit)",
  searching: "✈️ Perfect! Let me search for the best flights for you...",
  done: "",
};

interface PilotChatProps {
  onSearchComplete?: (details: Record<string, string>) => void;
  /** Hide the built-in supervisor header so a host page can supply its own. */
  hideHeader?: boolean;
}

const PilotChat = ({ onSearchComplete, hideHeader = false }: PilotChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: "agent", content: stepQuestions.greeting },
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [step, setStep] = useState<ConversationStep>("greeting");
  const [travelDetails, setTravelDetails] = useState<Record<string, string>>({});
  const recognitionRef = useRef<ISpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setInput(transcript);
      };

      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => {
        setIsListening(false);
        toast({ title: "Voice input error", description: "Could not access microphone. Please check permissions.", variant: "destructive" });
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast({ title: "Not supported", description: "Voice input is not supported in this browser.", variant: "destructive" });
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setInput("");
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const advanceStep = (userAnswer: string) => {
    const flow: ConversationStep[] = ["greeting", "origin", "destination", "dates", "passengers", "class", "budget", "searching"];
    const currentIdx = flow.indexOf(step);

    // Save the answer for the current step
    const detailKeys: Record<ConversationStep, string> = {
      greeting: "origin",
      origin: "destination",
      destination: "dates",
      dates: "passengers",
      passengers: "class",
      class: "budget",
      budget: "",
      searching: "",
      done: "",
    };

    const key = detailKeys[step];
    const updatedDetails = key ? { ...travelDetails, [key]: userAnswer } : travelDetails;
    setTravelDetails(updatedDetails);

    const nextStep = flow[currentIdx + 1];
    if (!nextStep || nextStep === "searching") {
      // All questions asked — trigger search
      setStep("searching");
      setMessages(prev => [...prev, { role: "agent", content: stepQuestions.searching }]);

      setTimeout(() => {
        const origin = updatedDetails.origin?.toUpperCase() || "JFK";
        const destination = updatedDetails.destination?.toUpperCase() || "LHR";
        setStep("done");
        setMessages(prev => [
          ...prev,
          {
            role: "agent",
            content: `🎉 Found great options from ${origin} to ${destination}! Check out the flights on the right. Want me to help you pick the best one?`,
          },
        ]);
        onSearchComplete?.(updatedDetails);
      }, 2000);
    } else {
      setStep(nextStep);
      // Add personalized confirmation + next question
      const confirmations: Record<string, (val: string) => string> = {
        destination: (v) => `Flying from ${v.toUpperCase()} — great! ${stepQuestions.destination}`,
        dates: (v) => `Heading to ${v.toUpperCase()}, nice choice! ${stepQuestions.dates}`,
        passengers: (v) => `Travel dates: ${v}. ${stepQuestions.passengers}`,
        class: (v) => `${v} traveling. ${stepQuestions.class}`,
        budget: (v) => `${v} class, excellent! ${stepQuestions.budget}`,
      };

      const confirm = confirmations[nextStep];
      const agentMsg = confirm ? confirm(userAnswer) : stepQuestions[nextStep];
      setMessages(prev => [...prev, { role: "agent", content: agentMsg }]);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    if (isListening) recognitionRef.current?.stop();

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");

    if (step === "done") {
      // Free conversation after search
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: "agent",
          content: "I can help you compare options, check baggage policies, or book a flight. Just let me know!",
        }]);
      }, 1000);
    } else {
      setTimeout(() => advanceStep(userMsg), 500);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {!hideHeader && (
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground">AI Agent · Customer #4821</h3>
              <p className="text-xs text-muted-foreground">Branded as your agency · You can take over anytime</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
              msg.role === "agent" ? "bg-primary/10" : "bg-secondary"
            }`}>
              {msg.role === "agent" ? <Bot className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-muted-foreground" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
              msg.role === "agent" ? "bg-secondary text-foreground" : "bg-primary text-primary-foreground"
            }`}>
              {msg.content}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Button
            size="icon"
            variant={isListening ? "destructive" : "secondary"}
            onClick={toggleListening}
            className={`h-12 w-12 flex-shrink-0 ${isListening ? "animate-pulse" : ""}`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={isListening ? "Listening..." : step === "done" ? "Ask me anything..." : "Type your answer..."}
            className="flex-1 h-12 px-4 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
            disabled={step === "searching"}
          />
          <Button size="icon" onClick={handleSend} className="h-12 w-12" disabled={step === "searching"}>
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PilotChat;
