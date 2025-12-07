import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { UseSoldProductsStep } from "./types";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface UseSoldProductsStepwiseProps {
  useSoldProductsStep: UseSoldProductsStep;
  setUseSoldProductsStep: (step: UseSoldProductsStep) => void;
  control: Control<any>;
}

// Options will be loaded from backend

export function UseSoldProductsStepwise({ 
  useSoldProductsStep, 
  setUseSoldProductsStep, 
  control 
}: UseSoldProductsStepwiseProps) {
  // Load options from backend for use of sold products
  const { data: emissionFactors, isLoading } = useQuery({
    queryKey: ["/api/scope3/emission-factors/category", "use_of_sold_products"],
    queryFn: async () => {
      const res = await fetch('/api/scope3/emission-factors/category/use_of_sold_products');
      if (!res.ok) throw new Error('Failed to fetch emission factors');
      return res.json();
    }
  });

  const directUseProducts = (emissionFactors || [])
    .filter((f: any) => f.method === 'direct-product-use' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));

  const indirectUseTemperatureSettings = (emissionFactors || [])
    .filter((f: any) => f.method === 'indirect-product-use' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));

  const intermediateProducts = (emissionFactors || [])
    .filter((f: any) => f.method === 'sold-intermediate-product' && !!f.itemName)
    .map((f: any) => ({ value: String(f.itemName), label: String(f.itemName).replace(/_/g, ' ') }));
  
  if (useSoldProductsStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">📱</span>
            <span>Use of Sold Products</span>
          </CardTitle>
          <CardDescription>
            Select your data collection method
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["USE_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              onClick={() => setUseSoldProductsStep('direct-product-use')}
            >
              <div className="text-left">
                <div className="font-semibold">Direct Use-Phase Emissions</div>
                <div className="text-sm text-muted-foreground">
                  Use product type with usage and electricity consumption data
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setUseSoldProductsStep('indirect-product-use')}
            >
              <div className="text-left">
                <div className="font-semibold">Indirect Use-Phase Emissions</div>
                <div className="text-sm text-muted-foreground">
                  Use temperature settings with usage patterns and consumption data
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setUseSoldProductsStep('sold-intermediate-product')}
            >
              <div className="text-left">
                <div className="font-semibold">Intermediate Product</div>
                <div className="text-sm text-muted-foreground">
                  Use intermediate product type with usage percentage and lifetime data
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (useSoldProductsStep === 'direct-product-use') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📱</span>
              <CardTitle>Direct Use-Phase Emissions</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUseSoldProductsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter product type, usage data, and electricity consumption
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["USE_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              name="product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select product"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {directUseProducts.map((product: any) => (
                        <SelectItem key={product.value} value={product.value}>
                          {product.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && directUseProducts.length === 0) && (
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
              name="total_uses_over_lifetime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Uses Over Lifetime</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="e.g., 1000, 2000"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="number_sold"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number Sold</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Enter number of products sold"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="electricity_consumed_per_use_kwh"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Electricity Consumed Per Use (kWh)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter electricity consumption per use"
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

  if (useSoldProductsStep === 'indirect-product-use') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📱</span>
              <CardTitle>Indirect Use-Phase Emissions</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUseSoldProductsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter temperature settings, usage patterns, and consumption data
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["USE_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              name="usage_temperature_setting"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Usage Temperature Setting</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select temperature setting"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {indirectUseTemperatureSettings.map((setting: any) => (
                        <SelectItem key={setting.value} value={setting.value}>
                          {setting.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && indirectUseTemperatureSettings.length === 0) && (
                        <div className="px-3 py-2 text-sm text-muted-foreground">No temperature settings available</div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="lifetime_uses_per_product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lifetime Uses Per Product</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="e.g., 3000, 5000"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="consumers_using_temperature_setting_percent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Consumers Using Temperature Setting (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      placeholder="Enter percentage (0-100)"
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
              name="products_sold"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Products Sold</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Enter number of products sold"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="electricity_consumed_per_use_kwh"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Electricity Consumed Per Use (kWh)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter electricity consumption per use"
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

  if (useSoldProductsStep === 'sold-intermediate-product') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📱</span>
              <CardTitle>Intermediate Product</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUseSoldProductsStep('method-selection')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardDescription>
            Enter intermediate product type, usage percentage, and lifetime data
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES["USE_SOLD_PRODUCTS"].sdgGoals.map((sdg: number) => (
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
              name="intermediate_product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Intermediate Product</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoading ? "Loading..." : "Select intermediate product"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {intermediateProducts.map((product: any) => (
                        <SelectItem key={product.value} value={product.value}>
                          {product.label}
                        </SelectItem>
                      ))}
                      {(!isLoading && intermediateProducts.length === 0) && (
                        <div className="px-3 py-2 text-sm text-muted-foreground">No intermediate products available</div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="number_sold"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number Sold</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Enter number of intermediate products sold"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={control}
              name="percentage_used_with_final_product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Percentage Used with Final Product (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      placeholder="Enter percentage (0-100)"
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
              name="total_lifetime_uses_final_products"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Lifetime Uses of Final Products (km for vehicle)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Enter total lifetime uses (e.g., km for vehicles)"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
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
