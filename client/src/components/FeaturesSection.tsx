import { Card, CardContent } from "@/components/ui/card";
import { Coins, Key, Headphones, Shield, Zap, Users } from "lucide-react";

const features = [
  {
    icon: Coins,
    title: "Earn Coins",
    description: "Watch ads and earn coins to unlock premium features and access keys.",
  },
  {
    icon: Key,
    title: "Secure Keys",
    description: "Hardware-bound keys with 24-hour or lifetime access options.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Get help anytime with our dedicated support ticket system.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and HWID validation for maximum protection.",
  },
  {
    icon: Zap,
    title: "Instant Access",
    description: "Activate your keys immediately and start using premium features.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Join thousands of users in our growing Spark community.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything You Need</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to give you secure, seamless access to premium applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="hover-elevate transition-all duration-200 border-card-border"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
