import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, Coins, CheckCircle2 } from "lucide-react";

interface AdPlayerProps {
  onAdComplete?: () => void;
}

export default function AdPlayer({ onAdComplete }: AdPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const adDuration = 30;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + (100 / adDuration);
          if (newProgress >= 100) {
            setIsPlaying(false);
            setCompleted(true);
            onAdComplete?.();
            return 100;
          }
          return newProgress;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress, onAdComplete]);

  const handlePlayPause = () => {
    if (completed) {
      setProgress(0);
      setCompleted(false);
    }
    setIsPlaying(!isPlaying);
  };

  const remainingTime = Math.ceil(((100 - progress) / 100) * adDuration);

  return (
    <Card className="border-card-border max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-primary" />
          Watch Ad to Earn Coins
        </CardTitle>
        <CardDescription>
          Watch the full advertisement to earn +1 coin. Skipping is disabled.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="aspect-video bg-muted rounded-xl flex items-center justify-center overflow-hidden">
          {completed ? (
            <div className="text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
              <div>
                <p className="text-xl font-semibold text-foreground">Ad Complete!</p>
                <p className="text-muted-foreground">+1 Coin added to your balance</p>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="text-6xl">🎬</div>
              <p className="text-muted-foreground">
                {isPlaying ? `${remainingTime}s remaining` : "Click play to start"}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{Math.floor(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex gap-3">
          <Button
            className="flex-1"
            onClick={handlePlayPause}
            disabled={progress > 0 && progress < 100 && !isPlaying}
            data-testid="button-ad-play-pause"
          >
            {completed ? (
              "Watch Another Ad"
            ) : isPlaying ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Play Ad
              </>
            )}
          </Button>
        </div>

        <div className="text-xs text-center text-muted-foreground">
          Anti-skip protection enabled. You must watch the full ad to earn coins.
        </div>
      </CardContent>
    </Card>
  );
}
