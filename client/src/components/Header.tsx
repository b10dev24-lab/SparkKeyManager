import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { Menu, X, Zap, Coins } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  user?: {
    username: string;
    coins: number;
    avatar?: string;
  } | null;
  onLogin?: () => void;
  onLogout?: () => void;
}

export default function Header({ user, onLogin, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = user
    ? [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Watch Ads", path: "/watch-ads" },
        { label: "Shop", path: "/shop" },
        { label: "Support", path: "/support" },
      ]
    : [
        { label: "Features", path: "/#features" },
        { label: "How It Works", path: "/#how-it-works" },
      ];

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-2 py-1 -ml-2">
            <Zap className="w-6 h-6 text-primary fill-primary" />
            <span className="text-xl font-bold tracking-tight">Spark</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  className={location === item.path ? "bg-accent" : ""}
                  data-testid={`link-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted" data-testid="text-coin-balance">
                  <Coins className="w-4 h-4 text-primary" />
                  <span className="font-semibold">{user.coins}</span>
                </div>
                <Link href="/dashboard">
                  <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-profile">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </Link>
                <Button variant="ghost" onClick={onLogout} data-testid="button-logout">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={onLogin} data-testid="button-login">
                  Login
                </Button>
                <Button onClick={onLogin} data-testid="button-get-started">
                  Get Started
                </Button>
              </>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-border">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${location === item.path ? "bg-accent" : ""}`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            {user ? (
              <Button variant="ghost" className="w-full justify-start" onClick={onLogout} data-testid="button-mobile-logout">
                Logout
              </Button>
            ) : (
              <Button className="w-full" onClick={onLogin} data-testid="button-mobile-login">
                Get Started
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
