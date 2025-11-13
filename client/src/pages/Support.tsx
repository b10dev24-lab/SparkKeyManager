import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import SupportTickets from "@/components/SupportTickets";
import { useLocation } from "wouter";
import { useAuth, getAuthHeaders } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

export default function Support() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const { data: tickets = [] } = useQuery({
    queryKey: ["/api/tickets"],
    enabled: !!user,
  });

  const createTicketMutation = useMutation({
    mutationFn: async (ticketData: any) => {
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: {
          ...getAuthHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ticketData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create ticket");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tickets"] });
      toast({
        title: "Ticket Created",
        description: "Your support ticket has been submitted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-muted/30">
      <Header
        user={{ username: user.username, coins: user.coins }}
        onLogout={logout}
      />
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Support</h1>
          <p className="text-muted-foreground">Get help from our support team</p>
        </div>

        <SupportTickets
          tickets={tickets.map(ticket => ({
            ...ticket,
            messages: 0,
          }))}
          onCreateTicket={(ticket) => createTicketMutation.mutate(ticket)}
        />
      </main>
    </div>
  );
}
