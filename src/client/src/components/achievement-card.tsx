import { Award, Star, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ACHIEVEMENT_TYPES, type Achievement } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { AchievementIcon } from "./achievement-icon";

export function AchievementCard({ achievement, currentPoints }: { 
  achievement: Achievement;
  currentPoints?: number;
}) {
  const achievementType = ACHIEVEMENT_TYPES[achievement.type as keyof typeof ACHIEVEMENT_TYPES];
  const isUnlocked = achievement.unlockedAt !== null;
  const progress = currentPoints !== undefined 
    ? Math.min((currentPoints / achievementType.requirement) * 100, 100)
    : isUnlocked ? 100 : 0;

  return (
    <Card className={`${
      isUnlocked 
        ? "bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20" 
        : "bg-gray-100/50"
    }`}>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={`h-12 w-12 rounded-full ${
            isUnlocked ? "bg-blue-100" : "bg-gray-200"
          } flex items-center justify-center`}>
            <AchievementIcon
              level={achievement.type as keyof typeof ACHIEVEMENT_TYPES}
              className="h-6 w-6"
              isUnlocked={isUnlocked}
            />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{achievementType.label}</h3>
            <p className="text-sm text-muted-foreground">
              {achievementType.description}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress
              value={progress}
              className="h-2 bg-blue-100/30"
              indicatorClassName={`${
                isUnlocked ? "bg-blue-600/75" : "bg-gray-400"
              } rounded-full`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`p-3 rounded-lg ${
              isUnlocked ? "bg-blue-500/5" : "bg-gray-100"
            }`}>
              <div className="flex items-center gap-2 text-sm">
                <Star className={`h-4 w-4 ${
                  isUnlocked ? "text-yellow-500" : "text-gray-400"
                }`} />
                <span>XP Reward</span>
              </div>
              <p className="text-lg font-semibold mt-1">
                +{achievementType.xpPoints} XP
              </p>
            </div>

            <div className={`p-3 rounded-lg ${
              isUnlocked ? "bg-blue-500/5" : "bg-gray-100"
            }`}>
              <div className="flex items-center gap-2 text-sm">
                <Trophy className={`h-4 w-4 ${
                  isUnlocked ? "text-blue-500" : "text-gray-400"
                }`} />
                <span>Eko-Coins</span>
              </div>
              <p className="text-lg font-semibold mt-1">
                +{achievementType.rewards.ecoCoins}
              </p>
            </div>
          </div>

          <div className={`text-sm p-3 rounded-lg ${
            isUnlocked ? "bg-blue-500/5" : "bg-gray-100"
          }`}>
            <span className="font-medium">Unlock Criteria:</span>
            <p className="mt-1 text-muted-foreground">
              {achievementType.criteria}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}