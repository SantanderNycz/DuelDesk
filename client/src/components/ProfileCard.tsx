import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Swords, Target, Zap, Ruler, Brain, Skull, Briefcase } from "lucide-react";
import type { Profile } from "@shared/schema";

interface ProfileCardProps {
  profile: Profile;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

const skillIcons = {
  balance: Target,
  agility: Zap,
  simulatedStrength: Swords,
  reach: Ruler,
  strategy: Brain,
  fictionalIntimidation: Skull,
  deskExperience: Briefcase,
};

const skillLabels = {
  balance: "Balance",
  agility: "Agility",
  simulatedStrength: "Strength",
  reach: "Reach",
  strategy: "Strategy",
  fictionalIntimidation: "Intimidation",
  deskExperience: "Experience",
};

export default function ProfileCard({ profile, onSwipeLeft, onSwipeRight }: ProfileCardProps) {
  const totalDuels = profile.wins + profile.losses;
  const winRate = totalDuels > 0 ? Math.round((profile.wins / totalDuels) * 100) : 0;

  return (
    <Card className="w-full max-w-md overflow-hidden" data-testid={`card-profile-${profile.id}`}>
      <div className="relative">
        <div className="h-80 bg-gradient-to-br from-primary/20 via-chart-2/20 to-chart-3/20 flex items-center justify-center">
          <Avatar className="w-48 h-48 border-4 border-background">
            <AvatarImage src={profile.avatar} alt={profile.name} />
            <AvatarFallback className="text-6xl font-bold">{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge variant="secondary" className="font-semibold">
            {profile.type === 'human' ? '👤 Human' : '⭐ Character'}
          </Badge>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h2 className="text-3xl font-bold" data-testid={`text-name-${profile.id}`}>{profile.name}, {profile.age}</h2>
          <p className="text-muted-foreground mt-2" data-testid={`text-bio-${profile.id}`}>{profile.bio}</p>
        </div>

        {totalDuels > 0 && (
          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Record:</span>{" "}
              <span className="font-semibold text-victory">{profile.wins}W</span>
              <span className="text-muted-foreground"> - </span>
              <span className="font-semibold text-destructive">{profile.losses}L</span>
            </div>
            <div>
              <span className="text-muted-foreground">Win Rate:</span>{" "}
              <span className="font-semibold">{winRate}%</span>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-muted-foreground">DESK DUEL SKILLS</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(skillLabels).map(([key, label]) => {
              const Icon = skillIcons[key as keyof typeof skillIcons];
              const value = profile[key as keyof Profile] as number;
              return (
                <div key={key} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-semibold">{value}</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-chart-2"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}
