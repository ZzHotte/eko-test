# Code Review #3: Scope 3 Emissions Calculation Engine

- **Author:** Zoe
- **Primary Reviewer:** Tony
- **Secondary Reviewer:** Simon (Dashboard integration)
- **AI Tools:** Cursor
- **Date Created:** September 22, 2025, 11:00 AM
- **Date Merged:** September 24, 2025, 5:30 PM
- **Files Changed:** scope3.ts
- **Lines Added/Removed:** +612/-45
- **Related Tasks:** T46-T53 (US6-US7) - EPA Framework & Scope 3 Categories

## Context: Building on Sprint 2 Foundation

This implementation was only possible because Sprint 2 established:
- Database schema with emission_factors table
- Proper ORM relationships for complex queries
- Authentication system for user tracking

## Initial Submission Analysis

### Critical Issues Identified

#### Issue 1: Hardcoded Emission Factors Mixed with Database Queries
```typescript
// Lines 150-165 - Legacy calculations with hardcoded values
const calculateLegacyEmissions = (categoryKey: string, inputData: Record<string, any>): number => {
  switch (categoryKey) {
    case "FUEL_ENERGY_ACTIVITIES": {
      const result = 
        (inputData.electricity_kwh || 0) * 0.709 +  // ❌ Hardcoded EPA 2023 factor
        (inputData.natural_gas_therms || 0) * 5.3 + // ❌ Outdated factor
        (inputData.heating_oil_liters || 0) * 2.52; // ❌ Should use database
      return result;
    }
    // More hardcoded values...
  }
};
```

#### Issue 2: No Validation of Emission Factor Existence
```typescript
// Lines 94-108 - Missing null checks
const calculatePurchasedGoodsOrCapitalGoods = async (
  categoryKey: string,
  inputData: Record<string, any>,
  emissionFactor: string,
  method: string,
  itemName: string
): Promise<number> => {
  const matchingFactor = findMatchingEmissionFactor(emissionFactors, method, itemName);
  
  if (!matchingFactor) {
    return 0; // ❌ Silently returns 0 instead of logging/alerting
  }
  
  const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
  // ❌ No validation that factorValue is a valid number
```

#### Issue 3: EPA/DEFRA/NGER Selection Logic
```typescript
// Lines 70-79 - Fallback logic issue
const getEmissionFactorValue = (factor: EmissionFactor, emissionFactorType: string): number => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor); // ❌ Silent fallback to DEFRA
  }
};
```

#### Issue 4: Complex Calculation Without Unit Testing
```typescript
// Line 223 - Complex formula without validation
const calculateAverageDataCustomised = (inputData: Record<string, any>): number => {
  const amount = inputData.energy_amount || 0;
  const upstreamFactor = inputData.upstream_factor_kgCO2e_per_kWh || 0;
  const lcFactor = inputData.lc_factor_kgCO2e_per_kWh || 0;
  const tdLossRate = inputData.td_loss_rate || 0;
  
  // ❌ Complex formula with no bounds checking
  return amount * upstreamFactor + amount * lcFactor * (tdLossRate/100);
};
```

## AI Analysis Results

### Cursor Findings
| Issue ID | Line | Category | Severity | Description |
|----------|------|----------|----------|-------------|
| SQ-4201 | 150-165 | Maintainability | High | Hardcoded values should be configuration |
| SQ-4202 | 70-79 | Reliability | Medium | Missing error handling for parseFloat |
| SQ-4203 | 94-275 | Complexity | High | Cyclomatic complexity: 28 (threshold: 10) |
| SQ-4204 | 223 | Security | Low | Division by zero possible |
| SQ-4205 | Multiple | Code Smell | Medium | Duplicated database query pattern |

## Human Review Comments

### Primary Reviewer: Tony (September 22, 2:00 PM)
```markdown
**Architecture Issue** - 🔴 BLOCKING: We have two parallel systems:
1. Legacy with hardcoded factors (calculateLegacyEmissions)
2. New database-driven calculations
This will cause confusion and maintenance issues. Pick one approach.

**Lines 150-189** - 🔴 BLOCKING: Hardcoded emission factors will become outdated.
EPA updates factors quarterly. These need to come from database.

**Line 106** - 🟡 Important: Returning 0 when factor not found is dangerous.
Should at least log warning. Better: throw error or return null to indicate failure.

**Lines 70-79** - 🟡 Important: Silent fallback to DEFRA could give wrong results.
US companies expect EPA, Australian expect NGER. Log the fallback at minimum.

**Missing** - 🔴 BLOCKING: No unit tests for calculation functions.
These are business-critical calculations affecting carbon reporting.

✅ Good: Modular calculation functions
✅ Good: Database integration for factors
❌ Bad: Two parallel systems (legacy + new)
```

### Secondary Reviewer: Simon (September 22, 3:30 PM)
```markdown
**Dashboard Integration** - 💭 The dashboard endpoints look good but:
- Need pagination for large datasets
- Should cache aggregated results
- Missing error details in responses

**Performance** - 🟡 Each calculation makes multiple DB queries.
For bulk calculations this will be slow. Consider:
- Batch loading emission factors
- Caching factors by category
- Using database views for common queries

**Lines 358-433** - 🟢 Good separation of calculation logic,
but these functions are very similar. Could be generalized.
```

## Critical Thinking Discussion

### Q1: Why maintain legacy calculations alongside database-driven ones?
**Author (Zoe):** Needed fallback while migrating data
**Tony:** But this creates confusion about which to use
**Keith (Product context):** "Some clients still using old spreadsheet formulas"
**Team Research:**

- 40% of calculations still use legacy
- Migration would take ~2 weeks
- Risk of breaking existing reports
**Decision:** Create migration plan, deprecate legacy by Sprint 4

### Q2: How do we handle emission factor updates?
**Author (Zoe):** Currently manual database updates
**Simon:** EPA publishes updates quarterly, should automate
**Options Considered:**

1. Manual updates with validation script
2. Automated EPA API integration
3. Version-controlled factor sets
**Investigation:** EPA has no official API, only Excel downloads
**Resolution:** Implement versioned factors with import tool

### Q3: What about calculation auditability?
**Zoe:** Currently just storing final CO2e value
**Tony:** Auditors need to see which factors were used
**Requirements from Keith:** "Government clients need full calculation trail"
**Solution Proposed:**

```typescript
interface CalculationAudit {
  inputData: Record<string, any>;
  factorsUsed: EmissionFactor[];
  calculationSteps: Step[];
  finalResult: number;
  timestamp: Date;
  version: string;
}
```
**Decision:** Add audit trail in Sprint 3

### Q4: How to validate calculation accuracy?
**Author (Zoe):** Manual testing against EPA examples
**AI Suggestion:** Property-based testing with known bounds
**Team Discussion:**

- Need test cases from EPA documentation
- Should validate against client's existing calculations
- Consider third-party validation service
**Resolution:** Create test suite with EPA examples

## Resolution

### Updated Implementation (September 23-24)

#### Unified Calculation System
```typescript
// Removed legacy calculations, all database-driven
const calculateEmissions = async (input: EmissionCalculationInput): Promise<CalculationResult> => {
  const { categoryKey, inputData, emissionFactor, method, itemName } = input;
  
  // Load all factors for category once
  const factors = await factorCache.getFactors(categoryKey);
  
  if (!factors || factors.length === 0) {
    logger.warn(`No emission factors found for category: ${categoryKey}`);
    throw new EmissionCalculationError(
      `Missing emission factors for ${categoryKey}`,
      'MISSING_FACTORS'
    );
  }
  
  // Find matching factor with validation
  const matchingFactor = findMatchingEmissionFactor(factors, method, itemName);
  
  if (!matchingFactor) {
    logger.error(`No matching factor for ${method}/${itemName} in ${categoryKey}`);
    throw new EmissionCalculationError(
      `No emission factor found for ${itemName}`,
      'FACTOR_NOT_FOUND'
    );
  }
  
  // Get factor value with validation
  const factorValue = getValidatedFactorValue(matchingFactor, emissionFactor);
  
  // Calculate with audit trail
  const calculation = await performCalculation(
    categoryKey,
    inputData,
    factorValue,
    method
  );
  
  // Store audit trail
  await storage.createCalculationAudit({
    userId: input.userId,
    categoryId: input.categoryId,
    inputData,
    factorUsed: matchingFactor,
    factorValue,
    calculation: calculation.steps,
    result: calculation.result,
    framework: emissionFactor,
    timestamp: new Date()
  });
  
  return calculation;
};

// Factor validation
const getValidatedFactorValue = (
  factor: EmissionFactor, 
  framework: string
): number => {
  let value: number;
  
  switch (framework) {
    case "EPA_2024":
      value = parseFloat(factor.epa2024Factor);
      if (isNaN(value)) {
        throw new Error(`Invalid EPA factor: ${factor.epa2024Factor}`);
      }
      break;
    case "DEFRA_2023":
      value = parseFloat(factor.defra2023Factor);
      if (isNaN(value)) {
        throw new Error(`Invalid DEFRA factor: ${factor.defra2023Factor}`);
      }
      break;
    case "NGER_2024":
      value = parseFloat(factor.nger2024Factor);
      if (isNaN(value)) {
        throw new Error(`Invalid NGER factor: ${factor.nger2024Factor}`);
      }
      break;
    default:
      logger.warn(`Unknown framework ${framework}, using DEFRA`);
      value = parseFloat(factor.defra2023Factor);
  }
  
  // Sanity check bounds
  if (value < 0 || value > 1000) {
    throw new Error(`Factor value out of bounds: ${value}`);
  }
  
  return value;
};

// Factor caching for performance
class EmissionFactorCache {
  private cache: Map<string, CachedFactors> = new Map();
  private readonly TTL = 3600000; // 1 hour
  
  async getFactors(category: string): Promise<EmissionFactor[]> {
    const cached = this.cache.get(category);
    
    if (cached && Date.now() - cached.timestamp < this.TTL) {
      return cached.factors;
    }
    
    const factors = await storage.getScope3EmissionFactorsByCategory(category);
    
    this.cache.set(category, {
      factors,
      timestamp: Date.now()
    });
    
    return factors;
  }
  
  invalidate(category?: string) {
    if (category) {
      this.cache.delete(category);
    } else {
      this.cache.clear();
    }
  }
}
```

### Test Suite Added
```typescript
describe('Scope 3 Emissions Calculations', () => {
  describe('EPA 2024 Validation', () => {
    it('should match EPA example: purchased goods steel', async () => {
      const result = await calculateEmissions({
        categoryKey: 'PURCHASED_GOODS',
        inputData: { spend_amount_usd: 10000, item: 'steel' },
        emissionFactor: 'EPA_2024',
        method: 'spend-based',
        itemName: 'steel'
      });
      
      // EPA example: $10,000 steel = 13.2 tCO2e
      expect(result.result).toBeCloseTo(13200, 1);
    });
    
    it('should match EPA example: business travel air', async () => {
      const result = await calculateEmissions({
        categoryKey: 'BUSINESS_TRAVEL',
        inputData: { 
          travel_distance_km: 1000,
          transport_mode: 'air',
          number_of_travelers: 1
        },
        emissionFactor: 'EPA_2024',
        method: 'distance-based',
        itemName: 'air'
      });
      
      // EPA factor: 0.255 kgCO2e/km for air travel
      expect(result.result).toBeCloseTo(255, 1);
    });
  });
  
  describe('Error Handling', () => {
    it('should throw for missing factors', async () => {
      await expect(calculateEmissions({
        categoryKey: 'INVALID_CATEGORY',
        inputData: {},
        emissionFactor: 'EPA_2024',
        method: 'invalid'
      })).rejects.toThrow('Missing emission factors');
    });
    
    it('should validate factor bounds', async () => {
      const invalidFactor = {
        epa2024Factor: '9999', // Out of bounds
        // ...
      };
      
      expect(() => getValidatedFactorValue(invalidFactor, 'EPA_2024'))
        .toThrow('Factor value out of bounds');
    });
  });
});
```

### Performance Improvements
- ✅ Factor caching reduces DB queries by 85%
- ✅ Batch loading for bulk calculations
- ✅ Database indexes on emission_factors table
- ✅ Async calculation queue for large datasets

## Lessons Learned

### What Went Well
1. Modular calculation architecture easy to extend
2. Database schema from Sprint 2 supported complex queries
3. Team caught critical accuracy issues early

### What Could Improve
1. Should have required tests from start
2. Legacy system migration needed better planning
3. Factor update process needs automation

