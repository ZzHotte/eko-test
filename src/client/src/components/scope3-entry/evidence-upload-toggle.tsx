import React, { useState, useEffect, useRef } from "react";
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
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Plus
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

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

interface EvidenceUploadToggleProps {
  onFilesChange: (files: EvidenceFile[]) => void;
  onUploaderInfoChange: (info: UploaderInfo) => void;
  files: EvidenceFile[];
  uploaderInfo: UploaderInfo;
}

export function EvidenceUploadToggle({ 
  onFilesChange, 
  onUploaderInfoChange, 
  files, 
  uploaderInfo 
}: EvidenceUploadToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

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
      // Check file type - only allow images
      const isValidImage = file.type.startsWith('image/');
      
      if (!isValidImage) {
        return; // Skip non-image files
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        return; // Skip files that are too large
      }

      const evidenceFile: EvidenceFile = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        type: 'image',
        name: file.name,
        size: file.size,
        uploadDate: new Date(),
      };

      // Create preview for images
      const reader = new FileReader();
      reader.onload = (e) => {
        evidenceFile.preview = e.target?.result as string;
        onFilesChange([...files, ...newFiles, evidenceFile]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (fileId: string) => {
    onFilesChange(files.filter(file => file.id !== fileId));
  };

  const clearAll = () => {
    onFilesChange([]);
    onUploaderInfoChange({
      name: '',
      department: '',
      email: '',
      phone: ''
    });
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

  const hasFiles = files.length > 0;
  const hasUploaderInfo = uploaderInfo.name.trim() !== '' || uploaderInfo.email.trim() !== '';

  return (
    <div ref={containerRef} className="relative">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant={hasFiles || hasUploaderInfo ? "default" : "outline"}
            size="default"
            className={`transition-all duration-200 ${
              hasFiles || hasUploaderInfo 
                ? "bg-green-600 hover:bg-green-700 text-white" 
                : "bg-white hover:bg-gray-50 text-gray-700 border-gray-300"
            }`}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Evidence (Optional)
            {hasFiles && (
              <Badge variant="secondary" className="ml-2 bg-white text-green-600 text-xs">
                {files.length}
              </Badge>
            )}
            {isOpen ? (
              <ChevronUp className="h-4 w-4 ml-2" />
            ) : (
              <ChevronDown className="h-4 w-4 ml-2" />
            )}
          </Button>
        </CollapsibleTrigger>
        
        <CollapsibleContent className="absolute bottom-full left-0 mb-2 z-50">
          <Card className="w-96 shadow-xl border-0 bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center space-x-2">
                <Camera className="h-5 w-5 text-blue-600" />
                <span>Supporting Evidence</span>
              </CardTitle>
              <CardDescription>
                Upload receipts, invoices, or documentation for audit trail
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              {/* Uploader Information Section */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-green-600" />
                  <Label className="text-sm font-medium">Submitter Information</Label>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="uploader-name" className="text-xs font-medium">
                      Full Name *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                      <Input
                        id="uploader-name"
                        placeholder="Enter your name"
                        value={uploaderInfo.name}
                        onChange={(e) => handleUploaderInfoChange('name', e.target.value)}
                        className="pl-7 h-8 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="uploader-department" className="text-xs font-medium">
                      Department
                    </Label>
                    <div className="relative">
                      <Building2 className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                      <Input
                        id="uploader-department"
                        placeholder="Enter department"
                        value={uploaderInfo.department}
                        onChange={(e) => handleUploaderInfoChange('department', e.target.value)}
                        className="pl-7 h-8 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label htmlFor="uploader-email" className="text-xs font-medium">
                        Email *
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                        <Input
                          id="uploader-email"
                          type="email"
                          placeholder="email@company.com"
                          value={uploaderInfo.email}
                          onChange={(e) => handleUploaderInfoChange('email', e.target.value)}
                          className="pl-7 h-8 text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="uploader-phone" className="text-xs font-medium">
                        Phone
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                        <Input
                          id="uploader-phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={uploaderInfo.phone}
                          onChange={(e) => handleUploaderInfoChange('phone', e.target.value)}
                          className="pl-7 h-8 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* File Upload Section */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Upload className="h-4 w-4 text-blue-600" />
                  <Label className="text-sm font-medium">Upload Files</Label>
                </div>
                
                <div
                  className={`relative border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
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
                    accept="image/*"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  
                  <div className="space-y-1">
                    <Upload className="h-6 w-6 mx-auto text-gray-400" />
                    <div className="text-xs">
                      <span className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer">
                        Click to upload
                      </span>
                      <span className="text-gray-500"> or drag and drop</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Images only (max 10MB each)
                    </p>
                  </div>
                </div>

                {/* File List */}
                {files.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs font-medium">Files ({files.length})</Label>
                      <Badge variant="secondary" className="text-xs">
                        <FileCheck className="h-3 w-3 mr-1" />
                        Ready
                      </Badge>
                    </div>
                    
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {files.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center space-x-2 p-2 bg-gray-50 rounded border"
                        >
                          <div className="flex-shrink-0">
                            <div className="relative">
                              {file.preview ? (
                                <img
                                  src={file.preview}
                                  alt={file.name}
                                  className="w-6 h-6 object-cover rounded border"
                                />
                              ) : (
                                <FileImage className="h-6 w-6 text-blue-500" />
                              )}
                            </div>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-gray-900 truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(file.id)}
                            className="flex-shrink-0 h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Info Alert */}
                <Alert className="py-2">
                  <AlertCircle className="h-3 w-3" />
                  <AlertDescription className="text-xs">
                    <strong>Audit Trail:</strong> Evidence will be linked to your Scope 3 entry for compliance reporting.
                  </AlertDescription>
                </Alert>

                {/* Clear All Button */}
                {(hasFiles || hasUploaderInfo) && (
                  <div className="pt-2 border-t border-gray-200">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={clearAll}
                      className="w-full bg-transparent border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 hover:text-red-700"
                    >
                      Clear All
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
