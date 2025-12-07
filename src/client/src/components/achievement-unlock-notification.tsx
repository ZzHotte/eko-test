import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { Trophy, Star, X } from "lucide-react";
import { ACHIEVEMENT_TYPES } from "@shared/schema";
import { AchievementIcon } from "./achievement-icon";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import confetti from 'canvas-confetti';

interface AchievementUnlockNotificationProps {
  achievementType: keyof typeof ACHIEVEMENT_TYPES;
  onClose: () => void;
}

export function AchievementUnlockNotification({ 
  achievementType,
  onClose
}: AchievementUnlockNotificationProps) {
  const achievement = ACHIEVEMENT_TYPES[achievementType];
  const { toast } = useToast();

  useEffect(() => {
    // Trigger confetti effect
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Show toast notification
    toast({
      title: "Achievement Unlocked!",
      description: `You've earned the ${achievement.label} achievement!`,
    });
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        className="fixed bottom-4 right-4 z-50"
      >
        <Card className="w-80 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-2 border-blue-500/20">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <h3 className="font-semibold text-lg">Achievement Unlocked!</h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="rounded-full p-3 bg-blue-100">
                <AchievementIcon
                  level={achievementType === "CYCLING_CHAMPION" ? "ECO_WARRIOR" : achievementType}
                  className="h-8 w-8"
                  isUnlocked={true}
                />
              </div>
              <div>
                <h4 className="font-semibold">{achievement.label}</h4>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </div>
            </div>

            <div className="space-y-2 bg-blue-500/5 rounded-lg p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  XP Earned
                </span>
                <span className="font-medium">+{achievement.xpPoints} XP</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-blue-500" />
                  Eco-Coins
                </span>
                <span className="font-medium">+{achievement.rewards.ecoCoins}</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
