import { format } from "date-fns";

// Dynamic import for pptxgenjs to handle CommonJS/ES module compatibility
let PptxGenJS: any;

// Helper function to get PptxGenJS constructor
async function getPptxGenJS() {
  if (!PptxGenJS) {
    try {
      // Try ES module import first
      const module = await import("pptxgenjs");
      PptxGenJS = module.default || module;
      
      // If it's still not a constructor, try require
      if (typeof PptxGenJS !== "function") {
        const required = require("pptxgenjs");
        PptxGenJS = required.default || required;
      }
    } catch (error) {
      // Fallback to require for CommonJS
      const required = require("pptxgenjs");
      PptxGenJS = required.default || required;
    }
  }
  return PptxGenJS;
}

interface ESGReportData {
  user: {
    id: number;
    organizationName: string;
    institutionType: string | null;
    email: string;
  };
  reportMetadata: {
    reportType: string;
    timeframe: string;
    generatedAt: string;
    period: {
      start: string;
      end: string;
    };
  };
  summary: {
    totalCO2Saved: number;
    totalEntries: number;
    entriesWithEvidence: number;
    evidencePercentage: number;
    averageCO2PerEntry: number;
  };
  dailyData: {
    co2Reduction: Array<{ date: string; co2Saved: number }>;
    activeUsers: Array<{ date: string; count: number }>;
  };
  categoryBreakdown: Array<{
    categoryName: string;
    count: number;
    totalCO2e: number;
  }>;
  departmentBreakdown: Array<{
    department: string;
    count: number;
    totalCO2e: number;
  }>;
  actionDistribution: Array<{
    category: string;
    count: number;
    co2Saved: number;
  }>;
  departmentEngagement: Array<{
    department: string;
    co2Saved: number;
    userCount: number;
    entryCount: number;
  }>;
  sdgSummary: Array<{
    id: number;
    name: string;
    relatedActivityCount: number;
  }>;
  entries: Array<{
    id: number;
    categoryName: string;
    department: string | null;
    calculatedCo2e: number;
    submittedAt: Date | string;
    evidenceId: number | null;
  }>;
}

function getInstitutionTypeName(institutionType: string | null): string {
  switch (institutionType) {
    case "GOVERNMENT":
      return "Government";
    case "UNIVERSITY":
    case "EDUCATION":
      return "Educational Institution";
    case "COMPANY":
    case "BUSINESS":
      return "Business";
    case "NGO":
      return "Non-Governmental Organization";
    default:
      return "Organization";
  }
}

function getReportTitle(reportType: string, institutionType: string | null): string {
  const institutionName = getInstitutionTypeName(institutionType);
  
  switch (reportType) {
    case "carbon":
      return `${institutionName} Carbon Footprint Report`;
    case "ghg":
      return `${institutionName} GHG Protocol Compliance Report`;
    case "sdg":
      return `${institutionName} SDG Alignment Report`;
    case "comprehensive":
    default:
      return `${institutionName} Comprehensive ESG Report`;
  }
}

export async function generatePPTBuffer(data: ESGReportData): Promise<Buffer> {
  // Get PptxGenJS constructor
  const PptxGenJSConstructor = await getPptxGenJS();
  
  // Create new presentation instance
  const pptx = new PptxGenJSConstructor();

  // Set presentation properties
  pptx.author = "EkoEarn Platform";
  pptx.company = data.user.organizationName;
  pptx.title = getReportTitle(data.reportMetadata.reportType, data.user.institutionType);

  const themedGreen = "228B22";
  const accentGreen = "1F7541";
  const lightGray = "F5F7F4";
  const white = "FFFFFF";
  const textDark = "1F3B24";
  const textMuted = "4A5C52";
  const borderGray = "D9E6D4";
  const PRIMARY_FONT = "Arial";

  const addAccentBar = (slide: any, y = 0.45, width = 1.4) => {
    slide.addShape("rect", {
      x: 0.5,
      y,
      w: width,
      h: 0.06,
      fill: { color: accentGreen },
      line: { color: accentGreen },
      rounding: 0.05,
    });
  };

  const addCoverSlide = () => {
    const titleSlide = pptx.addSlide();
    titleSlide.background = { color: themedGreen };
    titleSlide.addText(getReportTitle(data.reportMetadata.reportType, data.user.institutionType), {
      x: 0.5,
      y: 2,
      w: 9,
      h: 1.5,
      fontSize: 44,
      bold: true,
      fontFace: PRIMARY_FONT,
      color: "FFFFFF",
      align: "center",
    });
    titleSlide.addText(data.user.organizationName, {
      x: 0.5,
      y: 4,
      w: 9,
      h: 0.8,
      fontSize: 28,
      fontFace: PRIMARY_FONT,
      color: "FFFFFF",
      align: "center",
    });
    titleSlide.addText(
      `Report Period: ${format(new Date(data.reportMetadata.period.start), "MMM dd, yyyy")} - ${format(
        new Date(data.reportMetadata.period.end),
        "MMM dd, yyyy"
      )}`,
      {
        x: 0.5,
        y: 5.5,
        w: 9,
        h: 0.5,
        fontSize: 16,
        fontFace: PRIMARY_FONT,
        color: "FFFFFF",
        align: "center",
      }
    );
  };

  const addExecutiveSummarySlide = () => {
    const summarySlide = pptx.addSlide();
    summarySlide.background = { color: "FAFCFA" };
    addAccentBar(summarySlide);
    summarySlide.addText("Executive Summary", {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 0.8,
      fontSize: 36,
      bold: true,
      fontFace: PRIMARY_FONT,
      color: themedGreen,
    });
    summarySlide.addText(
      `This report presents the environmental sustainability performance of ${data.user.organizationName} for the selected reporting period.`,
      {
        x: 0.5,
        y: 1.45,
        w: 9,
        fontSize: 18,
        fontFace: PRIMARY_FONT,
        color: textMuted,
      }
    );

    const metricsTable = [
      [
        { text: "Metric", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 16 } },
        { text: "Value", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 16 } },
      ],
      [
        { text: "Total Carbon Reduction", options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: white } } },
        { text: `${data.summary.totalCO2Saved.toFixed(2)} kg`, options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: white } } },
      ],
      [
        { text: "Total Entries Submitted", options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: lightGray } } },
        { text: `${data.summary.totalEntries}`, options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: lightGray } } },
      ],
      [
        { text: "Evidence Coverage", options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: white } } },
        { text: `${data.summary.evidencePercentage.toFixed(1)}%`, options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: white } } },
      ],
      [
        { text: "Average Reduction per Entry", options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: lightGray } } },
        { text: `${data.summary.averageCO2PerEntry.toFixed(2)} kg`, options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, fill: { color: lightGray } } },
      ],
    ];

    summarySlide.addTable(metricsTable, {
      x: 0.5,
      y: 2.1,
      w: 9,
      colW: [5, 4],
      border: { color: borderGray, pt: 0.5 },
      align: "left",
      fontFace: PRIMARY_FONT,
      fontSize: 15,
    });

    summarySlide.addText(
      [
        {
          text: `Evidence-backed reporting: ${data.summary.entriesWithEvidence} submissions with documentation (${data.summary.evidencePercentage.toFixed(
            1
          )}% coverage).`,
          options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, breakLine: true },
        },
        {
          text: `Consistent performance: average ${data.summary.averageCO2PerEntry.toFixed(2)} kg carbon reduction per logged activity.`,
          options: { fontFace: PRIMARY_FONT, fontSize: 15, color: textDark, breakLine: true },
        },
      ],
      {
        x: 0.5,
        y: 4.5,
        w: 9,
        h: 1.6,
        fill: { color: "EEF6F0" },
        line: { color: "D7E7DC", pt: 1 },
        margin: 0.25,
        lineSpacing: 20,
      }
    );
  };

  const addEmissionsOverviewSlide = () => {
    const slide = pptx.addSlide();
    slide.background = { color: white };
    addAccentBar(slide);
    slide.addText("GHG Protocol Scope 3 Emissions Analysis", {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 0.8,
      fontSize: 36,
      bold: true,
      fontFace: PRIMARY_FONT,
      color: themedGreen,
    });
    slide.addText("Emissions Overview", {
      x: 0.5,
      y: 1.4,
      w: 9,
      fontSize: 22,
      fontFace: PRIMARY_FONT,
      color: accentGreen,
    });

    const co2Data = data.dailyData.co2Reduction || [];
    const totalCO2Saved = data.summary.totalCO2Saved;
    const totalDays = co2Data.length;
    const periodStart = co2Data.length > 0 ? format(new Date(co2Data[0].date), "MMM dd") : "-";
    const periodEnd = co2Data.length > 0 ? format(new Date(co2Data[co2Data.length - 1].date), "MMM dd") : "-";
    const peakEntry = co2Data.reduce(
      (max, entry) => (entry.co2Saved > (max?.co2Saved ?? -Infinity) ? entry : max),
      undefined as { date: string; co2Saved: number } | undefined
    );
    const peakSummary = peakEntry
      ? `Peak daily reduction of ${peakEntry.co2Saved.toFixed(2)} kg recorded on ${format(new Date(peakEntry.date), "MMM dd, yyyy")}.`
      : "No daily reduction records were available for the selected period.";

    const overviewTable = [
      [
        { text: "Metric", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 16 } },
        { text: "Value", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 16 } },
      ],
      [
        { text: "Total Carbon Reductions", options: { fontFace: PRIMARY_FONT, color: textDark, fontSize: 15, fill: { color: white } } },
        { text: `${totalCO2Saved.toFixed(2)} kg`, options: { fontFace: PRIMARY_FONT, color: textDark, fontSize: 15, fill: { color: white } } },
      ],
      [
        { text: "Reporting Window", options: { fontFace: PRIMARY_FONT, color: textDark, fontSize: 15, fill: { color: lightGray } } },
        { text: `${totalDays} days (${periodStart} – ${periodEnd})`, options: { fontFace: PRIMARY_FONT, color: textDark, fontSize: 15, fill: { color: lightGray } } },
      ],
      [
        { text: "Average Daily Reduction", options: { fontFace: PRIMARY_FONT, color: textDark, fontSize: 15, fill: { color: white } } },
        { text: `${totalDays > 0 ? (totalCO2Saved / totalDays).toFixed(2) : "0.00"} kg`, options: { fontFace: PRIMARY_FONT, color: textDark, fontSize: 15, fill: { color: white } } },
      ],
    ];

    slide.addTable(overviewTable, {
      x: 0.5,
      y: 2,
      w: 9,
      colW: [4.5, 4.5],
      border: { color: borderGray, pt: 0.5 },
      align: "left",
      fontFace: PRIMARY_FONT,
      fontSize: 15,
    });

    slide.addText(peakSummary, {
      x: 0.5,
      y: 3.8,
      w: 9,
      h: 0.8,
      fontFace: PRIMARY_FONT,
      fontSize: 16,
      color: accentGreen,
      fill: { color: "F1F7F2" },
      line: { color: "D8EAD9", pt: 1 },
      margin: 0.2,
    });
  };

  const addCategoryBreakdownSlide = () => {
    if (!data.categoryBreakdown.length) return;

    const slide = pptx.addSlide();
    slide.background = { color: white };
    addAccentBar(slide);
    slide.addText("Carbon Reduction (kg) by Category", {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 0.8,
      fontSize: 32,
      bold: true,
      fontFace: PRIMARY_FONT,
      color: themedGreen,
    });

    const sortedCategories = [...data.categoryBreakdown].sort((a, b) => b.totalCO2e - a.totalCO2e);
    const topCategories = sortedCategories.slice(0, 8);
    const totalCO2 = sortedCategories.reduce((sum, cat) => sum + cat.totalCO2e, 0);
    const [topCategory] = sortedCategories;
    const topSummary =
      topCategory && totalCO2 > 0
        ? `${topCategory.categoryName} contributed ${((topCategory.totalCO2e / totalCO2) * 100).toFixed(
            1
          )}% (${topCategory.totalCO2e.toFixed(2)} kg across ${topCategory.count} entries).`
        : "No category records available for this period.";

    const tableData = [
      ["Category", "Entries", "Carbon Reduction (kg)"],
      ...topCategories.map((item) => [item.categoryName, item.count.toString(), item.totalCO2e.toFixed(2)]),
    ];

    const tableHeight = Math.min(4.5, 0.6 * tableData.length);
    const styledRows = tableData.map((row, idx) =>
      row.map((cell, colIdx) => ({
        text: cell,
        options:
          idx === 0
            ? {
                fill: { color: themedGreen },
                color: white,
                bold: true,
                fontFace: PRIMARY_FONT,
                fontSize: 15,
                align: colIdx === 0 ? "left" : "center",
              }
            : {
                fill: { color: idx % 2 === 0 ? white : lightGray },
                color: textDark,
                fontFace: PRIMARY_FONT,
                fontSize: 14,
                align: colIdx === 0 ? "left" : "center",
              },
      }))
    );

    slide.addTable(styledRows, {
      x: 0.5,
      y: 1.5,
      w: 9,
      h: tableHeight,
      colW: [4.5, 2, 2.5],
      border: { color: borderGray, pt: 0.5 },
      fontFace: PRIMARY_FONT,
      fontSize: 14,
      align: "left",
    });

    slide.addText(
      [
        `Total carbon reductions captured: ${totalCO2.toFixed(2)} kg.`,
        topSummary,
      ],
      {
        x: 0.6,
        y: 1.5 + tableHeight + 0.4,
        w: 8.8,
        fontSize: 16,
        fontFace: PRIMARY_FONT,
        color: textMuted,
        lineSpacing: 22,
      }
    );
  };

  const addDepartmentEngagementSlide = () => {
    if (!data.departmentEngagement.length) return;

    const slide = pptx.addSlide();
    slide.background = { color: white };
    addAccentBar(slide);
    slide.addText("Department Engagement Analysis", {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 0.8,
      fontSize: 32,
      bold: true,
      fontFace: PRIMARY_FONT,
      color: themedGreen,
    });
    slide.addText("Carbon Reduction (kg) by Department", {
      x: 0.5,
      y: 1.3,
      w: 9,
      fontSize: 20,
      fontFace: PRIMARY_FONT,
      color: accentGreen,
    });

    const sortedDepts = [...data.departmentEngagement].sort((a, b) => b.co2Saved - a.co2Saved);
    const topDepts = sortedDepts.slice(0, 8);
    const totalDeptCO2 = sortedDepts.reduce((sum, dept) => sum + dept.co2Saved, 0);
    const [topDepartment] = sortedDepts;
    const topDeptSummary =
      topDepartment && totalDeptCO2 > 0
        ? `${topDepartment.department} delivered ${((topDepartment.co2Saved / totalDeptCO2) * 100).toFixed(
            1
          )}% (${topDepartment.co2Saved.toFixed(2)} kg across ${topDepartment.entryCount} activities).`
        : "No departmental reductions were logged for this period.";

    const tableData = [
      ["Department", "Entries", "Carbon Reduction (kg)", "Avg/Entry (kg)"],
      ...topDepts.map((dept) => [
        dept.department.charAt(0).toUpperCase() + dept.department.slice(1),
        dept.entryCount.toString(),
        dept.co2Saved.toFixed(2),
        (dept.entryCount > 0 ? dept.co2Saved / dept.entryCount : 0).toFixed(2),
      ]),
    ];

    const tableHeight = Math.min(4.5, 0.6 * tableData.length);
    const styledRows = tableData.map((row, idx) =>
      row.map((cell, colIdx) => ({
        text: cell,
        options:
          idx === 0
            ? {
                fill: { color: themedGreen },
                color: white,
                bold: true,
                fontFace: PRIMARY_FONT,
                fontSize: 15,
                align: colIdx === 0 ? "left" : "center",
              }
            : {
                fill: { color: idx % 2 === 0 ? white : lightGray },
                color: textDark,
                fontFace: PRIMARY_FONT,
                fontSize: 14,
                align: colIdx === 0 ? "left" : "center",
              },
      }))
    );

    slide.addTable(styledRows, {
      x: 0.5,
      y: 1.9,
      w: 9,
      h: tableHeight,
      colW: [3.5, 1.5, 2, 2],
      border: { color: borderGray, pt: 0.5 },
      fontFace: PRIMARY_FONT,
      fontSize: 14,
      align: "left",
    });

    slide.addText(
      [
        `Department-level reductions totaled ${totalDeptCO2.toFixed(2)} kg.`,
        topDeptSummary,
      ],
      {
        x: 0.6,
        y: 1.9 + tableHeight + 0.4,
        w: 8.8,
        fontSize: 16,
        fontFace: PRIMARY_FONT,
        color: textMuted,
        lineSpacing: 22,
      }
    );
  };

  const addSdgAlignmentSlide = () => {
    const slide = pptx.addSlide();
    slide.background = { color: white };
    addAccentBar(slide);
    slide.addText("UN SDG Alignment", {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 0.8,
      fontSize: 32,
      bold: true,
      fontFace: PRIMARY_FONT,
      color: themedGreen,
    });
    slide.addText("Activities aligned with UN Sustainable Development Goals", {
      x: 0.5,
      y: 1.3,
      w: 9,
      fontSize: 18,
      fontFace: PRIMARY_FONT,
      color: textMuted,
    });

    const sdgs = data.sdgSummary ?? [];
    if (sdgs.length === 0) {
      slide.addText("No SDG-linked activities were recorded during this reporting period.", {
        x: 0.7,
        y: 2,
        w: 8.6,
        fontSize: 16,
        fontFace: PRIMARY_FONT,
        color: textMuted,
      });
      return;
    }

    const sortedSDGs = [...sdgs].sort((a, b) => b.relatedActivityCount - a.relatedActivityCount);
    const tableRows = [
      [
        { text: "SDG", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 15, align: "center" } },
        { text: "Goal Name", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 15, align: "left" } },
        { text: "Data Entries", options: { fill: { color: themedGreen }, color: white, bold: true, fontFace: PRIMARY_FONT, fontSize: 15, align: "center" } },
      ],
      ...sortedSDGs.map((sdg, idx) => [
        { text: `SDG ${sdg.id}`, options: { fill: { color: idx % 2 === 0 ? white : lightGray }, color: textDark, fontFace: PRIMARY_FONT, fontSize: 14, align: "center" } },
        { text: sdg.name, options: { fill: { color: idx % 2 === 0 ? white : lightGray }, color: textDark, fontFace: PRIMARY_FONT, fontSize: 14, align: "left" } },
        { text: sdg.relatedActivityCount.toString(), options: { fill: { color: idx % 2 === 0 ? white : lightGray }, color: textDark, fontFace: PRIMARY_FONT, fontSize: 14, align: "center" } },
      ]),
    ];

    const tableHeight = Math.min(4.5, 0.6 * tableRows.length);
    slide.addTable(tableRows, {
      x: 0.5,
      y: 1.9,
      w: 9,
      h: tableHeight,
      colW: [1.5, 5.5, 2],
      border: { color: borderGray, pt: 0.5 },
      fontFace: PRIMARY_FONT,
      fontSize: 14,
      align: "left",
    });

    const topSdg = sortedSDGs[0];
    slide.addText(
      `Top contributing goal: SDG ${topSdg.id} (${topSdg.name}) with ${topSdg.relatedActivityCount} aligned activities.`,
      {
        x: 0.6,
        y: 1.9 + tableHeight + 0.4,
        w: 8.8,
        fontSize: 16,
        fontFace: PRIMARY_FONT,
        color: accentGreen,
      }
    );
  };

  addCoverSlide();

  const reportType = (data.reportMetadata.reportType || "comprehensive").toLowerCase();

  const isFullReport = reportType === "carbon" || reportType === "comprehensive";
  const isGHGReport = reportType === "ghg";
  const isSdgReport = reportType === "sdg";

  if (isFullReport) {
    addExecutiveSummarySlide();
    addEmissionsOverviewSlide();
    addCategoryBreakdownSlide();
    addDepartmentEngagementSlide();
    addSdgAlignmentSlide();
  } else if (isGHGReport) {
    addEmissionsOverviewSlide();
    addCategoryBreakdownSlide();
    addDepartmentEngagementSlide();
  } else if (isSdgReport) {
    addSdgAlignmentSlide();
  } else {
    // Default fallback includes all sections
    addExecutiveSummarySlide();
    addEmissionsOverviewSlide();
    addCategoryBreakdownSlide();
    addDepartmentEngagementSlide();
    addSdgAlignmentSlide();
  }

  // Generate buffer
  try {
    const buffer = await pptx.write({ outputType: "nodebuffer" });
    // Ensure we return a proper Buffer
    if (Buffer.isBuffer(buffer)) {
      return buffer;
    } else if (buffer instanceof ArrayBuffer) {
      return Buffer.from(buffer);
    } else if (buffer instanceof Uint8Array) {
      return Buffer.from(buffer);
    } else {
      // Convert to Buffer if it's already a buffer-like object
      return Buffer.from(buffer as any);
    }
  } catch (error) {
    console.error("Error generating PPT buffer:", error);
    throw new Error(`Failed to generate PPT: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}

