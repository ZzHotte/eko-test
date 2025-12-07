import { useQuery } from "@tanstack/react-query";
import { AchievementCard } from "@/components/achievement-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { User, Achievement } from "@shared/schema";
import { ACHIEVEMENT_TYPES } from "@shared/schema";

// Mock user ID for demo
const MOCK_USER_ID = 1;

export default function Profile() {
  const { data: user } = useQuery<User>({ 
    queryKey: ["/api/users", MOCK_USER_ID],
  });

  const { data: achievements } = useQuery<Achievement[]>({
    queryKey: ["/api/achievements", MOCK_USER_ID],
  });

  const nextAchievement = Object.values(ACHIEVEMENT_TYPES).find(
    achievement => (user?.points || 0) < achievement.requirement
  );

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <h1 className="text-3xl font-bold mb-8">Your Profile</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between mb-2">
            <span>Level Progress</span>
            <span>{user?.points || 0} / {nextAchievement?.requirement || '∞'} eco-coins</span>
          </div>
          <Progress 
            value={((user?.points || 0) / (nextAchievement?.requirement || 100)) * 100} 
          />
        </CardContent>
      </Card>

      <h2 className="text-xl font-semibold mb-4">Achievements</h2>
      <div className="space-y-4">
        {achievements?.map(achievement => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
        {(!achievements || achievements.length === 0) && (
          <p className="text-gray-500 text-center py-8">
            Complete more actions to unlock achievements!
          </p>
        )}
      </div>
    </div>
  );
}