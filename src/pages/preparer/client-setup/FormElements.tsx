// Reusable Form Elements
// Consistent UI components following DRY principle

import React from 'react';
import { FORM_STYLES } from './ClientFormTypes';
import type { 
  FormInputProps, 
  FormSelectProps, 
  FormTextareaProps, 
  FormFileUploadProps 
} from './ClientFormTypes';

// ================================
// FORM INPUT COMPONENT
// ================================

export const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  className,
  disabled = false,
  readOnly = false,
  helperText
}) => {
  const isReadOnlyOrDisabled = disabled || readOnly;
  
  return (
    <div className={className}>
      <label className={FORM_STYLES.label}>
        {label} {required && <span className="text-red-500">*</span>}
        {isReadOnlyOrDisabled && (
          <span className="ml-2 inline-flex items-center text-xs text-gray-500">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            From Client Profile
          </span>
        )}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${FORM_STYLES.input} ${isReadOnlyOrDisabled ? 'bg-gray-100 cursor-not-allowed text-gray-700 border-gray-300' : ''}`}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
      />
      {helperText && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

// ================================
// FORM SELECT COMPONENT
// ================================

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  required = false,
  className,
  disabled = false,
  readOnly = false,
  helperText
}) => {
  const isReadOnlyOrDisabled = disabled || readOnly;
  
  return (
    <div className={className}>
      <label className={FORM_STYLES.label}>
        {label} {required && <span className="text-red-500">*</span>}
        {isReadOnlyOrDisabled && (
          <span className="ml-2 inline-flex items-center text-xs text-gray-500">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            From Client Profile
          </span>
        )}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${FORM_STYLES.select} ${isReadOnlyOrDisabled ? 'bg-gray-100 cursor-not-allowed text-gray-700 border-gray-300' : ''}`}
        required={required}
        disabled={disabled}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helperText && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

// ================================
// FORM TEXTAREA COMPONENT
// ================================

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  required = false,
  className,
  disabled = false,
  readOnly = false,
  helperText
}) => {
  const isReadOnlyOrDisabled = disabled || readOnly;
  
  return (
    <div className={className}>
      <label className={FORM_STYLES.label}>
        {label} {required && <span className="text-red-500">*</span>}
        {isReadOnlyOrDisabled && (
          <span className="ml-2 inline-flex items-center text-xs text-gray-500">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            From Client Profile
          </span>
        )}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className={`${FORM_STYLES.textarea} ${isReadOnlyOrDisabled ? 'bg-gray-100 cursor-not-allowed text-gray-700 border-gray-300' : ''}`}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
      />
      {helperText && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

// ================================
// FORM FILE UPLOAD COMPONENT
// ================================

export const FormFileUpload: React.FC<FormFileUploadProps> = ({
  label,
  value,
  onChange,
  acceptedFormats = ".pdf,.jpg,.jpeg,.png,.doc,.docx",
  maxSize = 10,
  required = false,
  className
}) => {
  return (
    <div className={className}>
      <label className={FORM_STYLES.label}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="mt-2">
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-blue-300 border-dashed rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 hover:border-blue-400 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              {value ? (
                <>
                  <svg className="w-10 h-10 mb-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="mb-2 text-sm text-gray-700">
                    <span className="font-semibold">File attached:</span> {value.name}
                  </p>
                  <p className="text-xs text-gray-500">Click to change file</p>
                </>
              ) : (
                <>
                  <svg className="w-10 h-10 mb-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="mb-2 text-sm text-gray-600">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PDF, JPG, PNG, DOC, DOCX</p>
                </>
              )}
            </div>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                onChange(file);
              }}
              accept={acceptedFormats}
              required={required}
            />
          </label>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Accepted formats: {acceptedFormats.replace(/\./g, '').toUpperCase()} (Max {maxSize}MB)
        </p>
      </div>
    </div>
  );
};

// ================================
// FORM GROUP COMPONENT
// ================================

interface FormGroupProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export const FormGroup: React.FC<FormGroupProps> = ({
  title,
  description,
  children,
  className
}) => {
  return (
    <div className={`${FORM_STYLES.section} ${className || ''}`}>
      <h3 className={FORM_STYLES.sectionHeader}>
        {title}
      </h3>
      {description && (
        <p className="text-sm text-gray-600 mb-6">{description}</p>
      )}
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

// ================================
// FORM GRID LAYOUT COMPONENT
// ================================

interface FormGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3;
  className?: string;
}

export const FormGrid: React.FC<FormGridProps> = ({
  children,
  columns = 3,
  className
}) => {
  const gridClass = columns === 1 
    ? "grid grid-cols-1 gap-6"
    : columns === 2 
    ? "grid grid-cols-1 md:grid-cols-2 gap-6"
    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <div className={`${gridClass} ${className || ''}`}>
      {children}
    </div>
  );
};

// ================================
// DYNAMIC FORM SECTION COMPONENT
// ================================

interface DynamicFormSectionProps<T> {
  title: string;
  items: T[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  renderItem: (item: T, index: number, onChange: (index: number, field: keyof T, value: string) => void, readOnly?: boolean) => React.ReactNode;
  onChange: (index: number, field: keyof T, value: string) => void;
  addButtonText: string;
  emptyMessage?: string;
  readOnly?: boolean;
}

export function DynamicFormSection<T>({
  title,
  items,
  onAdd,
  onRemove,
  renderItem,
  onChange,
  addButtonText,
  emptyMessage = "No items added yet",
  readOnly = false
}: DynamicFormSectionProps<T>) {
  return (
    <FormGroup title={title}>
      {readOnly && items.length > 0 && (
        <div className="mb-4 flex items-center text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded-md p-3">
          <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span>Data from Client Profile - Cannot be modified here</span>
        </div>
      )}
      <div className="space-y-6">
        {items.length === 0 ? (
          <p className="text-gray-500 text-center py-4">{emptyMessage}</p>
        ) : (
          items.map((item, index) => (
            <div key={index} className={`p-6 rounded-lg border ${readOnly ? 'bg-gray-50 border-gray-300' : 'bg-gray-50 border-gray-200'}`}>
              {renderItem(item, index, onChange, readOnly)}
              {!readOnly && (
                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="mt-4 text-sm text-red-600 hover:text-red-700 transition-colors"
                >
                  Remove {title.slice(0, -1)} {/* Remove 's' from title */}
                </button>
              )}
            </div>
          ))
        )}
        {!readOnly && (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center px-4 py-2 border border-blue-300 rounded-md shadow-sm text-sm font-medium text-blue-700 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            {addButtonText}
          </button>
        )}
      </div>
    </FormGroup>
  );
}

// ================================
// QUESTION RESPONSE COMPONENT
// ================================

interface QuestionResponseProps {
  questionNumber: string;
  questionText: string;
  response: string;
  onResponseChange: (value: string) => void;
  details?: string;
  onDetailsChange?: (value: string) => void;
  responseOptions?: Array<{ value: string; label: string }>;
  showDetails?: boolean;
  required?: boolean;
}

export const QuestionResponse: React.FC<QuestionResponseProps> = ({
  questionNumber,
  questionText,
  response,
  onResponseChange,
  details,
  onDetailsChange,
  responseOptions = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
    { value: 'N/A', label: 'N/A' }
  ],
  showDetails = false,
  required = false
}) => {
  return (
    <div className="border-l-4 border-blue-500 pl-4">
      <div className="grid grid-cols-5 gap-6 items-start">
        <div className="col-span-3">
          <h4 className="font-medium text-gray-900 mb-2">
            {questionNumber}. {questionText}
          </h4>
        </div>
        <div className="col-span-2">
          <FormSelect
            label=""
            value={response}
            onChange={onResponseChange}
            options={responseOptions}
            placeholder="Select..."
            required={required}
          />
        </div>
        <div className="col-span-5">
          {showDetails && onDetailsChange ? (
            <FormTextarea
              label=""
              value={details || ''}
              onChange={onDetailsChange}
              rows={3}
              placeholder="Provide details"
            />
          ) : (
            details && (
              <div className="text-sm text-gray-500 italic">
                {details}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

// ================================
// VALIDATION ERROR DISPLAY
// ================================

interface ValidationErrorsProps {
  errors: { [key: string]: string };
}

export const ValidationErrors: React.FC<ValidationErrorsProps> = ({ errors }) => {
  const errorKeys = Object.keys(errors);
  
  if (errorKeys.length === 0) return null;

  return (
    <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center mb-2">
        <svg className="w-5 h-5 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h4 className="text-sm font-medium text-red-800">Please complete the following required fields:</h4>
      </div>
      <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
        {Object.values(errors).map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  );
};