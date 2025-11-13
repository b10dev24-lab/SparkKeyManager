import AdPlayer from "../AdPlayer";

export default function AdPlayerExample() {
  return (
    <div className="p-6 bg-background">
      <AdPlayer onAdComplete={() => console.log("Ad completed! Coin awarded.")} />
    </div>
  );
}
