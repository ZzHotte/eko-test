import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { InvestmentsStep } from "./types";
import { useQuery } from "@tanstack/react-query";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface InvestmentsStepwiseProps {
  investmentsStep: InvestmentsStep;
  setInvestmentsStep: (step: InvestmentsStep) => void;
  control: Control<any>;
}

export function InvestmentsStepwise({ 
  investmentsStep, 
  setInvestmentsStep, 
  control 
}: InvestmentsStepwiseProps) {
  
  // Fetch sectors for average-data method
  const { data: sectorsData, isLoading: sectorsLoading } = useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "investments"],
    queryFn: async () => {
      const response = await fetch("/api/scope3/emission-factors/category/investments");
      if (!response.ok) {
        throw new Error("Failed to fetch sectors");
      }
      return response.json();
    },
    enabled: investmentsStep === 'average-data'
  });

  // Filter sectors for average-data method
  const sectors = sectorsData?.filter((item: any) => item.method === "average-data") || [];
  
  if (investmentsStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <span>Investments</span>
          </CardTitle>
          <CardDescription>
            Select your data collection method
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["INVESTMENTS"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setInvestmentsStep('investment-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Investment-Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use actual emissions from the investee company with your equity share
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setInvestmentsStep('average-data')}
            >
              <div className="text-left">
                <div className="font-semibold">Average Data Method</div>
                <div className="text-sm text-muted-foreground">
                  Use sector emission factors with revenue and equity share
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (investmentsStep === 'investment-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💰</span>
              <CardTitle>Investment-Specific Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setInvestmentsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter investee emissions and your equity share
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["INVESTMENTS"].sdgGoals.map((sdg: number) => (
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <FormField
              control={control}
              name="scope1_scope2_emissions_tonnes_co2e"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="leading-relaxed">Scope 1 and Scope 2 Emissions of Investee Company in Reporting Year (tonnes CO₂e)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter emissions in tonnes CO₂e"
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
              name="reporting_company_share_equity_percent"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="leading-relaxed">Reporting Company's Share of Equity (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder="Enter equity share percentage"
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

  if (investmentsStep === 'average-data') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💰</span>
              <CardTitle>Average Data Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setInvestmentsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter revenue, equity share, sector, and sector revenue share
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["INVESTMENTS"].sdgGoals.map((sdg: number) => (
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <FormField
              control={control}
              name="revenue_investee_company_usd"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="leading-relaxed">Revenue of Investee Company ($)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter revenue in USD"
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
              name="reporting_company_share_equity_percent"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="leading-relaxed">Reporting Company's Share of Equity (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder="Enter equity share percentage"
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
              name="investee_company_sector"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="leading-relaxed">Investee Company's Sector(s) of Operation</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={sectorsLoading ? "Loading sectors..." : "Select sector"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sectorsLoading ? (
                        <SelectItem value="loading" disabled>Loading sectors...</SelectItem>
                      ) : sectors.length > 0 ? (
                        sectors.map((sector: any) => (
                          <SelectItem key={sector.id} value={sector.itemName}>
                            {sector.itemName}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="no-sectors" disabled>No sectors available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="investee_company_revenue_sector_percent"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="leading-relaxed">Investee Company's Revenue in Sector (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder="Enter revenue percentage in sector"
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