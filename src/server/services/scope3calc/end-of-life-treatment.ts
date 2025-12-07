import { storage } from '../../storage';
import { getEmissionFactorValue, safeDivide, roundResult } from './utils';

/**
 * Main calculation function for End-of-Life Treatment of Sold Products
 */
export const calculateEndOfLifeTreatment = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "waste-type-specific":
        return await calculateWasteTypeSpecificTreatment(inputData, emissionFactor, itemName);
      
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating end-of-life treatment emissions:", error);
    return 0;
  }
};

/**
 * Waste-Type-Specific Treatment calculation
 * Formula: Mass of Waste After Consumer Use (kg) * Proportion of Waste Produced (%) * Waste Treatment Factor
 */
const calculateWasteTypeSpecificTreatment = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("end_of_life_sold_products");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const wasteTreatment = normalize(itemName || inputData.waste_treatment);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "waste-type-specific" && 
      normalize(factor.itemName) === wasteTreatment
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for waste treatment: ${wasteTreatment}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const massWasteAfterConsumerUse = inputData.mass_waste_after_consumer_use_kg || 0;
    const proportionWasteProduced = inputData.proportion_waste_produced_percent || 0;
    
    // Convert percentage to decimal
    const proportionDecimal = proportionWasteProduced / 100;
    
    // Calculate: mass_waste * proportion_percent * factor
    const result = massWasteAfterConsumerUse * proportionDecimal * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in waste-type-specific treatment calculation:", error);
    return 0;
  }
};
