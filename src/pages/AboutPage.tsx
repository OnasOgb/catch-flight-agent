import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plane, Shield, Lock, BookOpen } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AppHeader from "@/components/AppHeader";

const AboutPage = () => (
  <div className="min-h-screen bg-background">
    <AppHeader activePage="about" />

    <div className="max-w-2xl mx-auto px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-extrabold text-foreground mb-1">About Catch a Flight</h1>
        <p className="text-muted-foreground mb-8">White-label AI for travel agencies</p>
      </motion.div>

      <Tabs defaultValue="mission" className="space-y-6">
        <TabsList className="bg-secondary/50 h-11">
          <TabsTrigger value="mission" className="text-sm font-semibold px-5">
            <Plane className="w-4 h-4 mr-2" /> Our Mission
          </TabsTrigger>
          <TabsTrigger value="tos" className="text-sm font-semibold px-5">
            <BookOpen className="w-4 h-4 mr-2" /> Terms
          </TabsTrigger>
          <TabsTrigger value="privacy" className="text-sm font-semibold px-5">
            <Lock className="w-4 h-4 mr-2" /> Privacy
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mission">
          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-foreground">Putting agencies back on the front foot</h2>
            <p className="text-muted-foreground leading-relaxed">
              We built Catch a Flight so traditional travel agencies can match the speed and scale of the biggest OTAs — without losing the trust, expertise, and human accountability that make them irreplaceable. Your brand. Your customers. Our AI engine running quietly underneath.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { stat: "400+", label: "Sources checked" },
                { stat: "< 3s", label: "Average search time" },
                { stat: "99.2%", label: "Uptime" },
              ].map((s, i) => (
                <div key={i} className="text-center p-4 bg-secondary/50 rounded-xl">
                  <p className="text-2xl font-extrabold text-primary">{s.stat}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tos">
          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm">
            <Accordion type="single" collapsible className="space-y-2">
              {[
                { title: "How booking works", content: "When you set your preferences to 'Help me decide' or 'Handle it all,' you're giving Catch a Flight permission to book flights on your behalf within your budget and preferences. You can change this at any time." },
                { title: "Accuracy & verification", content: "Our AI is highly accurate, but please always review the booking summary before confirming. Details like baggage allowance and visa requirements should be verified." },
                { title: "Refunds & compensation", content: "We automatically file compensation claims for qualifying delays under EU261. Refund policies follow the airline's terms and conditions." },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </TabsContent>

        <TabsContent value="privacy">
          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" /> Your data is safe
            </h2>
            {[
              { title: "We never sell your data", desc: "Your travel information stays private and is never shared with advertisers." },
              { title: "Encrypted & secure", desc: "All personal data and payment information is encrypted using industry-standard security." },
              { title: "You're in control", desc: "You can delete your account and all associated data at any time." },
            ].map((item, i) => (
              <div key={i} className="p-4 bg-secondary/50 rounded-xl">
                <h3 className="text-sm font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  </div>
);

export default AboutPage;
