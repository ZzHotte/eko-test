import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";
import { EmployeeCommutingStep, EmissionFactor } from "./types";

// Hook to fetch emission factors for employee commuting
function useEmployeeCommutingEmissionFactors() {
  return useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "employee_commuting"],
    queryFn: async () => {
      const response = await fetch(`/api/scope3/emission-factors/category/employee_commuting`);
      if (!response.ok) {
        throw new Error("Failed to fetch emission factors");
      }
      return response.json();
    },
  });
}

interface EmployeeCommutingStepwiseProps {
  employeeCommutingStep: EmployeeCommutingStep;
  setEmployeeCommutingStep: (step: EmployeeCommutingStep) => void;
  control: Control<any>;
}

export function EmployeeCommutingStepwise({ 
  employeeCommutingStep, 
  setEmployeeCommutingStep, 
  control 
}: EmployeeCommutingStepwiseProps) {
  const categoryConfig = SCOPE3_CATEGORIES.EMPLOYEE_COMMUTING;
  const { data: emissionFactors, isLoading } = useEmployeeCommutingEmissionFactors();

  // Method selection step
  if (employeeCommutingStep === 'method-selection' || employeeCommutingStep === null) {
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
              onClick={() => setEmployeeCommutingStep('fuel-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Fuel-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Use actual fuel consumption data for commuting vehicles
                </div>
              </div>
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setEmployeeCommutingStep('distance-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Distance-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Use commuting distance and transport mode for calculations
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Fuel-Based Method
  if (employeeCommutingStep === 'fuel-based') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">🚗</span>
                <span>Fuel-Based Method</span>
              </CardTitle>
              <CardDescription>
                Enter actual fuel consumption data for employee commuting vehicles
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
              onClick={() => setEmployeeCommutingStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <span className="text-6xl">⚡</span>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">
                Recommended: Use Fuel- and Energy-related Activities
              </h3>
              <p className="text-sm text-gray-600">
                For more accurate fuel-based calculations, please switch to the <strong>Fuel- and Energy-related Activities</strong> category above.
              </p>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-gray-900 mb-3">
                Why use Fuel- and Energy-related Activities?
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="space-y-2">
                  <div>• More precise emission factors</div>
                  <div>• Industry-standard factors</div>
                </div>
                <div className="space-y-2">
                  <div>• Better calculation methods</div>
                  <div>• Custom emission factors</div>
                </div>
              </div>
            </div>

            <div className="text-xs text-gray-500 pt-2">
              You can still continue with Employee Commuting using Distance-Based method.
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Distance-Based Method
  if (employeeCommutingStep === 'distance-based') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">🚗</span>
                <span>Distance-Based Method</span>
              </CardTitle>
              <CardDescription>
                Enter commuting distance and transport mode for emission calculations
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
              onClick={() => setEmployeeCommutingStep('method-selection')}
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
              name="transport_mode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transport Mode</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select transport mode" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading...</SelectItem>
                      ) : emissionFactors && emissionFactors.length > 0 ? (
                        emissionFactors
                          .filter((factor: EmissionFactor) => factor.method === "distance-based")
                          .map((factor: EmissionFactor) => (
                            <SelectItem key={factor.itemName} value={factor.itemName || ""}>
                              {factor.itemName}
                            </SelectItem>
                          ))
                      ) : (
                        <SelectItem value="no-data" disabled>No transport modes available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="commute_distance_km"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Commute Distance (km)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter daily commute distance"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="commute_days_per_year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Commute Days per Year</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter number of commute days per year"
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
              name="number_of_commuters"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Commuters</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter number of commuters"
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
