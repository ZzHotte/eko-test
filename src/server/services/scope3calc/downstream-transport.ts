import { storage } from '../../storage';
import { getEmissionFactorValue, safeDivide, roundResult } from './utils';

interface EmissionFactor {
  epa2024Factor: string;
  defra2023Factor: string;
  nger2024Factor: string;
}

/**
 * Main calculation function for Downstream Transportation
 */
export const calculateDownstreamTransport = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "distance-based":
        return await calculateDistanceBasedDownstreamTransport(inputData, emissionFactor, itemName);
      
      case "spend-based":
        return await calculateSpendBasedDownstreamTransport(inputData, emissionFactor, itemName);
      
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating downstream transport emissions:", error);
    return 0;
  }
};

/**
 * Distance-Based Downstream Transport calculation
 * Formula: Freight Distance (km) * Freight Weight (tonnes) * Transport Mode Factor
 */
const calculateDistanceBasedDownstreamTransport = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("downstream_transportation_and_distribution");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const modeName = normalize(itemName || inputData.transport_mode);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "distance-based" && 
      normalize(factor.itemName) === modeName
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for transport mode: ${modeName}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const freightDistance = inputData.freight_distance_km || 0;
    const freightWeight = inputData.freight_weight_kg || 0; // Convert kg to tonnes if needed
    
    // Convert kg to tonnes (assuming input is in kg, but we want tonnes for calculation)
    const freightWeightTonnes = freightWeight / 1000;
    
    // Calculate: distance * weight * factor
    const result = freightDistance * freightWeightTonnes * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in distance-based downstream transport calculation:", error);
    return 0;
  }
};

/**
 * Spend-Based Downstream Transport calculation
 * Formula: Spend Amount (USD) * Transport Category Factor
 */
const calculateSpendBasedDownstreamTransport = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("downstream_transportation_and_distribution");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const categoryName = normalize(itemName || inputData.transport_category);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "spend-based" && 
      normalize(factor.itemName) === categoryName
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for transport category: ${categoryName}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const spendAmount = inputData.spend_amount_usd || 0;
    
    // Calculate: spend_amount * factor
    const result = spendAmount * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in spend-based downstream transport calculation:", error);
    return 0;
  }
};