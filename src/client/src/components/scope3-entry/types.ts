import { Control } from "react-hook-form";
import { Scope3CategoryKey } from "./constants";

// Step types for different categories
export type PurchasedGoodsStep = 'method-selection' | 'supplier-specific' | 'average-data' | 'spend-based' | null;
export type CapitalGoodsStep = 'method-selection' | 'supplier-specific' | 'average-data' | 'spend-based' | null;
export type FuelEnergyStep = 'method-selection' | 'supplier-specific' | 'average-data' | 'spend-based' | null;
export type UpstreamTransportStep = 'method-selection' | 'distance-based' | 'spend-based' | null;
export type BusinessTravelStep = 'method-selection' | 'fuel-based' | 'distance-based' | 'spend-based' | null;
export type WasteGeneratedStep = 'method-selection' | 'waste-type-specific' | 'disposal-method-specific' | null;
export type EmployeeCommutingStep = 'method-selection' | 'distance-based' | 'spend-based' | null;
export type UpstreamLeasedAssetsStep = 'method-selection' | 'supplier-specific' | 'asset-specific' | 'average-data' | null;
export type DownstreamTransportStep = 'method-selection' | 'distance-based' | 'spend-based' | null;
export type ProcessingSoldProductsStep = 'method-selection' | 'site-specific' | 'average-data' | null;
export type UseSoldProductsStep = 'method-selection' | 'direct-product-use' | 'indirect-product-use' | 'sold-intermediate-product' | null;
export type EndOfLifeTreatmentStep = 'method-selection' | 'waste-type-specific' | null;
export type DownstreamLeasedAssetsStep = 'method-selection' | 'supplier-specific' | null;
export type FranchisesStep = 'method-selection' | 'supplier-specific' | null;
export type InvestmentsStep = 'method-selection' | 'investment-specific' | 'average-data' | null;

// Method types
export type CalculationMethod = 'supplier-specific' | 'average-data' | 'spend-based' | 'average-data-default' | 'average-data-customised' | 'fuel-based' | 'distance-based' | 'waste-type-specific' | 'disposal-method-specific' | 'activity-based' | 'equity-based' | 'debt-based' | 'project-based' | 'site-specific' | 'direct-product-use' | 'indirect-product-use' | 'sold-intermediate-product' | 'investment-specific';
export type StepSelection = 'method-selection';

// Base form data interface
export interface BaseScope3FormData {
  category: Scope3CategoryKey;
  department: string;
}

// Extended form data with all possible fields
export interface Scope3FormData extends BaseScope3FormData {
  // Common fields
  supplier_emission_quantity?: number;
  spend_category?: string;
  spend_amount_weight?: number;
  spend_amount_usd?: number;
  item_name?: string;
  
  // Fuel and Energy fields
  energy_type?: string;
  energy_amount?: number;
  upstream_factor_kgCO2e_per_kWh?: number;
  lc_factor_kgCO2e_per_kWh?: number;
  td_loss_rate?: number;
  
  // Legacy fuel fields
  electricity_kwh?: number;
  natural_gas_therms?: number;
  heating_oil_liters?: number;
  
  // Capital Goods fields
  equipment_value_usd?: number;
  building_value_usd?: number;
  
  // Waste Operations fields
  waste_kg?: number;
  waste_type?: string;
  waste_material_type?: string;
  disposal_method?: string;
  primary_disposal_method?: string;
  
  // Business Travel fields
  air_travel_km?: number;
  ground_travel_km?: number;
  accommodation_nights?: number;
  
  // Business Travel - Fuel-based fields
  fuel_type?: string;
  fuel_consumption_liters?: number;
  
  // Business Travel - Distance-based fields
  travel_distance_km?: number;
  number_of_travelers?: number;
  
  // Business Travel - Spend-based fields
  transport_category?: string;
  total_spend_usd?: number;
  
  // Employee Commuting fields
  commute_distance_km?: number;
  commute_days_per_year?: number;
  transport_mode?: string;
  number_of_commuters?: number;
  
  // Downstream Transport fields
  freight_ton_km?: number;
  delivery_distance_km?: number;
  
  // Upstream Transport fields
  freight_distance_km?: number;
  freight_weight_kg?: number;
  
  // Upstream Leased Assets fields
  asset_category?: string;
  lease_value_usd?: number;
  asset_type?: string;
  usage_amount?: number;
  usage_unit?: string;
  reporting_company_area_m2?: number;
  building_total_area_m2?: number;
  building_occupancy_rate?: number;
  energy_usage_amount?: number;
  building_type?: string;
  total_floor_space_m2?: number;
  
  // Processing Sold Products fields
  product_consumed?: string;
  amount_kwh_kg?: number;
  process?: string;
  mass_sold_intermediate_product_kg?: number;
  
  // Use of Sold Products fields
  product?: string;
  total_uses_over_lifetime?: number;
  number_sold?: number;
  electricity_consumed_per_use_kwh?: number;
  usage_temperature_setting?: string;
  lifetime_uses_per_product?: number;
  consumers_using_temperature_setting_percent?: number;
  products_sold?: number;
  intermediate_product?: string;
  percentage_used_with_final_product?: number;
  total_lifetime_uses_final_products?: number;
  
  // End of Life Treatment fields
  disposal_weight_kg?: number;
  disposal_category?: string;
  waste_treatment?: string;
  mass_waste_after_consumer_use_kg?: number;
  proportion_waste_produced_percent?: number;
  
  // Downstream Leased Assets fields
  lease_duration_years?: number;
  usage_intensity?: number;
  lease_revenue_usd?: number;
  combined_total_scope1_scope2_emissions_kg_co2e?: number;
  percentage_allocation_towards_downstream_percent?: number;
  
  // Franchises fields
  franchise_type?: string;
  number_of_franchises?: number;
  average_emissions_per_franchise?: number;
  franchise_category?: string;
  total_revenue_usd?: number;
  scope1_emissions_kg_co2e?: number;
  scope2_emissions_kg_co2e?: number;
  
  // Investments fields
  // Investment-specific method
  scope1_scope2_emissions_tonnes_co2e?: number;
  reporting_company_share_equity_percent?: number;
  
  // Average-data method
  revenue_investee_company_usd?: number;
  investee_company_sector?: string;
  investee_company_revenue_sector_percent?: number;
}

// Component props interfaces
export interface StepwiseFormProps {
  control: Control<any>;
  step: string | null;
  setStep: (step: any) => void;
}

export interface Scope3EntryFormProps {
  onClose: () => void;
  userId: number;
}

// API interfaces
export interface EmissionFactor {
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

export interface Scope3EntryPayload {
  categoryKey: Scope3CategoryKey;
  inputData: Record<string, any>;
  department: string;
  emissionFactor: string;
  method: CalculationMethod | null;
  itemName: string | null;
  userId: number;
  evidenceId?: number | null;
}

export interface Scope3EntryResponse {
  id: number;
  userId: number;
  categoryId: number;
  department: string;
  calculatedCo2e: number;
  inputData: Record<string, any>;
  emissionFactor: string;
  method: string | null;
  itemName: string | null;
  createdAt: string;
  updatedAt: string;
}

// Form field props
export interface InputFieldProps {
  control: Control<any>;
  field: string;
}

export interface MethodBasedFieldProps {
  control: Control<any>;
  method: string;
  category?: string;
}

export interface SpendCategoryFieldProps {
  control: Control<any>;
  field: string;
  method?: string;
  category?: string;
}

export interface Scope3EvidencePayload {
  submitterName: string;
  submitterDepartment?: string;
  submitterEmail: string;
  submitterPhone?: string;
  imageFiles: File[];
}

export interface Scope3EvidenceResponse {
  id: number;
  imageUrls: string[];
}