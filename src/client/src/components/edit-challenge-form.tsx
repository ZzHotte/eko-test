import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  Camera,
  Upload,
  MapPin,
  Clock,
  Receipt,
  Play,
  Square,
} from "lucide-react";
import { CHALLENGE_TYPES, type ChallengeType } from "@shared/schema";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Trophy, Target, Medal, Calendar as CalendarIcon } from "lucide-react";
import { SDGIcon } from "@/components/sdg-icon";
import { COMMUNITY_CHALLENGE_TYPES } from "@shared/schema";
import { Progress } from "@/components/ui/progress";

const editChallengeSchema = z.object({
  challengeType: z.enum(
    Object.keys(CHALLENGE_TYPES) as [
      keyof typeof CHALLENGE_TYPES,
      ...Array<keyof typeof CHALLENGE_TYPES>
    ]
  ),
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  endDate: z.date(),
  duration: z.number().min(1, "Duration must be at least 1"),
  validationType: z.enum([
    "PHOTO",
    "GPS",
    "TICKET",
    "METER",
    "PHOTO_WITH_DESCRIPTION",
  ] as const),
});
type EditChallengeValues = z.infer<typeof editChallengeSchema>;

// Export the type for use in parent components
export type { EditChallengeValues };

// Challenge data type for editing - matching the parent component's challenge structure
interface ChallengeData {
  id?: number;
  title: string;
  description: string;
  type: string;
  endDate: Date | string;
  targetValue?: number;
  unit?: string;
  status?: "active" | "completed" | "upcoming";
  progress?: number;
  co2Saved?: number;
  sdgGoals?: readonly number[] | number[];
  participants?: number;
  points?: number;
  validationType?:
    | "PHOTO"
    | "GPS"
    | "TICKET"
    | "METER"
    | "PHOTO_WITH_DESCRIPTION";
}

const VALIDATION_TYPES = {
  PHOTO: "Photo evidence",
  GPS: "GPS tracking",
  TICKET: "Ticket/receipt upload",
  METER: "Meter reading",
  PHOTO_WITH_DESCRIPTION: "Photo with description",
};

const getValidationIcon = (type: string) => {
  switch (type) {
    case "PHOTO":
    case "PHOTO_WITH_DESCRIPTION":
      return <Camera className="h-4 w-4" />;
    case "GPS":
      return <MapPin className="h-4 w-4" />;
    case "TICKET":
      return <Receipt className="h-4 w-4" />;
    case "METER":
      return <Clock className="h-4 w-4" />;
    default:
      return <Upload className="h-4 w-4" />;
  }
};

interface EditChallengeFormProps {
  onSubmit: (values: EditChallengeValues) => void;
  onClose: () => void;
  communityId?: number;
  communityName?: string;
  challengeData?: ChallengeData | null;
}

export function EditChallengeForm({
  onSubmit,
  onClose,
  communityId,
  communityName,
  challengeData,
}: EditChallengeFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isGpsEnabled, setIsGpsEnabled] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [currentPosition, setCurrentPosition] =
    useState<GeolocationPosition | null>(null);
  const [distance, setDistance] = useState(0);
  const [route, setRoute] = useState<GeolocationPosition[]>([]);
  const [watchId, setWatchId] = useState<number | null>(null);
  const [originalStartDate, setOriginalStartDate] = useState<Date | null>(null);

  // Helper function to get default values based on challenge data
  const getDefaultValues = (): Partial<EditChallengeValues> => {
    if (challengeData) {
      const challengeTypes = communityId
        ? { ...CHALLENGE_TYPES, ...COMMUNITY_CHALLENGE_TYPES }
        : CHALLENGE_TYPES;

      const challengeConfig =
        challengeTypes[challengeData.type as keyof typeof challengeTypes];

      return {
        challengeType: challengeData.type as keyof typeof CHALLENGE_TYPES,
        title: challengeData.title || "",
        description: challengeData.description || "",
        duration:
          challengeData.targetValue || challengeConfig?.defaultDuration || 30,
        validationType: challengeConfig?.validationType || "PHOTO",
        endDate:
          typeof challengeData.endDate === "string"
            ? new Date(challengeData.endDate)
            : challengeData.endDate,
      };
    }

    // Default values for new challenge
    return {
      challengeType: "CYCLING_CHALLENGE",
      title: "",
      description: "",
      duration: CHALLENGE_TYPES.CYCLING_CHALLENGE.defaultDuration,
      validationType: "PHOTO",
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    };
  };

  const form = useForm<EditChallengeValues>({
    resolver: zodResolver(editChallengeSchema),
    defaultValues: getDefaultValues(),
  });

  // Reset form when challenge data changes
  useEffect(() => {
    if (challengeData) {
      const defaultValues = getDefaultValues();
      Object.keys(defaultValues).forEach((key) => {
        const fieldKey = key as keyof EditChallengeValues;
        form.setValue(fieldKey, defaultValues[fieldKey] as any);
      });
    }
  }, [challengeData, form]);

  const selectedType = form.watch("challengeType") as
    | keyof typeof CHALLENGE_TYPES
    | keyof typeof COMMUNITY_CHALLENGE_TYPES;
  const challengeTypes = communityId
    ? { ...CHALLENGE_TYPES, ...COMMUNITY_CHALLENGE_TYPES }
    : CHALLENGE_TYPES;
  const challengeConfig =
    challengeTypes[selectedType as keyof typeof challengeTypes];

  const startTracking = () => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by your browser");
      return;
    }

    const id = navigator.geolocation.watchPosition(
      (position) => {
        setCurrentPosition(position);
        setRoute((prev) => [...prev, position]);

        if (route.length > 0) {
          // Calculate distance from last point
          const lastPosition = route[route.length - 1];
          const newDistance = calculateDistance(
            lastPosition.coords.latitude,
            lastPosition.coords.longitude,
            position.coords.latitude,
            position.coords.longitude
          );
          setDistance((prev) => prev + newDistance);
        }
      },
      (error) => {
        console.error("Error getting location:", error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    setWatchId(id);
    setIsTracking(true);
  };

  const stopTracking = () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setIsTracking(false);
  };

  // Calculate distance between two points using Haversine formula
  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const R = 6371; // Radius of the Earth in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
  };

  const handleSubmit = async (values: EditChallengeValues) => {
    const formattedValues = {
      ...values,
    };
    onSubmit(formattedValues);
  };

  const ValidationSection = () => {
    const type = challengeConfig?.validationType;

    if (!type) return null;

    switch (
      type as "GPS" | "PHOTO" | "TICKET" | "METER" | "PHOTO_WITH_DESCRIPTION"
    ) {
      case "GPS":
        return (
          <div className="space-y-4">
            <h3 className="text-sm font-medium">GPS Tracking Setup</h3>
            <p className="text-sm text-muted-foreground">
              Enable GPS tracking to record your routes and distance
            </p>

            <div className="space-y-2">
              <Button
                type="button"
                variant={isGpsEnabled ? "default" : "outline"}
                onClick={() => setIsGpsEnabled(!isGpsEnabled)}
                className="w-full"
              >
                <MapPin className="h-4 w-4 mr-2" />
                {isGpsEnabled ? "GPS Tracking Enabled" : "Enable GPS Tracking"}
              </Button>

              {isGpsEnabled && (
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <Button
                      type="button"
                      variant={isTracking ? "destructive" : "default"}
                      onClick={isTracking ? stopTracking : startTracking}
                      className="flex-1"
                    >
                      {isTracking ? (
                        <>
                          <Square className="h-4 w-4 mr-2" />
                          Stop Tracking
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Tracking
                        </>
                      )}
                    </Button>
                  </div>

                  {currentPosition && (
                    <div className="space-y-2 bg-muted/50 p-3 rounded-lg">
                      <div className="flex justify-between text-sm">
                        <span>Current Location:</span>
                        <span>
                          {currentPosition.coords.latitude.toFixed(6)},{" "}
                          {currentPosition.coords.longitude.toFixed(6)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Distance Traveled:</span>
                        <span>{distance.toFixed(2)} km</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Points:</span>
                        <span>
                          {Math.floor(
                            distance * challengeConfig.pointsPerActivity
                          )}{" "}
                          eco-coins
                        </span>
                      </div>
                      <Progress
                        value={Math.min(
                          (distance / challengeConfig.defaultTarget) * 100,
                          100
                        )}
                        className="h-2"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case "PHOTO":
      case "PHOTO_WITH_DESCRIPTION":
        return (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Photo Evidence</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Upload photos to validate your activities
            </p>
            <div className="flex gap-2">
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                disabled={!selectedFile}
                onClick={() => setSelectedFile(null)}
              >
                Clear
              </Button>
            </div>
            {type === "PHOTO_WITH_DESCRIPTION" && (
              <Textarea
                placeholder="Describe your activity..."
                className="mt-2"
              />
            )}
          </div>
        );

      case "TICKET":
        return (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Ticket/Receipt Upload</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Upload your transport tickets or receipts
            </p>
            <div className="flex gap-2">
              <Input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                disabled={!selectedFile}
                onClick={() => setSelectedFile(null)}
              >
                Clear
              </Button>
            </div>
          </div>
        );

      case "METER":
        return (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Meter Reading</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Upload a photo of your utility meter or bill
            </p>
            <div className="flex gap-2">
              <Input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                disabled={!selectedFile}
                onClick={() => setSelectedFile(null)}
              >
                Clear
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 p-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="challengeType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Challenge Type</FormLabel>
                <Select
                  onValueChange={(value: string) => {
                    field.onChange(value);
                    const challengeTypes = communityId
                      ? { ...CHALLENGE_TYPES, ...COMMUNITY_CHALLENGE_TYPES }
                      : CHALLENGE_TYPES;
                    const config =
                      challengeTypes[value as keyof typeof challengeTypes];
                    if (config) {
                      form.setValue("duration", config.defaultDuration);
                      form.setValue("description", config.description);
                      form.setValue("title", config.label);
                      form.setValue("validationType", config.validationType);
                    }
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select challenge type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Object.entries(challengeTypes).map(([key, challenge]) => (
                      <SelectItem key={key} value={key}>
                        {challenge.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input {...field} className="w-full" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea {...field} className="min-h-[80px] w-full" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duration ({challengeConfig.unit})</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min="1"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    className="w-full"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-col md:flex-row gap-3">
            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>End Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => {
                          const today = new Date().setHours(0, 0, 0, 0);
                          const cleanDate = new Date(date).setHours(0, 0, 0, 0);
                          return cleanDate < today;
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="bg-muted/50 rounded-lg p-3 space-y-1">
            <h3 className="font-medium text-sm">Challenge Details</h3>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                {getValidationIcon(challengeConfig.validationType)}
                <p>Validation: {challengeConfig.validationInstructions}</p>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-primary" />
                <p>
                  Coins per Activity: {challengeConfig.pointsPerActivity}{" "}
                  eco-coins
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <p>
                  Total Points:{" "}
                  {challengeConfig.pointsPerActivity * form.watch("duration")}{" "}
                  eco-coins
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Medal className="h-4 w-4 text-primary" />
                <p className="flex items-center gap-1">
                  SDG Goals:
                  {challengeConfig.sdgGoals.map((goal: number) => (
                    <SDGIcon
                      key={goal}
                      goal={goal}
                      className="h-6 w-6"
                      clickable={true}
                    />
                  ))}
                </p>
              </div>
            </div>
          </div>

          <ValidationSection />

          <div className="pt-2">
            <Button type="submit" className="w-full">
              Edit Challenge
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
