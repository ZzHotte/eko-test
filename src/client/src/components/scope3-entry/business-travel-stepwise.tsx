import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";
import { BusinessTravelStep, EmissionFactor } from "./types";

// Hook to fetch emission factors for business travel
function useBusinessTravelEmissionFactors() {
  return useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "business_travel"],
    queryFn: async () => {
      const response = await fetch(`/api/scope3/emission-factors/category/business_travel`);
      if (!response.ok) {
        throw new Error("Failed to fetch emission factors");
      }
      return response.json();
    },
  });
}

interface BusinessTravelStepwiseProps {
  businessTravelStep: BusinessTravelStep;
  setBusinessTravelStep: (step: BusinessTravelStep) => void;
  control: Control<any>;
}

export function BusinessTravelStepwise({ 
  businessTravelStep, 
  setBusinessTravelStep, 
  control 
}: BusinessTravelStepwiseProps) {
  const categoryConfig = SCOPE3_CATEGORIES.BUSINESS_TRAVEL;
  const { data: emissionFactors, isLoading } = useBusinessTravelEmissionFactors();

  // Method selection step
  if (businessTravelStep === 'method-selection' || businessTravelStep === null) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">{categoryConfig.icon}</span>
            <span>{categoryConfig.name}</span>
          </CardTitle>
          <CardDescription>Select your data collection method</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {categoryConfig.sdgGoals.map(sdg => (
              <Badge 
                key={sdg} 
                variant="secondary" 
                style={{ 
                  backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                  borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                  color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
                }}
              >
                SDG {sdg}
              </Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setBusinessTravelStep('fuel-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Fuel-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Calculate emissions based on fuel consumption data
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setBusinessTravelStep('distance-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Distance-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Calculate emissions based on travel distance and transport mode
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setBusinessTravelStep('spend-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Spend-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Calculate emissions based on travel spending amounts
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Fuel-Based Method Step
  if (businessTravelStep === 'fuel-based') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">✈️</span>
                <span>Fuel-Based Method</span>
              </CardTitle>
              <CardDescription>Calculate emissions based on fuel consumption data</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {categoryConfig.sdgGoals.map(sdg => (
                  <Badge 
                    key={sdg} 
                    variant="secondary" 
                    style={{ 
                      backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                      borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                      color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
                    }}
                  >
                    SDG {sdg}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setBusinessTravelStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border border-gray-200 rounded-lg p-8 text-center">
            <div className="flex flex-col items-center mb-6">
              <span className="text-5xl mb-4">⚡</span>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Recommended: Use Fuel- and Energy-related Activities
              </h3>
              <p className="text-gray-600 text-sm max-w-md">
                For more accurate fuel-based calculations, please switch to the 
                <span className="font-semibold text-gray-900"> Fuel- and Energy-related Activities</span> category above.
              </p>
            </div>
            
            <div className="border-t border-gray-100 pt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Why use Fuel- and Energy-related Activities?
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  More precise emission factors
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Better calculation methods
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Industry-standard factors
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Custom emission factors
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4 mt-6">
              <p className="text-xs text-gray-500">
                You can still continue with Business Travel using Distance-Based or Spend-Based methods.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Distance-Based Method Step
  if (businessTravelStep === 'distance-based') {
    // Filter emission factors for distance-based method
    const distanceBasedFactors = emissionFactors?.filter((factor: EmissionFactor) => 
      factor.method === "distance-based"
    ) || [];

    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">✈️</span>
                <span>Distance-Based Method</span>
              </CardTitle>
              <CardDescription>Calculate emissions based on travel distance and transport mode</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {categoryConfig.sdgGoals.map(sdg => (
                  <Badge 
                    key={sdg} 
                    variant="secondary" 
                    style={{ 
                      backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                      borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                      color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
                    }}
                  >
                    SDG {sdg}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setBusinessTravelStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="transport_mode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How did you travel?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Choose your transportation method"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {distanceBasedFactors.map((factor: EmissionFactor) => (
                        <SelectItem key={factor.itemName} value={factor.itemName || ""}>
                          {factor.itemName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="travel_distance_km"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How far did you travel? (km)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      placeholder="Enter total distance traveled"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="number_of_travelers"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How many people traveled?</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="1"
                      placeholder="Enter the number of travelers"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  // Spend-Based Method Step
  if (businessTravelStep === 'spend-based') {
    // Filter emission factors for spend-based method
    const spendBasedFactors = emissionFactors?.filter((factor: EmissionFactor) => 
      factor.method === "spend-based"
    ) || [];

    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">✈️</span>
                <span>Spend-Based Method</span>
              </CardTitle>
              <CardDescription>Calculate emissions based on travel spending amounts</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {categoryConfig.sdgGoals.map(sdg => (
                  <Badge 
                    key={sdg} 
                    variant="secondary" 
                    style={{ 
                      backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                      borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                      color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
                    }}
                  >
                    SDG {sdg}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setBusinessTravelStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="transport_category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transportation Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select transportation type"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {spendBasedFactors.map((factor: EmissionFactor) => (
                        <SelectItem key={factor.itemName} value={factor.itemName || ""}>
                          {factor.itemName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="total_spend_usd"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Spend Amount (USD)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter total spending amount"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                  <p className="text-sm text-gray-500">
                    Enter the total spending amount in USD
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}
