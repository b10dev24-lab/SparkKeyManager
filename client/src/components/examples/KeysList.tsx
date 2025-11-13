import KeysList from "../KeysList";

export default function KeysListExample() {
  const mockKeys = [
    {
      id: "1",
      key: "SPARK-24H-ABC123XYZ",
      type: "24h" as const,
      expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
      isActive: true,
      activatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "2",
      key: "SPARK-LT-DEF456UVW",
      type: "lifetime" as const,
      isActive: true,
      activatedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "3",
      key: "SPARK-24H-GHI789RST",
      type: "24h" as const,
      expiresAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      isActive: false,
      activatedAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return (
    <div className="p-6 bg-background">
      <KeysList keys={mockKeys} onCopyKey={(key) => console.log(`Copied: ${key}`)} />
    </div>
  );
}
