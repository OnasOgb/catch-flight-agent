import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { User, MapPin, Globe, Plane, Building2, Shield, Clock, Briefcase, Phone, Mail, Pencil, Camera, Check, X, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppHeader from "@/components/AppHeader";
import { useToast } from "@/hooks/use-toast";

const defaultUser = {
  name: "Alex Johnson",
  email: "alex@sunrisetravel.com",
  avatar: "",
  role: "Operations Lead",
  phone: "+1 (555) 123-4567",
  location: "New York, NY",
  language: "English",
  agencyName: "Sunrise Travel",
  website: "sunrisetravel.com",
  teamSize: "12 agents",
  markets: "US, EU, LatAm",
  autonomy: "Book within rules",
};

const ProfilePage = () => {
  const [user, setUser] = useState(defaultUser);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(defaultUser);
  const [avatarPreview, setAvatarPreview] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarPreview(url);
      setDraft(d => ({ ...d, avatar: url }));
    }
  };

  const handleSave = () => {
    setUser(draft);
    setEditing(false);
    toast({ title: "Profile updated", description: "Your changes have been saved." });
  };

  const handleCancel = () => {
    setDraft(user);
    setAvatarPreview(user.avatar);
    setEditing(false);
  };

  const handleEdit = () => {
    setDraft(user);
    setAvatarPreview(user.avatar);
    setEditing(true);
  };

  const personalFields = [
    { key: "name" as const, label: "Full Name", icon: User },
    { key: "email" as const, label: "Work Email", icon: Mail },
    { key: "phone" as const, label: "Phone", icon: Phone },
    { key: "role" as const, label: "Role", icon: Briefcase },
    { key: "location" as const, label: "Location", icon: MapPin },
    { key: "language" as const, label: "Language", icon: Globe },
  ];

  const travelFields = [
    { key: "agencyName" as const, label: "Agency Name", icon: Building2 },
    { key: "website" as const, label: "Website", icon: Globe },
    { key: "teamSize" as const, label: "Team Size", icon: Users },
    { key: "markets" as const, label: "Primary Markets", icon: Plane },
    { key: "autonomy" as const, label: "Default AI Autonomy", icon: Shield },
  ];

  const displayAvatar = editing ? avatarPreview : user.avatar;
  const displayName = editing ? draft.name : user.name;
  const displayEmail = editing ? draft.email : user.email;
  const displayLocation = editing ? draft.location : user.location;

  return (
    <div className="min-h-screen bg-background">
      <AppHeader activePage="profile" />
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />

      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Profile header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-5 mb-8">
          <div className="relative group">
            <Avatar className="w-20 h-20">
              <AvatarImage src={displayAvatar} />
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {displayName.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <button
              onClick={handleAvatarClick}
              className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            >
              <Camera className="w-6 h-6 text-white" />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-foreground">{displayName}</h1>
            <p className="text-muted-foreground">{displayEmail}</p>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" /> {displayLocation}
            </div>
          </div>
          {!editing ? (
            <Button variant="outline" onClick={handleEdit} className="gap-2">
              <Pencil className="w-4 h-4" /> Edit
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="ghost" onClick={handleCancel} className="gap-1">
                <X className="w-4 h-4" /> Cancel
              </Button>
              <Button onClick={handleSave} className="gap-1">
                <Check className="w-4 h-4" /> Save
              </Button>
            </div>
          )}
        </motion.div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="bg-secondary/50 h-11">
            <TabsTrigger value="personal" className="text-sm font-semibold px-5">
              <User className="w-4 h-4 mr-2" /> Personal Info
            </TabsTrigger>
            <TabsTrigger value="travel" className="text-sm font-semibold px-5">
              <Building2 className="w-4 h-4 mr-2" /> Agency
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-sm font-semibold px-5">
              <Shield className="w-4 h-4 mr-2" /> Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-3">
            {personalFields.map((item, i) => (
              <motion.div key={item.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-4 border border-border flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{item.label}</p>
                  {editing ? (
                    <input
                      value={draft[item.key]}
                      onChange={e => setDraft(d => ({ ...d, [item.key]: e.target.value }))}
                      className="w-full text-sm font-semibold text-foreground bg-transparent border-b border-border focus:border-primary focus:outline-none py-1 transition-colors"
                    />
                  ) : (
                    <p className="text-sm font-semibold text-foreground">{user[item.key]}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="travel" className="space-y-3">
            {travelFields.map((item, i) => (
              <motion.div key={item.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-4 border border-border flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{item.label}</p>
                  {editing ? (
                    <input
                      value={draft[item.key]}
                      onChange={e => setDraft(d => ({ ...d, [item.key]: e.target.value }))}
                      className="w-full text-sm font-semibold text-foreground bg-transparent border-b border-border focus:border-primary focus:outline-none py-1 transition-colors"
                    />
                  ) : (
                    <p className="text-sm font-semibold text-foreground">{user[item.key]}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="activity" className="space-y-3">
            {[
              { time: "2:02 PM", action: "AI booking approved", detail: "Customer: J. Patel — LHR → JFK · $612" },
              { time: "1:48 PM", action: "Took over conversation", detail: "Complex multi-city itinerary" },
              { time: "1:30 PM", action: "Autonomy rule updated", detail: "Auto-book under $800 enabled" },
              { time: "1:12 PM", action: "Compensation claim filed", detail: "EU261 — AF 007 on behalf of customer" },
              { time: "12:50 PM", action: "Signed in", detail: "Google SSO" },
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
