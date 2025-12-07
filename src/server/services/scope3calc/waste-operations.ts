// Waste Operations calculation functions

/**
 * Main calculation function for Waste Operations
 */
export const calculateWasteOperations = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "waste-type-specific":
        return await calculateWasteTypeSpecific(inputData, emissionFactor, itemName);
        
      case "average-data":
        return await calculateWasteAverageData(inputData, emissionFactor, itemName);
        
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating waste operations emissions:", error);
    return 0;
  }
};

/**
 * Waste-Type-Specific calculation
 */
const calculateWasteTypeSpecific = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  const wasteAmount = inputData.waste_kg || 0;
  
  // Get emission factors from database for waste operations
  const emissionFactors = await storage.getScope3EmissionFactorsByCategory("waste_operations");
  
  // Find matching factor based on itemName (e.g., "Plastic - Landfill")
  const matchingFactor = emissionFactors.find(factor => 
    factor.method === "waste-type-specific" && 
    factor.itemName?.toLowerCase() === itemName?.toLowerCase()
  );
  
  if (!matchingFactor) {
    return 0;
  }
  
  const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
  const result = wasteAmount * factorValue;
  
  return result;
};

/**
 * Waste Average-Data calculation
 */
const calculateWasteAverageData = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  const wasteAmount = inputData.waste_kg || 0;
  
  // Get emission factors from database for waste operations
  const emissionFactors = await storage.getScope3EmissionFactorsByCategory("waste_operations");
  
  // Find matching factor based on itemName (e.g., "Composted")
  const matchingFactor = emissionFactors.find(factor => 
    factor.method === "average-data" && 
    factor.itemName?.toLowerCase() === itemName?.toLowerCase()
  );
  
  if (!matchingFactor) {
    return 0;
  }
  
  const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
  const result = wasteAmount * factorValue;
  
  return result;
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