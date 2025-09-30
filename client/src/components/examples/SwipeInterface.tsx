import SwipeInterface from '../SwipeInterface';
import type { Profile } from '@shared/schema';

export default function SwipeInterfaceExample() {
  const mockProfiles: Profile[] = [
    {
      id: '1',
      name: 'Sarah Standing',
      age: 28,
      bio: 'Yoga instructor by day, desk warrior by night. Perfect posture is my superpower!',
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
    },
    {
      id: '2',
      name: 'The Ergonomic Enforcer',
      age: 35,
      bio: 'Guardian of proper desk height. Defender of lumbar support. Your spine will thank you.',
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
    },
  ];

  return (
    <div className="h-screen bg-background">
      <SwipeInterface
        profiles={mockProfiles}
        onSwipeLeft={(profile) => console.log('Passed on', profile.name)}
        onSwipeRight={(profile) => console.log('Challenged', profile.name)}
        onUndo={() => console.log('Undo clicked')}
      />
    </div>
  );
}
