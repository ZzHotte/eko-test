// Business Travel calculation functions

/**
 * Main calculation function for Business Travel
 */
export const calculateBusinessTravel = async (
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
        return await calculateDistanceBasedBusinessTravel(inputData, emissionFactor);
        
      case "spend-based":
        return await calculateSpendBasedBusinessTravel(inputData, emissionFactor);
        
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating business travel emissions:", error);
    return 0;
  }
};

/**
 * Distance-based Business Travel calculation
 */
const calculateDistanceBasedBusinessTravel = async (
  inputData: Record<string, any>,
  emissionFactor: string
): Promise<number> => {
  try {
    const transportMode = inputData.transport_mode;
    const travelDistance = inputData.travel_distance_km || 0;
    const numberOfTravelers = inputData.number_of_travelers || 1;
    
    // Get emission factors from database for business travel
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("business_travel");
    
    // Find matching factor based on transport mode
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "distance-based" && 
      factor.itemName?.toLowerCase() === transportMode?.toLowerCase()
    );
    
    if (!matchingFactor) {
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const result = travelDistance * numberOfTravelers * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in distance-based business travel calculation:", error);
    return 0;
  }
};

/**
 * Spend-based Business Travel calculation
 */
const calculateSpendBasedBusinessTravel = async (
  inputData: Record<string, any>,
  emissionFactor: string
): Promise<number> => {
  try {
    const transportCategory = inputData.transport_category;
    const totalSpendUsd = inputData.total_spend_usd || 0;
    
    // Get emission factors from database for business travel
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("business_travel");
    
    // Find matching factor based on transport category
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "spend-based" && 
      factor.itemName?.toLowerCase() === transportCategory?.toLowerCase()
    );
    
    if (!matchingFactor) {
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const result = totalSpendUsd * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in spend-based business travel calculation:", error);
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