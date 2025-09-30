import DuelSimulation from '../DuelSimulation';
import type { Profile } from '@shared/schema';

export default function DuelSimulationExample() {
  const profile1: Profile = {
    id: '1',
    name: 'Sarah Standing',
    age: 28,
    bio: '',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SarahStanding',
    type: 'human',
    balance: 92,
    agility: 85,
    simulatedStrength: 68,
    reach: 75,
    strategy: 80,
    fictionalIntimidation: 55,
    deskExperience: 72,
    wins: 18,
    losses: 5,
  };

  const profile2: Profile = {
    id: '2',
    name: 'Captain Deskbeard',
    age: 32,
    bio: '',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CaptainDeskbeard',
    type: 'character',
    balance: 95,
    agility: 78,
    simulatedStrength: 82,
    reach: 70,
    strategy: 88,
    fictionalIntimidation: 91,
    deskExperience: 85,
    wins: 42,
    losses: 8,
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <DuelSimulation
        profile1={profile1}
        profile2={profile2}
        onSimulate={(winnerId) => console.log('Winner:', winnerId)}
      />
    </div>
  );
}
