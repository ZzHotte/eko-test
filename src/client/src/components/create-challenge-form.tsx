import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
  FileSpreadsheet,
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

const createChallengeSchema = z.object({
  challengeType: z.enum(
    Object.keys(CHALLENGE_TYPES) as [
      keyof typeof CHALLENGE_TYPES,
      ...Array<keyof typeof CHALLENGE_TYPES>
    ]
  ),
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  startDate: z
    .date()
    .min(
      new Date(new Date().setHours(0, 0, 0, 0)),
      "Start date must be in the future"
    ),
  endDate: z
    .date()
    .min(
      new Date(new Date().setHours(0, 0, 0, 0)),
      "End date must be in the future"
    ),
  duration: z.number().min(1, "Duration must be at least 1"),
  validationType: z.enum([
    "PHOTO",
    "GPS",
    "TICKET",
    "METER",
    "PHOTO_WITH_DESCRIPTION",
  ] as const),
});

type CreateChallengeValues = z.infer<typeof createChallengeSchema> & {
  participantFile?: File | null;
};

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

interface CreateChallengeFormProps {
  onSubmit: (values: CreateChallengeValues) => void;
  onClose: () => void;
  communityId?: number;
  communityName?: string;
}

export function CreateChallengeForm({
  onSubmit,
  onClose,
  communityId,
  communityName,
}: CreateChallengeFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [participantFile, setParticipantFile] = useState<File | null>(null);
  const [isGpsEnabled, setIsGpsEnabled] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [currentPosition, setCurrentPosition] =
    useState<GeolocationPosition | null>(null);
  const [distance, setDistance] = useState(0);
  const [route, setRoute] = useState<GeolocationPosition[]>([]);
  const [watchId, setWatchId] = useState<number | null>(null);

  const form = useForm<CreateChallengeValues>({
    resolver: zodResolver(createChallengeSchema),
    defaultValues: {
      challengeType: "CYCLING_CHALLENGE",
      title: "",
      description: "",
      duration: CHALLENGE_TYPES.CYCLING_CHALLENGE.defaultDuration,
      validationType: "PHOTO",
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const selectedType = form.watch("challengeType") as
    | keyof typeof CHALLENGE_TYPES
    | keyof typeof COMMUNITY_CHALLENGE_TYPES;
  const challengeTypes = communityId
    ? { ...CHALLENGE_TYPES, ...COMMUNITY_CHALLENGE_TYPES }
    : CHALLENGE_TYPES;
  const challengeConfig = challengeTypes[selectedType];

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

  const handleSubmit = async (values: CreateChallengeValues) => {
    const formattedValues = {
      ...values,
      startDate: values.startDate,
      endDate: values.endDate,
      participantFile: participantFile,
    };
    onSubmit(formattedValues);
  };

  const ParticipantFileUpload = () => (
    <div className="space-y-2 pb-4 border-b border-muted/50 mb-4">
      <div className="flex items-center gap-2">
        <FileSpreadsheet className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium">
          Upload Participant Emails (CSV/Excel)
        </h3>
      </div>
      <p className="text-xs text-muted-foreground">
        Upload a CSV or Excel file containing participant emails
      </p>
      <div className="flex gap-2 mt-1">
        <Input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => setParticipantFile(e.target.files?.[0] || null)}
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!participantFile}
          onClick={() => setParticipantFile(null)}
        >
          Clear
        </Button>
      </div>
      {participantFile && (
        <p className="text-xs text-muted-foreground mt-1">
          Selected file: {participantFile.name} (
          {(participantFile.size / 1024).toFixed(1)} KB)
        </p>
      )}
    </div>
  );

  const ValidationSection = () => {
    const type = challengeConfig.validationType;

    switch (type) {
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
                  onValueChange={(value: ChallengeType) => {
                    field.onChange(value);
                    const config =
                      challengeTypes[value as keyof typeof challengeTypes];
                    form.setValue("duration", config.defaultDuration);
                    form.setValue("description", config.description);
                    form.setValue("title", config.label);
                    form.setValue("validationType", config.validationType);
                  }}
                  defaultValue={field.value}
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
              name="startDate"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Start Date</FormLabel>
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
                            <span>Pick a start date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => {
                          field.onChange(date);
                        }}
                        disabled={(date) => {
                          const dateObj = new Date(date);
                          dateObj.setHours(0, 0, 0, 0);
                          const now = new Date();
                          now.setHours(0, 0, 0, 0);
                          return dateObj < now;
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                          const start = form.watch("startDate");
                          if (!start) return false;

                          const dateObj = new Date(date);
                          dateObj.setHours(0, 0, 0, 0);

                          const startObj = new Date(start);
                          startObj.setHours(0, 0, 0, 0);
                          startObj.setDate(startObj.getDate() + 1);

                          return dateObj < startObj;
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

          {<ParticipantFileUpload />}

          <ValidationSection />

          <div className="pt-2">
            <Button type="submit" className="w-full">
              Create Challenge
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
