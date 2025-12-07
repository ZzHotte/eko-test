import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  FileImage, 
  FileText, 
  X, 
  User, 
  Building2, 
  Phone, 
  Mail,
  Camera,
  FileCheck,
  AlertCircle
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface EvidenceFile {
  id: string;
  file: File;
  type: 'image' | 'document';
  preview?: string;
  name: string;
  size: number;
  uploadDate: Date;
}

interface UploaderInfo {
  name: string;
  department: string;
  email: string;
  phone: string;
}

interface EvidenceUploaderProps {
  onFilesChange: (files: EvidenceFile[]) => void;
  onUploaderInfoChange: (info: UploaderInfo) => void;
  files: EvidenceFile[];
  uploaderInfo: UploaderInfo;
}

export function EvidenceUploader({ 
  onFilesChange, 
  onUploaderInfoChange, 
  files, 
  uploaderInfo 
}: EvidenceUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const newFiles: EvidenceFile[] = [];
    
    Array.from(fileList).forEach((file) => {
      // Check file type and size
      const isValidImage = file.type.startsWith('image/');
      const isValidDocument = file.type.includes('pdf') || 
                             file.type.includes('doc') || 
                             file.type.includes('docx') ||
                             file.type.includes('xls') ||
                             file.type.includes('xlsx');
      
      if (!isValidImage && !isValidDocument) {
        return; // Skip invalid files
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        return; // Skip files that are too large
      }

      const evidenceFile: EvidenceFile = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        type: isValidImage ? 'image' : 'document',
        name: file.name,
        size: file.size,
        uploadDate: new Date(),
      };

      // Create preview for images
      if (isValidImage) {
        const reader = new FileReader();
        reader.onload = (e) => {
          evidenceFile.preview = e.target?.result as string;
          onFilesChange([...files, ...newFiles, evidenceFile]);
        };
        reader.readAsDataURL(file);
      } else {
        newFiles.push(evidenceFile);
      }
    });

    if (newFiles.length > 0) {
      onFilesChange([...files, ...newFiles]);
    }
  };

  const removeFile = (fileId: string) => {
    onFilesChange(files.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUploaderInfoChange = (field: keyof UploaderInfo, value: string) => {
    onUploaderInfoChange({
      ...uploaderInfo,
      [field]: value
    });
  };

  return (
    <div className="space-y-4">
      {/* Uploader Information Section */}
      <Card className="border-l-4 border-l-green-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center space-x-2">
            <User className="h-5 w-5 text-green-600" />
            <span>Data Submitter Information</span>
          </CardTitle>
          <CardDescription>
            Provide your contact details for audit trail and accountability
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="uploader-name" className="text-sm font-medium">
                Full Name *
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="uploader-name"
                  placeholder="Enter your full name"
                  value={uploaderInfo.name}
                  onChange={(e) => handleUploaderInfoChange('name', e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="uploader-department" className="text-sm font-medium">
                Department *
              </Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="uploader-department"
                  placeholder="Enter your department"
                  value={uploaderInfo.department}
                  onChange={(e) => handleUploaderInfoChange('department', e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="uploader-email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="uploader-email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={uploaderInfo.email}
                  onChange={(e) => handleUploaderInfoChange('email', e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="uploader-phone" className="text-sm font-medium">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="uploader-phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={uploaderInfo.phone}
                  onChange={(e) => handleUploaderInfoChange('phone', e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evidence Upload Section */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Camera className="h-5 w-5 text-blue-600" />
            <span>Supporting Evidence</span>
          </CardTitle>
          <CardDescription>
            Upload receipts, invoices, or other documentation to support your Scope 3 emissions data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="space-y-2">
              <Upload className="h-8 w-8 mx-auto text-gray-400" />
              <div className="text-sm">
                <span className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer">
                  Click to upload
                </span>
                <span className="text-gray-500"> or drag and drop</span>
              </div>
              <p className="text-xs text-gray-500">
                Images, PDFs, Word docs, Excel files (max 10MB each)
              </p>
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Uploaded Files ({files.length})</Label>
                <Badge variant="secondary" className="text-xs">
                  <FileCheck className="h-3 w-3 mr-1" />
                  Evidence Ready
                </Badge>
              </div>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border"
                  >
                    <div className="flex-shrink-0">
                      {file.type === 'image' ? (
                        <div className="relative">
                          {file.preview ? (
                            <img
                              src={file.preview}
                              alt={file.name}
                              className="w-10 h-10 object-cover rounded border"
                            />
                          ) : (
                            <FileImage className="h-10 w-10 text-blue-500" />
                          )}
                        </div>
                      ) : (
                        <FileText className="h-10 w-10 text-green-500" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)} • {file.type}
                      </p>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="flex-shrink-0 h-8 w-8 p-0 text-gray-400 hover:text-red-500"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info Alert */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              <strong>Audit Trail:</strong> All uploaded evidence will be linked to your Scope 3 entry 
              for compliance reporting and verification purposes. Ensure all documents are clear and legible.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
