import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import type { Profile } from "@shared/schema";

interface LeaderboardProps {
  profiles: Profile[];
  currentUserId?: string;
}

export default function Leaderboard({ profiles, currentUserId }: LeaderboardProps) {
  const sortedProfiles = [...profiles].sort((a, b) => {
    const winsA = a.wins;
    const winsB = b.wins;
    if (winsA !== winsB) return winsB - winsA;
    
    const totalA = a.wins + a.losses;
    const totalB = b.wins + b.losses;
    const winRateA = totalA > 0 ? a.wins / totalA : 0;
    const winRateB = totalB > 0 ? b.wins / totalB : 0;
    return winRateB - winRateA;
  });

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-700" />;
    return null;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/50";
    if (rank === 2) return "bg-gray-400/20 text-gray-700 dark:text-gray-400 border-gray-400/50";
    if (rank === 3) return "bg-amber-700/20 text-amber-700 dark:text-amber-400 border-amber-700/50";
    return "";
  };

  return (
    <div className="space-y-4 p-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Trophy className="w-8 h-8 text-primary" />
          Leaderboard
        </h2>
        <p className="text-muted-foreground mt-1">Top Desk Duel Champions</p>
      </div>

      <div className="space-y-2">
        {sortedProfiles.map((profile, index) => {
          const rank = index + 1;
          const totalDuels = profile.wins + profile.losses;
          const winRate = totalDuels > 0 ? Math.round((profile.wins / totalDuels) * 100) : 0;
          const isCurrentUser = profile.id === currentUserId;

          return (
            <Card 
              key={profile.id} 
              className={`p-4 hover-elevate ${isCurrentUser ? 'border-primary border-2' : ''}`}
              data-testid={`card-rank-${rank}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 text-center">
                  {getRankIcon(rank) || (
                    <span className="text-xl font-bold text-muted-foreground">
                      #{rank}
                    </span>
                  )}
                </div>

                <Avatar className="w-12 h-12">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold" data-testid={`text-name-${profile.id}`}>
                      {profile.name}
                    </h3>
                    {isCurrentUser && (
                      <Badge variant="secondary" className="text-xs">You</Badge>
                    )}
                    {rank <= 3 && (
                      <Badge variant="outline" className={`text-xs border ${getRankBadge(rank)}`}>
                        {rank === 1 ? 'Champion' : rank === 2 ? 'Runner-up' : '3rd Place'}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-4 mt-1 text-sm">
                    <span className="text-muted-foreground">
                      <span className="font-semibold text-victory">{profile.wins}W</span>
                      {" - "}
                      <span className="font-semibold text-destructive">{profile.losses}L</span>
                    </span>
                    <span className="text-muted-foreground">
                      Win Rate: <span className="font-semibold text-foreground">{winRate}%</span>
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {profile.wins}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    wins
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
