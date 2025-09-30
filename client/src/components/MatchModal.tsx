import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Swords, MessageCircle } from "lucide-react";
import type { Profile } from "@shared/schema";

interface MatchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile1: Profile;
  profile2: Profile;
  onSendMessage?: () => void;
  onScheduleDuel?: () => void;
}

export default function MatchModal({ 
  open, 
  onOpenChange, 
  profile1, 
  profile2,
  onSendMessage,
  onScheduleDuel 
}: MatchModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-match">
        <DialogHeader>
          <DialogTitle className="text-center text-3xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            IT'S A DUEL!
          </DialogTitle>
          <DialogDescription className="text-center">
            You both want to face each other at the desk!
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center gap-4 py-6">
          <div className="flex flex-col items-center gap-2">
            <Avatar className="w-20 h-20 border-4 border-primary">
              <AvatarImage src={profile1.avatar} alt={profile1.name} />
              <AvatarFallback>{profile1.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold text-sm">{profile1.name}</span>
          </div>

          <div className="text-4xl">⚔️</div>

          <div className="flex flex-col items-center gap-2">
            <Avatar className="w-20 h-20 border-4 border-chart-2">
              <AvatarImage src={profile2.avatar} alt={profile2.name} />
              <AvatarFallback>{profile2.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold text-sm">{profile2.name}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button 
            onClick={onSendMessage} 
            className="w-full"
            data-testid="button-send-message"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Send Message
          </Button>
          <Button 
            onClick={onScheduleDuel} 
            variant="outline"
            className="w-full"
            data-testid="button-schedule-duel"
          >
            <Swords className="w-4 h-4 mr-2" />
            Schedule Duel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
