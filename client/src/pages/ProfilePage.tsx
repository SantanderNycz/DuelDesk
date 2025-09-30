import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DuelSimulation from "@/components/DuelSimulation";
import ThemeToggle from "@/components/ThemeToggle";
import { Trophy, Target, Zap, Swords, Ruler, Brain, Skull, Briefcase, Settings } from "lucide-react";
import type { Profile } from "@shared/schema";

const currentUser: Profile = {
  id: 'current',
  name: 'You',
  age: 30,
  bio: 'Ready to take on any desk duel challenger. Bringing balance and strategy to every match!',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
  type: 'human',
  balance: 75,
  agility: 80,
  simulatedStrength: 70,
  reach: 65,
  strategy: 85,
  fictionalIntimidation: 60,
  deskExperience: 75,
  wins: 15,
  losses: 5,
};

const demoOpponent: Profile = {
  id: 'demo',
  name: 'Training Bot',
  age: 1,
  bio: '',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TrainingBot',
  type: 'character',
  balance: 50,
  agility: 50,
  simulatedStrength: 50,
  reach: 50,
  strategy: 50,
  fictionalIntimidation: 50,
  deskExperience: 50,
  wins: 0,
  losses: 100,
};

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

export default function ProfilePage() {
  const totalDuels = currentUser.wins + currentUser.losses;
  const winRate = totalDuels > 0 ? Math.round((currentUser.wins / totalDuels) * 100) : 0;

  return (
    <div className="h-full overflow-auto pb-20">
      <div className="p-4 space-y-6">
        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-24 h-24 border-4 border-primary">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback className="text-3xl">{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold" data-testid="text-profile-name">
                  {currentUser.name}, {currentUser.age}
                </h1>
                <Badge variant="secondary" className="mt-1">Human Duelist</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <ThemeToggle />
              <Button variant="ghost" size="icon" data-testid="button-settings">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <p className="text-muted-foreground mb-4">{currentUser.bio}</p>

          <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-victory">{currentUser.wins}</div>
              <div className="text-xs text-muted-foreground">Wins</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">{currentUser.losses}</div>
              <div className="text-xs text-muted-foreground">Losses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{winRate}%</div>
              <div className="text-xs text-muted-foreground">Win Rate</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Your Skills
          </h2>
          <div className="space-y-3">
            {Object.entries(skillLabels).map(([key, label]) => {
              const Icon = skillIcons[key as keyof typeof skillIcons];
              const value = currentUser[key as keyof Profile] as number;
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="font-medium">{label}</span>
                    </div>
                    <span className="font-semibold">{value}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-chart-2"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Swords className="w-5 h-5 text-primary" />
            Practice Duel
          </h2>
          <DuelSimulation
            profile1={currentUser}
            profile2={demoOpponent}
            onSimulate={(winnerId) => console.log('Practice duel winner:', winnerId)}
          />
        </div>
      </div>
    </div>
  );
}
