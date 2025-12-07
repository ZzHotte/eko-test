import { storage } from '../../storage';

// Define the EmissionFactor interface to match the existing implementation
interface EmissionFactor {
  epa2024Factor: string;
  defra2023Factor: string;
  nger2024Factor: string;
}

/**
 * Get emission factor value based on the selected emission factor standard
 * This matches the existing implementation in routes/scope3.ts
 */
export const getEmissionFactorValue = (factor: EmissionFactor, emissionFactorType: string): number => {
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

/**
 * Validate input data for calculations
 */
export const validateInputData = (inputData: Record<string, any>, requiredFields: string[]): boolean => {
  return requiredFields.every(field => 
    inputData[field] !== undefined && 
    inputData[field] !== null && 
    inputData[field] !== ''
  );
};

/**
 * Safe division to avoid division by zero
 */
export const safeDivide = (numerator: number, denominator: number, defaultValue: number = 0): number => {
  return denominator === 0 ? defaultValue : numerator / denominator;
};

/**
 * Round result to specified decimal places
 */
export const roundResult = (value: number, decimals: number = 2): number => {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
};
