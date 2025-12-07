// Purchased Goods and Capital Goods calculation functions

/**
 * Main calculation function for Purchased Goods and Capital Goods
 */
export const calculatePurchasedGoodsOrCapitalGoods = async (
  categoryKey: string,
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    // For supplier-specific method, directly return the supplier emission quantity
    if (method === "supplier-specific") {
      return inputData.supplier_emission_quantity || 0;
    }
    
    // For other methods, we need to find matching emission factors
    const categoryMap: { [key: string]: string } = {
      "PURCHASED_GOODS": "purchased_goods_services",
      "CAPITAL_GOODS": "capital_goods"
    };
    
    const dbCategory = categoryMap[categoryKey] || categoryKey.toLowerCase();
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory(dbCategory);
    const matchingFactor = findMatchingEmissionFactor(emissionFactors, method, itemName);
    
    if (!matchingFactor) {
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    
    if (method === "average-data" || method === "spend-based") {
      const weight = inputData.spend_amount_usd || inputData.spend_amount_weight || 0;
      return weight * factorValue;
    }
    
    return 0;
  } catch (error) {
    console.error("Error querying emission factors:", error);
    return 0;
  }
};

// Helper functions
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

const findMatchingEmissionFactor = (
  factors: any[], 
  method: string, 
  itemName?: string
): any | undefined => {
  return factors.find(factor => {
    if (method === "supplier-specific") {
      return factor.method === method && (factor.itemName === null || factor.itemName === 'null');
    } else {
      return factor.method === method && factor.itemName?.toLowerCase() === itemName?.toLowerCase();
    }
  });
};

// Import storage here to avoid circular dependencies
import { storage } from '../../storage';