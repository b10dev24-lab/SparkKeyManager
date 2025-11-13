import { useState } from "react";
import Header from "@/components/Header";
import DashboardStats from "@/components/DashboardStats";
import UserProfileCard from "@/components/UserProfileCard";
import KeysList from "@/components/KeysList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, ShoppingBag, Headphones } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user] = useState({
    username: "johndoe",
    userId: "usr_abc123xyz",
    hwid: "HWID-1234-5678-90AB-CDEF",
    badges: ["Premium", "Verified"],
    coins: 125,
    role: "user" as const,
  });

  const mockKeys = [
    {
      id: "1",
      key: "SPARK-24H-ABC123XYZ",
      type: "24h" as const,
      expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
      isActive: true,
      activatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "2",
      key: "SPARK-LT-DEF456UVW",
      type: "lifetime" as const,
      isActive: true,
      activatedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: user.username, coins: user.coins }}
        onLogout={() => setLocation("/")}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.username}!</p>
        </div>

        <DashboardStats
          coins={user.coins}
          totalKeys={8}
          activeKeys={2}
          coinsEarned={450}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UserProfileCard
              username={user.username}
              userId={user.userId}
              hwid={user.hwid}
              badges={user.badges}
              role={user.role}
            />
            <KeysList
              keys={mockKeys}
              onCopyKey={(key) => console.log("Copied:", key)}
            />
          </div>

          <div className="space-y-6">
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full justify-start"
                  variant="secondary"
                  onClick={() => setLocation("/watch-ads")}
                  data-testid="button-quick-watch-ads"
                >
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Watch Ads
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="secondary"
                  onClick={() => setLocation("/shop")}
                  data-testid="button-quick-shop"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Visit Shop
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="secondary"
                  onClick={() => setLocation("/support")}
                  data-testid="button-quick-support"
                >
                  <Headphones className="w-4 h-4 mr-2" />
                  Get Support
                </Button>
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Key activated</span>
                    <span>2h ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">+1 coin earned</span>
                    <span>5h ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Key purchased</span>
                    <span>1d ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
