import { db } from "./db";
import { scope3Categories, scope3Entries, departmentsTable, SCOPE3_CATEGORIES_CONFIG } from "@shared/schema";

async function seedScope3Data() {
  console.log("🌱 Seeding Scope 3 data...");

  try {
    // Clear existing data
    await db.delete(scope3Entries);
    await db.delete(scope3Categories);
    await db.delete(departmentsTable);

    // Seed departments
    const departments = [
      { name: "Engineering", organizationId: 1, userCount: 45, isActive: true },
      { name: "Business", organizationId: 1, userCount: 32, isActive: true },
      { name: "Arts & Sciences", organizationId: 1, userCount: 28, isActive: true },
      { name: "Medicine", organizationId: 1, userCount: 55, isActive: true },
      { name: "Law", organizationId: 1, userCount: 22, isActive: true },
      { name: "Education", organizationId: 1, userCount: 38, isActive: true },
      { name: "Administration", organizationId: 1, userCount: 15, isActive: true },
    ];

    await db.insert(departmentsTable).values(departments);
    console.log("✅ Departments seeded");

    // Seed Scope 3 categories from configuration
    const categoryInserts = Object.entries(SCOPE3_CATEGORIES_CONFIG).map(([key, config]) => ({
      name: config.name,
      description: config.description,
      inputFields: JSON.stringify(config.inputFields),
      emissionFactor: config.emissionFactor.toString(),
      formula: config.formula,
      unit: config.unit,
      sdgGoals: JSON.stringify(config.sdgGoals),
      active: true,
    }));

    await db.insert(scope3Categories).values(categoryInserts);
    console.log("✅ Scope 3 categories seeded");

    // Seed some sample entries for the last 30 days
    const sampleEntries = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    for (let i = 0; i < 50; i++) {
      const randomDate = new Date(startDate.getTime() + Math.random() * (Date.now() - startDate.getTime()));
      const categories = Object.keys(SCOPE3_CATEGORIES_CONFIG);
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      const categoryConfig = SCOPE3_CATEGORIES_CONFIG[randomCategory as keyof typeof SCOPE3_CATEGORIES_CONFIG];
      
      // Generate random input data based on category
      let inputData = {};
      let calculatedCo2e = 0;

      switch (randomCategory) {
        case "FUEL_ENERGY_ACTIVITIES":
          inputData = {
            electricity_kwh: Math.random() * 100 + 10,
            natural_gas_therms: Math.random() * 10,
            heating_oil_liters: Math.random() * 20,
          };
          calculatedCo2e = 
            (inputData as any).electricity_kwh * 0.709 +
            (inputData as any).natural_gas_therms * 5.3 +
            (inputData as any).heating_oil_liters * 2.52;
          break;
        case "BUSINESS_TRAVEL":
          inputData = {
            air_travel_km: Math.random() * 500 + 100,
            ground_travel_km: Math.random() * 100 + 50,
            accommodation_nights: Math.floor(Math.random() * 3) + 1,
          };
          calculatedCo2e = 
            (inputData as any).air_travel_km * 0.255 +
            (inputData as any).ground_travel_km * 0.171 +
            (inputData as any).accommodation_nights * 29.4;
          break;
        case "WASTE_OPERATIONS":
          inputData = {
            waste_kg: Math.random() * 50 + 5,
            waste_type: ["organic", "paper", "plastic", "mixed"][Math.floor(Math.random() * 4)],
          };
          const wasteFactor = (inputData as any).waste_type === "organic" ? 0.3 : 0.57;
          calculatedCo2e = (inputData as any).waste_kg * wasteFactor;
          break;
        case "EMPLOYEE_COMMUTING":
          inputData = {
            commute_distance_km: Math.random() * 20 + 5,
            commute_days: Math.floor(Math.random() * 10) + 1,
            transport_mode: ["car", "bus", "train", "bike"][Math.floor(Math.random() * 4)],
          };
          const transportFactor = (inputData as any).transport_mode === "car" ? 0.171 : 
                                  (inputData as any).transport_mode === "bus" ? 0.089 : 0.041;
          calculatedCo2e = (inputData as any).commute_distance_km * (inputData as any).commute_days * transportFactor;
          break;
        default:
          inputData = { value: Math.random() * 100 + 10 };
          calculatedCo2e = (inputData as any).value * 0.3;
      }

      sampleEntries.push({
        userId: 1, // Using test user
        categoryId: categoryConfig.id,
        department: departments[Math.floor(Math.random() * departments.length)].name,
        inputData: JSON.stringify(inputData),
        calculatedCo2e: calculatedCo2e.toFixed(3),
        relatedSdgs: JSON.stringify(categoryConfig.sdgGoals),
        submittedAt: randomDate,
      });
    }

    await db.insert(scope3Entries).values(sampleEntries);
    console.log("✅ Sample Scope 3 entries seeded");

    console.log("🎉 Scope 3 data seeding completed!");
  } catch (error) {
    console.error("❌ Error seeding Scope 3 data:", error);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedScope3Data().then(() => process.exit(0));
}

export { seedScope3Data };