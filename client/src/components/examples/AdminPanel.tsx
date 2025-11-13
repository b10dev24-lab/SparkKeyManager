import AdminPanel from "../AdminPanel";

export default function AdminPanelExample() {
  const mockUsers = [
    { id: "1", username: "johndoe", coins: 125, role: "user" },
    { id: "2", username: "janedoe", coins: 250, role: "support" },
    { id: "3", username: "admin", coins: 500, role: "admin" },
  ];

  const mockKeys = [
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
  ];

  const mockTickets = [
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
  ];

  return (
    <div className="p-6 bg-background">
      <AdminPanel users={mockUsers} keys={mockKeys} tickets={mockTickets} />
    </div>
  );
}
