import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { ProcessingSoldProductsStep } from "./types";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface ProcessingSoldProductsStepwiseProps {
  processingSoldProductsStep: ProcessingSoldProductsStep;
  setProcessingSoldProductsStep: (step: ProcessingSoldProductsStep) => void;
  control: Control<any>;
}

export function ProcessingSoldProductsStepwise({ 
  processingSoldProductsStep, 
  setProcessingSoldProductsStep, 
  control 
}: ProcessingSoldProductsStepwiseProps) {
  // Load options from backend for processing sold products
  const { data: emissionFactors, isLoading } = useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "processing_sold_products"],
    queryFn: async () => {
      const res = await fetch('/api/scope3/emission-factors/category/processing_sold_products');
      if (!res.ok) throw new Error('Failed to fetch emission factors');
      return res.json();
    }
  });

  const siteSpecificProducts = (emissionFactors || [])
    .filter((f: any) => f.method === 'site-specific' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));

  const averageDataProcesses = (emissionFactors || [])
    .filter((f: any) => f.method === 'average-data' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));
  
  if (processingSoldProductsStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">⚙️</span>
            <span>Processing of Sold Products</span>
          </CardTitle>
          <CardDescription>
            Select your data collection method
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["PROCESSING_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setProcessingSoldProductsStep('site-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Site Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use specific product consumed with amount data
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setProcessingSoldProductsStep('average-data')}
            >
              <div className="text-left">
                <div className="font-semibold">Average Data Method</div>
                <div className="text-sm text-muted-foreground">
                  Use process type with mass of sold intermediate products
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (processingSoldProductsStep === 'site-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⚙️</span>
              <CardTitle>Site Specific Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setProcessingSoldProductsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter product consumed and amount data
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["PROCESSING_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              name="product_consumed"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Consumed or Waste</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select product consumed"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {siteSpecificProducts.map((product: any) => (
                        <SelectItem key={product.value} value={product.value}>
                          {product.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && siteSpecificProducts.length === 0) && (
                        <div className="px-3 py-2 text-sm text-muted-foreground">No products available</div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="amount_kwh_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount (kWh, kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter amount"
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

  if (processingSoldProductsStep === 'average-data') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⚙️</span>
              <CardTitle>Average Data Method</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setProcessingSoldProductsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter process type and mass of sold intermediate products
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["PROCESSING_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              name="process"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Process</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select process"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {averageDataProcesses.map((process: any) => (
                        <SelectItem key={process.value} value={process.value}>
                          {process.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && averageDataProcesses.length === 0) && (
                        <div className="px-3 py-2 text-sm text-muted-foreground">No processes available</div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="mass_sold_intermediate_product_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mass of Sold Intermediate Product (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter mass in kg"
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