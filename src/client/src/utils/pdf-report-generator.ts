import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";

interface SummarySection {
  user: {
    id: number;
    username: string;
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
}

interface AnalyticsSection {
  dailyData: {
    co2Reduction: Array<{ date: string; co2Saved: number }>;
    activeUsers: Array<{ date: string; count: number }>;
  };
  categoryBreakdown: Array<{
    categoryId: number;
    categoryName: string;
    count: number;
    totalCO2e: number;
  }>;
  rawEntries: Array<{
    id: number;
    categoryId: number;
    categoryName: string;
    department: string;
    co2eKg: number;
    relatedSdgs: number[];
    submittedAt: string;
  }>;
}

interface DepartmentSection {
  departmentEngagement: Array<{
    department: string;
    co2Saved: number;
    userCount: number;
    entryCount: number;
  }>;
  departmentBreakdown: Array<{
    department: string;
    count: number;
    totalCO2e: number;
  }>;
  entries: Array<{
    id: number;
    categoryId?: number;
    categoryName: string;
    department: string | null;
    calculatedCo2e: number;
    submittedAt: Date | string;
    evidenceId: number | null;
  }>;
}

interface SdgSection {
  sdgSummary: Array<{
    id: number;
    name: string;
    relatedActivityCount: number;
  }>;
}

const GREEN: [number, number, number] = [34, 139, 34];
const BLUE: [number, number, number] = [74, 144, 226];

function wrapLabel(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  const pushLine = (line: string) => {
    if (line) {
      lines.push(line);
    }
  };

  words.forEach((word) => {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      currentLine = candidate;
    } else {
      if (currentLine) {
        pushLine(currentLine);
      }
      if (ctx.measureText(word).width <= maxWidth) {
        currentLine = word;
      } else {
        let segment = "";
        for (const char of word) {
          const testSegment = segment ? `${segment}${char}` : char;
          if (ctx.measureText(testSegment).width <= maxWidth) {
            segment = testSegment;
          } else {
            pushLine(segment);
            segment = char;
          }
        }
        currentLine = segment;
      }
    }
  });

  pushLine(currentLine);
  return lines;
}

// Utility Functions
function getInstitutionTypeName(type: string | null): string {
  const map: Record<string, string> = {
    GOVERNMENT: "Government",
    UNIVERSITY: "Educational Institution",
    EDUCATION: "Educational Institution",
    COMPANY: "Business",
    BUSINESS: "Business",
    NGO: "Non-Governmental Organization",
  };
  return map[type || ""] || "Organization";
}

function getReportTitle(reportType: string, institutionType: string | null): string {
  const inst = getInstitutionTypeName(institutionType);
  const titles: Record<string, string> = {
    carbon: `${inst} Carbon Footprint Report`,
    ghg: `${inst} GHG Protocol Compliance Report`,
    sdg: `${inst} SDG Alignment Report`,
    comprehensive: `${inst} Comprehensive ESG Report`,
  };
  return titles[reportType] || `${inst} Comprehensive ESG Report`;
}

function createCanvas(width: number, height: number): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function createBarChart(labels: string[], values: number[], width = 500, height = 300): string {
  const canvas = createCanvas(width, height);
  if (!canvas) return "";
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const padding = 60;
  const chartHeight = height - padding * 2;
  const chartWidth = width - padding * 2;
  const maxValue = Math.max(...values, 1);
  const niceMax = Math.ceil(maxValue / 5) * 5;
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#f8fbf6");
  gradient.addColorStop(1, "#ffffff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(padding, padding);

  ctx.strokeStyle = "#d9e6d4";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  for (let i = 0; i <= 5; i++) {
    const y = (chartHeight * i) / 5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(chartWidth, y);
    ctx.stroke();
    const valueLabel = ((1 - i / 5) * niceMax).toFixed(0);
    ctx.fillStyle = "#5b6a5b";
    ctx.font = "11px 'Helvetica Neue', Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(valueLabel, -10, y);
  }
  ctx.setLineDash([]);

  const barSpacing = chartWidth / Math.max(labels.length, 1);
  const barWidth = Math.min(40, barSpacing * 0.55);

  values.forEach((value, index) => {
    const barHeight = (value / niceMax) * chartHeight;
    const x = index * barSpacing + (barSpacing - barWidth) / 2;
    const y = chartHeight - barHeight;
    const barGradient = ctx.createLinearGradient(0, y, 0, chartHeight);
    barGradient.addColorStop(0, "#2e9c5d");
    barGradient.addColorStop(1, "#20733e");
    ctx.fillStyle = barGradient;
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#1f3b24";
    ctx.font = "12px 'Helvetica Neue', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(value.toFixed(0), x + barWidth / 2, y - 6);

    const label = labels[index] || "";
    ctx.font = "11px 'Helvetica Neue', Arial, sans-serif";
    const labelLines = wrapLabel(ctx, label, Math.max(barWidth, barSpacing - 6));
    ctx.fillStyle = "#3d4b3d";
    ctx.textBaseline = "top";
    labelLines.forEach((line, lineIndex) => {
      ctx.fillText(line, x + barWidth / 2, chartHeight + 10 + lineIndex * 13);
    });
  });

  ctx.strokeStyle = "#9cb89c";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, chartHeight);
  ctx.lineTo(chartWidth, chartHeight);
  ctx.stroke();

  ctx.restore();

  return canvas.toDataURL("image/png");
}

function createLineChart(labels: string[], values: number[], width = 500, height = 300): string {
  const canvas = createCanvas(width, height);
  if (!canvas) return "";
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const padding = 60;
  const chartHeight = height - padding * 2;
  const chartWidth = width - padding * 2;
  const maxValue = Math.max(...values, 1);
  const niceMax = Math.ceil(maxValue / 5) * 5;
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#f6fbf8");
  gradient.addColorStop(1, "#ffffff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(padding, padding);

  ctx.strokeStyle = "#d9e6d4";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  for (let i = 0; i <= 5; i++) {
    const y = (chartHeight * i) / 5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(chartWidth, y);
    ctx.stroke();
    const valueLabel = ((1 - i / 5) * niceMax).toFixed(0);
    ctx.fillStyle = "#5b6a5b";
    ctx.font = "11px 'Helvetica Neue', Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(valueLabel, -10, y);
  }
  ctx.setLineDash([]);

  const spacing = chartWidth / Math.max(labels.length - 1, 1);
  const points = values.map((value, index) => {
    const x = index * spacing;
    const y = chartHeight - (value / niceMax) * chartHeight;
    return { x, y, value };
  });

  if (points.length) {
    const fillGradient = ctx.createLinearGradient(0, 0, 0, chartHeight);
    fillGradient.addColorStop(0, "rgba(46, 156, 93, 0.35)");
    fillGradient.addColorStop(1, "rgba(46, 156, 93, 0.05)");
    ctx.beginPath();
    ctx.moveTo(points[0].x, chartHeight);
    points.forEach(({ x, y }) => ctx.lineTo(x, y));
    ctx.lineTo(points[points.length - 1].x, chartHeight);
    ctx.closePath();
    ctx.fillStyle = fillGradient;
    ctx.fill();

    ctx.strokeStyle = "#2e9c5d";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    points.forEach(({ x, y }, index) => {
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    points.forEach(({ x, y, value }) => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1f7541";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#1f3b24";
      ctx.font = "11px 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(value.toFixed(0), x, y - 10);
    });
  }

  ctx.fillStyle = "#3d4b3d";
  ctx.font = "11px 'Helvetica Neue', Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  labels.forEach((label, index) => {
    const x = index * spacing;
    ctx.fillText(label, x, chartHeight + 10);
  });

  ctx.strokeStyle = "#9cb89c";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, chartHeight);
  ctx.lineTo(chartWidth, chartHeight);
  ctx.stroke();

  ctx.restore();

  return canvas.toDataURL("image/png");
}

export function generateESGReportPDF(
  summarySection: SummarySection,
  analyticsSection: AnalyticsSection,
  departmentSection: DepartmentSection,
  sdgSection: SdgSection
): void {
  const doc = new jsPDF("p", "pt", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPos = 60;

  const checkPageBreak = (space = 60) => {
    if (yPos + space > pageHeight - 80) {
      doc.addPage();
      yPos = 60;
    }
  };

  // Cover Page
  doc.setFontSize(26);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...GREEN);
  const title = getReportTitle(summarySection.reportMetadata.reportType, summarySection.user.institutionType);
  const titleLines = doc.splitTextToSize(title, pageWidth - 100);
  doc.text(titleLines, pageWidth / 2, 180, { align: "center" });

  doc.setFontSize(18);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(51, 51, 51);
  doc.text(summarySection.user.username, pageWidth / 2, 240, { align: "center" });

  doc.setFontSize(11);
  doc.setTextColor(128, 128, 128);
  const period = `${format(new Date(summarySection.reportMetadata.period.start), "MMM dd, yyyy")} - ${format(
    new Date(summarySection.reportMetadata.period.end),
    "MMM dd, yyyy"
  )}`;
  doc.text(`Report Period: ${period}`, pageWidth / 2, 280, { align: "center" });
  doc.text(
    `Generated: ${format(new Date(summarySection.reportMetadata.generatedAt), "MMM dd, yyyy HH:mm")}`,
    pageWidth / 2,
    300,
    { align: "center" }
  );

  const renderExecutiveSummary = () => {
    doc.addPage();
    yPos = 60;
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...GREEN);
    doc.text("Executive Summary", 60, yPos);
    yPos += 30;

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    const intro = `This report presents the environmental sustainability performance of ${summarySection.user.organizationName} for the selected reporting period.`;
    const introLines = doc.splitTextToSize(intro, pageWidth - 120);
    doc.text(introLines, 60, yPos);
    yPos += introLines.length * 15 + 20;

    autoTable(doc, {
      startY: yPos,
      head: [["Key Performance Indicators", "Value"]],
      body: [
        ["Total Carbon Reduction (kg)", summarySection.summary.totalCO2Saved.toFixed(2)],
        ["Total Entries Submitted", summarySection.summary.totalEntries.toString()],
        ["Entries with Evidence Submitted", summarySection.summary.entriesWithEvidence.toString()],
        ["Evidence Coverage (%)", summarySection.summary.evidencePercentage.toFixed(1) + "%"],
        ["Average Carbon Reduction per Entry (kg)", summarySection.summary.averageCO2PerEntry.toFixed(2)],
      ],
      theme: "striped",
      headStyles: { fillColor: GREEN, fontSize: 11, fontStyle: "bold" },
      bodyStyles: { fontSize: 10 },
      margin: { left: 60, right: 60 },
    });
    yPos = (doc as any).lastAutoTable.finalY + 30;
    yPos += 10;
    const summaryParagraphs = [
      `A total of ${summarySection.summary.totalCO2Saved.toFixed(2)} kg of carbon emissions were avoided across ${summarySection.summary.totalEntries} submitted activities. Evidence documentation accompanied ${summarySection.summary.entriesWithEvidence} submissions, resulting in ${summarySection.summary.evidencePercentage.toFixed(
        1
      )} % coverage — establishing a credible audit trail and demonstrating commitment to transparency and verification.`,
      `On average, each activity achieved a reduction of ${summarySection.summary.averageCO2PerEntry.toFixed(
        2
      )} kg of carbon emissions per entry, reflecting a consistent level of impact.`,
    ];
    summaryParagraphs.forEach((paragraph) => {
      const lines = doc.splitTextToSize(paragraph, pageWidth - 120);
      doc.text(lines, 60, yPos);
      yPos += lines.length * 15 + 15;
    });
  };

  const renderEmissionsAndCategories = () => {
    doc.addPage();
    yPos = 60;
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...GREEN);
    doc.text("GHG Protocol Scope 3 Emissions Analysis", 60, yPos);
    yPos += 30;

    doc.setFontSize(14);
    doc.setTextColor(51, 51, 51);
    doc.text("Carbon Reduction(kg) Trends Over Time", 60, yPos);
    yPos += 20;

    const co2Data = analyticsSection.dailyData.co2Reduction;
    if (co2Data.length > 0) {
      const dates = co2Data.map((d) => format(new Date(d.date), "MM/dd"));
      const values = co2Data.map((d) => d.co2Saved);
      const lineChart = createLineChart(dates, values, 480, 250);
      if (lineChart) {
        doc.addImage(lineChart, "PNG", 70, yPos, 480, 250);
        yPos += 270;
      }
    }

    checkPageBreak(300);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Carbon Reduction(kg) by Category", 60, yPos);
    yPos += 20;

    const categories = analyticsSection.categoryBreakdown.filter((c) => c.totalCO2e > 0);
    if (categories.length > 0) {
      const sortedTopCategories = [...categories].sort((a, b) => b.totalCO2e - a.totalCO2e);
      const chartCategories = sortedTopCategories.slice(0, 8);
      const catLabels = chartCategories.map((c) => c.categoryName.substring(0, 20));
      const catValues = chartCategories.map((c) => c.totalCO2e);
      const barChart = createBarChart(catLabels, catValues, 480, 250);
      if (barChart) {
        doc.addImage(barChart, "PNG", 70, yPos, 480, 250);
        yPos += 270;
      }

      checkPageBreak(150);
      yPos += 10;
      doc.setFontSize(14);
      doc.setTextColor(51, 51, 51);
      doc.text("Organisation Scope 3 Emissions Data Entries", 60, yPos);
      yPos += 30;
      const totalCO2 = categories.reduce((sum, c) => sum + c.totalCO2e, 0);
      autoTable(doc, {
        startY: yPos,
        head: [["Category", "Entries", "Carbon Reduction (kg)", "% Total"]],
        body: sortedTopCategories.slice(0, 8).map((c) => [
          c.categoryName,
          c.count.toString(),
          c.totalCO2e.toFixed(2),
          `${((c.totalCO2e / totalCO2) * 100).toFixed(1)}%`,
        ]),
        theme: "striped",
        headStyles: { fillColor: GREEN, fontSize: 10 },
        bodyStyles: { fontSize: 9 },
        margin: { left: 60, right: 60 },
      });
      yPos = (doc as any).lastAutoTable.finalY + 30;

      yPos += 10;
      const [topCategory] = sortedTopCategories;
      if (topCategory) {
        const topShare = ((topCategory.totalCO2e / totalCO2) * 100).toFixed(1);
        const categorySummary = `Carbon reductions during the reporting period totaled ${totalCO2.toFixed(
          2
        )} kg of carbon emissions. ${topCategory.categoryName} accounted for ${topShare}% of overall reductions, contributing ${topCategory.totalCO2e.toFixed(
          2
        )} kg across ${topCategory.count} logged activities.`;
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(0, 0, 0);
        const summaryOptions: any = { align: "justify", maxWidth: pageWidth - 120 };
        doc.text(categorySummary, 60, yPos, summaryOptions);
        const summaryHeight = doc.getTextDimensions(categorySummary, summaryOptions).h;
        yPos += summaryHeight + 15;
      }
    }
  };

  const renderDepartmentAnalysis = () => {
    doc.addPage();
    yPos = 60;
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...GREEN);
    doc.text("Department Engagement Analysis", 60, yPos);
    yPos += 30;

    doc.setFontSize(14);
    doc.setTextColor(51, 51, 51);
    doc.text("Carbon Reduction (kg) by Department", 60, yPos);
    yPos += 30;

    const departments = departmentSection.departmentEngagement;
    if (departments.length > 0) {
      const sortedDepts = [...departments].sort((a, b) => b.co2Saved - a.co2Saved);
      const deptLabels = sortedDepts.map((d) => d.department);
      const deptValues = sortedDepts.map((d) => d.co2Saved);
      const deptChart = createBarChart(deptLabels, deptValues, 480, 250);
      if (deptChart) {
        doc.addImage(deptChart, "PNG", 70, yPos, 480, 250);
        yPos += 270;
      }

      checkPageBreak(150);
      autoTable(doc, {
        startY: yPos,
        head: [["Department", "Entries", "Carbon Reduction (kg)", "Avg/Entry"]],
        body: sortedDepts.map((d) => [
          d.department.charAt(0).toUpperCase() + d.department.slice(1),
          d.entryCount.toString(),
          d.co2Saved.toFixed(2),
          (d.co2Saved / d.entryCount).toFixed(2),
        ]),
        theme: "striped",
        headStyles: { fillColor: GREEN, fontSize: 9 },
        bodyStyles: { fontSize: 9 },
        margin: { left: 60, right: 60 },
      });
      yPos = (doc as any).lastAutoTable.finalY + 30;

      yPos += 10;
      const totalDepartmentCO2 = sortedDepts.reduce((sum, dept) => sum + dept.co2Saved, 0);
      const [topDepartment] = sortedDepts;
      if (topDepartment && totalDepartmentCO2 > 0) {
        const topDepartmentName = topDepartment.department.charAt(0).toUpperCase() + topDepartment.department.slice(1);
        const topDepartmentShare = ((topDepartment.co2Saved / totalDepartmentCO2) * 100).toFixed(1);
        const departmentSummary = `Department-level carbon reductions totaled ${totalDepartmentCO2.toFixed(
          2
        )} kg of carbon emissions. ${topDepartmentName} contributed ${topDepartmentShare}% of the total, delivering ${topDepartment.co2Saved.toFixed(
          2
        )} kg across ${topDepartment.entryCount} logged activities.`;
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(0, 0, 0);
        const summaryOptions: any = { align: "justify", maxWidth: pageWidth - 120 };
        doc.text(departmentSummary, 60, yPos, summaryOptions);
        const summaryHeight = doc.getTextDimensions(departmentSummary, summaryOptions).h;
        yPos += summaryHeight + 15;
      }
    }
  };

  const renderSdgAlignment = () => {
    doc.addPage();
    yPos = 60;
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...GREEN);
    doc.text("UN SDG Alignment", 60, yPos);
    yPos += 30;

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    const sdgIntro = "Activities aligned with UN Sustainable Development Goals:";
    doc.text(sdgIntro, 60, yPos);
    yPos += 25;

    const sdgs = sdgSection.sdgSummary;
    if (sdgs.length > 0) {
      const sortedSDGs = [...sdgs].sort((a, b) => b.relatedActivityCount - a.relatedActivityCount);
      autoTable(doc, {
        startY: yPos,
        head: [["SDG", "Goal Name", "Data Entries"]],
        body: sortedSDGs.map((s) => [`SDG ${s.id}`, s.name, s.relatedActivityCount.toString()]),
        theme: "striped",
        headStyles: { fillColor: GREEN, fontSize: 10 },
        bodyStyles: { fontSize: 9 },
        margin: { left: 60, right: 60 },
      });
      yPos = (doc as any).lastAutoTable.finalY + 30;
    }
  };

  const reportType = (summarySection.reportMetadata.reportType || "comprehensive").toLowerCase();

  if (reportType === "carbon" || reportType === "comprehensive") {
    renderExecutiveSummary();
    renderEmissionsAndCategories();
    renderDepartmentAnalysis();
    renderSdgAlignment();
  } else if (reportType === "ghg") {
    renderEmissionsAndCategories();
    renderDepartmentAnalysis();
  } else if (reportType === "sdg") {
    renderSdgAlignment();
  } else {
    renderExecutiveSummary();
    renderEmissionsAndCategories();
    renderDepartmentAnalysis();
    renderSdgAlignment();
  }

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, pageHeight - 30, { align: "center" });
    doc.text("EkoEarn Platform", pageWidth - 60, pageHeight - 30, { align: "right" });
  }

  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);
  const pdfWindow = window.open(url, "_blank");

  if (!pdfWindow) {
    URL.revokeObjectURL(url);
    throw new Error("Failed to open PDF report. Please allow pop-ups and try again.");
  }

  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
