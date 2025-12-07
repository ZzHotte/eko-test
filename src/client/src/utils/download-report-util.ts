/**
 * Utility functions for downloading files from API responses
 */

/**
 * Download a file from a blob response
 */
export function downloadFile(blob: Blob, filename: string): void {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  
  document.body.appendChild(link);
  link.click();
  
  // Clean up after a short delay
  setTimeout(() => {
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);
  }, 100);
}

/**
 * Extract filename from Content-Disposition header
 */
export function extractFilenameFromHeader(contentDisposition: string | null, defaultFilename: string): string {
  if (!contentDisposition) {
    return defaultFilename;
  }

  // Try to extract filename from header
  // Supports both formats: filename="..." and filename*=UTF-8''...
  const filenameMatch = contentDisposition.match(/filename\*?=['"]?([^'";]+)/);
  if (filenameMatch) {
    const extracted = filenameMatch[1];
    // Handle UTF-8 encoded filename
    if (extracted.includes("UTF-8''")) {
      return decodeURIComponent(extracted.replace(/UTF-8''/, ""));
    }
    return extracted;
  }

  return defaultFilename;
}

const ILLEGAL_FILENAME_CHARS = /[<>:"/\\|?*\x00-\x1F]/g;

/**
 * Sanitize a filename segment while preserving human-readable characters (including Unicode).
 */
export function sanitizeFilenameSegment(segment: string, fallback = "Report"): string {
  const cleaned = segment.replace(ILLEGAL_FILENAME_CHARS, "").trim();
  return cleaned.length > 0 ? cleaned : fallback;
}

/**
 * Download file from API endpoint
 */
export async function downloadFromAPI(
  url: string,
  defaultFilename: string,
  onError?: (error: Error) => void
): Promise<void> {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error(`Failed to download file: ${errorText}`);
      if (onError) {
        onError(error);
      }
      throw error;
    }

    const blob = await response.blob();
    const contentDisposition = response.headers.get("content-disposition");
    const filename = extractFilenameFromHeader(contentDisposition, defaultFilename);
    
    downloadFile(blob, filename);
  } catch (error) {
    console.error("Error downloading file:", error);
    if (onError) {
      onError(error instanceof Error ? error : new Error("Unknown error"));
    }
    throw error;
  }
}


