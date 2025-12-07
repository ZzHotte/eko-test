import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Share2, Twitter, Facebook, ChevronRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import type { User } from "@shared/schema";
import { useState } from "react";

// Using a similar structure to initial challenges for the leaderboard
const CHALLENGE_LIST = [
  {
    id: 1,
    title: "Community Cycling Challenge",
    participants: 234,
    daysLeft: 5,
    type: "CYCLING_CHALLENGE"
  },
  {
    id: 2,
    title: "Walking for Change",
    participants: 156,
    daysLeft: 12,
    type: "WALKING_CHALLENGE"
  },
  {
    id: 3,
    title: "Public Transport Champion",
    participants: 89,
    daysLeft: 20,
    type: "PUBLIC_TRANSPORT"
  },
  {
    id: 4,
    title: "Zero Waste Week",
    participants: 145,
    daysLeft: 7,
    type: "ZERO_WASTE"
  }
];

interface ChallengeRanking {
  challengeId: number;
  challengeName: string;
  rank: number;
  totalParticipants: number;
}

export default function Leaderboard() {
  const { data: users } = useQuery<User[]>({ 
    queryKey: ["/api/leaderboard"],
  });

  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeRanking | null>(null);

  // Generate user ranking data
  const getUserRanking = (challengeId: number): ChallengeRanking => {
    const challenge = CHALLENGE_LIST.find(c => c.id === challengeId);
    if (!challenge) throw new Error("Challenge not found");

    return {
      challengeId,
      challengeName: challenge.title,
      rank: Math.floor(Math.random() * challenge.participants) + 1,
      totalParticipants: challenge.participants
    };
  };

  const handleChallengeClick = (challengeId: number) => {
    const ranking = getUserRanking(challengeId);
    setSelectedChallenge(ranking);

    toast({
      title: `Your Rank in ${ranking.challengeName}`,
      description: `You are ${ranking.rank}${getRankSuffix(ranking.rank)} out of ${ranking.totalParticipants} participants`,
      className: "bg-green-50 border-green-200",
    });
  };

  const getRankSuffix = (rank: number): string => {
    if (rank > 10 && rank < 20) return 'th';
    const lastDigit = rank % 10;
    switch (lastDigit) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };

  const handleShare = async (platform?: string) => {
    const shareData = {
      title: 'EcoTrack Leaderboard',
      text: 'Check out the top eco-warriors on EcoTrack! 🌱',
      url: window.location.href
    };

    try {
      if (platform === 'twitter') {
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`;
        window.open(twitterUrl, '_blank');
      } else if (platform === 'facebook') {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}`;
        window.open(facebookUrl, '_blank');
      } else if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link copied! 📋",
          description: "Share this link with your friends!",
          className: "bg-green-50 border-green-200",
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <Trophy className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Leaderboard</h1>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white"
            onClick={() => handleShare('twitter')}
          >
            <Twitter className="h-4 w-4 mr-2" />
            Tweet
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-[#4267B2] hover:bg-[#4267B2] hover:text-white"
            onClick={() => handleShare('facebook')}
          >
            <Facebook className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleShare()}
          >
            <Share2 className="h-4 w-4 mr-2" />
            Copy Link
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Global Leaderboard */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">Global Rankings</h2>
          {users?.map((user, index) => (
            <Card 
              key={user.id} 
              className={`
                transform transition-all duration-200 hover:scale-[1.01]
                ${index < 3 ? 'bg-gradient-to-r shadow-lg' : ''}
                ${index === 0 ? 'from-yellow-50 to-yellow-100 border-yellow-200' : ''}
                ${index === 1 ? 'from-gray-50 to-gray-100 border-gray-200' : ''}
                ${index === 2 ? 'from-orange-50 to-orange-100 border-orange-200' : ''}
              `}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`
                  h-10 w-10 rounded-full flex items-center justify-center font-bold text-lg
                  ${index === 0 ? 'bg-yellow-100 text-yellow-700' : ''}
                  ${index === 1 ? 'bg-gray-100 text-gray-700' : ''}
                  ${index === 2 ? 'bg-orange-100 text-orange-700' : ''}
                  ${index > 2 ? 'bg-primary/10 text-primary' : ''}
                `}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-lg">{user.username}</h3>
                  <p className="text-sm text-gray-500">
                    {user.points} eco-coins
                    {user.totalCo2Saved > 0 && ` • ${user.totalCo2Saved}kg CO₂ saved`}
                  </p>
                </div>
                {index < 3 && (
                  <Trophy className={`h-6 w-6 ${
                    index === 0 ? "text-yellow-500" :
                    index === 1 ? "text-gray-400" :
                    "text-orange-600"
                  }`} />
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Challenge Rankings */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">Challenge Rankings</h2>
          {CHALLENGE_LIST.map((challenge) => (
            <Card 
              key={challenge.id}
              className="cursor-pointer hover:shadow-lg transition-all"
              onClick={() => handleChallengeClick(challenge.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium hover:text-primary transition-colors">
                      {challenge.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {challenge.participants} participants • {challenge.daysLeft} days left
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
                {selectedChallenge?.challengeId === challenge.id && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm font-medium text-primary">
                      Your Rank: {selectedChallenge.rank}{getRankSuffix(selectedChallenge.rank)} of {selectedChallenge.totalParticipants}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {(!users || users.length === 0) && (
        <div className="text-center py-12">
          <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No leaderboard data available yet.</p>
        </div>
      )}
    </div>
  );
}