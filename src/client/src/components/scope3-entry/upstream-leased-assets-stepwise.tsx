import React from "react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { UpstreamLeasedAssetsStep } from "./types";
import { useQuery } from "@tanstack/react-query";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface UpstreamLeasedAssetsStepwiseProps {
  upstreamLeasedAssetsStep: UpstreamLeasedAssetsStep;
  setUpstreamLeasedAssetsStep: (step: UpstreamLeasedAssetsStep) => void;
  control: Control<any>;
}

export function UpstreamLeasedAssetsStepwise({ 
  upstreamLeasedAssetsStep, 
  setUpstreamLeasedAssetsStep, 
  control 
}: UpstreamLeasedAssetsStepwiseProps) {
  
  // Fetch emission factors for upstream leased assets
  const { data: emissionFactors, isLoading } = useQuery({
    queryKey: ['/api/scope3/emission-factors/category/upstream_leased_assets'],
    queryFn: async () => {
      const response = await fetch('/api/scope3/emission-factors/category/upstream_leased_assets');
      if (!response.ok) throw new Error('Failed to fetch emission factors');
      return response.json();
    }
  });
  
  if (upstreamLeasedAssetsStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">🏢</span>
            <span>Upstream Leased Assets</span>
          </CardTitle>
          <CardDescription>Select your data collection method</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_LEASED_ASSETS"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setUpstreamLeasedAssetsStep('supplier-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Lessor Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use lessor-provided site-specific data for accurate emission calculation.
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setUpstreamLeasedAssetsStep('asset-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Asset Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use detailed asset activity data for precise calculations.
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setUpstreamLeasedAssetsStep('average-data')}
            >
              <div className="text-left">
                <div className="font-semibold">Average Data Method</div>
                <div className="text-sm text-muted-foreground">
                  Use sector-average emission factors for high-level building type calculations.
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (upstreamLeasedAssetsStep === 'supplier-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🏢</span>
              <CardTitle>Lessor Specific Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUpstreamLeasedAssetsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>Enter lessor-provided emissions</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_LEASED_ASSETS"].sdgGoals.map((sdg: number) => (
              <Badge key={sdg} variant="secondary" style={{ backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20', borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS], color: SDG_COLORS[sdg as keyof typeof SDG_COLORS] }}>SDG {sdg}</Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="supplier_emission_quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lessor Emission Quantity (kg CO₂e)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter emission quantity"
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

  if (upstreamLeasedAssetsStep === 'asset-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🏢</span>
              <CardTitle>Asset Specific Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUpstreamLeasedAssetsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>Enter area, occupancy, energy type, and energy use</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_LEASED_ASSETS"].sdgGoals.map((sdg: number) => (
              <Badge key={sdg} variant="secondary" style={{ backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20', borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS], color: SDG_COLORS[sdg as keyof typeof SDG_COLORS] }}>SDG {sdg}</Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="reporting_company_area_m2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reporting Company's Area (m²)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter company's area in m²"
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
              name="building_total_area_m2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Building's Total Area (m²)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter building's total area in m²"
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
              name="building_occupancy_rate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Building's Occupancy Rate</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="1"
                      placeholder="Enter occupancy rate (e.g., 0.75)"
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
               name="energy_type"
               render={({ field }) => (
                 <FormItem>
                   <FormLabel>Energy Type</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                     <FormControl>
                       <SelectTrigger>
                         <SelectValue placeholder="Select energy type" />
                       </SelectTrigger>
                     </FormControl>
                     <SelectContent>
                       {isLoading ? (
                         <SelectItem value="loading" disabled>Loading energy types...</SelectItem>
                       ) : emissionFactors && emissionFactors.length > 0 ? (
                         emissionFactors
                           .filter((factor: any) => factor.method === 'asset-specific')
                           .map((factor: any) => (
                             <SelectItem key={factor.id} value={factor.itemName || factor.method}>
                               {factor.itemName || factor.method}
                             </SelectItem>
                           ))
                       ) : (
                         <React.Fragment>
                           <SelectItem value="natural_gas">Natural Gas</SelectItem>
                           <SelectItem value="electricity">Electricity</SelectItem>
                           <SelectItem value="fugitive_emissions">Fugitive Emissions</SelectItem>
                           <SelectItem value="residential_building">Residential Building</SelectItem>
                           <SelectItem value="office">Office</SelectItem>
                           <SelectItem value="studio_theater">Studio Theater</SelectItem>
                         </React.Fragment>
                       )}
                     </SelectContent>
                   </Select>
                   <FormMessage />
                 </FormItem>
               )}
             />
            
            <FormField
              control={control}
              name="energy_usage_amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Building's Total Energy Use (kWh, kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter energy usage amount"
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

  if (upstreamLeasedAssetsStep === 'average-data') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🏢</span>
              <CardTitle>Average Data Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUpstreamLeasedAssetsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>Enter building type and total floor space</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["UPSTREAM_LEASED_ASSETS"].sdgGoals.map((sdg: number) => (
              <Badge key={sdg} variant="secondary" style={{ backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20', borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS], color: SDG_COLORS[sdg as keyof typeof SDG_COLORS] }}>SDG {sdg}</Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="building_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Building Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select building type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading" disabled>Loading building types...</SelectItem>
                      ) : emissionFactors && emissionFactors.length > 0 ? (
                        emissionFactors
                          .filter((factor: any) => factor.method === 'average-data')
                          .map((factor: any) => (
                            <SelectItem key={factor.id} value={factor.itemName || factor.method}>
                              {factor.itemName || factor.method}
                            </SelectItem>
                          ))
                      ) : (
                        <React.Fragment>
                          <SelectItem value="office">Office</SelectItem>
                          <SelectItem value="retail">Retail</SelectItem>
                          <SelectItem value="warehouse">Warehouse</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="data_center">Data Center</SelectItem>
                          <SelectItem value="residential">Residential</SelectItem>
                        </React.Fragment>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="total_floor_space_m2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Floor Space of Building Type (m²)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter total floor space in m²"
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
