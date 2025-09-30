import { useState } from "react";
import ChatInterface from "@/components/ChatInterface";
import type { Profile, Message } from "@shared/schema";

export default function ChatPage() {
  const currentUser: Profile = {
    id: 'current',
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
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      matchId: 'match1',
      senderId: '1',
      content: 'Ahoy! Ready to walk the plank of defeat? ⚓',
      createdAt: new Date('2025-01-01T10:00:00'),
    },
    {
      id: '2',
      matchId: 'match1',
      senderId: 'current',
      content: 'Bring it on! My desk is steadier than any ship!',
      createdAt: new Date('2025-01-01T10:02:00'),
    },
    {
      id: '3',
      matchId: 'match1',
      senderId: '1',
      content: "We'll see about that. How about tomorrow at noon?",
      createdAt: new Date('2025-01-01T10:05:00'),
    },
  ]);

  const handleSendMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      matchId: 'match1',
      senderId: currentUser.id,
      content,
      createdAt: new Date(),
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="h-full pb-16">
      <ChatInterface
        currentUser={currentUser}
        opponent={opponent}
        messages={messages}
        onSendMessage={handleSendMessage}
        onScheduleDuel={() => console.log('Schedule duel')}
      />
    </div>
  );
}
