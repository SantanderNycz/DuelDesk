import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Heart, RotateCcw } from "lucide-react";
import ProfileCard from "./ProfileCard";
import type { Profile } from "@shared/schema";

interface SwipeInterfaceProps {
  profiles: Profile[];
  onSwipeLeft?: (profile: Profile) => void;
  onSwipeRight?: (profile: Profile) => void;
  onUndo?: () => void;
}

export default function SwipeInterface({ 
  profiles, 
  onSwipeLeft, 
  onSwipeRight, 
  onUndo 
}: SwipeInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const currentProfile = profiles[currentIndex];

  const handleSwipeLeft = () => {
    if (!currentProfile) return;
    setDirection('left');
    setTimeout(() => {
      onSwipeLeft?.(currentProfile);
      setCurrentIndex(prev => prev + 1);
      setDirection(null);
    }, 300);
  };

  const handleSwipeRight = () => {
    if (!currentProfile) return;
    setDirection('right');
    setTimeout(() => {
      onSwipeRight?.(currentProfile);
      setCurrentIndex(prev => prev + 1);
      setDirection(null);
    }, 300);
  };

  const handleUndo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      onUndo?.();
    }
  };

  if (!currentProfile) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="text-6xl mb-4">🏆</div>
        <h2 className="text-2xl font-bold mb-2">No More Opponents!</h2>
        <p className="text-muted-foreground">Check back later for new challengers</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 gap-6">
      <div 
        className="transition-transform duration-300"
        style={{
          transform: direction === 'left' ? 'translateX(-100%) rotate(-20deg)' : 
                     direction === 'right' ? 'translateX(100%) rotate(20deg)' : 
                     'translateX(0) rotate(0)',
          opacity: direction ? 0 : 1,
        }}
      >
        <ProfileCard profile={currentProfile} />
      </div>

      <div className="flex items-center gap-4">
        <Button
          size="icon"
          variant="outline"
          onClick={handleUndo}
          disabled={currentIndex === 0}
          className="h-12 w-12 rounded-full"
          data-testid="button-undo"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>

        <Button
          size="icon"
          variant="outline"
          onClick={handleSwipeLeft}
          className="h-16 w-16 rounded-full border-2 hover:border-destructive hover:text-destructive"
          data-testid="button-pass"
        >
          <X className="w-8 h-8" />
        </Button>

        <Button
          size="icon"
          onClick={handleSwipeRight}
          className="h-16 w-16 rounded-full"
          data-testid="button-challenge"
        >
          <Heart className="w-8 h-8" />
        </Button>
      </div>

      <div className="text-sm text-muted-foreground">
        {currentIndex + 1} / {profiles.length}
      </div>
    </div>
  );
}
