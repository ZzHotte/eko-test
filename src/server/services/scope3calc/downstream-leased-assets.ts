import { storage } from '../../storage';
import { getEmissionFactorValue, safeDivide, roundResult } from './utils';

/**
 * Main calculation function for Downstream Leased Assets
 */
export const calculateDownstreamLeasedAssets = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "supplier-specific":
        return await calculateSupplierSpecificDownstreamLeasedAssets(inputData, emissionFactor, itemName);
      
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating downstream leased assets emissions:", error);
    return 0;
  }
};

/**
 * Supplier-Specific Downstream Leased Assets calculation
 * Formula: Combined Total Scope 1 and Scope 2 Emissions (kg CO₂e) * Percentage Allocation Towards Downstream (%)
 */
const calculateSupplierSpecificDownstreamLeasedAssets = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const combinedTotalScope1Scope2Emissions = inputData.combined_total_scope1_scope2_emissions_kg_co2e || 0;
    const percentageAllocationTowardsDownstream = inputData.percentage_allocation_towards_downstream_percent || 0;
    
    // Convert percentage to decimal
    const percentageDecimal = percentageAllocationTowardsDownstream / 100;
    
    // Calculate: combined_emissions * percentage_allocation
    const result = combinedTotalScope1Scope2Emissions * percentageDecimal;
    
    return result;
  } catch (error) {
    console.error("Error in supplier-specific downstream leased assets calculation:", error);
    return 0;
  }
};
