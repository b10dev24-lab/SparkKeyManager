import SupportTickets from "../SupportTickets";

export default function SupportTicketsExample() {
  const mockTickets = [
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
    {
      id: "3",
      subject: "Account verification issue",
      category: "account",
      priority: "low" as const,
      status: "resolved" as const,
      createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
      messages: 5,
    },
  ];

  return (
    <div className="p-6 bg-background">
      <SupportTickets
        tickets={mockTickets}
        onCreateTicket={(ticket) => console.log("Created ticket:", ticket)}
      />
    </div>
  );
}
