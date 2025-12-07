import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { EndOfLifeTreatmentStep } from "./types";
import { useQuery } from "@tanstack/react-query";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface EndOfLifeTreatmentStepwiseProps {
  endOfLifeTreatmentStep: EndOfLifeTreatmentStep;
  setEndOfLifeTreatmentStep: (step: EndOfLifeTreatmentStep) => void;
  control: Control<any>;
}


export function EndOfLifeTreatmentStepwise({ 
  endOfLifeTreatmentStep, 
  setEndOfLifeTreatmentStep, 
  control 
}: EndOfLifeTreatmentStepwiseProps) {
  
  // Fetch emission factors from database
  const { data: emissionFactors, isLoading } = useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "end_of_life_sold_products"],
    queryFn: async () => {
      const response = await fetch("/api/scope3/emission-factors/category/end_of_life_sold_products");
      if (!response.ok) {
        throw new Error("Failed to fetch emission factors");
      }
      return response.json();
    },
  });

  // Filter waste treatment options for waste-type-specific method
  const wasteTreatmentOptions = emissionFactors?.filter(
    (factor: any) => factor.method === "waste-type-specific"
  ) || [];

  if (endOfLifeTreatmentStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">🗑️</span>
            <span>End-of-Life Treatment of Sold Products</span>
          </CardTitle>
          <CardDescription>
            Select your data collection method
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["END_OF_LIFE_TREATMENT"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setEndOfLifeTreatmentStep('waste-type-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Waste-Type-Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use waste treatment type with mass and proportion data
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (endOfLifeTreatmentStep === 'waste-type-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🗑️</span>
              <CardTitle>Waste-Type-Specific Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEndOfLifeTreatmentStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter waste treatment type, mass, and proportion data
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["END_OF_LIFE_TREATMENT"].sdgGoals.map((sdg: number) => (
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
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="waste_treatment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Waste Treatment</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select waste treatment"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {wasteTreatmentOptions.length > 0 ? (
                        wasteTreatmentOptions.map((option: any) => (
                          <SelectItem key={option.itemName} value={option.itemName}>
                            {option.itemName}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="no-options" disabled>
                          No waste treatment options available
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="mass_waste_after_consumer_use_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mass of Waste After Consumer Use (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter mass of waste"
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
              name="proportion_waste_produced_percent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Proportion of Waste Produced (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder="Enter proportion percentage"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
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

  return null;
}
