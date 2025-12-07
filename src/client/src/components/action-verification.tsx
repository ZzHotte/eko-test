import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Camera, Bug } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { ACTION_TYPES } from "@shared/schema";

interface ActionVerificationProps {
  actionType: string;
  onVerificationComplete: (verified: boolean, data?: { distance?: number; }) => void;
}

interface Position {
  lat: number;
  lng: number;
  timestamp: number;
}

export function ActionVerification({ actionType, onVerificationComplete }: ActionVerificationProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [positions, setPositions] = useState<Position[]>([]);
  const [watchId, setWatchId] = useState<number | null>(null);
  const [isTestMode, setIsTestMode] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const { toast } = useToast();

  const actionConfig = Object.values(ACTION_TYPES).find(action => action.label === actionType);

  useEffect(() => {
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [watchId]);

  const handlePhotoUpload = async () => {
    if (!selectedFile) {
      toast({
        title: "Please select a photo",
        description: "You need to upload a photo for verification.",
        variant: "destructive",
      });
      return;
    }

    if (actionConfig?.validationType === "PHOTO_WITH_DESCRIPTION" && !description) {
      toast({
        title: "Description required",
        description: "Please provide a brief description of your activity.",
        variant: "destructive",
      });
      return;
    }

    setIsVerifying(true);

    // Simulate photo verification delay
    setTimeout(() => {
      toast({
        title: "Verification Complete",
        description: "Your photo has been verified successfully!",
        className: "bg-green-50 border-green-200",
      });
      onVerificationComplete(true);
      setIsVerifying(false);
    }, 2000);
  };

  const handleGPSTracking = () => {
    if (isTracking) {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
        setWatchId(null);
      }
      setIsTracking(false);

      let totalDistance = 0;
      for (let i = 1; i < positions.length; i++) {
        totalDistance += calculateDistance(
          positions[i - 1].lat,
          positions[i - 1].lng,
          positions[i].lat,
          positions[i].lng
        );
      }

      if (totalDistance >= 0.1) {
        onVerificationComplete(true, { distance: totalDistance });
      } else {
        toast({
          title: "Verification Failed",
          description: "The recorded route was too short. Please try again.",
          variant: "destructive",
        });
        onVerificationComplete(false);
      }
    } else {
      setIsTracking(true);
      setPositions([]);

      if ("geolocation" in navigator) {
        const id = navigator.geolocation.watchPosition(
          (position) => {
            setPositions((prev) => [
              ...prev,
              {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
                timestamp: position.timestamp,
              },
            ]);
          },
          (error) => {
            toast({
              title: "Location Error",
              description: "Could not track location. Please check your GPS settings.",
              variant: "destructive",
            });
            setIsTracking(false);
          },
          {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0,
          }
        );
        setWatchId(id);
      }
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const renderValidationMethod = () => {
    switch (actionConfig?.validationType) {
      case "GPS":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {actionConfig.validationInstructions}
            </p>
            {isTracking && positions.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Recording route...</span>
                  <span>{positions.length} points recorded</span>
                </div>
                <Progress value={Math.min(positions.length * 10, 100)} className="h-2" />
              </div>
            )}
            <Button onClick={handleGPSTracking} disabled={isVerifying} className="w-full">
              <MapPin className="h-4 w-4 mr-2" />
              {isTracking ? "Stop Tracking" : "Start GPS Tracking"}
            </Button>
          </div>
        );

      case "PHOTO":
      case "TICKET":
      case "METER":
      case "PHOTO_WITH_DESCRIPTION":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {actionConfig.validationInstructions}
            </p>
            <Input 
              type="file" 
              accept="image/*" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSelectedFile(file);
                }
              }}
              disabled={isVerifying} 
            />
            {actionConfig.validationType === "PHOTO_WITH_DESCRIPTION" && (
              <Input
                placeholder="Briefly describe your activity..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isVerifying}
              />
            )}
            <Button 
              onClick={handlePhotoUpload}
              disabled={isVerifying || !selectedFile} 
              className="w-full"
            >
              <Camera className="h-4 w-4 mr-2" />
              Submit for Verification
            </Button>
          </div>
        );

      default:
        return (
          <div className="text-center text-muted-foreground">
            No validation method available for this action type.
          </div>
        );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Verify Your {actionType}</span>
          {actionConfig?.validationType === "GPS" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTestMode(!isTestMode)}
              className={isTestMode ? "bg-yellow-100" : ""}
            >
              <Bug className="h-4 w-4 mr-2" />
              {isTestMode ? "Test Mode ON" : "Test Mode"}
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {renderValidationMethod()}
        {isTestMode && actionConfig?.validationType === "GPS" && (
          <div className="mt-4 p-3 bg-yellow-50 rounded-md border border-yellow-200">
            <h3 className="font-medium mb-2">Test Mode Controls</h3>
            <div className="flex flex-col space-y-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  // Simulate 5km cycling trip - exact calculation as per Carbon Calculator
                  const distance = 5;
                  onVerificationComplete(true, { distance });
                }}
              >
                Simulate 5km Cycling Trip
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  // Simulate 10km cycling trip - exact calculation as per Carbon Calculator
                  const distance = 10;
                  onVerificationComplete(true, { distance });
                }}
              >
                Simulate 10km Cycling Trip
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}