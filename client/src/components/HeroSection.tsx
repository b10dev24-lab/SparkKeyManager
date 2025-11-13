import { Button } from "@/components/ui/button";
import { Zap, Shield, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_background_for_Spark_landing_page_c610b1ba.png";

interface HeroSectionProps {
  onGetStarted?: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-background" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
          <Sparkles className="w-4 h-4 text-white" />
          <span className="text-sm font-medium text-white">Secure Access Management</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Access Premium Apps
          <br />
          <span className="text-primary">Securely</span>
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Spark provides enterprise-grade key-based authentication. Earn coins, unlock features, and manage your access with confidence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="text-base px-8 rounded-xl"
            onClick={onGetStarted}
            data-testid="button-hero-get-started"
          >
            <Zap className="w-4 h-4 mr-2" />
            Get Started Free
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 rounded-xl bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            data-testid="button-hero-learn-more"
          >
            <Shield className="w-4 h-4 mr-2" />
            Learn More
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div className="space-y-2">
            <div className="text-4xl font-bold">99.9%</div>
            <div className="text-white/70">Uptime Guarantee</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold">10k+</div>
            <div className="text-white/70">Active Users</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold">24/7</div>
            <div className="text-white/70">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}
