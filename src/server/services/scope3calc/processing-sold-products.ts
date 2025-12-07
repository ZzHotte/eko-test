import { storage } from '../../storage';
import { getEmissionFactorValue, safeDivide, roundResult } from './utils';

/**
 * Main calculation function for Processing Sold Products
 */
export const calculateProcessingSoldProducts = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "site-specific":
        return await calculateSiteSpecificProcessing(inputData, emissionFactor, itemName);
      
      case "average-data":
        return await calculateAverageDataProcessing(inputData, emissionFactor, itemName);
      
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating processing sold products emissions:", error);
    return 0;
  }
};

/**
 * Site-Specific Processing calculation
 * Formula: Amount (kWh, kg) * Product Consumed Factor
 */
const calculateSiteSpecificProcessing = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("processing_sold_products");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const productName = normalize(itemName || inputData.product_consumed);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "site-specific" && 
      normalize(factor.itemName) === productName
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for product consumed: ${productName}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const amount = inputData.amount_kwh_kg || 0;
    
    // Calculate: amount * factor
    const result = amount * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in site-specific processing calculation:", error);
    return 0;
  }
};

/**
 * Average Data Processing calculation
 * Formula: Mass of Sold Intermediate Product (kg) * Process Factor
 */
const calculateAverageDataProcessing = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("processing_sold_products");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const processName = normalize(itemName || inputData.process);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "average-data" && 
      normalize(factor.itemName) === processName
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for process: ${processName}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const mass = inputData.mass_sold_intermediate_product_kg || 0;
    
    // Calculate: mass * factor
    const result = mass * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in average-data processing calculation:", error);
    return 0;
  }
};