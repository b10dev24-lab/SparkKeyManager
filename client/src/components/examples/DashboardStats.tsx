import DashboardStats from "../DashboardStats";

export default function DashboardStatsExample() {
  return (
    <div className="p-6 bg-background">
      <DashboardStats coins={125} totalKeys={8} activeKeys={3} coinsEarned={450} />
    </div>
  );
}
