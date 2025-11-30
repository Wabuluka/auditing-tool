/**
 * General Info Section Component
 * Displays general information fields for client profiling
 */

import React from 'react';
import { Input } from '../ui/input';
import type { ClientProfileFormData } from '../../Services/ClientProfilingService';

interface GeneralInfoSectionProps {
  formData: ClientProfileFormData;
  onInputChange: (field: keyof ClientProfileFormData, value: string) => void;
  isReadOnly?: boolean;
}

export const GeneralInfoSection: React.FC<GeneralInfoSectionProps> = ({
  formData,
  onInputChange,
  isReadOnly = false
}) => {
  const inputStyles = `w-full rounded-md border-[0.5px] border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 ${isReadOnly ? 'bg-gray-50 cursor-not-allowed' : ''}`;
  const labelStyles = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 border-b-[0.5px] border-gray-200 pb-3">
        General Information
      </h3>

      {/* Name of Company & Date of Incorporation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelStyles}>
            Name of Company
          </label>
          <Input
            type="text"
            value={formData.name_of_company}
            onChange={(e) => onInputChange('name_of_company', e.target.value)}
            className={inputStyles}
            placeholder="Enter company name..."
            readOnly={isReadOnly}
          />
        </div>
        <div>
          <label className={labelStyles}>
            Date of Incorporation
          </label>
          <Input
            type="date"
            value={formData.date_of_incorporation}
            onChange={(e) => onInputChange('date_of_incorporation', e.target.value)}
            className={inputStyles}
            readOnly={isReadOnly}
          />
        </div>
      </div>

      {/* Registered Office */}
      <div>
        <label className={labelStyles}>
          Registered Office
        </label>
        <textarea
          value={formData.registered_office}
          onChange={(e) => onInputChange('registered_office', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="Enter registered office address..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Location of Principal Office */}
      <div>
        <label className={labelStyles}>
          Location of Principal Office (if different from registered office)
        </label>
        <textarea
          value={formData.location_of_principal_office}
          onChange={(e) => onInputChange('location_of_principal_office', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="Enter principal office location..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Company Secretaries */}
      <div>
        <label className={labelStyles}>
          Company Secretaries
        </label>
        <input
          type="text"
          value={formData.company_secretaries}
          onChange={(e) => onInputChange('company_secretaries', e.target.value)}
          className={inputStyles}
          placeholder="Enter company secretary details..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Accounting Period */}
      <div>
        <label className={labelStyles}>
          Accounting Period
        </label>
        <input
          type="text"
          value={formData.accounting_period}
          onChange={(e) => onInputChange('accounting_period', e.target.value)}
          className={inputStyles}
          placeholder="e.g., 1 January to 31 December"
          readOnly={isReadOnly}
        />
      </div>
    </div>
  );
};
