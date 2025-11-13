import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Key, Clock, Infinity, Coins, Check } from "lucide-react";

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: "24h" | "lifetime";
  features: string[];
}

interface ShopItemsProps {
  userCoins: number;
  onPurchase?: (itemId: string) => void;
}

export default function ShopItems({ userCoins, onPurchase }: ShopItemsProps) {
  const items: ShopItem[] = [
    {
      id: "key-24h",
      name: "24-Hour Key",
      description: "Full access to Spark apps for 24 hours",
      price: 50,
      type: "24h",
      features: [
        "Valid for 24 hours",
        "Hardware ID locked",
        "Instant activation",
        "Full app access",
      ],
    },
    {
      id: "key-lifetime",
      name: "Lifetime Key",
      description: "Permanent access to all Spark applications",
      price: 200,
      type: "lifetime",
      features: [
        "Never expires",
        "Hardware ID locked",
        "Priority support",
        "Early feature access",
        "Lifetime updates",
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {items.map((item) => {
        const canPurchase = userCoins >= item.price;
        return (
          <Card
            key={item.id}
            className={`border-card-border ${item.type === "lifetime" ? "ring-2 ring-primary/20" : ""}`}
            data-testid={`shop-item-${item.id}`}
          >
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className={`w-12 h-12 rounded-xl ${item.type === "lifetime" ? "bg-primary/10" : "bg-muted"} flex items-center justify-center`}>
                  {item.type === "lifetime" ? (
                    <Infinity className={`w-6 h-6 ${item.type === "lifetime" ? "text-primary" : "text-muted-foreground"}`} />
                  ) : (
                    <Clock className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
                {item.type === "lifetime" && (
                  <Badge variant="default">Most Popular</Badge>
                )}
              </div>
              <CardTitle className="flex items-center gap-2">
                {item.name}
              </CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold" data-testid={`price-${item.id}`}>{item.price}</span>
                <Coins className="w-5 h-5 text-primary" />
              </div>
              <ul className="space-y-2">
                {item.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                disabled={!canPurchase}
                onClick={() => onPurchase?.(item.id)}
                variant={item.type === "lifetime" ? "default" : "secondary"}
                data-testid={`button-purchase-${item.id}`}
              >
                <Key className="w-4 h-4 mr-2" />
                {canPurchase ? "Purchase Key" : "Insufficient Coins"}
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
