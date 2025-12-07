import { storage } from '../../storage';
import { getEmissionFactorValue, safeDivide, roundResult } from './utils';

/**
 * Main calculation function for Use of Sold Products
 */
export const calculateUseSoldProducts = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "direct-product-use":
        return await calculateDirectProductUse(inputData, emissionFactor, itemName);
      
      case "indirect-product-use":
        return await calculateIndirectProductUse(inputData, emissionFactor, itemName);
      
      case "sold-intermediate-product":
        return await calculateSoldIntermediateProduct(inputData, emissionFactor, itemName);
      
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating use of sold products emissions:", error);
    return 0;
  }
};

/**
 * Direct Use-Phase Emissions calculation
 * Formula: Total Uses Over Lifetime * Number Sold * Electricity Consumed Per Use (kWh) * Emission Factor
 */
const calculateDirectProductUse = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("use_of_sold_products");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const productName = normalize(itemName || inputData.product);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "direct-product-use" && 
      normalize(factor.itemName) === productName
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for product: ${productName}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const totalUsesOverLifetime = inputData.total_uses_over_lifetime || 0;
    const numberSold = inputData.number_sold || 0;
    const electricityConsumedPerUse = inputData.electricity_consumed_per_use_kwh || 0;
    
    // Calculate: total_uses * number_sold * electricity_per_use * factor
    const result = totalUsesOverLifetime * numberSold * electricityConsumedPerUse * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in direct product use calculation:", error);
    return 0;
  }
};

/**
 * Indirect Use-Phase Emissions calculation
 * Formula: Lifetime Uses Per Product * Consumers Using Temperature Setting (%) * Products Sold * Electricity Consumed Per Use (kWh) * Emission Factor
 */
const calculateIndirectProductUse = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("use_of_sold_products");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const temperatureSetting = normalize(itemName || inputData.usage_temperature_setting);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "indirect-product-use" && 
      normalize(factor.itemName) === temperatureSetting
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for temperature setting: ${temperatureSetting}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const lifetimeUsesPerProduct = inputData.lifetime_uses_per_product || 0;
    const consumersUsingTemperatureSettingPercent = inputData.consumers_using_temperature_setting_percent || 0;
    const productsSold = inputData.products_sold || 0;
    const electricityConsumedPerUse = inputData.electricity_consumed_per_use_kwh || 0;
    
    // Convert percentage to decimal
    const consumersPercentDecimal = consumersUsingTemperatureSettingPercent / 100;
    
    // Calculate: lifetime_uses * consumers_percent * products_sold * electricity_per_use * factor
    const result = lifetimeUsesPerProduct * consumersPercentDecimal * productsSold * electricityConsumedPerUse * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in indirect product use calculation:", error);
    return 0;
  }
};

/**
 * Sold Intermediate Product calculation
 * Formula: Number Sold * Percentage Used with Final Product (%) * Total Lifetime Uses of Final Products * Emission Factor
 */
const calculateSoldIntermediateProduct = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("use_of_sold_products");
    
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const intermediateProduct = normalize(itemName || inputData.intermediate_product);
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "sold-intermediate-product" && 
      normalize(factor.itemName) === intermediateProduct
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for intermediate product: ${intermediateProduct}`);
      return 0;
    }
    
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    const numberSold = inputData.number_sold || 0;
    const percentageUsedWithFinalProduct = inputData.percentage_used_with_final_product || 0;
    const totalLifetimeUsesFinalProducts = inputData.total_lifetime_uses_final_products || 0;
    
    // Convert percentage to decimal
    const percentageDecimal = percentageUsedWithFinalProduct / 100;
    
    // Calculate: number_sold * percentage_used * total_lifetime_uses * factor
    const result = numberSold * percentageDecimal * totalLifetimeUsesFinalProducts * factorValue;
    
    return result;
  } catch (error) {
    console.error("Error in sold intermediate product calculation:", error);
    return 0;
  }
};
