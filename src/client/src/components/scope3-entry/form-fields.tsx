import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { InputFieldProps, MethodBasedFieldProps, SpendCategoryFieldProps, EmissionFactor } from "./types";
import { WASTE_TYPE_OPTIONS, TRANSPORT_MODE_OPTIONS, ENERGY_TYPES } from "./constants";

// Generic numeric input field
export function NumericInputField({ 
  control, 
  field, 
  label, 
  placeholder, 
  description,
  min = 0,
  step = "0.01"
}: InputFieldProps & {
  label?: string;
  placeholder?: string;
  description?: string;
  min?: number;
  step?: string;
}) {
  const fieldLabel = label || field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const fieldPlaceholder = placeholder || `Enter ${fieldLabel.toLowerCase()}`;
  
  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>{fieldLabel}</FormLabel>
          <FormControl>
            <Input
              type="number"
              step={step}
              min={min}
              placeholder={fieldPlaceholder}
              {...formField}
              onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// Generic select field
export function SelectField({
  control,
  field,
  label,
  placeholder,
  options,
  description
}: InputFieldProps & {
  label?: string;
  placeholder?: string;
  options: Array<{ value: string; label: string }>;
  description?: string;
}) {
  const fieldLabel = label || field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>{fieldLabel}</FormLabel>
          <Select onValueChange={formField.onChange} defaultValue={formField.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder={placeholder || `Select ${fieldLabel.toLowerCase()}`} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// Specialized field components
export function SpendAmountWeightField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="Spend Amount (Weight)"
      placeholder="Enter weight in kg"
      description="Enter the weight of purchased goods in kilograms"
    />
  );
}

export function SpendAmountUsdField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="Spend Amount (USD)"
      placeholder="Enter amount in USD"
      description="Enter the monetary value of purchased goods in USD"
    />
  );
}

export function SupplierEmissionQuantityField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="Total CO₂e emissions from supplier (kg)"
      placeholder="Enter the total emissions amount provided by your supplier"
      description="Enter the CO₂e emissions provided by your supplier in kg"
    />
  );
}

export function EnergyAmountField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="How much energy did you consume? (kWh)"
      placeholder="Enter your total energy consumption amount"
    />
  );
}

export function UpstreamFactorField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="Upstream Factor (kg CO₂e/kWh)"
      placeholder="Enter upstream emission factor"
    />
  );
}

export function LifeCycleFactorField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="Life Cycle Factor (kg CO₂e/kWh)"
      placeholder="Enter life cycle emission factor"
    />
  );
}

export function TDLossRateField({ control, field }: InputFieldProps) {
  return (
    <NumericInputField
      control={control}
      field={field}
      label="T&D Loss Rate (%)"
      placeholder="Enter T&D loss percentage"
    />
  );
}

// Waste type field
export function WasteTypeField({ control, field }: InputFieldProps) {
  return (
    <SelectField
      control={control}
      field={field}
      label="Waste Type"
      placeholder="Select waste type"
      options={WASTE_TYPE_OPTIONS}
    />
  );
}

// Transport mode field
export function TransportModeField({ control, field }: InputFieldProps) {
  return (
    <SelectField
      control={control}
      field={field}
      label="Transport Mode"
      placeholder="Select transport mode"
      options={TRANSPORT_MODE_OPTIONS}
    />
  );
}

// Energy type field with dynamic data
export function EnergyTypeField({ control, field }: InputFieldProps) {
  return (
    <FormField
      key={field}
      control={control}
      name={field}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>What type of energy did you use?</FormLabel>
          <Select onValueChange={formField.onChange} defaultValue={formField.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Choose from available energy types" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {ENERGY_TYPES.map((energyType) => (
                <SelectItem key={energyType.value} value={energyType.value}>
                  {energyType.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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

// Method-based field renderer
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
