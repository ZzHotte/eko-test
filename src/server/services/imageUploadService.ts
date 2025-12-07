// @ts-ignore
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";

type MulterFile = any; // Using any to avoid TypeScript issues with multer types

// Configure multer to store files in memory for Cloudinary upload
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req: any, file: any, cb: any) => {
    // Only allow image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Upload single file to Cloudinary
function uploadBufferToCloudinary(
  file: MulterFile,
  opts?: { folder?: string; public_id?: string }
): Promise<{ url: string; public_id: string }> {
  return new Promise((resolve, reject) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder: opts?.folder ?? "ekoearn/evidence",
        public_id: opts?.public_id,
        resource_type: "image",
        overwrite: false,
        // Optional: Add image transformations
        // transformation: [{ width: 1600, crop: "limit" }],
      },
      (err, result) => {
        if (err || !result) return reject(err);
        resolve({ url: result.secure_url!, public_id: result.public_id! });
      }
    );
    upload.end(file.buffer);
  });
}

// Upload multiple images to Cloudinary
export async function uploadImagesToCloudinary(
  files: MulterFile[]
): Promise<{ urls: string[]; ids: string[] }> {
  const uploads = await Promise.all(
    files.map((f) => uploadBufferToCloudinary(f))
  );
  return {
    urls: uploads.map((u) => u.url),
    ids: uploads.map((u) => u.public_id),
  };
}

// Legacy function for backward compatibility - now uses Cloudinary
export async function uploadImages(files: any[]): Promise<string[]> {
  const result = await uploadImagesToCloudinary(files);
  return result.urls;
}

// Extract public_id from Cloudinary URL
export function extractPublicIdFromUrl(url: string): string | null {
  try {
    // Cloudinary URL format: https://res.cloudinary.com/{cloud_name}/image/upload/{public_id}.{format}
    const match = url.match(/\/upload\/([^\/]+)\./);
    return match ? match[1] : null;
  } catch (error) {
    console.error('Error extracting public_id from URL:', error);
    return null;
  }
}

// Delete images from Cloudinary using URLs
export async function deleteCloudinaryImagesByUrls(imageUrls: string[]): Promise<void> {
  if (!imageUrls?.length) return;
  
  const publicIds = imageUrls
    .map(url => extractPublicIdFromUrl(url))
    .filter(id => id !== null) as string[];
    
  if (publicIds.length === 0) return;
  
  try {
    await cloudinary.api.delete_resources(publicIds);
  } catch (error) {
    console.error('Error deleting Cloudinary images:', error);
    throw error;
  }
}

// Delete images from Cloudinary using public IDs (legacy function)
export async function deleteCloudinaryImages(publicIds: string[]): Promise<void> {
  if (!publicIds?.length) return;
  try {
    await cloudinary.api.delete_resources(publicIds);
  } catch (error) {
    console.error('Error deleting Cloudinary images:', error);
    throw error;
  }
}

// Legacy function for backward compatibility
export async function deleteUploadedFiles(imageUrls: string[]): Promise<void> {
  // Note: This function is deprecated for Cloudinary URLs
  // Cloudinary URLs don't contain public_ids in a predictable format
  console.warn('deleteUploadedFiles is deprecated for Cloudinary. Use deleteCloudinaryImages with public_ids instead.');
}

// Validate image files
export function validateImageFiles(files: any[]): { valid: boolean; error?: string } {
  if (!files || files.length === 0) {
    return { valid: false, error: "No files provided" };
  }

  for (const file of files) {
    if (!file.mimetype.startsWith('image/')) {
      return { valid: false, error: `File ${file.originalname} is not an image` };
    }
    
    if (file.size > 10 * 1024 * 1024) {
      return { valid: false, error: `File ${file.originalname} is too large (max 10MB)` };
    }
  }

  return { valid: true };
}
