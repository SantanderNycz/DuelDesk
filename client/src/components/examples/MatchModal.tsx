import { useState } from 'react';
import MatchModal from '../MatchModal';
import { Button } from '@/components/ui/button';
import type { Profile } from '@shared/schema';

export default function MatchModalExample() {
  const [open, setOpen] = useState(true);

  const profile1: Profile = {
    id: '1',
    name: 'You',
    age: 30,
    bio: '',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
    type: 'human',
    balance: 75,
    agility: 80,
    simulatedStrength: 70,
    reach: 65,
    strategy: 85,
    fictionalIntimidation: 60,
    deskExperience: 75,
    wins: 10,
    losses: 3,
  };

  const profile2: Profile = {
    id: '2',
    name: 'Desk Samurai',
    age: 27,
    bio: '',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DeskSamurai',
    type: 'character',
    balance: 90,
    agility: 88,
    simulatedStrength: 75,
    reach: 80,
    strategy: 92,
    fictionalIntimidation: 85,
    deskExperience: 88,
    wins: 35,
    losses: 8,
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Button onClick={() => setOpen(true)}>Show Match Modal</Button>
      <MatchModal
        open={open}
        onOpenChange={setOpen}
        profile1={profile1}
        profile2={profile2}
        onSendMessage={() => console.log('Send message clicked')}
        onScheduleDuel={() => console.log('Schedule duel clicked')}
      />
    </div>
  );
}
