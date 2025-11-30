import React, { useState } from 'react';

interface FileUploadProps {
  title?: string;
  description?: string;
  acceptedFileTypes?: string;
  acceptedMimeTypes?: string[];
  isOptional?: boolean;
  maxFiles?: number;
  onFilesChange?: (files: File[]) => void;
  initialFiles?: File[];
}

const FileUpload: React.FC<FileUploadProps> = ({
  title = 'Supporting Documents',
  description = 'Upload any relevant documents (Word, Excel, or PDF)',
  acceptedFileTypes = '.pdf,.doc,.docx,.xls,.xlsx',
  acceptedMimeTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ],
  isOptional = true,
  maxFiles = 10,
  onFilesChange,
  initialFiles = []
}) => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>(initialFiles);
  const [fileError, setFileError] = useState<string>('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setFileError(''); // Clear previous errors
    
    if (files) {
      const validFiles = Array.from(files).filter(file => {
        return acceptedMimeTypes.includes(file.type);
      });
      
      if (validFiles.length !== files.length) {
        setFileError(`Some files were not added. Only ${description} are allowed.`);
      }

      const totalFiles = uploadedFiles.length + validFiles.length;
      if (totalFiles > maxFiles) {
        setFileError(`You can only upload a maximum of ${maxFiles} files.`);
        return;
      }
      
      const newFiles = [...uploadedFiles, ...validFiles];
      setUploadedFiles(newFiles);
      
      // Notify parent component of file changes
      if (onFilesChange) {
        onFilesChange(newFiles);
      }
    }
    
    // Reset the input value so the same file can be uploaded again if removed
    e.target.value = '';
  };

  const removeFile = (indexToRemove: number) => {
    const newFiles = uploadedFiles.filter((_, index) => index !== indexToRemove);
    setUploadedFiles(newFiles);
    setFileError(''); // Clear error when removing files
    
    // Notify parent component of file changes
    if (onFilesChange) {
      onFilesChange(newFiles);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType === 'application/pdf') {
      return (
        <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 18h12V6h-4V2H4v16zm-2 1V0h12l4 4v16H2v-1z"/>
        </svg>
      );
    } else if (fileType.includes('word')) {
      return (
        <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 18h12V6h-4V2H4v16zm-2 1V0h12l4 4v16H2v-1z"/>
        </svg>
      );
    } else if (fileType.includes('sheet') || fileType.includes('excel')) {
      return (
        <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 18h12V6h-4V2H4v16zm-2 1V0h12l4 4v16H2v-1z"/>
        </svg>
      );
    } else {
      return (
        <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 18h12V6h-4V2H4v16zm-2 1V0h12l4 4v16H2v-1z"/>
        </svg>
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-[#003057]">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {isOptional && <span className="italic">(Optional)</span>}
            {isOptional && ' - '}
            {description}
          </p>
        </div>
      </div>

      {/* Upload Area */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
        <input
          type="file"
          className="hidden"
          id={`file-upload-${title.replace(/\s+/g, '-').toLowerCase()}`}
          multiple
          accept={acceptedFileTypes}
          onChange={handleFileUpload}
        />
        <label
          htmlFor={`file-upload-${title.replace(/\s+/g, '-').toLowerCase()}`}
          className="cursor-pointer inline-flex flex-col items-center"
        >
          <svg 
            className="w-12 h-12 text-gray-400 mb-3" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" 
            />
          </svg>
          <span className="text-sm font-medium text-[#003057] mb-1">
            Click to upload or drag and drop
          </span>
          <span className="text-xs text-gray-500">
            {description}
          </span>
          {maxFiles && (
            <span className="text-xs text-gray-400 mt-1">
              Maximum {maxFiles} files
            </span>
          )}
        </label>
      </div>

      {/* Error Message */}
      {fileError && (
        <div className="mt-3">
          <p className="text-sm text-red-600">{fileError}</p>
        </div>
      )}

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Uploaded Files ({uploadedFiles.length}{maxFiles ? `/${maxFiles}` : ''})
          </h3>
          <div className="space-y-2">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg border border-gray-200"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* File Icon */}
                  <div className="flex-shrink-0">
                    {getFileIcon(file.type)}
                  </div>
                  
                  {/* File Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="flex-shrink-0 ml-4 text-red-600 hover:text-red-800 transition-colors"
                  title="Remove file"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;