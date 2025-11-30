/**
 * useFileUpload Hook
 * Manages file upload state and interactions (drag-drop, validation, selection)
 */

import { useState } from 'react';
import { FileValidationService } from '../Services/FileValidationService';

export const useFileUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileSelection = (selectedFile: File | null) => {
    const validationError = FileValidationService.validate(selectedFile);
    setError(validationError);
    
    if (!validationError) {
      setFile(selectedFile);
    } else {
      setFile(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    setError('');
  };

  const clearError = () => {
    setError('');
  };

  return {
    file,
    error,
    isDragOver,
    handleFileSelection,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    clearFile,
    clearError
  };
};
