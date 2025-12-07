import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf, Settings, Target, Users, Trophy, ShoppingBag, Building2, GraduationCap, Landmark } from "lucide-react";
import { USER_TYPES } from "@shared/schema";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import { AuthContext } from "@/context/AuthContext";

const userTypeOptions = [
  {
    value: USER_TYPES.INDIVIDUAL,
    label: "Individual",
    description: "Track your personal eco-impact and join community challenges",
    icon: Users,
  },
  {
    value: USER_TYPES.BUSINESS,
    label: "Business",
    description: "Monitor corporate sustainability and engage employees",
    icon: Building2,
  },
  {
    value: USER_TYPES.GOVERNMENT,
    label: "Government",
    description: "Implement and track environmental policies",
    icon: Landmark,
  },
  {
    value: USER_TYPES.EDUCATION,
    label: "Education",
    description: "Integrate sustainability into curriculum and campus life",
    icon: GraduationCap,
  },
];

// Define step type
type OnboardingStep = {
  icon: any;
  title: string;
  description: string;
  isUserTypeSelection?: boolean;
};

// Initial welcome steps
const initialSteps: OnboardingStep[] = [
  {
    icon: Leaf,
    title: "Welcome to EkoEarn",
    description: "Start your journey to a more sustainable lifestyle! Track, share, and earn rewards for your eco-friendly actions.",
  },
  {
    icon: Users,
    title: "Choose Your Account Type",
    description: "Select the type of account that best represents you or your organization.",
    isUserTypeSelection: true,
  },
];

// Steps that come after user type selection
const finalSteps: OnboardingStep[] = [
  {
    icon: Target,
    title: "Track Your Impact",
    description: "Log your daily eco-friendly actions and watch your impact grow. Each action earns you eco-coins!",
  },
  {
    icon: Trophy,
    title: "Join Challenges",
    description: "Participate in eco-challenges to earn rewards and make a bigger impact together.",
  },
  {
    icon: ShoppingBag,
    title: "Sustainable Marketplace",
    description: "Buy and sell eco-friendly items using your earned eco-coins or regular currency.",
  },
  {
    icon: Settings,
    title: "Ready to Start!",
    description: "You're all set! Let's make a difference together.",
  },
];

export function OnboardingModal({
  isOpen,
  onClose,
  onComplete,
}: {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (userType?: string) => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedUserType, setSelectedUserType] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { updateUserPreferences } = useUser();
  const { createDemoUser } = React.useContext(AuthContext);

  const allSteps = [...initialSteps, ...finalSteps];

  const handleNext = async () => {
    // Check if we're on the user type selection step
    if (allSteps[currentStep].isUserTypeSelection && !selectedUserType) {
      setError("Please select an account type to continue");
      return;
    }

    if (currentStep < allSteps.length - 1) {
      // If we just completed the user type selection, save it
      if (allSteps[currentStep].isUserTypeSelection && selectedUserType) {
        try {
          createDemoUser(selectedUserType);
          await updateUserPreferences({ userType: selectedUserType });

          // Only proceed if the update was successful
          setCurrentStep(currentStep + 1);
          setError(null);
        } catch (error) {
          // Don't advance to next step if there was an error
          toast({
            title: "Error saving account type",
            description: "Please try again or skip for now.",
            variant: "destructive",
          });
        }
      } else {
        // For other steps, just advance
        setCurrentStep(currentStep + 1);
      }
    } else {
      onComplete(selectedUserType || undefined);
    }
  };

  const handleUserTypeSelect = (value: string) => {
    setSelectedUserType(value);
    setError(null); // Clear any existing error
  };

  if (!isOpen) return null;

  const currentStepData = allSteps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md my-auto"
      >
        <Card>
          <CardContent className="p-4 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="py-4 md:py-6"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="rounded-full bg-primary/10 p-4 mb-4">
                    {React.createElement(currentStepData.icon, {
                      className: "h-6 w-6 md:h-8 md:w-8 text-primary"
                    })}
                  </div>
                  <h2 className="text-xl md:text-2xl font-semibold mb-2">{currentStepData.title}</h2>
                  <p className="text-gray-600 mb-6 text-sm md:text-base">{currentStepData.description}</p>

                  {currentStepData.isUserTypeSelection && (
                    <div className="w-full space-y-3">
                      <RadioGroup
                        value={selectedUserType || ""}
                        onValueChange={handleUserTypeSelect}
                        className="gap-3"
                      >
                        {userTypeOptions.map((option) => (
                          <div
                            key={option.value}
                            className="flex items-start space-x-3 border rounded-lg p-3 cursor-pointer hover:border-primary transition-colors"
                            role="button"
                            tabIndex={0}
                          >
                            <RadioGroupItem value={option.value} id={option.value} />
                            <Label
                              htmlFor={option.value}
                              className="flex-1 cursor-pointer"
                            >
                              <div className="flex items-center gap-2">
                                {React.createElement(option.icon, {
                                  className: "h-4 w-4 md:h-5 md:w-5 text-primary"
                                })}
                                <span className="font-medium text-sm md:text-base">{option.label}</span>
                              </div>
                              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                                {option.description}
                              </p>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                      {error && (
                        <p className="text-red-500 text-xs md:text-sm text-center">{error}</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex justify-between mt-6 md:mt-8">
                  <Button
                    variant="ghost"
                    onClick={onClose}
                    className="hover:bg-primary/5 text-sm md:text-base"
                  >
                    Skip
                  </Button>
                  <Button onClick={handleNext} className="text-sm md:text-base">
                    {currentStep === allSteps.length - 1 ? "Get Started" : "Next"}
                  </Button>
                </div>

                <div className="flex justify-center gap-2 mt-4 md:mt-6">
                  {allSteps.map((_, index) => (
                    <motion.div
                      key={index}
                      className={`h-1.5 w-1.5 md:h-2 md:w-2 rounded-full ${
                        index === currentStep ? "bg-primary" : "bg-primary/20"
                      }`}
                      animate={{
                        scale: index === currentStep ? 1.2 : 1,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}