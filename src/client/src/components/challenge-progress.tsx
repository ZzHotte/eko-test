import { useState } from "react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trophy, Calendar, CheckCircle2, Target, Clock, Camera, Upload, ArrowLeft } from "lucide-react";

interface ChallengeProgressProps {
  challenge: {
    id: number;
    title: string;
    points: number;
    daysLeft: number;
    participants: number;
    targetValue?: number;
    currentValue?: number;
    unit?: string;
    validationRequired?: string;
  };
  onProgressUpdate?: (progress: number) => void;
  onBack?: () => void; // Add onBack prop
}

export function ChallengeProgress({ challenge, onProgressUpdate, onBack }: ChallengeProgressProps) {
  const [progress, setProgress] = useState(challenge.currentValue || 0);
  const [isPending, setIsPending] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const progressPercentage = Math.min(
    100,
    ((progress || 0) / (challenge.targetValue || 100)) * 100
  );

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmitActivity = () => {
    if (!selectedFile) {
      return;
    }
    const newProgress = Math.min(challenge.targetValue || 100, (progress || 0) + 1);
    setProgress(newProgress);
    setIsPending(true);
    onProgressUpdate?.(newProgress);
    setSelectedFile(null);
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-primary/5 pb-4">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="mr-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Trophy className="h-5 w-5 text-primary" />
            <span>{challenge.title}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{challenge.daysLeft} days left</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2 text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">
                {progress} / {challenge.targetValue} {challenge.unit}
              </span>
            </div>
            <div className="relative">
              <Progress value={progressPercentage} className="h-2" />
              {progressPercentage >= 100 && !isPending && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-2 -top-2"
                >
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                </motion.div>
              )}
              {isPending && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-2 -top-2"
                >
                  <Clock className="h-6 w-6 text-yellow-500" />
                </motion.div>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="font-medium">{challenge.points} eco-coins pending validation</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {challenge.participants} participants
              </p>
            </div>
          </div>

          {!isPending && (
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium mb-2 flex items-center gap-2">
                  <Camera className="h-4 w-4" />
                  Submit Garden Activity
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Upload a photo of your garden activity for community verification
                </p>
                <div className="flex gap-2">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSubmitActivity}
                    disabled={!selectedFile || progressPercentage >= 100}
                    className="whitespace-nowrap"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Submit Activity
                  </Button>
                </div>
              </div>
            </div>
          )}

          {isPending && (
            <div className="p-3 bg-yellow-50 rounded-lg text-sm text-yellow-800">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4" />
                <span className="font-medium">Pending Validation</span>
              </div>
              <p>Your garden activity has been submitted and is awaiting community verification. You'll receive your eco-coins once validated.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}