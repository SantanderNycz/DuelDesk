import ChatInterface from '../ChatInterface';
import type { Profile, Message } from '@shared/schema';

export default function ChatInterfaceExample() {
  const currentUser: Profile = {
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

  const opponent: Profile = {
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

  const mockMessages: Message[] = [
    {
      id: '1',
      matchId: 'match1',
      senderId: '2',
      content: 'Ahoy! Ready to walk the plank of defeat? ⚓',
      createdAt: new Date('2025-01-01T10:00:00'),
    },
    {
      id: '2',
      matchId: 'match1',
      senderId: '1',
      content: 'Bring it on! My desk is steadier than any ship!',
      createdAt: new Date('2025-01-01T10:02:00'),
    },
    {
      id: '3',
      matchId: 'match1',
      senderId: '2',
      content: "We'll see about that. How about tomorrow at noon?",
      createdAt: new Date('2025-01-01T10:05:00'),
    },
  ];

  return (
    <div className="h-screen bg-background">
      <ChatInterface
        currentUser={currentUser}
        opponent={opponent}
        messages={mockMessages}
        onSendMessage={(content) => console.log('Send:', content)}
        onScheduleDuel={() => console.log('Schedule duel')}
      />
    </div>
  );
}
