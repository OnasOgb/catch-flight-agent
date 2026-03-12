import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Globe, Plane, CreditCard, Shield, Clock, Flag } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppHeader from "@/components/AppHeader";

const mockUser = {
  name: "Alex Johnson",
  email: "alex@example.com",
  avatar: "",
  nationality: "United States",
  location: "New York, NY",
  homeAirport: "JFK — John F. Kennedy International",
  phone: "+1 (555) 123-4567",
  language: "English",
  frequentFlyer: "AA-••••••789",
  passportExpiry: "Dec 2031",
  baggageDefault: "1x Checked Bag (23kg)",
};

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader activePage="profile" />

      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Profile header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-5 mb-8">
          <Avatar className="w-20 h-20">
            <AvatarImage src={mockUser.avatar} />
            <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
              {mockUser.name.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">{mockUser.name}</h1>
            <p className="text-muted-foreground">{mockUser.email}</p>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" /> {mockUser.location}
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="bg-secondary/50 h-11">
            <TabsTrigger value="personal" className="text-sm font-semibold px-5">
              <User className="w-4 h-4 mr-2" /> Personal Info
            </TabsTrigger>
            <TabsTrigger value="travel" className="text-sm font-semibold px-5">
              <Plane className="w-4 h-4 mr-2" /> Travel Details
            </TabsTrigger>
            <TabsTrigger value="security" className="text-sm font-semibold px-5">
              <Shield className="w-4 h-4 mr-2" /> Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-3">
            {[
              { label: "Full Name", value: mockUser.name, icon: User },
              { label: "Email", value: mockUser.email, icon: CreditCard },
              { label: "Phone", value: mockUser.phone, icon: Globe },
              { label: "Nationality", value: mockUser.nationality, icon: Flag },
              { label: "Location", value: mockUser.location, icon: MapPin },
              { label: "Language", value: mockUser.language, icon: Globe },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-4 border border-border flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="travel" className="space-y-3">
            {[
              { label: "Home Airport", value: mockUser.homeAirport, icon: Plane },
              { label: "Frequent Flyer", value: mockUser.frequentFlyer, icon: CreditCard },
              { label: "Passport Expiry", value: mockUser.passportExpiry, icon: Shield },
              { label: "Baggage Default", value: mockUser.baggageDefault, icon: Globe },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-4 border border-border flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="security" className="space-y-3">
            {[
              { time: "2:02 PM", action: "Flight search completed", detail: "JFK → LHR" },
              { time: "2:01 PM", action: "Loyalty rate checked", detail: "American Airlines" },
              { time: "1:45 PM", action: "Compensation claim filed", detail: "EU261 — AF 007" },
              { time: "1:30 PM", action: "Signed in", detail: "Google OAuth" },
            ].map((entry, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{entry.action}</p>
                  <p className="text-xs text-muted-foreground">{entry.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground">{entry.time}</span>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProfilePage;
