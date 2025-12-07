import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { SCOPE3_CATEGORIES, SDG_COLORS, ENERGY_TYPES } from "./constants";
import { FuelEnergyStep, EmissionFactor } from "./types";

interface FuelAndEnergyStepwiseProps {
  fuelEnergyStep: FuelEnergyStep;
  setFuelEnergyStep: (step: FuelEnergyStep) => void;
  control: Control<any>;
}

// Hook to fetch emission factors for fuel and energy activities
function useFuelEnergyEmissionFactors() {
  return useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "fuel_energy_activities"],
    queryFn: async () => {
      const response = await fetch(`/api/scope3/emission-factors/category/fuel_energy_activities`);
      if (!response.ok) {
        throw new Error("Failed to fetch emission factors");
      }
      return response.json();
    },
  });
}

export function FuelAndEnergyStepwise({ 
  fuelEnergyStep, 
  setFuelEnergyStep, 
  control 
}: FuelAndEnergyStepwiseProps) {
  
  // Method selection step
  if (fuelEnergyStep === 'method-selection' || fuelEnergyStep === null) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span className="text-2xl">{SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.icon}</span>
          <span>{SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.name}</span>
        </CardTitle>
        <CardDescription>{SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.description}</CardDescription>
        <div className="flex flex-wrap gap-2 mt-2">
          {SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.sdgGoals.map(sdg => (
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
          onClick={() => setFuelEnergyStep('supplier-specific')}
        >
          <div className="text-left">
            <div className="font-semibold">Supplier-Specific Method</div>
            <div className="text-sm text-muted-foreground">
              I have emission data directly from my energy supplier
            </div>
          </div>
        </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setFuelEnergyStep('average-data-default')}
            >
              <div className="text-left">
                <div className="font-semibold">Average Data (Default)</div>
                <div className="text-sm text-muted-foreground">
                  I want to use pre-calculated industry average factors
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setFuelEnergyStep('average-data-customised')}
            >
              <div className="text-left">
                <div className="font-semibold">Average Data (Customised)</div>
                <div className="text-sm text-muted-foreground">
                  I have my own custom emission factor values
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Render input fields based on selected method
  if (fuelEnergyStep === 'supplier-specific') {
    const { data: emissionFactors, isLoading, error } = useFuelEnergyEmissionFactors();
    
    // Get unique energy types from database
    const energyTypesFromDB: string[] = emissionFactors 
      ? Array.from(new Set(emissionFactors
          .filter((factor: any) => factor.method === "average-data" && factor.itemName)
          .map((factor: any) => factor.itemName as string)
        ))
      : [];

    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">⚡</span>
                <span>Supplier-Specific Method</span>
              </CardTitle>
              <CardDescription>Use emission data provided by your energy supplier</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.sdgGoals.map(sdg => (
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
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFuelEnergyStep('method-selection')}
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
              name="energy_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What type of energy did you use?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose from available energy types" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading energy types...</SelectItem>
                      ) : error ? (
                        <SelectItem value="error" disabled>Error loading energy types</SelectItem>
                      ) : energyTypesFromDB.length === 0 ? (
                        <SelectItem value="no-types" disabled>No energy types available</SelectItem>
                      ) : (
                        energyTypesFromDB.map((energyType: string) => (
                          <SelectItem key={energyType} value={energyType.toLowerCase()}>
                            {energyType}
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
              name="supplier_emission_quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total CO₂e emissions from supplier (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter the total emissions amount provided by your supplier"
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

  if (fuelEnergyStep === 'average-data-default') {
    const { data: emissionFactors, isLoading, error } = useFuelEnergyEmissionFactors();
    
    // Get unique energy types from database
    const energyTypesFromDB: string[] = emissionFactors 
      ? Array.from(new Set(emissionFactors
          .filter((factor: any) => factor.method === "average-data" && factor.itemName)
          .map((factor: any) => factor.itemName as string)
        ))
      : [];

    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">⚡</span>
                <span>Average Data (Default Factors)</span>
              </CardTitle>
              <CardDescription>Use pre-calculated industry average emission factors</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.sdgGoals.map(sdg => (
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
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFuelEnergyStep('method-selection')}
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
              name="energy_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What type of energy did you use?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose from available energy types" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading energy types...</SelectItem>
                      ) : error ? (
                        <SelectItem value="error" disabled>Error loading energy types</SelectItem>
                      ) : energyTypesFromDB.length === 0 ? (
                        <SelectItem value="no-types" disabled>No energy types available</SelectItem>
                      ) : (
                        energyTypesFromDB.map((energyType: string) => (
                          <SelectItem key={energyType} value={energyType.toLowerCase()}>
                            {energyType}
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
              name="energy_amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How much energy did you consume? (kWh)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter your total energy consumption amount"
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

  if (fuelEnergyStep === 'average-data-customised') {
    const { data: emissionFactors, isLoading, error } = useFuelEnergyEmissionFactors();
    
    // Get unique energy types from database
    const energyTypesFromDB: string[] = emissionFactors 
      ? Array.from(new Set(emissionFactors
          .filter((factor: any) => factor.method === "average-data" && factor.itemName)
          .map((factor: any) => factor.itemName as string)
        ))
      : [];

    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">⚡</span>
                <span>Average Data (Customised Factors)</span>
              </CardTitle>
              <CardDescription>Calculate using your custom emission factor values</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {SCOPE3_CATEGORIES.FUEL_ENERGY_ACTIVITIES.sdgGoals.map(sdg => (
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
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFuelEnergyStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <FormField
              control={control}
              name="energy_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What type of energy did you use?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose from available energy types" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading energy types...</SelectItem>
                      ) : error ? (
                        <SelectItem value="error" disabled>Error loading energy types</SelectItem>
                      ) : energyTypesFromDB.length === 0 ? (
                        <SelectItem value="no-types" disabled>No energy types available</SelectItem>
                      ) : (
                        energyTypesFromDB.map((energyType: string) => (
                          <SelectItem key={energyType} value={energyType.toLowerCase()}>
                            {energyType}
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
              name="energy_amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How much energy did you consume? (kWh)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter your total energy consumption amount"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Custom Emission Factors */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="mb-4">
              <h4 className="text-base font-semibold text-slate-800 mb-1">Your Custom Emission Factor Values</h4>
              <p className="text-sm text-slate-500">Enter your own emission factor values for more accurate calculations</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={control}
            name="upstream_factor_kgCO2e_per_kWh"
            render={({ field }) => (
                  <FormItem>
                    <FormLabel>Upstream Factor (kg CO₂e/kWh)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.0001"
                      min="0"
                      placeholder="Enter upstream emission factor"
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
            name="lc_factor_kgCO2e_per_kWh"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Life Cycle Factor (kg CO₂e/kWh)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.0001"
                    min="0"
                    placeholder="Enter life cycle emission factor"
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
            name="td_loss_rate"
            render={({ field }) => (
                  <FormItem>
                    <FormLabel>T&D Loss Rate (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder="Enter T&D loss percentage"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
            </div>
          </div>
      </CardContent>
    </Card>
  );
  }

  return null;
}
