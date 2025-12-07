import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Star, Gift, Medal, Bike, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import type { User } from "@shared/schema";
import { ACHIEVEMENT_TYPES } from "@shared/schema";
import { AchievementIcon } from "@/components/achievement-icon";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

// Mock user ID for demo
const MOCK_USER_ID = 1;

const REWARDS = [
  {
    id: 1,
    name: "Tree Planting Certificate",
    description: "Get a certificate for planting a tree in your name",
    cost: 1000,
    icon: Trophy
  },
  {
    id: 2,
    name: "Eco-Warrior Badge",
    description: "Unlock the exclusive digital Eco-Warrior badge",
    cost: 2000,
    icon: Medal
  },
  {
    id: 3,
    name: "Sustainability Workshop",
    description: "Access to an exclusive online sustainability workshop",
    cost: 3000,
    icon: Star
  },
  {
    id: 4,
    name: "Bike Maintenance Workshop",
    description: "Learn how to maintain your bike and keep cycling sustainably",
    cost: 2500,
    icon: Bike
  }
];

// SVG color palettes for achievement levels
const ICON_COLORS = {
  BEGINNER: "text-green-500",
  ECO_WARRIOR: "text-blue-500",
  EARTH_GUARDIAN: "text-purple-500",
  CYCLING_CHAMPION: "text-cyan-500"
};

const BACKGROUND_COLORS = {
  BEGINNER: "bg-green-50",
  ECO_WARRIOR: "bg-blue-50",
  EARTH_GUARDIAN: "bg-purple-50",
  CYCLING_CHAMPION: "bg-cyan-50"
};

export default function Rewards() {
  const { data: user } = useQuery<User>({
    queryKey: [`/api/users/${MOCK_USER_ID}`],
  });
  const [, setLocation] = useLocation();

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/")}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1 flex justify-between items-center">
          <h1 className="text-3xl font-bold">Rewards & Achievements</h1>
          <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
            <Trophy className="h-5 w-5 text-primary" />
            <span className="font-semibold">{user?.points || 0} eko-coins</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {REWARDS.map((reward) => (
          <motion.div
            key={reward.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="h-full"
          >
            <Card className="cursor-pointer hover:shadow-lg transition-shadow h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{reward.name}</span>
                  <reward.icon className="h-5 w-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-primary" />
                    <span>{reward.cost} eco-coins</span>
                  </div>
                  <button
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      (user?.points || 0) >= reward.cost
                        ? "bg-primary text-white hover:bg-primary/90"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                    disabled={(user?.points || 0) < reward.cost}
                  >
                    Redeem
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mb-4">Achievements</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(ACHIEVEMENT_TYPES).map(([key, achievement]) => {
          const isUnlocked = (user?.points || 0) >= achievement.requirement;
          const bgColor = BACKGROUND_COLORS[key as keyof typeof BACKGROUND_COLORS];
          const specialDisplay = key === 'CYCLING_CHAMPION' && user?.totalDistance ? 
            `${user.totalDistance.toFixed(1)}km cycled` : 
            isUnlocked ? "Unlocked!" : `Requires ${achievement.requirement} eco-coins`;

          return (
            <motion.div
              key={key}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Card className={`h-full ${!isUnlocked ? "opacity-50" : ""}`}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className={`rounded-full p-3 ${
                      isUnlocked ? bgColor : "bg-gray-100"
                    }`}>
                      <AchievementIcon 
                        level={key as keyof typeof ICON_COLORS}
                        isUnlocked={isUnlocked}
                        className="h-6 w-6"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold">{achievement.label}</h3>
                      <p className="text-sm text-muted-foreground">
                        {specialDisplay}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}