import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Calendar } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Profile, Message } from "@shared/schema";

interface ChatInterfaceProps {
  currentUser: Profile;
  opponent: Profile;
  messages: Message[];
  onSendMessage?: (content: string) => void;
  onScheduleDuel?: () => void;
}

export default function ChatInterface({ 
  currentUser, 
  opponent, 
  messages,
  onSendMessage,
  onScheduleDuel 
}: ChatInterfaceProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage?.(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Card className="border-b rounded-none p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={opponent.avatar} alt={opponent.name} />
              <AvatarFallback>{opponent.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold" data-testid={`text-opponent-${opponent.id}`}>{opponent.name}</h3>
              <p className="text-sm text-muted-foreground">
                {opponent.wins}W - {opponent.losses}L
              </p>
            </div>
          </div>
          <Button 
            size="sm" 
            onClick={onScheduleDuel}
            data-testid="button-schedule"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Duel
          </Button>
        </div>
      </Card>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => {
            const isCurrentUser = message.senderId === currentUser.id;
            return (
              <div
                key={message.id}
                className={`flex gap-2 ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}
                data-testid={`message-${message.id}`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage 
                    src={isCurrentUser ? currentUser.avatar : opponent.avatar} 
                    alt={isCurrentUser ? currentUser.name : opponent.name} 
                  />
                  <AvatarFallback>
                    {(isCurrentUser ? currentUser.name : opponent.name).charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    isCurrentUser 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      <Card className="border-t rounded-none p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            data-testid="input-message"
          />
          <Button onClick={handleSend} size="icon" data-testid="button-send">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
