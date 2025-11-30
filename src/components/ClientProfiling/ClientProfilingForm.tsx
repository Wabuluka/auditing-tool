/**
 * Client Profiling Form Component
 * Main form component that composes all sections
 */

import React from 'react';
import { GeneralInfoSection } from './GeneralInfoSection';
import { BusinessInfoSection } from './BusinessInfoSection';
import { FileUploadZone } from './FileUploadZone';
import { FormActions } from './FormActions';
import type { ClientProfileFormData } from '../../Services/ClientProfilingService';
import type { OwnershipType, BusinessSector } from '../../Types/checklist';

interface ClientProfilingFormProps {
  formData: ClientProfileFormData;
  saveStatus: 'idle' | 'saving' | 'saved';
  ownershipTypes: OwnershipType[];
  businessSectors: BusinessSector[];
  apiStatus: 'idle' | 'initializing' | 'ready' | 'error';
  fileUpload: {
    file: File | null;
    error: string;
    isDragOver: boolean;
    handleFileSelection: (file: File | null) => void;
    handleDragOver: (e: React.DragEvent) => void;
    handleDragLeave: (e: React.DragEvent) => void;
    handleDrop: (e: React.DragEvent) => void;
    clearFile: () => void;
    clearError: () => void;
  };
  isReadOnly?: boolean;
  onInputChange: (field: keyof ClientProfileFormData, value: string) => void;
  onFileChange: (file: File | null) => void;
  onSubmit: () => void;
  onClear: () => void;
}

export const ClientProfilingForm: React.FC<ClientProfilingFormProps> = ({
  formData,
  saveStatus,
  ownershipTypes,
  businessSectors,
  apiStatus,
  fileUpload,
  isReadOnly = false,
  onInputChange,
  onFileChange,
  onSubmit,
  onClear
}) => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that certificate is uploaded
    if (!fileUpload.file && !formData.certificate_of_incorporation) {
      return;
    }
    
    await onSubmit();
  };

  // Sync file upload with form data
  React.useEffect(() => {
    if (fileUpload.file !== formData.certificate_of_incorporation) {
      onFileChange(fileUpload.file);
    }
  }, [fileUpload.file, formData.certificate_of_incorporation, onFileChange]);

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-white rounded-lg border-[0.25px] border-gray-200 p-6 space-y-6">
        {/* General Information Section */}
        <GeneralInfoSection 
          formData={formData}
          onInputChange={onInputChange}
          isReadOnly={isReadOnly}
        />

        {/* Business Information Section */}
        <BusinessInfoSection 
          formData={formData}
          onInputChange={onInputChange}
          ownershipTypes={ownershipTypes}
          businessSectors={businessSectors}
          apiStatus={apiStatus}
          isReadOnly={isReadOnly}
        />

        {/* File Upload Section */}
        <FileUploadZone 
          file={fileUpload.file}
          error={fileUpload.error}
          isDragOver={fileUpload.isDragOver}
          onFileSelection={fileUpload.handleFileSelection}
          onDragOver={fileUpload.handleDragOver}
          onDragLeave={fileUpload.handleDragLeave}
          onDrop={fileUpload.handleDrop}
          onClearFile={fileUpload.clearFile}
          isReadOnly={isReadOnly}
        />

        {/* Form Actions - Hide in read-only mode */}
        {!isReadOnly && (
          <FormActions 
            saveStatus={saveStatus}
            onClear={onClear}
            onSubmit={() => {
              const syntheticEvent = {
                preventDefault: () => {},
                stopPropagation: () => {},
              } as unknown as React.FormEvent<HTMLFormElement>;
              handleSubmit(syntheticEvent);
            }}
            formData={formData as unknown as Record<string, unknown>}
          />
        )}
      </div>
    </form>
  );
};
