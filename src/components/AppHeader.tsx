import { Plane, LogOut, Home, User, Info } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const mockUser = {
  name: "Alex Johnson",
  email: "alex@example.com",
  avatar: "",
};

interface AppHeaderProps {
  activePage?: string;
}

const AppHeader = ({ activePage }: AppHeaderProps) => {
  const handleLogout = () => {
    window.location.href = "/";
  };

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: Home },
    { label: "Profile", href: "/profile", icon: User },
    { label: "About", href: "/about", icon: Info },
  ];

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-card">
      <a href="/dashboard" className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
          <Plane className="w-5 h-5 text-primary" />
        </div>
        <span className="font-extrabold text-lg text-foreground">Catch Flights</span>
      </a>

      <nav className="flex items-center gap-1">
        {navItems.map(item => (
          <a
            key={item.label}
            href={item.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              activePage === item.label.toLowerCase()
                ? "text-primary bg-primary/10"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src={mockUser.avatar} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
              {mockUser.name.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-foreground leading-tight">{mockUser.name}</p>
            <p className="text-xs text-muted-foreground">{mockUser.email}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
};

export default AppHeader;
