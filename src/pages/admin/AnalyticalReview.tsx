import React, { useState } from 'react';
import { Save, Upload, X, FileText } from 'lucide-react';
import VisualScrollStepper from './Planningphasesstepper';
import { useAnalyticalReviewForm } from './hooks/useAnalyticalReviewForm';
import {
  ObjectivesSection,
  AuditAreasSection,
  ConclusionSection,
  SubstantiveProceduresSection
} from './components/AnalyticalReviewSections';

const AnalyticalReview: React.FC = () => {
  const {
    formData,
    selectedAreas,
    unselectedAreas,
    handleObjectiveChange,
    addObjective,
    removeObjective,
    toggleAuditArea,
    updateAreaComments,
    addPredefinedArea,
    addCustomArea,
    removeAuditArea,
    addSubstantiveProcedure,
    updateSubstantiveProcedure,
    removeSubstantiveProcedure,
    updateConclusion,
    handleSave
  } = useAnalyticalReviewForm();

  // Upload state
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string>('');

  // Allowed file types
  const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx'];
  const ALLOWED_MIME_TYPES = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];

  const validateFile = (file: File): boolean => {
    const fileName = file.name.toLowerCase();
    const hasValidExtension = ALLOWED_EXTENSIONS.some(ext => fileName.endsWith(ext));
    const hasValidMimeType = ALLOWED_MIME_TYPES.includes(file.type);
    return hasValidExtension && hasValidMimeType;
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const validFiles = newFiles.filter(validateFile);
      const invalidFiles = newFiles.filter(file => !validateFile(file));
      
      if (invalidFiles.length > 0) {
        setUploadError(`${invalidFiles.length} file(s) rejected. Only PDF, Word (.doc, .docx), and Excel (.xls, .xlsx) files are allowed.`);
        setTimeout(() => setUploadError(''), 5000);
      } else {
        setUploadError('');
      }
      
      if (validFiles.length > 0) {
        setUploadedFiles(prev => [...prev, ...validFiles]);
      }
    }
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      const validFiles = newFiles.filter(validateFile);
      const invalidFiles = newFiles.filter(file => !validateFile(file));
      
      if (invalidFiles.length > 0) {
        setUploadError(`${invalidFiles.length} file(s) rejected. Only PDF, Word (.doc, .docx), and Excel (.xls, .xlsx) files are allowed.`);
        setTimeout(() => setUploadError(''), 5000);
      } else {
        setUploadError('');
      }
      
      if (validFiles.length > 0) {
        setUploadedFiles(prev => [...prev, ...validFiles]);
      }
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-white">
      <VisualScrollStepper />

      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Analytical Review
              </h1>
              <p className="text-gray-600">
                Risk assessment and conclusion analysis for client engagement
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Review
              </button>
            </div>
          </div>
        </div>

        {/* Objectives Section */}
        <ObjectivesSection
          objectives={formData.objectives}
          onObjectiveChange={handleObjectiveChange}
          onAddObjective={addObjective}
          onRemoveObjective={removeObjective}
        />

        {/* Audit Areas Section */}
        <AuditAreasSection
          selectedAreas={selectedAreas}
          unselectedAreas={unselectedAreas}
          existingAreas={formData.auditAreas}
          onToggleArea={toggleAuditArea}
          onUpdateComments={updateAreaComments}
          onAddPredefinedArea={addPredefinedArea}
          onAddCustomArea={addCustomArea}
          onRemoveArea={removeAuditArea}
        />

        {/* Conclusion Section */}
        <ConclusionSection
          conclusionSenior={formData.conclusionSenior}
          conclusionDate={formData.conclusionDate}
          onUpdateConclusion={updateConclusion}
        />

        {/* Substantive Procedures Section */}
        <SubstantiveProceduresSection
          procedures={formData.substantiveProcedures}
          onAddProcedure={addSubstantiveProcedure}
          onUpdateProcedure={updateSubstantiveProcedure}
          onRemoveProcedure={removeSubstantiveProcedure}
        />

        {/* Upload Section */}
        <div className="px-8 py-6 border-t border-gray-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Supporting Documents
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Upload any supporting documents, worksheets, or evidence related to this analytical review
            </p>

            {/* Error Message */}
            {uploadError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{uploadError}</p>
              </div>
            )}

            {/* Upload Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold text-blue-600 cursor-pointer hover:text-blue-700">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    Click to upload
                  </label>
                </span>
                {' '}or drag and drop
              </p>
              <p className="text-xs text-gray-500">
                Only PDF, Word (.doc, .docx), and Excel (.xls, .xlsx) files
              </p>
              <input
                id="file-upload"
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                accept=".pdf,.doc,.docx,.xls,.xlsx"
              />
            </div>

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Uploaded Files ({uploadedFiles.length})
                </h3>
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="ml-4 p-1 hover:bg-gray-200 rounded transition-colors flex-shrink-0"
                        title="Remove file"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticalReview;