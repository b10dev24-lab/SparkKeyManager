import ShopItems from "../ShopItems";

export default function ShopItemsExample() {
  return (
    <div className="p-6 bg-background">
      <ShopItems
        userCoins={125}
        onPurchase={(itemId) => console.log(`Purchasing: ${itemId}`)}
      />
    </div>
  );
}
