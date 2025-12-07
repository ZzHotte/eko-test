// Fuel and Energy Activities calculation functions

/**
 * Main calculation function for Fuel and Energy Activities
 */
export const calculateFuelEnergyActivities = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string
): Promise<number> => {
  try {
    switch (method) {
      case "supplier-specific":
        return inputData.supplier_emission_quantity || 0;
        
      case "average-data-default":
        return await calculateAverageDataDefault(inputData, emissionFactor);
        
      case "average-data-customised":
        return calculateAverageDataCustomised(inputData);
        
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating fuel and energy emissions:", error);
    return 0;
  }
};

/**
 * Average Data Default calculation
 */
const calculateAverageDataDefault = async (
  inputData: Record<string, any>,
  emissionFactor: string
): Promise<number> => {
  const energyAmount = inputData.energy_amount || 0;
  const emissionFactors = await storage.getScope3EmissionFactorsByCategory("fuel_energy_activities");
  
  const matchingFactor = emissionFactors.find(factor => 
    factor.method === "average-data" && 
    factor.itemName?.toLowerCase() === inputData.energy_type?.toLowerCase()
  );
  
  if (!matchingFactor) {
    return 0;
  }
  
  const databaseFactor = getEmissionFactorValue(matchingFactor, emissionFactor);
  const result = energyAmount * 0.06 * databaseFactor;
  
  return result;
};

/**
 * Average Data Customised calculation
 */
const calculateAverageDataCustomised = (inputData: Record<string, any>): number => {
  const amount = inputData.energy_amount || 0;
  const upstreamFactor = inputData.upstream_factor_kgCO2e_per_kWh || 0;
  const lcFactor = inputData.lc_factor_kgCO2e_per_kWh || 0;
  const tdLossRate = inputData.td_loss_rate || 0;
  
  // Calculate: amount * upstream_factor * lc_factor * (td_loss_rate/100)
  return amount * upstreamFactor + amount * lcFactor * (tdLossRate/100);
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
