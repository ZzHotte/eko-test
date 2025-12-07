import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { DownstreamLeasedAssetsStep } from "./types";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface DownstreamLeasedAssetsStepwiseProps {
  downstreamLeasedAssetsStep: DownstreamLeasedAssetsStep;
  setDownstreamLeasedAssetsStep: (step: DownstreamLeasedAssetsStep) => void;
  control: Control<any>;
}


export function DownstreamLeasedAssetsStepwise({ 
  downstreamLeasedAssetsStep, 
  setDownstreamLeasedAssetsStep, 
  control 
}: DownstreamLeasedAssetsStepwiseProps) {
  
  if (downstreamLeasedAssetsStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">🏗️</span>
            <span>Downstream Leased Assets</span>
          </CardTitle>
          <CardDescription>
            Select your data collection method
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["DOWNSTREAM_LEASED_ASSETS"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setDownstreamLeasedAssetsStep('supplier-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Supplier-Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use combined emissions with downstream allocation percentage
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (downstreamLeasedAssetsStep === 'supplier-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🏗️</span>
              <CardTitle>Supplier-Specific Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDownstreamLeasedAssetsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter combined emissions and downstream allocation percentage
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["DOWNSTREAM_LEASED_ASSETS"].sdgGoals.map((sdg: number) => (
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
              name="combined_total_scope1_scope2_emissions_kg_co2e"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Combined Total Scope 1 and Scope 2 Emissions (kg CO₂e)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter combined emissions"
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
              name="percentage_allocation_towards_downstream_percent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Percentage Allocation Towards Downstream (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder="Enter percentage allocation"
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
