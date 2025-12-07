// Scope 3 categories configuration
export const SCOPE3_CATEGORIES = {
  "PURCHASED_GOODS": {
    id: 7,
    name: "Purchased Goods & Services",
    description: "Cradle-to-gate emissions of purchased goods and services",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],  
      "average-data": ["spend_category", "spend_amount_weight"],    
      "spend-based": ["spend_category", "spend_amount_usd"]    
    },
    sdgGoals: [12, 8, 13],
    icon: "🛒"
  },
  "CAPITAL_GOODS": {
    id: 2,
    name: "Capital Goods",
    description: "Cradle-to-gate emissions of purchased capital goods",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],  
      "average-data": ["spend_category", "spend_amount_weight"],    
      "spend-based": ["spend_category", "spend_amount_usd"]    
    },
    sdgGoals: [9, 12, 13],
    icon: "🏭"
  },
  "FUEL_ENERGY_ACTIVITIES": {
    id: 1,
    name: "Fuel- and Energy-Related Activities",
    description: "Upstream emissions of purchased fuels and energy not included in Scope 1 or 2",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],  
      "average-data": ["energy_type", "energy_amount"],    
      "spend-based": ["energy_type", "spend_amount_usd"]    
    },
    sdgGoals: [7, 13],
    icon: "⚡"
  },
  "UPSTREAM_TRANSPORT": {
    id: 9,
    name: "Upstream Transportation and Distribution",
    description: "Transportation and distribution of products purchased by the organization",
    inputFields: {
      "distance-based": ["freight_distance_km", "transport_mode", "freight_weight_kg"],
      "spend-based": ["transport_category", "spend_amount_usd"]
    },
    sdgGoals: [9, 11, 13],
    icon: "🚚"
  },
  "WASTE_OPERATIONS": {
    id: 3,
    name: "Waste Generated in Operations",
    description: "Third-party disposal and treatment of waste generated in operations",
    inputFields: {
      "waste-type-specific": ["waste_type", "waste_kg"],
      "disposal-method-specific": ["primary_disposal_method", "waste_kg"]
    },
    sdgGoals: [12, 13, 6],
    icon: "♻️"
  },
  "BUSINESS_TRAVEL": {
    id: 4,
    name: "Business Travel",
    description: "Transportation of employees for business-related activities",
    inputFields: {
      "fuel-based": ["fuel_type", "fuel_consumption_liters"],
      "distance-based": ["travel_distance_km", "transport_mode", "number_of_travelers"],
      "spend-based": ["transport_category", "total_spend_usd"]
    },
    sdgGoals: [11, 13, 3],
    icon: "✈️"
  },
  "EMPLOYEE_COMMUTING": {
    id: 5,
    name: "Employee Commuting",
    description: "Transportation of employees between homes and worksites",
    inputFields: {
      "distance-based": ["commute_distance_km", "transport_mode", "commute_days_per_year", "number_of_commuters"],
      "spend-based": ["transport_category", "total_spend_usd"]
    },
    sdgGoals: [11, 13, 3],
    icon: "🚗"
  },
  "UPSTREAM_LEASED_ASSETS": {
    id: 8,
    name: "Upstream Leased Assets",
    description: "Emissions from assets leased by the organization",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],
      "spend-based": ["asset_category", "lease_value_usd"],
      "activity-based": ["asset_type", "usage_amount", "usage_unit"]
    },
    sdgGoals: [7, 12, 13],
    icon: "🏢"
  },
  "DOWNSTREAM_TRANSPORT": {
    id: 6,
    name: "Downstream Transportation and Distribution",
    description: "Transportation and distribution of products sold by the organization",
    inputFields: {
      "distance-based": ["freight_distance_km", "transport_mode", "freight_weight_kg"],
      "spend-based": ["transport_category", "spend_amount_usd"]
    },
    sdgGoals: [9, 11, 13],
    icon: "🚛"
  },
  "PROCESSING_SOLD_PRODUCTS": {
    id: 10,
    name: "Processing of Sold Products",
    description: "Emissions from processing sold products by third parties",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],
      "activity-based": ["processing_type", "processing_amount", "processing_unit"],
      "spend-based": ["processing_category", "spend_amount_usd"]
    },
    sdgGoals: [12, 13],
    icon: "⚙️"
  },
  "USE_SOLD_PRODUCTS": {
    id: 11,
    name: "Use of Sold Products",
    description: "Emissions from the use of sold products by end users",
    inputFields: {
      "activity-based": ["product_type", "usage_amount", "usage_duration_years"],
      "spend-based": ["product_category", "spend_amount_usd"]
    },
    sdgGoals: [12, 13],
    icon: "📱"
  },
  "END_OF_LIFE_TREATMENT": {
    id: 12,
    name: "End-of-Life Treatment of Sold Products",
    description: "Emissions from end-of-life treatment of sold products",
    inputFields: {
      "activity-based": ["product_type", "disposal_weight_kg", "disposal_method"],
      "spend-based": ["disposal_category", "spend_amount_usd"]
    },
    sdgGoals: [12, 13],
    icon: "🗑️"
  },
  "DOWNSTREAM_LEASED_ASSETS": {
    id: 13,
    name: "Downstream Leased Assets",
    description: "Emissions from assets leased to other organizations",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],
      "activity-based": ["asset_type", "lease_duration_years", "usage_intensity"],
      "spend-based": ["asset_category", "lease_revenue_usd"]
    },
    sdgGoals: [7, 12, 13],
    icon: "🏗️"
  },
  "FRANCHISES": {
    id: 14,
    name: "Franchises",
    description: "Emissions from franchise operations",
    inputFields: {
      "activity-based": ["franchise_type", "number_of_franchises", "average_emissions_per_franchise"],
      "spend-based": ["franchise_category", "total_revenue_usd"]
    },
    sdgGoals: [8, 12, 13],
    icon: "🏪"
  },
  "INVESTMENTS": {
    id: 15,
    name: "Investments",
    description: "Emissions from investment activities",
    inputFields: {
      "investment-specific": ["scope1_scope2_emissions_tonnes_co2e", "reporting_company_share_equity_percent"],
      "average-data": ["revenue_investee_company_usd", "reporting_company_share_equity_percent", "investee_company_sector", "investee_company_revenue_sector_percent"]
    },
    sdgGoals: [9, 12, 13],
    icon: "💰"
  }
} as const;

// Emission factors configuration
export const EMISSION_FACTORS = {
  "EPA_2024": {
    name: "EPA 2024",
    fullName: "U.S. Environmental Protection Agency",
    year: 2024,
    description: "U.S. Environmental Protection Agency (EPA) 2024 Emission Factors",
    region: "United States",
    coverage: "Comprehensive U.S. emission factors for various activities"
  },
  "DEFRA_2023": {
    name: "Defra 2023", 
    fullName: "UK Department for Environment, Food & Rural Affairs",
    year: 2023,
    description: "UK Department for Environment, Food & Rural Affairs (Defra) 2023 Emission Factors",
    region: "United Kingdom",
    coverage: "UK-specific emission factors and conversion factors"
  },
  "NGER_2024": {
    name: "NGER 2024",
    fullName: "Australia National Greenhouse and Energy Reporting",
    year: 2024,
    description: "Australia National Greenhouse and Energy Reporting (NGER) 2024 Emission Factors", 
    region: "Australia",
    coverage: "Australian emission factors for NGER reporting requirements"
  }
} as const;

// SDG colors configuration
export const SDG_COLORS = {
  3: "#4C9F38",
  6: "#26BDE2", 
  7: "#FCC30B",
  8: "#A21942",
  9: "#FD6925",
  11: "#FD9D24",
  12: "#BF8B2E",
  13: "#3F7E44"
} as const;

// Department options
export const DEPARTMENT_OPTIONS = [
  { value: "engineering", label: "Engineering" },
  { value: "business", label: "Business" },
  { value: "arts", label: "Arts & Sciences" },
  { value: "medicine", label: "Medicine" },
  { value: "law", label: "Law" },
  { value: "education", label: "Education" },
  { value: "administration", label: "Administration" }
] as const;

// Waste type options
export const WASTE_TYPE_OPTIONS = [
  { value: "organic", label: "Organic Waste" },
  { value: "paper", label: "Paper/Cardboard" },
  { value: "plastic", label: "Plastic" },
  { value: "mixed", label: "Mixed Waste" }
] as const;

// Transport mode options
export const TRANSPORT_MODE_OPTIONS = [
  { value: "car", label: "Car" },
  { value: "bus", label: "Bus" },
  { value: "train", label: "Train" },
  { value: "bike", label: "Bike" }
] as const;

// Energy type options for fuel and energy activities
export const ENERGY_TYPES = [
  { value: "electricity", label: "Electricity" },
  { value: "natural_gas", label: "Fuel - Natural Gas" },
  { value: "diesel", label: "Fuel - Diesel" },
  { value: "cooling", label: "Cooling" },
  { value: "heat", label: "Heat" },
  { value: "steam", label: "Steam" }
] as const;

// Dashboard-specific category ordering
export const DASHBOARD_CATEGORY_ORDER = {
  EDUCATION: [
    "EMPLOYEE_COMMUTING",      // 1. Most relevant for universities
    "BUSINESS_TRAVEL",         // 2. Academic conferences and research travel
    "PURCHASED_GOODS",         // 3. Educational materials and supplies
    "WASTE_OPERATIONS",        // 4. Campus waste management
    "FUEL_ENERGY_ACTIVITIES",  // 5. Campus energy consumption
    "UPSTREAM_TRANSPORT",      // 6. Supply chain for educational materials
    "CAPITAL_GOODS",           // 7. Campus infrastructure and equipment
    "DOWNSTREAM_TRANSPORT",    // 8. Student transportation services
    "USE_SOLD_PRODUCTS",       // 9. Research outputs and publications
    "PROCESSING_SOLD_PRODUCTS", // 10. Research collaboration
    "UPSTREAM_LEASED_ASSETS",  // 11. Campus facilities
    "DOWNSTREAM_LEASED_ASSETS", // 12. Student housing and facilities
    "END_OF_LIFE_TREATMENT",   // 13. Equipment disposal
    "FRANCHISES",              // 14. Campus partnerships
    "INVESTMENTS"              // 15. University investments
  ],
  GOVERNMENT: [
    "PURCHASED_GOODS",         // 1. Government procurement
    "CAPITAL_GOODS",           // 2. Public infrastructure
    "EMPLOYEE_COMMUTING",      // 3. Government employee transportation
    "BUSINESS_TRAVEL",         // 4. Official government travel
    "WASTE_OPERATIONS",        // 5. Public waste management
    "FUEL_ENERGY_ACTIVITIES",  // 6. Government facilities energy
    "UPSTREAM_TRANSPORT",      // 7. Supply chain for public services
    "DOWNSTREAM_TRANSPORT",    // 8. Public transportation services
    "UPSTREAM_LEASED_ASSETS",  // 9. Government facilities
    "DOWNSTREAM_LEASED_ASSETS", // 10. Public facilities
    "PROCESSING_SOLD_PRODUCTS", // 11. Public service delivery
    "USE_SOLD_PRODUCTS",       // 12. Government services
    "END_OF_LIFE_TREATMENT",   // 13. Public asset disposal
    "FRANCHISES",              // 14. Public-private partnerships
    "INVESTMENTS"              // 15. Government investments
  ],
  BUSINESS: [
    "PURCHASED_GOODS",         // 1. Business procurement
    "UPSTREAM_TRANSPORT",      // 2. Supply chain logistics
    "DOWNSTREAM_TRANSPORT",    // 3. Product distribution
    "EMPLOYEE_COMMUTING",      // 4. Employee transportation
    "BUSINESS_TRAVEL",         // 5. Corporate travel
    "CAPITAL_GOODS",           // 6. Business equipment and infrastructure
    "FUEL_ENERGY_ACTIVITIES",  // 7. Business operations energy
    "WASTE_OPERATIONS",        // 8. Business waste management
    "PROCESSING_SOLD_PRODUCTS", // 9. Manufacturing and processing
    "USE_SOLD_PRODUCTS",       // 10. Product lifecycle
    "UPSTREAM_LEASED_ASSETS",  // 11. Business facilities
    "DOWNSTREAM_LEASED_ASSETS", // 12. Customer facilities
    "END_OF_LIFE_TREATMENT",   // 13. Product disposal
    "FRANCHISES",              // 14. Business partnerships
    "INVESTMENTS"              // 15. Corporate investments
  ],
  INDIVIDUAL: [
    "EMPLOYEE_COMMUTING",      // 1. Personal transportation
    "BUSINESS_TRAVEL",         // 2. Personal travel
    "PURCHASED_GOODS",         // 3. Personal consumption
    "USE_SOLD_PRODUCTS",       // 4. Personal product usage
    "WASTE_OPERATIONS",        // 5. Personal waste
    "FUEL_ENERGY_ACTIVITIES",  // 6. Personal energy consumption
    "UPSTREAM_TRANSPORT",      // 7. Personal supply chain
    "DOWNSTREAM_TRANSPORT",    // 8. Personal delivery services
    "CAPITAL_GOODS",           // 9. Personal assets
    "UPSTREAM_LEASED_ASSETS",  // 10. Personal housing
    "DOWNSTREAM_LEASED_ASSETS", // 11. Personal services
    "PROCESSING_SOLD_PRODUCTS", // 12. Personal services
    "END_OF_LIFE_TREATMENT",   // 13. Personal waste disposal
    "FRANCHISES",              // 14. Personal partnerships
    "INVESTMENTS"              // 15. Personal investments
  ]
} as const;

// Type definitions
export type Scope3CategoryKey = keyof typeof SCOPE3_CATEGORIES;
export type EmissionFactorKey = keyof typeof EMISSION_FACTORS;
export type SDGGoal = keyof typeof SDG_COLORS;
export type DashboardType = keyof typeof DASHBOARD_CATEGORY_ORDER;

export interface Scope3Category {
  id: number;
  name: string;
  description: string;
  inputFields: string[] | Record<string, string[]>;
  sdgGoals: number[];
  icon: string;
}

export interface EmissionFactor {
  name: string;
  fullName: string;
  year: number;
  description: string;
  region: string;
  coverage: string;
}
