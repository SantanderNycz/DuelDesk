import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Swords, Trophy, X } from "lucide-react";
import type { Profile } from "@shared/schema";

interface DuelSimulationProps {
  profile1: Profile;
  profile2: Profile;
  onSimulate?: (winnerId: string) => void;
}

interface BattleMove {
  round: number;
  attacker: string;
  move: string;
  damage: number;
}

export default function DuelSimulation({ profile1, profile2, onSimulate }: DuelSimulationProps) {
  const [simulating, setSimulating] = useState(false);
  const [battleLog, setBattleLog] = useState<BattleMove[]>([]);
  const [winner, setWinner] = useState<Profile | null>(null);
  const [probability1, setProbability1] = useState(0);
  const [probability2, setProbability2] = useState(0);

  const calculateProbabilities = () => {
    const skills1 = profile1.balance + profile1.agility + profile1.simulatedStrength + 
                   profile1.reach + profile1.strategy + profile1.fictionalIntimidation + 
                   profile1.deskExperience;
    const skills2 = profile2.balance + profile2.agility + profile2.simulatedStrength + 
                   profile2.reach + profile2.strategy + profile2.fictionalIntimidation + 
                   profile2.deskExperience;
    
    const total = skills1 + skills2;
    return {
      prob1: Math.round((skills1 / total) * 100),
      prob2: Math.round((skills2 / total) * 100),
    };
  };

  const handleSimulate = () => {
    setSimulating(true);
    setBattleLog([]);
    setWinner(null);

    const { prob1, prob2 } = calculateProbabilities();
    setProbability1(prob1);
    setProbability2(prob2);

    const moves = [
      "executed a perfect desk pivot",
      "unleashed the standing stance of doom",
      "performed an ergonomic elbow strike",
      "deployed the lumbar support lock",
      "activated anti-fatigue mat mastery",
      "channeled monitor mount momentum",
    ];

    const log: BattleMove[] = [];
    let round = 1;

    const interval = setInterval(() => {
      if (round > 3) {
        clearInterval(interval);
        const winnerProfile = Math.random() * 100 < prob1 ? profile1 : profile2;
        setWinner(winnerProfile);
        onSimulate?.(winnerProfile.id);
        return;
      }

      const attacker = Math.random() > 0.5 ? profile1 : profile2;
      log.push({
        round,
        attacker: attacker.name,
        move: moves[Math.floor(Math.random() * moves.length)],
        damage: Math.floor(Math.random() * 30) + 10,
      });
      setBattleLog([...log]);
      round++;
    }, 800);
  };

  return (
    <Card className="w-full max-w-2xl p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
          <Swords className="w-6 h-6 text-primary" />
          Desk Duel Simulation
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Advanced battle algorithm • 100% non-violent • 100% fun
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center space-y-2">
          <Avatar className="w-24 h-24 mx-auto border-4 border-primary">
            <AvatarImage src={profile1.avatar} alt={profile1.name} />
            <AvatarFallback>{profile1.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-bold" data-testid={`text-player1-${profile1.id}`}>{profile1.name}</h3>
            <p className="text-sm text-muted-foreground">
              {profile1.wins}W - {profile1.losses}L
            </p>
          </div>
          {probability1 > 0 && (
            <div className="space-y-1">
              <div className="text-2xl font-bold text-primary">{probability1}%</div>
              <Progress value={probability1} className="h-2" />
            </div>
          )}
        </div>

        <div className="text-center space-y-2">
          <Avatar className="w-24 h-24 mx-auto border-4 border-chart-2">
            <AvatarImage src={profile2.avatar} alt={profile2.name} />
            <AvatarFallback>{profile2.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-bold" data-testid={`text-player2-${profile2.id}`}>{profile2.name}</h3>
            <p className="text-sm text-muted-foreground">
              {profile2.wins}W - {profile2.losses}L
            </p>
          </div>
          {probability2 > 0 && (
            <div className="space-y-1">
              <div className="text-2xl font-bold text-chart-2">{probability2}%</div>
              <Progress value={probability2} className="h-2" />
            </div>
          )}
        </div>
      </div>

      {battleLog.length > 0 && (
        <Card className="p-4 space-y-2 bg-muted/50">
          <h4 className="font-semibold text-sm">Battle Log</h4>
          {battleLog.map((move, i) => (
            <div key={i} className="text-sm" data-testid={`log-round-${move.round}`}>
              <span className="font-semibold">Round {move.round}:</span>{" "}
              <span className="text-primary">{move.attacker}</span> {move.move} for{" "}
              <span className="font-semibold text-destructive">{move.damage} damage</span>!
            </div>
          ))}
        </Card>
      )}

      {winner && (
        <Card className="p-6 text-center bg-gradient-to-br from-victory/20 to-chart-2/20 border-victory">
          <Trophy className="w-12 h-12 mx-auto text-victory mb-2" />
          <h3 className="text-2xl font-bold mb-1" data-testid="text-winner">
            {winner.name} Wins!
          </h3>
          <p className="text-muted-foreground">
            Victory achieved through superior desk combat technique
          </p>
        </Card>
      )}

      <Button 
        onClick={handleSimulate} 
        disabled={simulating && !winner}
        className="w-full"
        size="lg"
        data-testid="button-simulate"
      >
        {simulating && !winner ? (
          <>Simulating Duel...</>
        ) : winner ? (
          <>Simulate Again</>
        ) : (
          <>
            <Swords className="w-4 h-4 mr-2" />
            Start Simulation
          </>
        )}
      </Button>
    </Card>
  );
}
