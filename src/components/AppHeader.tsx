import { useState } from "react";
import { Plane, LogOut, Home, User, Info, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface AppHeaderProps {
  activePage?: string;
}

const AppHeader = ({ activePage }: AppHeaderProps) => {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    window.location.href = "/";
  };

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: Home },
    { label: "Profile", href: "/profile", icon: User },
    { label: "About", href: "/about", icon: Info },
  ];

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map(item => (
        <a
          key={item.label}
          href={item.href}
          onClick={() => mobile && setOpen(false)}
          className={`flex items-center gap-3 ${mobile ? "px-4 py-3 rounded-xl text-base" : "px-4 py-2 rounded-xl text-sm"} font-semibold transition-colors ${
            activePage === item.label.toLowerCase()
              ? "text-primary bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          <item.icon className="w-5 h-5" />
          {item.label}
        </a>
      ))}
    </>
  );

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-card">
      <a href="/dashboard" className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
          <Plane className="w-5 h-5 text-primary" />
        </div>
        <span className="font-extrabold text-lg text-foreground">Catch a Flight</span>
      </a>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-1">
        <NavLinks />
      </nav>

      <div className="hidden md:block">
        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-destructive gap-2">
          <LogOut className="w-4 h-4" /> Logout
        </Button>
      </div>

      {/* Mobile hamburger */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="h-10 w-10">
            <Menu className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 p-0">
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 px-4 py-4 border-b border-border">
              <Plane className="w-5 h-5 text-primary" />
              <span className="font-extrabold text-lg text-foreground">Catch a Flight</span>
            </div>
            <nav className="flex flex-col gap-1 p-3 flex-1">
              <NavLinks mobile />
            </nav>
            <div className="p-3 border-t border-border">
              <Button variant="ghost" onClick={handleLogout} className="w-full justify-start text-muted-foreground hover:text-destructive gap-3">
                <LogOut className="w-5 h-5" /> Logout
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default AppHeader;
