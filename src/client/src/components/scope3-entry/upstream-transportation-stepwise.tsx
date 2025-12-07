import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { UpstreamTransportStep } from "./types";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface UpstreamTransportationStepwiseProps {
  upstreamTransportStep: UpstreamTransportStep;
  setUpstreamTransportStep: (step: UpstreamTransportStep) => void;
  control: Control<any>;
}

// Transport categories for spend-based are loaded from backend

// Transport modes are loaded from backend for distance-based method

export function UpstreamTransportationStepwise({ 
  upstreamTransportStep, 
  setUpstreamTransportStep, 
  control 
}: UpstreamTransportationStepwiseProps) {
  // Load transport mode options from backend (distance-based emission factors)
  const { data: emissionFactors, isLoading } = useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "upstream_transportation_and_distribution"],
    queryFn: async () => {
      const res = await fetch('/api/scope3/emission-factors/category/upstream_transportation_and_distribution');
      if (!res.ok) throw new Error('Failed to fetch emission factors');
      return res.json();
    }
  });

  const distanceBasedModes = (emissionFactors || [])
    .filter((f: any) => f.method === 'distance-based' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));

  const spendBasedCategories = (emissionFactors || [])
    .filter((f: any) => f.method === 'spend-based' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));

  if (upstreamTransportStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">🚚</span>
            <span>Upstream Transportation and Distribution</span>
          </CardTitle>
          <CardDescription>
            Select your data collection method
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_TRANSPORT"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setUpstreamTransportStep('distance-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Distance-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Use freight distance, transport mode, and weight data
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setUpstreamTransportStep('spend-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Spend-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Use transport category and spend amount data
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (upstreamTransportStep === 'distance-based') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🚚</span>
              <CardTitle>Distance-Based Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUpstreamTransportStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter freight distance, transport mode, and weight
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_TRANSPORT"].sdgGoals.map((sdg: number) => (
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
              name="freight_distance_km"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Freight Distance (km)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter freight distance"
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
              name="transport_mode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transport Mode</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select transport mode"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {distanceBasedModes.map((mode: any) => (
                        <SelectItem key={mode.value} value={mode.value}>
                          {mode.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && distanceBasedModes.length === 0) && (
                        <div className="px-3 py-2 text-sm text-muted-foreground">No transport modes available</div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="freight_weight_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Freight Weight (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter freight weight"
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

  if (upstreamTransportStep === 'spend-based') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🚚</span>
              <CardTitle>Spend-Based Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUpstreamTransportStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter transport category and spend amount (USD)
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_TRANSPORT"].sdgGoals.map((sdg: number) => (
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
              name="transport_category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transport Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select transport category"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {spendBasedCategories.map((category: any) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && spendBasedCategories.length === 0) && (
                        <div className="px-3 py-2 text-sm text-muted-foreground">No transport categories available</div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="spend_amount_usd"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Spend Amount (USD)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter spend amount"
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
