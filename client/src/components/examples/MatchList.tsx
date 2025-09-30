import MatchList from '../MatchList';
import type { Profile } from '@shared/schema';

export default function MatchListExample() {
  const mockMatches = [
    {
      id: '1',
      opponent: {
        id: '1',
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
      } as Profile,
      lastMessage: "See you at the desk tomorrow!",
      unreadCount: 2,
      hasScheduledDuel: true,
    },
    {
      id: '2',
      opponent: {
        id: '2',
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
      } as Profile,
      lastMessage: "That was an epic duel!",
      unreadCount: 0,
      hasScheduledDuel: false,
    },
    {
      id: '3',
      opponent: {
        id: '3',
        name: 'The Ergonomic Enforcer',
        age: 35,
        bio: '',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ErgoEnforcer',
        type: 'character',
        balance: 88,
        agility: 70,
        simulatedStrength: 90,
        reach: 82,
        strategy: 95,
        fictionalIntimidation: 87,
        deskExperience: 94,
        wins: 56,
        losses: 12,
      } as Profile,
      unreadCount: 0,
      hasScheduledDuel: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <MatchList
        matches={mockMatches}
        onSelectMatch={(id) => console.log('Selected match:', id)}
      />
    </div>
  );
}
