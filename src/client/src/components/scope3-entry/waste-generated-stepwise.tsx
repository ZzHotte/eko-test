import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { SCOPE3_CATEGORIES, SDG_COLORS, WASTE_TYPE_OPTIONS } from "./constants";
import { WasteGeneratedStep, EmissionFactor } from "./types";

// Hook to fetch emission factors for waste operations
function useWasteEmissionFactors() {
  return useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "waste_operations"],
    queryFn: async () => {
      const response = await fetch(`/api/scope3/emission-factors/category/waste_operations`);
      if (!response.ok) {
        throw new Error("Failed to fetch emission factors");
      }
      return response.json();
    },
  });
}

interface WasteGeneratedStepwiseProps {
  wasteGeneratedStep: WasteGeneratedStep;
  setWasteGeneratedStep: (step: WasteGeneratedStep) => void;
  control: Control<any>;
}

export function WasteGeneratedStepwise({ 
  wasteGeneratedStep, 
  setWasteGeneratedStep, 
  control 
}: WasteGeneratedStepwiseProps) {
  const categoryConfig = SCOPE3_CATEGORIES.WASTE_OPERATIONS;
  const { data: emissionFactors, isLoading } = useWasteEmissionFactors();
  const [selectedWasteType, setSelectedWasteType] = useState<string>("");

  // Process waste-type-specific data from database
  const wasteTypeSpecificData = useMemo(() => {
    if (isLoading || !emissionFactors) return [];
    return emissionFactors.filter((factor: EmissionFactor) => 
      factor.method === 'waste-type-specific' && factor.itemName
    );
  }, [emissionFactors, isLoading]);

  // Extract unique waste types (before the dash)
  const wasteTypes = useMemo(() => {
    const types = new Set<string>();
    wasteTypeSpecificData.forEach((factor: EmissionFactor) => {
      if (factor.itemName) {
        const type = factor.itemName.split(' - ')[0];
        if (type) types.add(type);
      }
    });
    return Array.from(types).sort();
  }, [wasteTypeSpecificData]);

  // Extract disposal methods for selected waste type (after the dash)
  const disposalMethods = useMemo(() => {
    if (!selectedWasteType) return [];
    const methods = new Set<string>();
    wasteTypeSpecificData.forEach((factor: EmissionFactor) => {
      if (factor.itemName && factor.itemName.startsWith(selectedWasteType + ' - ')) {
        const method = factor.itemName.split(' - ')[1];
        if (method) methods.add(method);
      }
    });
    return Array.from(methods).sort();
  }, [wasteTypeSpecificData, selectedWasteType]);

  // Process average-data method data from database
  const averageDataOptions = useMemo(() => {
    if (isLoading || !emissionFactors) return [];
    return emissionFactors.filter((factor: EmissionFactor) => 
      factor.method === 'average-data' && factor.itemName
    );
  }, [emissionFactors, isLoading]);

  // Method selection step
  if (wasteGeneratedStep === 'method-selection' || wasteGeneratedStep === null) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">{categoryConfig.icon}</span>
            <span>{categoryConfig.name}</span>
          </CardTitle>
          <CardDescription>Select your data collection method</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {categoryConfig.sdgGoals.map((goal) => (
              <Badge 
                key={goal} 
                variant="outline" 
                style={{ 
                  borderColor: SDG_COLORS[goal as keyof typeof SDG_COLORS],
                  color: SDG_COLORS[goal as keyof typeof SDG_COLORS]
                }}
              >
                SDG {goal}
              </Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setWasteGeneratedStep('waste-type-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Waste-Type-Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use when you know the specific waste type and disposal method
                </div>
              </div>
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setWasteGeneratedStep('average-data')}
            >
              <div className="text-left">
                <div className="font-semibold">Average-Data Method</div>
                <div className="text-sm text-muted-foreground">
                  Use when lacking specific data - estimate using total waste and average factors
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Waste-Type-Specific Method
  if (wasteGeneratedStep === 'waste-type-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">♻️</span>
                <span>Waste-Type-Specific Method</span>
              </CardTitle>
              <CardDescription>
                Enter specific waste type and disposal method for accurate calculations
              </CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {categoryConfig.sdgGoals.map((goal) => (
                  <Badge 
                    key={goal} 
                    variant="secondary" 
                    style={{ 
                      backgroundColor: SDG_COLORS[goal as keyof typeof SDG_COLORS] + '20',
                      borderColor: SDG_COLORS[goal as keyof typeof SDG_COLORS],
                      color: SDG_COLORS[goal as keyof typeof SDG_COLORS]
                    }}
                  >
                    SDG {goal}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setWasteGeneratedStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="waste_material_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Waste Material Type</FormLabel>
                  <Select 
                    onValueChange={(value) => {
                      field.onChange(value);
                      setSelectedWasteType(value);
                      // Clear disposal method when waste type changes
                      control._formValues.disposal_method = "";
                    }} 
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select waste material type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading...</SelectItem>
                      ) : wasteTypes.length === 0 ? (
                        <SelectItem value="no-data" disabled>No waste types found</SelectItem>
                      ) : (
                        wasteTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="disposal_method"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Disposal Method</FormLabel>
                  <Select 
                    onValueChange={(value) => {
                      field.onChange(value);
                      // Combine waste type and disposal method for the final waste_type field
                      const combinedValue = selectedWasteType && value ? `${selectedWasteType} - ${value}` : "";
                      control._formValues.waste_type = combinedValue;
                    }} 
                    value={field.value}
                    disabled={!selectedWasteType}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select disposal method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {!selectedWasteType ? (
                        <SelectItem value="select-waste-type" disabled>Select waste type first</SelectItem>
                      ) : disposalMethods.length === 0 ? (
                        <SelectItem value="no-methods" disabled>No disposal methods found</SelectItem>
                      ) : (
                        disposalMethods.map((method) => (
                          <SelectItem key={method} value={method}>
                            {method}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="w-1/2">
            <FormField
              control={control}
              name="waste_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Waste Amount (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter waste amount in kg"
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

  // Average-Data Method
  if (wasteGeneratedStep === 'average-data') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">♻️</span>
                <span>Average-Data Method</span>
              </CardTitle>
              <CardDescription>
                Estimate emissions using total waste amount and average disposal factors
              </CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {categoryConfig.sdgGoals.map((goal) => (
                  <Badge 
                    key={goal} 
                    variant="secondary" 
                    style={{ 
                      backgroundColor: SDG_COLORS[goal as keyof typeof SDG_COLORS] + '20',
                      borderColor: SDG_COLORS[goal as keyof typeof SDG_COLORS],
                      color: SDG_COLORS[goal as keyof typeof SDG_COLORS]
                    }}
                  >
                    SDG {goal}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setWasteGeneratedStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-5 py-3 mb-2">
            <p className="text-sm text-yellow-800 leading-relaxed">
              <strong>Note:</strong> This method uses average emission factors for the selected disposal method. 
              For more accurate results, consider using the Waste-Type-Specific method if you have detailed waste composition data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="primary_disposal_method"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Primary Disposal Method</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select primary disposal method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading...</SelectItem>
                      ) : averageDataOptions.length === 0 ? (
                        <SelectItem value="no-data" disabled>No disposal methods found</SelectItem>
                      ) : (
                        averageDataOptions.map((option: EmissionFactor) => (
                          <SelectItem key={option.itemName} value={option.itemName || ""}>
                            {option.itemName}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="waste_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Waste Amount (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter total waste amount in kg"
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
