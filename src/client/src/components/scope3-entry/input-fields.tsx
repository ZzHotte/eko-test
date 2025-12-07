import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";

interface InputFieldProps {
  control: Control<any>;
  field: string;
}

interface MethodBasedFieldProps {
  control: Control<any>;
  method: string;
  category?: string;
}

interface SpendCategoryFieldProps {
  control: Control<any>;
  field: string;
  method?: string;
  category?: string;
}

interface EmissionFactor {
  id: number;
  scope3Category: string;
  method: string;
  itemName: string | null;
  epa2024Factor: string;
  defra2023Factor: string;
  nger2024Factor: string;
  createdAt: string;
  updatedAt: string;
}

export function SpendAmountWeightField({ control, field }: InputFieldProps) {
  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>Spend Amount (Weight)</FormLabel>
          <FormControl>
            <Input
              type="number"
              step="0.01"
              min="0"
              placeholder="Enter weight in kg"
              {...formField}
              onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
            />
          </FormControl>
          <FormDescription>Enter the weight of purchased goods in kilograms</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export function SpendAmountUsdField({ control, field }: InputFieldProps) {
  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>Spend Amount (USD)</FormLabel>
          <FormControl>
            <Input
              type="number"
              step="0.01"
              min="0"
              placeholder="Enter amount in USD"
              {...formField}
              onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
            />
          </FormControl>
          <FormDescription>Enter the monetary value of purchased goods in USD</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export function SupplierEmissionQuantityField({ control, field }: InputFieldProps) {
  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>Supplier Emission Quantity</FormLabel>
          <FormControl>
            <Input
              type="number"
              step="0.01"
              min="0"
              placeholder="Enter CO₂e in kg"
              {...formField}
              onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
            />
          </FormControl>
          <FormDescription>Enter the CO₂e emissions provided by your supplier in kg</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// Hook to fetch emission factors
function useEmissionFactors(category: string) {
  return useQuery<EmissionFactor[]>({
    queryKey: ["/api/scope3/emission-factors/category", category],
    queryFn: async () => {
      const response = await fetch(`/api/scope3/emission-factors/category/${category}`);
      if (!response.ok) {
        throw new Error("Failed to fetch emission factors");
      }
      return response.json();
    },
  });
}

export function SpendCategoryField({ control, field, method, category = "purchased_goods_services" }: SpendCategoryFieldProps) {
  const { data: emissionFactors, isLoading, error } = useEmissionFactors(category);

  // Extract unique item names from emission factors, optionally filtered by method
  const itemNames = emissionFactors 
    ? Array.from(new Set(emissionFactors
        .filter((factor) => {
          if (!factor.itemName || factor.method === "supplier-specific") return false;
          if (method) return factor.method === method;
          return true;
        })
        .map((factor) => factor.itemName)
      )).filter((itemName): itemName is string => itemName !== null)
    : [];

  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>Spend Category</FormLabel>
          <Select onValueChange={formField.onChange} defaultValue={formField.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select spend category" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {isLoading ? (
                <SelectItem value="loading" disabled>Loading categories...</SelectItem>
              ) : error ? (
                <SelectItem value="error" disabled>Error loading categories</SelectItem>
              ) : itemNames.length === 0 ? (
                <SelectItem value="no-categories" disabled>No categories available</SelectItem>
              ) : (
                itemNames.map((itemName) => (
                  <SelectItem key={itemName} value={itemName}>
                    {itemName.charAt(0).toUpperCase() + itemName.slice(1).replace('_', ' ')}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// New component that renders fields based on method
export function MethodBasedAmountField({ control, method, category = "purchased_goods_services" }: MethodBasedFieldProps) {
  if (method === "supplier-specific") {
    return <SupplierEmissionQuantityField control={control} field="supplier_emission_quantity" />;
  }

  if (method === "average-data") {
    return (
      <>
        <SpendCategoryField control={control} field="spend_category" method="average-data" category={category} />
        <SpendAmountWeightField control={control} field="spend_amount_weight" />
      </>
    );
  }

  if (method === "spend-based") {
    return (
      <>
        <SpendCategoryField control={control} field="spend_category" method="spend-based" category={category} />
        <SpendAmountUsdField control={control} field="spend_amount_usd" />
      </>
    );
  }

  return null;
}
