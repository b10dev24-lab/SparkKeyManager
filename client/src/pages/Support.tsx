import { useState } from "react";
import Header from "@/components/Header";
import SupportTickets from "@/components/SupportTickets";
import { useLocation } from "wouter";

export default function Support() {
  const [, setLocation] = useLocation();
  const [tickets] = useState([
    {
      id: "1",
      subject: "Unable to activate key",
      category: "technical",
      priority: "high" as const,
      status: "in-progress" as const,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      messages: 3,
    },
    {
      id: "2",
      subject: "Question about coin rewards",
      category: "billing",
      priority: "medium" as const,
      status: "open" as const,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      messages: 1,
    },
  ]);

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: "johndoe", coins: 125 }}
        onLogout={() => setLocation("/")}
      />
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Support</h1>
          <p className="text-muted-foreground">Get help from our support team</p>
        </div>

        <SupportTickets
          tickets={tickets}
          onCreateTicket={(ticket) => console.log("Created ticket:", ticket)}
        />
      </main>
    </div>
  );
}
