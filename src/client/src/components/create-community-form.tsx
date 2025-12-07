import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MapPin } from "lucide-react";

// Remove sdgGoals from schema since it will be automatically determined
const createCommunitySchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(1, "Location is required"),
});

type CreateCommunityValues = z.infer<typeof createCommunitySchema>;

// SDG keyword mapping
const SDG_KEYWORDS = {
  // SDG 11: Sustainable Cities & Communities
  11: [
    "sustainable", "city", "cities", "community", "communities", "urban", "housing",
    "transport", "mobility", "infrastructure", "public space", "settlement"
  ],
  // SDG 12: Responsible Consumption & Production
  12: [
    "consumption", "production", "waste", "recycle", "recycling", "reuse", "reduce",
    "sustainable", "responsible", "circular", "eco-friendly", "green"
  ],
  // SDG 13: Climate Action
  13: [
    "climate", "carbon", "emission", "renewable", "energy", "sustainable",
    "environmental", "green", "eco", "conservation", "biodiversity"
  ]
};

function detectSDGsFromName(name: string): number[] {
  const lowercaseName = name.toLowerCase();
  const words = lowercaseName.split(/\s+/);

  const detectedSDGs = new Set<number>();

  words.forEach(word => {
    Object.entries(SDG_KEYWORDS).forEach(([sdgNumber, keywords]) => {
      if (keywords.some(keyword => word.includes(keyword))) {
        detectedSDGs.add(parseInt(sdgNumber));
      }
    });
  });

  // If no SDGs detected, default to all three as fallback
  return detectedSDGs.size > 0 ? Array.from(detectedSDGs) : [11, 12, 13];
}

export function CreateCommunityForm({ onSubmit }: { onSubmit: (values: CreateCommunityValues & { sdgGoals: number[] }) => void }) {
  const [location, setLocation] = useState("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const form = useForm<CreateCommunityValues>({
    resolver: zodResolver(createCommunitySchema),
    defaultValues: {
      name: "",
      description: "",
      location: "",
    },
  });

  const getLocation = () => {
    setIsGettingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await fetch(
              `https://api.opencagedata.com/geocode/v1/json?q=${position.coords.latitude}+${position.coords.longitude}&key=YOUR_API_KEY`
            );
            const data = await response.json();
            const locationName = data.results[0]?.formatted || "Location not found";
            setLocation(locationName);
            form.setValue("location", locationName);
          } catch (error) {
            console.error("Error fetching location:", error);
          } finally {
            setIsGettingLocation(false);
          }
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsGettingLocation(false);
        }
      );
    }
  };

  const handleSubmit = (values: CreateCommunityValues) => {
    // Automatically detect SDGs based on community name
    const detectedSDGs = detectSDGsFromName(values.name);
    onSubmit({ ...values, sdgGoals: detectedSDGs });
  };

  return (
    <Card className="border-0 shadow-none">
      <CardContent className="p-0 sm:p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 sm:space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Community Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter community name" {...field} className="w-full" />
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
                    <Textarea
                      placeholder="Describe your community's mission and goals"
                      className="min-h-[100px] w-full"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input placeholder="Enter location" className="w-full" {...field} />
                    </FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={getLocation}
                      disabled={isGettingLocation}
                      className="shrink-0"
                    >
                      <MapPin className="h-4 w-4" />
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <CardFooter className="px-0 pb-0 pt-2">
              <Button type="submit" className="w-full">
                Create Community
              </Button>
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}