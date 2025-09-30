import { useState } from "react";
import SwipeInterface from "@/components/SwipeInterface";
import MatchModal from "@/components/MatchModal";
import type { Profile } from "@shared/schema";

const mockProfiles: Profile[] = [
  {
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
  },
  {
    id: '2',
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
    id: '3',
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
  {
    id: '4',
    name: 'Desk Ninja',
    age: 24,
    bio: 'Silent but deadly. My desk transitions are faster than the eye can see.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DeskNinja',
    type: 'character',
    balance: 90,
    agility: 95,
    simulatedStrength: 70,
    reach: 85,
    strategy: 88,
    fictionalIntimidation: 80,
    deskExperience: 78,
    wins: 25,
    losses: 7,
  },
  {
    id: '5',
    name: 'Professor Posture',
    age: 52,
    bio: 'PhD in ergonomics. 30 years of standing desk research. Teaching the next generation.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ProfessorPosture',
    type: 'human',
    balance: 85,
    agility: 60,
    simulatedStrength: 65,
    reach: 70,
    strategy: 98,
    fictionalIntimidation: 75,
    deskExperience: 99,
    wins: 48,
    losses: 15,
  },
];

export default function SwipePage() {
  const [showMatch, setShowMatch] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<Profile | null>(null);

  const currentUser: Profile = {
    id: 'current',
    name: 'You',
    age: 30,
    bio: 'Ready to duel!',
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

  const handleSwipeRight = (profile: Profile) => {
    console.log('Challenged:', profile.name);
    const matched = Math.random() > 0.5;
    if (matched) {
      setMatchedProfile(profile);
      setShowMatch(true);
    }
  };

  return (
    <div className="h-full">
      <SwipeInterface
        profiles={mockProfiles}
        onSwipeLeft={(profile) => console.log('Passed on:', profile.name)}
        onSwipeRight={handleSwipeRight}
        onUndo={() => console.log('Undo')}
      />

      {matchedProfile && (
        <MatchModal
          open={showMatch}
          onOpenChange={setShowMatch}
          profile1={currentUser}
          profile2={matchedProfile}
          onSendMessage={() => {
            setShowMatch(false);
            console.log('Navigate to chat');
          }}
          onScheduleDuel={() => {
            setShowMatch(false);
            console.log('Schedule duel');
          }}
        />
      )}
    </div>
  );
}
