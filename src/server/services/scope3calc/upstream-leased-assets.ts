// Upstream Leased Assets calculation functions

/**
 * Main calculation function for Upstream Leased Assets
 */
export const calculateUpstreamLeasedAssets = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "supplier-specific":
        return inputData.supplier_emission_quantity || 0;
        
      case "asset-specific":
        return await calculateAssetSpecificLeasedAssets(inputData, emissionFactor, itemName);
        
      case "average-data":
        return await calculateAverageDataLeasedAssets(inputData, emissionFactor, itemName);
        
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating upstream leased assets emissions:", error);
    return 0;
  }
};

/**
 * Asset-Specific Leased Assets calculation
 */
const calculateAssetSpecificLeasedAssets = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    // Get emission factors from database for upstream leased assets
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("upstream_leased_assets");
    
    // Find matching factor based on energy type (itemName)
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "asset-specific" && 
      factor.itemName?.toLowerCase() === itemName?.toLowerCase()
    );
    
    if (!matchingFactor) {
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    
    // Calculate based on building energy usage
    const reportingCompanyArea = inputData.reporting_company_area_m2 || 0;
    const buildingTotalArea = inputData.building_total_area_m2 || 0;
    const occupancyRate = inputData.building_occupancy_rate || 0;
    const energyUsageAmount = inputData.energy_usage_amount || 0;
    
    if (buildingTotalArea === 0 || occupancyRate === 0) {
      return 0;
    }
    
    // Calculate: Reporting Company's Area / (Building's Total Area * Building's Occupancy Rate) * Building's Total Energy Use * emission factor
    const denominator = buildingTotalArea * occupancyRate;
    const result = (reportingCompanyArea / denominator) * energyUsageAmount * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in asset-specific leased assets calculation:", error);
    return 0;
  }
};

/**
 * Average-Data Leased Assets calculation
 */
const calculateAverageDataLeasedAssets = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    // Get emission factors from database for upstream leased assets
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("upstream_leased_assets");
    
    // Find matching factor based on building type (itemName)
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "average-data" && 
      factor.itemName?.toLowerCase() === itemName?.toLowerCase()
    );
    
    if (!matchingFactor) {
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const totalFloorSpace = inputData.total_floor_space_m2 || 0;
    
    // Calculate: total_floor_space * factor
    const result = totalFloorSpace * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in average-data leased assets calculation:", error);
    return 0;
  }
};

/**
 * Helper function to get emission factor value based on the emission factor type
 */
const getEmissionFactorValue = (factor: any, emissionFactorType: string): number => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor); // Default to DEFRA
  }
};

// Import storage here to avoid circular dependencies
import { storage } from '../../storage';