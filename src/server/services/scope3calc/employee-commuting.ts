// Employee Commuting calculation functions

/**
 * Main calculation function for Employee Commuting
 */
export const calculateEmployeeCommuting = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string
): Promise<number> => {
  try {
    switch (method) {
      case "fuel-based":
        // For fuel-based method, redirect to Fuel and Energy Activities
        return 0; // This should not be used as per UI design
        
      case "distance-based":
        return await calculateDistanceBasedEmployeeCommuting(inputData, emissionFactor);
        
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating employee commuting emissions:", error);
    return 0;
  }
};

/**
 * Distance-based Employee Commuting calculation
 */
const calculateDistanceBasedEmployeeCommuting = async (
  inputData: Record<string, any>,
  emissionFactor: string
): Promise<number> => {
  try {
    const transportMode = inputData.transport_mode;
    const commuteDistance = inputData.commute_distance_km || 0;
    const commuteDaysPerYear = inputData.commute_days_per_year || 0;
    const numberOfCommuters = inputData.number_of_commuters || 1;
    
    // Get emission factors from database for employee commuting
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("employee_commuting");
    
    // Find matching factor based on transport mode
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "distance-based" && 
      factor.itemName?.toLowerCase() === transportMode?.toLowerCase()
    );
    
    if (!matchingFactor) {
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    
    // Calculate: commute_distance * commute_days_per_year * number_of_commuters * factor
    const result = commuteDistance * commuteDaysPerYear * numberOfCommuters * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in distance-based employee commuting calculation:", error);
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