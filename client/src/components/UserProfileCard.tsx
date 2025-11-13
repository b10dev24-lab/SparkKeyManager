import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Settings, Shield, Star, Award } from "lucide-react";

interface UserProfileCardProps {
  username: string;
  userId: string;
  hwid: string;
  badges?: string[];
  avatar?: string;
  role?: "user" | "support" | "admin";
}

export default function UserProfileCard({ username, userId, hwid, badges = [], avatar, role = "user" }: UserProfileCardProps) {
  const badgeIcons = {
    premium: Star,
    verified: Shield,
    supporter: Award,
  };

  return (
    <Card className="border-card-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={avatar} />
            <AvatarFallback className="bg-primary text-primary-foreground text-xl">
              {username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-semibold" data-testid="text-username">{username}</h3>
              {role === "admin" && (
                <Badge variant="default" className="text-xs">Admin</Badge>
              )}
              {role === "support" && (
                <Badge variant="secondary" className="text-xs">Support</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground" data-testid="text-user-id">ID: {userId}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" data-testid="button-settings">
          <Settings className="w-5 h-5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">Hardware ID</div>
          <div className="font-mono text-sm bg-muted px-3 py-2 rounded-lg" data-testid="text-hwid">
            {hwid}
          </div>
        </div>
        {badges.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground">Badges</div>
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, index) => {
                const IconComponent = badgeIcons[badge.toLowerCase() as keyof typeof badgeIcons];
                return (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="gap-1"
                    data-testid={`badge-${badge.toLowerCase()}`}
                  >
                    {IconComponent && <IconComponent className="w-3 h-3" />}
                    {badge}
                  </Badge>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
