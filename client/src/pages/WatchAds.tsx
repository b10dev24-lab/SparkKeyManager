import { useState } from "react";
import Header from "@/components/Header";
import AdPlayer from "@/components/AdPlayer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";

export default function WatchAds() {
  const [, setLocation] = useLocation();
  const [stats] = useState({
    coinsEarned: 15,
    adsWatched: 15,
    todayEarned: 3,
  });

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: "johndoe", coins: 125 }}
        onLogout={() => setLocation("/")}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Watch Ads</h1>
          <p className="text-muted-foreground">Earn coins by watching advertisements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-card-border">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Earned
              </CardTitle>
              <Coins className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.coinsEarned}</div>
              <p className="text-xs text-muted-foreground mt-1">coins</p>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Ads Watched
              </CardTitle>
              <TrendingUp className="w-4 h-4 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.adsWatched}</div>
              <p className="text-xs text-muted-foreground mt-1">total</p>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today's Earnings
              </CardTitle>
              <Coins className="w-4 h-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.todayEarned}</div>
              <p className="text-xs text-muted-foreground mt-1">coins</p>
            </CardContent>
          </Card>
        </div>

        <AdPlayer onAdComplete={() => console.log("Ad completed!")} />
      </main>
    </div>
  );
}
