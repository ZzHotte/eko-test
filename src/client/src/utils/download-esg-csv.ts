import { downloadFromAPI, sanitizeFilenameSegment } from "@/utils/download-report-util";

export async function downloadEsgCsv(params: URLSearchParams, organizationName?: string) {
  const csvUrl = `/api/reports/esg/csv?${params.toString()}`;
  const baseName = sanitizeFilenameSegment(organizationName ?? "Report");
  const defaultCsvFilename = `${baseName}_${new Date().toISOString().split("T")[0]}.csv`;

  await downloadFromAPI(csvUrl, defaultCsvFilename);
}

