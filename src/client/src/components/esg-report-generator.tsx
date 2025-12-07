import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { type User } from "@shared/schema";
import { generateESGReportPDF } from "@/utils/pdf-report-generator";
import { downloadEsgCsv } from "@/utils/download-esg-csv";

interface ESGReportGeneratorProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ESGReportGenerator({
  user,
  open,
  onOpenChange,
}: ESGReportGeneratorProps) {
  const { toast } = useToast();
  const [reportType, setReportType] = useState("carbon");
  const [reportTimeframe, setReportTimeframe] = useState("monthly");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<"pdf" | "excel" | "presentation">("pdf");

  // Helper function to download a file from blob
  const downloadFile = (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();

    // Clean up
    setTimeout(() => {
      window.URL.revokeObjectURL(url);
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 200);
  };

  // Helper function to extract filename from Content-Disposition header
  const extractFilenameFromHeader = (
    contentDisposition: string | null,
    defaultFilename: string
  ): string => {
    if (!contentDisposition) {
      return defaultFilename;
    }

    const filenameMatch = contentDisposition.match(/filename\*?=['"]?([^'";]+)/);
    if (filenameMatch) {
      const extracted = filenameMatch[1];
      if (extracted.includes("UTF-8''")) {
        return decodeURIComponent(extracted.replace(/UTF-8''/, ""));
      }
      return extracted;
    }

    return defaultFilename;
  };

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);

    try {
      // Validate that a format is selected
      if (!selectedFormat) {
        toast({
          title: "No Format Selected",
          description: "Please select a report format.",
          variant: "destructive",
        });
        setIsGeneratingReport(false);
        return;
      }

      const params = new URLSearchParams({
        userId: user.id.toString(),
        reportType: reportType,
        timeframe: reportTimeframe,
      });

      const formatsGenerated: string[] = [];
      const errors: string[] = [];

      // Generate PDF if selected
      if (selectedFormat === "pdf") {
        try {
          // First, fetch the data as JSON for client-side PDF generation
          const response = await fetch(`/api/reports/esg/pdf?${params}`);
          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to fetch PDF report data: ${errorText}`);
          }
          const reportData = await response.json();
          generateESGReportPDF(reportData.section1, reportData.section2, reportData.section3, reportData.section4);
          formatsGenerated.push("PDF");
          await new Promise((resolve) => setTimeout(resolve, 100));
        } catch (error) {
          console.error("Error generating PDF:", error);
          errors.push(`PDF: ${error instanceof Error ? error.message : "Unknown error"}`);
        }
      }

      // Generate CSV if selected - download file
      if (selectedFormat === "excel") {
        try {
          await downloadEsgCsv(params, user.organizationName || undefined);
          formatsGenerated.push("CSV");
          await new Promise((resolve) => setTimeout(resolve, 300));
        } catch (error) {
          console.error("Error downloading CSV:", error);
          errors.push(`CSV: ${error instanceof Error ? error.message : "Unknown error"}`);
        }
      }

      // Generate Presentation if selected - download file
      if (selectedFormat === "presentation") {
        try {
          const pptUrl = `/api/reports/esg/presentation?${params}`;
          const defaultPptFilename = `ESG_Report_${user.organizationName?.replace(/\s+/g, "_") || "Report"}_${new Date().toISOString().split("T")[0]}.pptx`;

          const response = await fetch(pptUrl);
          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to generate presentation report: ${errorText}`);
          }

          const blob = await response.blob();
          const contentDisposition = response.headers.get("content-disposition");
          const filename = extractFilenameFromHeader(
            contentDisposition,
            defaultPptFilename
          );

          downloadFile(blob, filename);
          formatsGenerated.push("Presentation");
          await new Promise((resolve) => setTimeout(resolve, 300));
        } catch (error) {
          console.error("Error downloading PPT:", error);
          errors.push(`Presentation: ${error instanceof Error ? error.message : "Unknown error"}`);
        }
      }

      // Show success message if any formats were generated
      if (formatsGenerated.length > 0) {
        toast({
          title: "Report Generated! 📊",
          description: `Your ${reportType} report in ${formatsGenerated.join(", ")} format(s) has been generated successfully.`,
          className: "bg-green-50 border-green-200",
        });
        onOpenChange(false);
      }

      // Show error message if there were errors
      if (errors.length > 0) {
        const hasSuccess = formatsGenerated.length > 0;
        toast({
          title: hasSuccess ? "Partial Success" : "Report Generation Failed",
          description: hasSuccess
            ? `Some formats generated successfully, but errors occurred: ${errors.join("; ")}`
            : `Failed to generate report: ${errors.join("; ")}`,
          variant: hasSuccess ? "default" : "destructive",
        });
      }

      // If no formats were generated and no errors, something unexpected happened
      if (formatsGenerated.length === 0 && errors.length === 0) {
        toast({
          title: "Report Generation Failed",
          description: "No reports were generated. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error generating report:", error);
      toast({
        title: "Report Generation Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to generate report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Generate ESG Report</DialogTitle>
          <DialogDescription>
            Create standardized ESG or carbon credit reports based on campus
            sustainability data.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Report Type</Label>
            <RadioGroup
              defaultValue="carbon"
              value={reportType}
              onValueChange={setReportType}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="carbon" id="carbon" />
                <Label htmlFor="carbon">Carbon Footprint Report</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="ghg" id="ghg" />
                <Label htmlFor="ghg">GHG Protocol Compliance Report</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sdg" id="sdg" />
                <Label htmlFor="sdg">SDG Alignment Report</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="comprehensive" id="comprehensive" />
                <Label htmlFor="comprehensive">Comprehensive ESG Report</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Time Period</Label>
            <Select value={reportTimeframe} onValueChange={setReportTimeframe}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly (Last 30 days)</SelectItem>
                <SelectItem value="quarterly">
                  Quarterly (Last 3 months)
                </SelectItem>
                <SelectItem value="annual">Annual (Last 12 months)</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Report Format</Label>
            <RadioGroup
              value={selectedFormat}
              onValueChange={(value) =>
                setSelectedFormat(value as "pdf" | "excel" | "presentation")
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pdf" id="pdf-format" />
                <Label htmlFor="pdf-format">PDF Document</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="excel" id="excel-format" />
                <Label htmlFor="excel-format">Excel Spreadsheet</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="presentation" id="presentation-format" />
                <Label htmlFor="presentation-format">Presentation Slides</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleGenerateReport} disabled={isGeneratingReport}>
            {isGeneratingReport ? "Generating..." : "Generate Report"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

