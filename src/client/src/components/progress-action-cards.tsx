import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Bike, Leaf, ShowerHead, Zap, Recycle, Home, Train, MoveVertical, Calendar } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { ActionVerification } from "@/components/action-verification";
import { ACTION_TYPES } from "@shared/schema";

// Action Icons Mapping
const ACTION_ICONS: Record<string, any> = {
  "RECYCLING": Recycle,
  "CYCLING": Bike,
  "ENERGY": Zap,
  "WATER": ShowerHead,
  "TRANSPORT": Train,
  "VEGETARIAN": Leaf,
  "CARPOOL": MoveVertical,
  "ENERGY_AUDIT": Home,
  "CARBON_OFFSET": Calendar,
};

export function ProgressActionCards({ userId, onActionComplete }: { 
  userId: number;
  onActionComplete: (points: number) => void;
}) {
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<keyof typeof ACTION_TYPES | null>(null);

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
    </>
  );
}