import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <Header
        user={user ? { username: user.username, coins: user.coins } : null}
        onLogin={() => setLocation("/auth")}
        onLogout={logout}
      />
      <HeroSection onGetStarted={() => setLocation(user ? "/dashboard" : "/auth")} />
      <FeaturesSection />
      <HowItWorksSection />
      
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users securing their premium app access with Spark
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-base px-8 rounded-xl"
            onClick={() => setLocation(user ? "/dashboard" : "/auth")}
            data-testid="button-cta-get-started"
          >
            <Zap className="w-4 h-4 mr-2" />
            {user ? "Go to Dashboard" : "Create Free Account"}
          </Button>
        </div>
      </section>

      <footer className="py-12 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-primary fill-primary" />
                <span className="font-bold text-lg">Spark</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Secure access management for premium applications
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Features</li>
                <li>Pricing</li>
                <li>Security</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2025 Spark. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
