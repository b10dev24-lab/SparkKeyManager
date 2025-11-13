import { useMutation, useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import ShopItems from "@/components/ShopItems";
import { useLocation } from "wouter";
import { useAuth, getAuthHeaders } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

export default function Shop() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const purchaseMutation = useMutation({
    mutationFn: async (itemId: string) => {
      const response = await fetch("/api/shop/purchase", {
        method: "POST",
        headers: {
          ...getAuthHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemId }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Purchase failed");
      }
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      queryClient.invalidateQueries({ queryKey: ["/api/keys"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Purchase Successful!",
        description: `Key ${data.key.key} has been added to your account`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Purchase Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handlePurchase = (itemId: string) => {
    purchaseMutation.mutate(itemId);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: user.username, coins: user.coins }}
        onLogout={logout}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Shop</h1>
          <p className="text-muted-foreground">Purchase access keys with your coins</p>
        </div>

        <ShopItems userCoins={user.coins} onPurchase={handlePurchase} />

        <div className="max-w-2xl mx-auto text-center text-sm text-muted-foreground space-y-2">
          <p>
            All keys are hardware-locked to your device for security. Keys activate instantly upon purchase.
          </p>
          <p>
            Need more coins? Visit the Watch Ads page to earn more.
          </p>
        </div>
      </main>
    </div>
  );
}
