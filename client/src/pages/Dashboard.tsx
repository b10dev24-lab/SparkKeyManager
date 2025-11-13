import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import DashboardStats from "@/components/DashboardStats";
import UserProfileCard from "@/components/UserProfileCard";
import KeysList from "@/components/KeysList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, ShoppingBag, Headphones } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth, getAuthHeaders } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const { data: stats } = useQuery({
    queryKey: ["/api/user/stats"],
    enabled: !!user,
  });

  const { data: keys = [] } = useQuery({
    queryKey: ["/api/keys"],
    enabled: !!user,
  });

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast({
      title: "Copied!",
      description: "Key copied to clipboard",
    });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: user.username, coins: user.coins }}
        onLogout={logout}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.username}!</p>
        </div>

        <DashboardStats
          coins={user.coins}
          totalKeys={stats?.totalKeys || 0}
          activeKeys={stats?.activeKeys || 0}
          coinsEarned={stats?.coinsEarned || 0}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UserProfileCard
              username={user.username}
              userId={user.id}
              hwid={user.hwid || "Not set"}
              badges={user.badges || []}
              role={user.role as "user" | "support" | "admin"}
            />
            <KeysList
              keys={keys}
              onCopyKey={handleCopyKey}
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
          </div>
        </div>
      </main>
    </div>
  );
}
