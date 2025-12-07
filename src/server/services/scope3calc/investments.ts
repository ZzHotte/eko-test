// Investments calculation functions

/**
 * Main calculation function for Investments
 * Rule: Multiply parameters (different from others)
 */
export const calculateInvestments = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  try {
    switch (method) {
      case "investment-specific":
        return await calculateInvestmentSpecific(inputData, emissionFactor, itemName);
      
      case "average-data":
        return await calculateAverageDataInvestment(inputData, emissionFactor, itemName);
      
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating investments emissions:", error);
    return 0;
  }
};

/**
 * Investment-Specific Method calculation
 * Formula: Scope 1 and Scope 2 Emissions * (Equity Share / 100)
 * Note: This multiplies all parameters
 */
const calculateInvestmentSpecific = async (
  inputData: Record<string, any>,
  _emissionFactor: string,
  _itemName: string
): Promise<number> => {
  try {
    const scope1Scope2Emissions = inputData.scope1_scope2_emissions_tonnes_co2e || 0;
    const equityShare = inputData.reporting_company_share_equity_percent || 0;
    
    // Convert percentage to decimal
    const equityShareDecimal = equityShare / 100;
    
    // Calculate: emissions * equity share (multiply all parameters)
    const result = scope1Scope2Emissions * equityShareDecimal;
    
    // Return result in tonnes (no conversion to kg)
    return result;
  } catch (error) {
    console.error("Error in investment-specific calculation:", error);
    return 0;
  }
};

/**
 * Average Data Method calculation
 * Formula: Revenue * (Equity Share / 100) * Sector Emission Factor * (Revenue Sector Percent / 100)
 * Note: This multiplies all parameters with emission factor from database for the sector
 */
const calculateAverageDataInvestment = async (
  inputData: Record<string, any>,
  emissionFactor: string,
  itemName: string
): Promise<number> => {
  try {
    // Import storage here to avoid circular dependencies
    const { storage } = await import('../../storage');
    
    const revenue = inputData.revenue_investee_company_usd || 0;
    const equityShare = inputData.reporting_company_share_equity_percent || 0;
    const revenueSectorPercent = inputData.investee_company_revenue_sector_percent || 0;
    
    // Get emission factors for investments category
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("investments");
    
    // Normalize function for string matching
    const normalize = (s: any) => (s ?? "").toString().trim().toLowerCase();
    const sectorName = normalize(itemName || inputData.investee_company_sector);
    
    // Find matching emission factor for the sector
    const matchingFactor = emissionFactors.find(factor => 
      factor.method === "average-data" && 
      normalize(factor.itemName) === sectorName
    );
    
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for sector: ${sectorName}`);
      return 0;
    }
    
    // Get emission factor value based on the specified emission factor type
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    
    // Convert percentages to decimals
    const equityShareDecimal = equityShare / 100;
    const revenueSectorPercentDecimal = revenueSectorPercent / 100;
    
    // Calculate: revenue * equity_share * sector_factor * revenue_sector_percent (multiply all parameters)
    const result = revenue * equityShareDecimal * factorValue * revenueSectorPercentDecimal;
    
    return result;
  } catch (error) {
    console.error("Error in average-data investment calculation:", error);
    return 0;
  }
};

/**
 * Helper function to get emission factor value based on the emission factor type
 */
const getEmissionFactorValue = (factor: any, emissionFactorType: string): number => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor || "0");
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor || "0");
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor || "0");
    default:
      return parseFloat(factor.defra2023Factor || "0");
  }
};