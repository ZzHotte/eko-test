import { useState, useEffect } from 'react';
import { useMutation } from "@tanstack/react-query";
import { Leaf, Bus, Zap, Bike, Flower2, Recycle, Droplet, Wind, TreePine, Car } from "lucide-react";
import { ACTION_TYPES } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ActionVerification } from "./action-verification";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLocation } from 'wouter';

const ACTION_ICONS = {
  RECYCLE: Recycle,
  TRANSPORT: Bus,
  ENERGY: Zap,
  CYCLING: Bike,
  GARDENING: Flower2,
  TREE_PLANTING: TreePine,
  CAR_POOLING: Car,
  ZERO_WASTE: Recycle,
  WATER_CONSERVATION: Droplet,
  RENEWABLE_ENERGY: Wind
} as const;

// Map challenge types to action types
const CHALLENGE_TO_ACTION_MAP = {
  'CYCLING_CHALLENGE': 'CYCLING',
  'WALKING_CHALLENGE': 'TRANSPORT',
  'PUBLIC_TRANSPORT': 'TRANSPORT',
  'ZERO_WASTE': 'ZERO_WASTE',
  'SUSTAINABLE_TRANSPORT': 'TRANSPORT',
  'COMMUNITY_GARDEN': 'GARDENING'
};

interface EcoActionFormProps {
  userId: number;
  onActionComplete: (points: number) => void;
}

const getJoinedChallenges = (): number[] => {
  const joined = localStorage.getItem('joinedChallenges');
  if (!joined) {
    localStorage.setItem('joinedChallenges', JSON.stringify([]));
    return [];
  }
  return JSON.parse(joined);
};

const getStoredChallenges = () => {
  try {
    const stored = localStorage.getItem('challenges');
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  } catch (error) {
    console.error('Error loading challenges:', error);
    return [];
  }
};

export function EcoActionForm({ userId, onActionComplete }: EcoActionFormProps) {
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<keyof typeof ACTION_TYPES | null>(null);
  const [userChallenges, setUserChallenges] = useState<any[]>([]);
  const [location, navigate] = useLocation();
  console.log("Current location:", location);
  const isProgressPage = location === '/progress';

  useEffect(() => {
    // Get joined challenge IDs
    const joinedIds = getJoinedChallenges();
    console.log("Joined challenge IDs:", joinedIds);
    
    // Get all challenges
    const allChallenges = getStoredChallenges();
    console.log("All challenges:", allChallenges);
    
    // Filter to only joined challenges
    const joined = allChallenges.filter((challenge: any) => 
      joinedIds.includes(challenge.id)
    );
    console.log("Joined challenges:", joined);

    setUserChallenges(joined);
  }, []);

  const createAction = useMutation({
    mutationFn: async ({ type, distance }: { type: string, distance?: number }) => {
      const actionConfig = ACTION_TYPES[type as keyof typeof ACTION_TYPES];
      let points = actionConfig.points;

      // For cycling actions, calculate points based on CO2 saved per km
      if ((type === 'CYCLING' || type === 'TRANSPORT') && distance) {
        // Calculate exact points without any rounding or conversion
        points = distance * actionConfig.co2Saved;
      }

      const payload = {
        userId,
        type,
        distance,
        points
      };

      const res = await apiRequest("POST", "/api/actions", payload);
      const action = await res.json();
      return action;
    },
  });

  const completeAction = useMutation({
    mutationFn: async (actionId: number) => {
      const res = await apiRequest("POST", `/api/actions/${actionId}/complete`, {});
      const action = await res.json();
      return action;
    },
    onSuccess: (action) => {
      // Pass the exact points value as a number, preserving decimals
      onActionComplete(parseFloat(action.points));
      setVerificationDialogOpen(false);
      setSelectedAction(null);
    },
  });

  const handleVerificationComplete = async (verified: boolean, data?: { distance?: number }) => {
    if (verified && selectedAction) {
      const action = await createAction.mutateAsync({ 
        type: selectedAction,
        distance: data?.distance 
      });
      await completeAction.mutateAsync(action.id);
    } else {
      setVerificationDialogOpen(false);
      setSelectedAction(null);
    }
  };

  const isLoading = createAction.isPending || completeAction.isPending;

  const handleAction = async (type: keyof typeof ACTION_TYPES) => {
    setSelectedAction(type);
    setVerificationDialogOpen(true);
  };

  // If no joined challenges, show a message encouraging to join challenges
  if (userChallenges.length === 0) {
    // On the progress page, show a different UI for no challenges, or use all action types
    if (isProgressPage) {
      // Return all action types on progress page even if no joined challenges
      return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Object.entries(ACTION_TYPES).map(([key, action]) => {
            const Icon = ACTION_ICONS[key as keyof typeof ACTION_ICONS];
            return (
              <Card 
                key={key}
                className={`
                  relative overflow-hidden
                  ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 cursor-pointer'}
                  transition-all duration-200 ease-in-out
                  bg-white hover:bg-primary/5
                  border-2 border-primary/20 hover:border-primary/30
                  rounded-xl shadow-lg
                  hover:shadow-xl
                `}
                onClick={() => !isLoading && handleAction(key as keyof typeof ACTION_TYPES)}
              >
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="rounded-full bg-primary/10 p-3 mb-4">
                    {Icon && <Icon className="h-6 w-6 text-primary" />}
                  </div>
                  <h3 className="font-medium mb-2">{action.label}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{action.points > 0 ? `${action.points} eko-coins` : 'Variable rewards'}</span>
                  </div>
                  {'co2Saved' in action && action.co2Saved && (
                    <p className="text-xs text-green-600 mt-2">
                      +{action.co2Saved} eko-coins {key === 'ENERGY' ? 'per kWh' : 'per km'}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      );
    }
    
    // On the home page, show the "No Active Challenges" message
    return (
      <div className="text-center py-8 border border-dashed rounded-lg bg-muted/30">
        <h3 className="text-lg font-medium mb-4">No Active Challenges</h3>
        <p className="text-muted-foreground mb-6">Join challenges to track your eco-friendly actions</p>
        <Button onClick={() => navigate('/challenges')}>
          Find Challenges
        </Button>
      </div>
    );
  }

  return (
    <>
      <Dialog open={verificationDialogOpen} onOpenChange={setVerificationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Your Action</DialogTitle>
          </DialogHeader>
          {selectedAction && (
            <ActionVerification
              actionType={ACTION_TYPES[selectedAction].label}
              onVerificationComplete={handleVerificationComplete}
            />
          )}
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {userChallenges.map((challenge) => {
          // Map challenge type to action type
          const actionType = CHALLENGE_TO_ACTION_MAP[challenge.challengeType as keyof typeof CHALLENGE_TO_ACTION_MAP] || 'RECYCLE';
          const action = ACTION_TYPES[actionType as keyof typeof ACTION_TYPES];
          const Icon = ACTION_ICONS[actionType as keyof typeof ACTION_ICONS];
          
          return (
            <Card 
              key={challenge.id}
              className={`
                relative overflow-hidden
                ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 cursor-pointer'}
                transition-all duration-200 ease-in-out
                bg-white hover:bg-primary/5
                border-2 border-primary/20 hover:border-primary/30
                rounded-xl shadow-lg
                hover:shadow-xl
              `}
              onClick={() => !isLoading && handleAction(actionType as keyof typeof ACTION_TYPES)}
            >
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="rounded-full bg-primary/10 p-3 mb-4">
                  {Icon && <Icon className="h-6 w-6 text-primary" />}
                </div>
                <h3 className="font-medium mb-2">{challenge.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{action.points > 0 ? `${action.points} eko-coins` : 'Variable rewards'}</span>
                </div>
                {'co2Saved' in action && action.co2Saved && (
                  <p className="text-xs text-green-600 mt-2">
                    +{action.co2Saved} eko-coins {actionType === 'ENERGY' ? 'per kWh' : 'per km'}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}