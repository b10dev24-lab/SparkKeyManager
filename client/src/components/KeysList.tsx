import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key, Clock, Infinity, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface KeyItem {
  id: string;
  key: string;
  type: "24h" | "lifetime";
  expiresAt?: string;
  isActive: boolean;
  activatedAt: string;
}

interface KeysListProps {
  keys: KeyItem[];
  onCopyKey?: (key: string) => void;
}

export default function KeysList({ keys, onCopyKey }: KeysListProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card className="border-card-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Key className="w-5 h-5" />
          My Keys
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {keys.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No keys yet. Purchase keys from the shop to get started.
            </div>
          ) : (
            keys.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-lg border border-card-border hover-elevate"
                data-testid={`key-item-${item.id}`}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={`w-10 h-10 rounded-lg ${item.type === "lifetime" ? "bg-primary/10" : "bg-muted"} flex items-center justify-center flex-shrink-0`}>
                    {item.type === "lifetime" ? (
                      <Infinity className="w-5 h-5 text-primary" />
                    ) : (
                      <Clock className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm font-medium truncate" data-testid={`key-value-${item.id}`}>
                        {item.key}
                      </span>
                      <Badge variant={item.isActive ? "default" : "secondary"} className="text-xs flex-shrink-0">
                        {item.isActive ? "Active" : "Expired"}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.type === "lifetime" ? (
                        <span>Activated {formatDate(item.activatedAt)}</span>
                      ) : (
                        <span>
                          {item.isActive
                            ? `Expires ${formatDate(item.expiresAt!)}`
                            : `Expired ${formatDate(item.expiresAt!)}`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onCopyKey?.(item.key)}
                  data-testid={`button-copy-${item.id}`}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
