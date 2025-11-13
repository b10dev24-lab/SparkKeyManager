import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import AdminPanel from "@/components/AdminPanel";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();

  const { data: users = [] } = useQuery({
    queryKey: ["/api/admin/users"],
    enabled: !!user && (user.role === "admin" || user.role === "support"),
  });

  const { data: keys = [] } = useQuery({
    queryKey: ["/api/admin/keys"],
    enabled: !!user && (user.role === "admin" || user.role === "support"),
  });

  const { data: tickets = [] } = useQuery({
    queryKey: ["/api/admin/tickets"],
    enabled: !!user && (user.role === "admin" || user.role === "support"),
  });

  if (!user || (user.role !== "admin" && user.role !== "support")) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access this page</p>
        </div>
      </div>
    );
  }

  const usersWithKeys = users.map((user: any) => ({
    ...user,
    keyCount: keys.filter((k: any) => k.userId === user.id).length,
  }));

  const keysWithUsernames = keys.map((key: any) => {
    const keyUser = users.find((u: any) => u.id === key.userId);
    return {
      ...key,
      username: keyUser?.username || "Unknown",
    };
  });

  const ticketsWithUsernames = tickets.map((ticket: any) => {
    const ticketUser = users.find((u: any) => u.id === ticket.userId);
    return {
      ...ticket,
      username: ticketUser?.username || "Unknown",
    };
  });

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: user.username, coins: user.coins }}
        onLogout={logout}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage users, keys, and support tickets</p>
        </div>

        <AdminPanel
          users={usersWithKeys}
          keys={keysWithUsernames}
          tickets={ticketsWithUsernames}
        />
      </main>
    </div>
  );
}
