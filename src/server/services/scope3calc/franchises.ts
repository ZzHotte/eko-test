// Franchises calculation functions

/**
 * Main calculation function for Franchises
 * Rule: Sum parameters (different from others): scope1 + scope2
 */
export const calculateFranchises = async (
  inputData: Record<string, any>,
  _emissionFactor: string,
  method: string,
  _itemName: string
): Promise<number> => {
  try {
    // Only supplier-specific (aka franchise-specific) is supported per requirements
    if (method !== "supplier-specific") {
      return 0;
    }

    const scope1 = inputData.scope1_emissions_kg_co2e || 0;
    const scope2 = inputData.scope2_emissions_kg_co2e || 0;

    // Sum, not multiply
    return scope1 + scope2;
  } catch (error) {
    console.error("Error calculating franchises emissions:", error);
    return 0;
  }
};
