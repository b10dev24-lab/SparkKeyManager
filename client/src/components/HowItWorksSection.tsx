import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Account",
    description: "Sign up with your username and secure your account with hardware ID binding.",
  },
  {
    number: "02",
    title: "Earn Coins",
    description: "Watch ads or complete tasks to accumulate coins in your account.",
  },
  {
    number: "03",
    title: "Unlock Keys",
    description: "Spend coins in the shop to purchase 24-hour or lifetime access keys.",
  },
  {
    number: "04",
    title: "Access Apps",
    description: "Use your keys to unlock and access premium Spark applications.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started with Spark in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative" data-testid={`step-${index}`}>
              <Card className="h-full border-card-border">
                <CardContent className="p-6 space-y-4">
                  <div className="text-5xl font-bold text-primary/20">{step.number}</div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <div className="w-6 h-6 rounded-full bg-background flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
