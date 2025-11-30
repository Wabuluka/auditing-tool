/**
 * File Upload Zone Component
 * Handles drag-and-drop file upload with visual feedback
 */

import React from 'react';

interface FileUploadZoneProps {
  file: File | null;
  error: string;
  isDragOver: boolean;
  onFileSelection: (file: File | null) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onClearFile: () => void;
  isReadOnly?: boolean;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  file,
  error,
  isDragOver,
  onFileSelection,
  onDragOver,
  onDragLeave,
  onDrop,
  onClearFile,
  isReadOnly = false
}) => {
  const labelStyles = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div>
      <label className={labelStyles}>
        Certificate of Incorporation (Attach) <span className="text-red-500">*</span>
      </label>
      
      {/* Modern File Upload Area */}
      <div 
        className={`relative border-2 border-dashed rounded-lg p-4 transition-colors ${
          isDragOver ? 'border-blue-400 bg-blue-50' :
          error ? 'border-red-300 bg-red-50' : 
          file ? 'border-green-300 bg-green-50' :
          'border-gray-300 hover:border-blue-400 bg-gray-50'
        } ${isReadOnly ? 'pointer-events-none opacity-60' : ''}`}
        onDragOver={isReadOnly ? undefined : onDragOver}
        onDragLeave={isReadOnly ? undefined : onDragLeave}
        onDrop={isReadOnly ? undefined : onDrop}
      >
        {!file ? (
          <div className="text-center">
            {!isReadOnly && (
              <input
                type="file"
                id="certificate-upload"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0] || null;
                  onFileSelection(selectedFile);
                }}
                accept=".pdf,.doc,.docx"
              />
            )}
            
            {/* Upload Icon */}
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <h4 className="text-sm font-medium text-gray-700 mb-1">
                {isDragOver ? 'Drop your file here' : 'Upload Certificate'}
              </h4>
              <p className="text-xs text-gray-500 mb-2">
                {isDragOver ? 
                  'Release to upload your certificate' :
                  'Drag and drop your file here, or '
                }
                {!isDragOver && <span className="text-blue-600 font-medium">click to browse</span>}
              </p>
              <div className="flex items-center space-x-1 text-xs text-gray-400">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>PDF, DOC, DOCX up to 10MB</span>
              </div>
            </div>
          </div>
        ) : (
          /* File Selected Display */
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {file.name || 'Certificate uploaded'}
                </p>
                <p className="text-xs text-gray-500">
                  {file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'File ready for upload'}
                </p>
              </div>
            </div>
            {!isReadOnly && (
              <button
                type="button"
                onClick={onClearFile}
                className="flex-shrink-0 p-1 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-full transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="mt-2 flex items-center space-x-2">
          <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-600 font-medium">{error}</p>
        </div>
      )}
      
      {/* Help Text */}
      <p className="text-xs text-gray-500 mt-2">
        📄 Accepted formats: PDF, DOC, DOCX • Maximum file size: 10MB • Required field
      </p>
    </div>
  );
};
