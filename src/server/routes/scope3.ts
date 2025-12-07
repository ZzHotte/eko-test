import { Router } from "express";
import { z } from "zod";
import { storage } from "../storage";
import { insertScope3EntrySchema, insertScope3CategorySchema, insertScope3EmissionFactorSchema, insertScope3EvidenceSchema, SCOPE3_CATEGORIES_CONFIG, SDG_GOALS } from "@shared/schema";
import { upload, uploadImagesToCloudinary, validateImageFiles } from "../services/imageUploadService";
import { 
  calculateUpstreamTransport,
  calculateDownstreamTransport,
  calculateProcessingSoldProducts,
  calculateUseSoldProducts,
  calculateEndOfLifeTreatment,
  calculateDownstreamLeasedAssets,
  calculateFranchises,
  calculateInvestments,
  // New modular calculation functions
  calculatePurchasedGoodsOrCapitalGoods,
  calculateFuelEnergyActivities,
  calculateBusinessTravel,
  calculateEmployeeCommuting,
  calculateWasteOperations,
  calculateUpstreamLeasedAssets
} from "../services/scope3calc";

const router = Router();

// Get all active Scope 3 categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await storage.getScope3Categories();
    res.json(categories);
  } catch (error) {
    console.error("Error fetching Scope 3 categories:", error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// Get Scope 3 category configuration (static data)
router.get("/categories/config", async (req, res) => {
  try {
    res.json(SCOPE3_CATEGORIES_CONFIG);
  } catch (error) {
    console.error("Error fetching Scope 3 categories config:", error);
    res.status(500).json({ error: "Failed to fetch categories config" });
  }
});

// Get SDG goals mapping
router.get("/sdg-goals", async (req, res) => {
  try {
    res.json(SDG_GOALS);
  } catch (error) {
    console.error("Error fetching SDG goals:", error);
    res.status(500).json({ error: "Failed to fetch SDG goals" });
  }
});

// Create new Scope 3 category (admin only)
router.post("/categories", async (req, res) => {
  try {
    const validatedData = insertScope3CategorySchema.parse(req.body);
    const category = await storage.createScope3Category(validatedData);
    res.status(201).json(category);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating Scope 3 category:", error);
      res.status(500).json({ error: "Failed to create category" });
    }
  }
});

// Types for better type safety
interface EmissionCalculationInput {
  categoryKey: string;
  inputData: Record<string, any>;
  emissionFactor?: string;
  method?: string;
  itemName?: string;
}

interface EmissionFactor {
  id: number;
  scope3Category: string;
  method: string;
  itemName: string | null;
  epa2024Factor: string;
  defra2023Factor: string;
  nger2024Factor: string;
}

// Helper functions for emission factor operations
const getEmissionFactorValue = (factor: EmissionFactor, emissionFactorType: string): number => {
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
  factors: EmissionFactor[], 
  method: string, 
  itemName?: string
): EmissionFactor | undefined => {
  return factors.find(factor => {
    if (method === "supplier-specific") {
      return factor.method === method && (factor.itemName === null || factor.itemName === 'null');
    } else {
      return factor.method === method && factor.itemName?.toLowerCase() === itemName?.toLowerCase();
    }
  });
};

// Main calculation orchestrator
const calculateEmissions = async (input: EmissionCalculationInput): Promise<number> => {
  const { categoryKey, inputData, emissionFactor, method, itemName } = input;
  
  // Handle new calculation methods for specific categories using modular functions
  if ((categoryKey === "PURCHASED_GOODS" || categoryKey === "CAPITAL_GOODS") && emissionFactor && method) {
    return await calculatePurchasedGoodsOrCapitalGoods(categoryKey, inputData, emissionFactor, method, itemName || "");
  }
  
  if (categoryKey === "FUEL_ENERGY_ACTIVITIES" && method) {
    return await calculateFuelEnergyActivities(inputData, emissionFactor || "DEFRA_2023", method);
  }
  
  if (categoryKey === "BUSINESS_TRAVEL" && method) {
    return await calculateBusinessTravel(inputData, emissionFactor || "DEFRA_2023", method);
  }
  
  if (categoryKey === "WASTE_OPERATIONS" && method) {
    return await calculateWasteOperations(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "EMPLOYEE_COMMUTING" && method) {
    return await calculateEmployeeCommuting(inputData, emissionFactor || "DEFRA_2023", method);
  }
  
  if (categoryKey === "UPSTREAM_LEASED_ASSETS" && method) {
    return await calculateUpstreamLeasedAssets(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "UPSTREAM_TRANSPORT" && method) {
    return await calculateUpstreamTransport(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "DOWNSTREAM_TRANSPORT" && method) {
    return await calculateDownstreamTransport(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "PROCESSING_SOLD_PRODUCTS" && method) {
    return await calculateProcessingSoldProducts(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "USE_SOLD_PRODUCTS" && method) {
    return await calculateUseSoldProducts(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "END_OF_LIFE_TREATMENT" && method) {
    return await calculateEndOfLifeTreatment(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  if (categoryKey === "DOWNSTREAM_LEASED_ASSETS" && method) {
    return await calculateDownstreamLeasedAssets(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }

  if (categoryKey === "FRANCHISES" && method) {
    return await calculateFranchises(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }

  if (categoryKey === "INVESTMENTS" && method) {
    return await calculateInvestments(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  
  // No matching calculation function found
  console.error(`No calculation function found for category: ${categoryKey}, method: ${method}`);
  throw new Error(`Unsupported category or method: ${categoryKey} - ${method}`);
};

// Submit Scope 3 emissions entry
router.post("/entries", async (req, res) => {
  try {
    const { categoryKey, inputData, department, userId, emissionFactor, method, itemName, evidenceId } = req.body;
    
    // Get category configuration
    const categoryConfig = SCOPE3_CATEGORIES_CONFIG[categoryKey as keyof typeof SCOPE3_CATEGORIES_CONFIG];
    if (!categoryConfig) {
      return res.status(400).json({ error: "Invalid category" });
    }

    // Calculate emissions using the modular approach
    const calculatedCo2e = await calculateEmissions({
      categoryKey,
      inputData,
      emissionFactor,
      method,
      itemName
    });

    // Validate and parse userId
    const parsedUserId = typeof userId === 'number' ? userId : parseInt(userId);
    if (isNaN(parsedUserId)) {
      console.error("Invalid userId:", userId);
      return res.status(400).json({ error: "Invalid userId: must be a valid number" });
    }
    
    // Validate and parse evidenceId if provided
    let parsedEvidenceId: number | null = null;
    if (evidenceId !== null && evidenceId !== undefined) {
      parsedEvidenceId = typeof evidenceId === 'number' ? evidenceId : parseInt(evidenceId);
      if (isNaN(parsedEvidenceId)) {
        console.error("Invalid evidenceId:", evidenceId);
        return res.status(400).json({ error: "Invalid evidenceId: must be a valid number" });
      }
    }

    const entryData = {
      userId: parsedUserId,
      categoryId: categoryConfig.id,
      department,
      inputData: JSON.stringify(inputData),
      calculatedCo2e: calculatedCo2e.toFixed(3),
      relatedSdgs: JSON.stringify(categoryConfig.sdgGoals),
      evidenceId: parsedEvidenceId,
    };
    
    console.log("Creating entry with data:", entryData);

    const entry = await storage.createScope3Entry(entryData);
    
    res.status(201).json({
      ...entry,
      categoryName: categoryConfig.name,
      sdgGoals: categoryConfig.sdgGoals,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating Scope 3 entry:", error);
      res.status(500).json({ error: "Failed to create entry" });
    }
  }
});

router.post("/scope3-evidence", upload.array('imageFiles', 10), async (req: any, res) => {
  try {
    const { submitterName, submitterDepartment, submitterEmail, submitterPhone } = req.body;
    const files = req.files as any[];
    
    if (!submitterName || !submitterEmail) {
      return res.status(400).json({ error: "Submitter name and email are required" });
    }
    
    const validation = validateImageFiles(files);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }
    
    // Upload to Cloudinary and get URLs
    const { urls } = await uploadImagesToCloudinary(files);
    
    const evidenceData = {
      submitterName,
      submitterDepartment: submitterDepartment || null,
      submitterEmail,
      submitterPhone: submitterPhone || null,
      imageUrls: JSON.stringify(urls),
    };
    
    const evidence = await storage.createScope3Evidence(evidenceData);
    
    res.status(201).json({
      id: evidence.id,
      imageUrls: JSON.parse(evidence.imageUrls),
    });
  } catch (error) {
    console.error("Error creating Scope 3 evidence:", error);
    res.status(500).json({ error: "Failed to create evidence" });
  }
});

// Get Scope 3 entries with filters
router.get("/entries", async (req, res) => {
  try {
    const { userId, categoryId, department, startDate, endDate } = req.query;
    
    const options: any = {};
    if (userId) options.userId = parseInt(userId as string);
    if (categoryId) options.categoryId = parseInt(categoryId as string);
    if (department) options.department = department as string;
    if (startDate) options.startDate = new Date(startDate as string);
    if (endDate) options.endDate = new Date(endDate as string);

    const entries = await storage.getScope3Entries(options);
    res.json(entries);
  } catch (error) {
    console.error("Error fetching Scope 3 entries:", error);
    res.status(500).json({ error: "Failed to fetch entries" });
  }
});

router.get("/evidence/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const evidenceId = parseInt(id);
    
    if (isNaN(evidenceId)) {
      return res.status(400).json({ error: "Invalid evidence ID" });
    }

    const evidence = await storage.getScope3Evidence(evidenceId);
    if (!evidence) {
      return res.status(404).json({ error: "Evidence not found" });
    }

    res.json(evidence);
  } catch (error) {
    console.error("Error fetching evidence:", error);
    res.status(500).json({ error: "Failed to fetch evidence" });
  }
});

// Dashboard data endpoints
router.get("/dashboard/active-users", async (req, res) => {
  try {
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // 30 days ago
    const endDate = new Date();
    
    const data = await storage.getDailyActiveUsersScope3(startDate, endDate);
    res.json(data);
  } catch (error) {
    console.error("Error fetching daily active users:", error);
    res.status(500).json({ error: "Failed to fetch active users data" });
  }
});

router.get("/dashboard/co2-reduction", async (req, res) => {
  try {
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // 30 days ago
    const endDate = new Date();
    
    const data = await storage.getDailyCO2ReductionScope3(startDate, endDate);
    res.json(data);
  } catch (error) {
    console.error("Error fetching CO2 reduction data:", error);
    res.status(500).json({ error: "Failed to fetch CO2 reduction data" });
  }
});

router.get("/dashboard/action-distribution", async (req, res) => {
  try {
    const data = await storage.getScope3ActionDistribution();
    res.json(data);
  } catch (error) {
    console.error("Error fetching action distribution:", error);
    res.status(500).json({ error: "Failed to fetch action distribution" });
  }
});

router.get("/dashboard/department-engagement", async (req, res) => {
  try {
    const data = await storage.getDepartmentEngagementScope3();
    res.json(data);
  } catch (error) {
    console.error("Error fetching department engagement:", error);
    res.status(500).json({ error: "Failed to fetch department engagement" });
  }
});

// Get all departments
router.get("/departments", async (req, res) => {
  try {
    const departments = await storage.getDepartments();
    res.json(departments);
  } catch (error) {
    console.error("Error fetching departments:", error);
    res.status(500).json({ error: "Failed to fetch departments" });
  }
});

// Scope 3 Emission Factors routes
// Get all emission factors
router.get("/emission-factors", async (req, res) => {
  try {
    const factors = await storage.getScope3EmissionFactors();
    res.json(factors);
  } catch (error) {
    console.error("Error fetching emission factors:", error);
    res.status(500).json({ error: "Failed to fetch emission factors" });
  }
});

// Get emission factors by category
router.get("/emission-factors/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const factors = await storage.getScope3EmissionFactorsByCategory(category);
    res.json(factors);
  } catch (error) {
    console.error("Error fetching emission factors by category:", error);
    res.status(500).json({ error: "Failed to fetch emission factors by category" });
  }
});

// Create new emission factor
router.post("/emission-factors", async (req, res) => {
  try {
    const validatedData = insertScope3EmissionFactorSchema.parse(req.body);
    const factor = await storage.createScope3EmissionFactor(validatedData);
    res.status(201).json(factor);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating emission factor:", error);
      res.status(500).json({ error: "Failed to create emission factor" });
    }
  }
});

// Delete emission factor
router.delete("/emission-factors/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const factorId = parseInt(id);
    
    if (isNaN(factorId)) {
      return res.status(400).json({ error: "Invalid factor ID" });
    }
    
    await storage.deleteScope3EmissionFactor(factorId);
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting emission factor:", error);
    res.status(500).json({ error: "Failed to delete emission factor" });
  }
});


export default router;