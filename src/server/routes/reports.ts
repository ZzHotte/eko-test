import { Router } from "express";
import { storage } from "../storage";
import { format, subMonths, subYears } from "date-fns";
import { generatePPTBuffer } from "../services/slides-generator";
import type { Scope3Entry } from "@shared/schema";

const router = Router();

const SDG_GOAL_LABELS: Record<number, string> = {
  1: "No Poverty",
  2: "Zero Hunger",
  3: "Good Health and Well-being",
  4: "Quality Education",
  5: "Gender Equality",
  6: "Clean Water and Sanitation",
  7: "Affordable and Clean Energy",
  8: "Decent Work and Economic Growth",
  9: "Industry, Innovation and Infrastructure",
  10: "Reduced Inequalities",
  11: "Sustainable Cities and Communities",
  12: "Responsible Consumption and Production",
  13: "Climate Action",
  14: "Life Below Water",
  15: "Life on Land",
  16: "Peace, Justice and Strong Institutions",
  17: "Partnerships for the Goals",
};

function parseCo2Value(value: string | number | null): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = parseFloat(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function parseRelatedSdgs(value: unknown): number[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((goal) => Number(goal)).filter((goal) => Number.isFinite(goal));
  }
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed)
        ? parsed.map((goal) => Number(goal)).filter((goal) => Number.isFinite(goal))
        : [];
    } catch {
      return [];
    }
  }
  return [];
}

function toFixedNumber(value: number, decimals = 3): number {
  return Number(value.toFixed(decimals));
}

type ReportSections = Awaited<ReturnType<typeof prepareReportData>>;

function buildLegacyReport(sections: ReportSections) {
  const { section1, section2, section3, section4 } = sections;

  const actionDistribution = section2.categoryBreakdown.map((item) => ({
    category: item.categoryName,
    count: item.count,
    co2Saved: item.totalCO2e,
  }));

  return {
    user: section1.user,
    reportMetadata: section1.reportMetadata,
    summary: section1.summary,
    dailyData: section2.dailyData,
    categoryBreakdown: section2.categoryBreakdown,
    departmentBreakdown: section3.departmentBreakdown,
    actionDistribution,
    departmentEngagement: section3.departmentEngagement,
    sdgSummary: section4.sdgSummary,
    entries: section3.entries,
  };
}

// Helper function to calculate date range
function getDateRange(timeframe: string, startDate?: string, endDate?: string): { start: Date; end: Date } {
  let start: Date;
  let end: Date = new Date();

  switch (timeframe) {
    case "monthly":
      start = subMonths(end, 1);
      break;
    case "quarterly":
      start = subMonths(end, 3);
      break;
    case "annual":
      start = subYears(end, 1);
      break;
    case "custom":
      if (startDate && endDate) {
        start = new Date(startDate);
        end = new Date(endDate);
      } else {
        start = subMonths(end, 1); // Default to monthly
      }
      break;
    default:
      start = subMonths(end, 1); // Default to monthly
  }

  return { start, end };
}

// Helper function to fetch and prepare report data
async function prepareReportData(userId: number, reportType: string, timeframe: string, startDate?: string, endDate?: string) {
  // Section 1.1: user data
  const user = await storage.getUser(userId);
  if (!user) {
    throw new Error("User not found");
  }

  // Establish reporting window
  const { start, end } = getDateRange(timeframe, startDate, endDate);

  const rawEntries = await storage.getScope3Entries({
    userId,
    startDate: start,
    endDate: end,
  });
  const categories = await storage.getScope3Categories();
  const categoryMap = new Map(categories.map((cat) => [cat.id, cat.name]));

  type NormalizedEntry = Scope3Entry & {
    submittedAtDate: Date;
    co2Value: number;
    relatedSdgsParsed: number[];
  };

  const normalizedEntries: NormalizedEntry[] = rawEntries
    .filter((entry) => entry.userId === userId)
    .map((entry) => {
      const submittedAtDate =
        entry.submittedAt instanceof Date ? entry.submittedAt : new Date(entry.submittedAt);
      return {
        ...entry,
        submittedAtDate,
        co2Value: parseCo2Value(entry.calculatedCo2e),
        relatedSdgsParsed: parseRelatedSdgs(entry.relatedSdgs),
      };
    })
    .filter((entry) => entry.submittedAtDate >= start && entry.submittedAtDate <= end);

  // Section 1.3: summary data
  const totalCO2Saved = normalizedEntries.reduce((sum, entry) => sum + entry.co2Value, 0);
  const totalEntries = normalizedEntries.length;
  const entriesWithEvidence = normalizedEntries.filter((entry) => entry.evidenceId !== null).length;
  const evidencePercentage = totalEntries > 0 ? (entriesWithEvidence / totalEntries) * 100 : 0;
  const averageCO2PerEntry = totalEntries > 0 ? totalCO2Saved / totalEntries : 0;

  // Section 2.1: aggregate all carbon data by day
  const dailyCo2Map = new Map<string, number>();
  const dailyUsersMap = new Map<string, Set<number>>();
  normalizedEntries.forEach((entry) => {
    const dayKey = format(entry.submittedAtDate, "yyyy-MM-dd");
    dailyCo2Map.set(dayKey, (dailyCo2Map.get(dayKey) || 0) + entry.co2Value);
    if (!dailyUsersMap.has(dayKey)) {
      dailyUsersMap.set(dayKey, new Set());
    }
    dailyUsersMap.get(dayKey)!.add(entry.userId);
  });
  const co2Reduction = Array.from(dailyCo2Map.entries())
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .map(([date, value]) => ({
      date,
      co2Saved: toFixedNumber(value),
    }));
  const activeUsers = Array.from(dailyUsersMap.entries())
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .map(([date, users]) => ({
      date,
      count: users.size,
    }));

  // Section 2.2: aggregate all carbon data by category id
  const categoryAggregation = normalizedEntries.reduce((acc, entry) => {
    const key = entry.categoryId;
    if (!acc.has(key)) {
      acc.set(key, {
        categoryId: entry.categoryId,
        categoryName: categoryMap.get(entry.categoryId) || `Category ${entry.categoryId}`,
        count: 0,
        totalCO2e: 0,
      });
    }
    const record = acc.get(key)!;
    record.count += 1;
    record.totalCO2e += entry.co2Value;
    return acc;
  }, new Map<number, { categoryId: number; categoryName: string; count: number; totalCO2e: number }>());
  const categoryBreakdown = Array.from(categoryAggregation.values()).map((item) => ({
    categoryId: item.categoryId,
    categoryName: item.categoryName,
    count: item.count,
    totalCO2e: toFixedNumber(item.totalCO2e),
  }));

  // Section 2.3: raw data displaying
  const section2RawEntries = normalizedEntries.map((entry) => ({
    id: entry.id,
    categoryId: entry.categoryId,
    categoryName: categoryMap.get(entry.categoryId) || `Category ${entry.categoryId}`,
    department: entry.department || "Unspecified",
    co2eKg: toFixedNumber(entry.co2Value),
    relatedSdgs: entry.relatedSdgsParsed,
    submittedAt: entry.submittedAtDate.toISOString(),
  }));

  // Section 3.1: aggregate all carbon data by department
  const departmentMap = normalizedEntries.reduce((acc, entry) => {
    const departmentKey = entry.department || "Unspecified";
    if (!acc.has(departmentKey)) {
      acc.set(departmentKey, {
        department: departmentKey,
        co2Saved: 0,
        entryCount: 0,
        userIds: new Set<number>(),
      });
    }
    const record = acc.get(departmentKey)!;
    record.co2Saved += entry.co2Value;
    record.entryCount += 1;
    record.userIds.add(entry.userId);
    return acc;
  }, new Map<string, { department: string; co2Saved: number; entryCount: number; userIds: Set<number> }>());
  const departmentEngagement = Array.from(departmentMap.values()).map((item) => ({
    department: item.department,
    co2Saved: toFixedNumber(item.co2Saved),
    userCount: item.userIds.size,
    entryCount: item.entryCount,
  }));
  const departmentBreakdown = departmentEngagement.map((item) => ({
    department: item.department,
    count: item.entryCount,
    totalCO2e: toFixedNumber(item.co2Saved),
  }));

  // Section 3.2: raw data displaying
  const section3Entries = normalizedEntries.map((entry) => ({
    id: entry.id,
    categoryId: entry.categoryId,
    categoryName: categoryMap.get(entry.categoryId) || `Category ${entry.categoryId}`,
    department: entry.department || "Unspecified",
    calculatedCo2e: toFixedNumber(entry.co2Value),
    submittedAt: entry.submittedAtDate.toISOString(),
    evidenceId: entry.evidenceId,
  }));

  // Section 4: carbon emission by SDG Goals mapping and statistics
  const sdgCountMap = normalizedEntries.reduce((acc, entry) => {
    entry.relatedSdgsParsed.forEach((goal) => {
      acc.set(goal, (acc.get(goal) || 0) + 1);
    });
    return acc;
  }, new Map<number, number>());
  const sdgSummary = Array.from(sdgCountMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([id, count]) => ({
      id,
      name: SDG_GOAL_LABELS[id] || `SDG ${id}`,
      relatedActivityCount: count,
    }));

  // Assemble sections with explicit comments
  const section1 = {
    // Section 1.1: user data
    user: {
      id: user.id,
      username: user.username,
      organizationName: user.organizationName || "Organization",
      institutionType: user.institutionType || "UNKNOWN",
      email: user.email,
    },
    // Section 1.2: report data
    reportMetadata: {
      reportType: reportType || "comprehensive",
      timeframe: timeframe || "monthly",
      generatedAt: new Date().toISOString(),
      period: {
        start: start.toISOString(),
        end: end.toISOString(),
      },
    },
    // Section 1.3: summary data
    summary: {
      totalCO2Saved: toFixedNumber(totalCO2Saved),
      totalEntries,
      entriesWithEvidence,
      evidencePercentage: Number(evidencePercentage.toFixed(2)),
      averageCO2PerEntry: toFixedNumber(averageCO2PerEntry),
    },
  };

  const section2 = {
    // Section 2.1: aggregate all carbon data by day
    dailyData: {
      co2Reduction,
      activeUsers,
    },
    // Section 2.2: aggregate all carbon data by category id
    categoryBreakdown,
    // Section 2.3: raw data displaying
    rawEntries: section2RawEntries,
  };

  const section3 = {
    // Section 3.1: aggregate all carbon data by department
    departmentEngagement,
    departmentBreakdown,
    // Section 3.2: raw data displaying
    entries: section3Entries,
  };

  const section4 = {
    // Section 4: carbon emission by SDG Goals mapping and statistics
    sdgSummary,
  };

  return {
    section1, // Section 1: user data
    section2, // Section 2: daily data
    section3, // Section 3: department data
    section4, // Section 4: SDG data
  };
}

// GET /api/reports/esg/pdf - Return JSON data for client-side PDF generation
router.get("/esg/pdf", async (req, res) => {
  try {
    const { userId, reportType, timeframe, startDate, endDate } = req.query;
    
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const parsedUserId = parseInt(userId as string);
    if (isNaN(parsedUserId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const reportData = await prepareReportData(
      parsedUserId,
      (reportType as string) || "comprehensive",
      (timeframe as string) || "monthly",
      startDate as string,
      endDate as string
    );

    // Return JSON data for client-side PDF generation
    res.json(reportData);
  } catch (error) {
    console.error("Error generating PDF report:", error);
    res.status(500).json({ 
      error: error instanceof Error ? error.message : "Failed to generate PDF report" 
    });
  }
});

// GET /api/reports/esg/pdf/download - Generate and return PDF file directly
// GET /api/reports/esg/csv - Download report as CSV file
router.get("/esg/csv", async (req, res) => {
  try {
    const { userId, reportType, timeframe, startDate, endDate } = req.query;
    
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const parsedUserId = parseInt(userId as string);
    if (isNaN(parsedUserId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const reportData = await prepareReportData(
      parsedUserId,
      (reportType as string) || "comprehensive",
      (timeframe as string) || "monthly",
      startDate as string,
      endDate as string
    );

    // Generate CSV content
    let csvContent = "ESG Report Data\n\n";
    const { section1, section2, section3 } = reportData;
    
    // Summary Section
    csvContent += "Summary\n";
    csvContent += "Metric,Value\n";
    csvContent += `Total CO₂e Reduced (kg),${section1.summary.totalCO2Saved}\n`;
    csvContent += `Total Entries,${section1.summary.totalEntries}\n`;
    csvContent += `Entries with Evidence,${section1.summary.entriesWithEvidence}\n`;
    csvContent += `Evidence Coverage (%),${section1.summary.evidencePercentage}\n`;
    csvContent += `Average CO₂e per Entry (kg),${section1.summary.averageCO2PerEntry}\n\n`;

    // Category Breakdown
    if (section2.categoryBreakdown.length > 0) {
      csvContent += "Category Breakdown\n";
      csvContent += "Category,Entries,Total CO₂e (kg)\n";
      section2.categoryBreakdown.forEach(item => {
        csvContent += `"${item.categoryName}",${item.count},${item.totalCO2e}\n`;
      });
      csvContent += "\n";
    }

    // Department Breakdown
    if (section3.departmentBreakdown.length > 0) {
      csvContent += "Department Breakdown\n";
      csvContent += "Department,Entries,Total CO₂e (kg)\n";
      section3.departmentBreakdown.forEach(item => {
        csvContent += `"${item.department}",${item.count},${item.totalCO2e}\n`;
      });
      csvContent += "\n";
    }

    // Action Distribution
    const actionDistribution = section2.categoryBreakdown.map((item) => ({
      category: item.categoryName,
      count: item.count,
      co2Saved: item.totalCO2e,
    }));
    if (actionDistribution.length > 0) {
      csvContent += "Action Distribution\n";
      csvContent += "Category,Count,CO₂e Saved (kg)\n";
      actionDistribution.forEach(item => {
        csvContent += `"${item.category}",${item.count},${item.co2Saved}\n`;
      });
      csvContent += "\n";
    }

    // Detailed Entries
    if (section3.entries.length > 0) {
      csvContent += "Detailed Entries\n";
      csvContent += "ID,Category,Department,CO₂e (kg),Date,Has Evidence\n";
      section3.entries.forEach(entry => {
        const date = format(new Date(entry.submittedAt), "yyyy-MM-dd");
        csvContent += `${entry.id},"${entry.categoryName}","${entry.department || "N/A"}",${entry.calculatedCo2e},${date},${entry.evidenceId ? "Yes" : "No"}\n`;
      });
    }

    // Generate filename
    const sanitizedOrgName = section1.user.organizationName
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .substring(0, 50);
    const filename = `ESG_Report_${sanitizedOrgName}_${format(new Date(), "yyyy-MM-dd")}.csv`;

    // Set headers and send CSV
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.setHeader("Cache-Control", "no-cache");
    res.send(Buffer.from(csvContent, "utf-8"));
  } catch (error) {
    console.error("Error generating CSV report:", error);
    res.status(500).json({ 
      error: error instanceof Error ? error.message : "Failed to generate CSV report" 
    });
  }
});

// GET /api/reports/esg/presentation - Generate and return PPT file
router.get("/esg/presentation", async (req, res) => {
  try {
    const { userId, reportType, timeframe, startDate, endDate } = req.query;
    
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const parsedUserId = parseInt(userId as string);
    if (isNaN(parsedUserId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const reportData = await prepareReportData(
      parsedUserId,
      (reportType as string) || "comprehensive",
      (timeframe as string) || "monthly",
      startDate as string,
      endDate as string
    );

    // Generate PPT buffer
    const pptBuffer = await generatePPTBuffer(buildLegacyReport(reportData));

    // Generate filename
    const sanitizedOrgName = reportData.section1.user.organizationName
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .substring(0, 50);
    const filename = `ESG_Report_${sanitizedOrgName}_${format(new Date(), "yyyy-MM-dd")}.pptx`;

    // Set headers and send PPT
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.presentationml.presentation");
    res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.setHeader("Cache-Control", "no-cache");
    res.send(pptBuffer);
  } catch (error) {
    console.error("Error generating presentation report:", error);
    res.status(500).json({ 
      error: error instanceof Error ? error.message : "Failed to generate presentation report" 
    });
  }
});

export default router;
