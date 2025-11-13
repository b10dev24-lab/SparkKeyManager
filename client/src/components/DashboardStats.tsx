import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Key, Clock, TrendingUp } from "lucide-react";

interface StatsProps {
  coins: number;
  totalKeys: number;
  activeKeys: number;
  coinsEarned: number;
}

export default function DashboardStats({ coins, totalKeys, activeKeys, coinsEarned }: StatsProps) {
  const stats = [
    {
      title: "Coin Balance",
      value: coins,
      icon: Coins,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Keys",
      value: totalKeys,
      icon: Key,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Active Keys",
      value: activeKeys,
      icon: Clock,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Coins Earned",
      value: coinsEarned,
      icon: TrendingUp,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="border-card-border" data-testid={`stat-card-${index}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`w-8 h-8 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
