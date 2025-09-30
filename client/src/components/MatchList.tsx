import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Calendar } from "lucide-react";
import type { Profile } from "@shared/schema";

interface MatchListProps {
  matches: Array<{
    id: string;
    opponent: Profile;
    lastMessage?: string;
    unreadCount?: number;
    hasScheduledDuel?: boolean;
  }>;
  onSelectMatch?: (matchId: string) => void;
}

export default function MatchList({ matches, onSelectMatch }: MatchListProps) {
  if (matches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="text-6xl mb-4">🤝</div>
        <h2 className="text-2xl font-bold mb-2">No Matches Yet</h2>
        <p className="text-muted-foreground">Start swiping to find your desk duel opponents!</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      <h2 className="text-2xl font-bold mb-4">Your Matches</h2>
      {matches.map((match) => (
        <Card
          key={match.id}
          className="p-4 hover-elevate cursor-pointer"
          onClick={() => onSelectMatch?.(match.id)}
          data-testid={`card-match-${match.id}`}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="w-14 h-14">
                <AvatarImage src={match.opponent.avatar} alt={match.opponent.name} />
                <AvatarFallback>{match.opponent.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {match.unreadCount && match.unreadCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid={`badge-unread-${match.id}`}
                >
                  {match.unreadCount}
                </Badge>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold" data-testid={`text-opponent-${match.opponent.id}`}>
                  {match.opponent.name}
                </h3>
                {match.hasScheduledDuel && (
                  <Badge variant="secondary" className="text-xs">
                    <Calendar className="w-3 h-3 mr-1" />
                    Scheduled
                  </Badge>
                )}
              </div>
              {match.lastMessage && (
                <p className="text-sm text-muted-foreground truncate">
                  {match.lastMessage}
                </p>
              )}
              {!match.lastMessage && (
                <p className="text-sm text-muted-foreground">
                  {match.opponent.wins}W - {match.opponent.losses}L
                </p>
              )}
            </div>

            <MessageCircle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </div>
        </Card>
      ))}
    </div>
  );
}
