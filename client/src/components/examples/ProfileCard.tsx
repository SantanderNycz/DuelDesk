import ProfileCard from '../ProfileCard';
import type { Profile } from '@shared/schema';

export default function ProfileCardExample() {
  const mockProfile: Profile = {
    id: '1',
    name: 'Captain Deskbeard',
    age: 32,
    bio: 'Seven seas veteran turned standing desk champion. Never lost a plank balance duel. Arr!',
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
      <ProfileCard profile={mockProfile} />
    </div>
  );
}
