import { useState } from "react";
import Header from "@/components/Header";
import AdminPanel from "@/components/AdminPanel";
import { useLocation } from "wouter";

export default function Admin() {
  const [, setLocation] = useLocation();
  const [mockData] = useState({
    users: [
      { id: "1", username: "johndoe", coins: 125, role: "user" },
      { id: "2", username: "janedoe", coins: 250, role: "support" },
      { id: "3", username: "admin", coins: 500, role: "admin" },
    ],
    keys: [
      {
        id: "1",
        key: "SPARK-24H-ABC123",
        type: "24h",
        username: "johndoe",
        isActive: true,
        expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "2",
        key: "SPARK-LT-DEF456",
        type: "lifetime",
        username: "janedoe",
        isActive: true,
        expiresAt: null,
      },
    ],
    tickets: [
      {
        id: "1",
        subject: "Unable to activate key",
        username: "johndoe",
        category: "technical",
        priority: "high",
        status: "in-progress",
      },
      {
        id: "2",
        subject: "Question about coins",
        username: "janedoe",
        category: "billing",
        priority: "medium",
        status: "open",
      },
    ],
  });

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: "admin", coins: 500 }}
        onLogout={() => setLocation("/")}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage users, keys, and support tickets</p>
        </div>

        <AdminPanel
          users={mockData.users}
          keys={mockData.keys}
          tickets={mockData.tickets}
        />
      </main>
    </div>
  );
}
