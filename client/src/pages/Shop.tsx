import { useState } from "react";
import Header from "@/components/Header";
import ShopItems from "@/components/ShopItems";
import { useLocation } from "wouter";

export default function Shop() {
  const [, setLocation] = useLocation();
  const [userCoins] = useState(125);

  const handlePurchase = (itemId: string) => {
    console.log("Purchase:", itemId);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: "johndoe", coins: userCoins }}
        onLogout={() => setLocation("/")}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Shop</h1>
          <p className="text-muted-foreground">Purchase access keys with your coins</p>
        </div>

        <ShopItems userCoins={userCoins} onPurchase={handlePurchase} />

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
