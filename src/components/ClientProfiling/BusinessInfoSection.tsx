/**
 * Business Info Section Component
 * Displays business-related information fields for client profiling
 */

import React from 'react';
import { Input } from '../ui/input';
import type { ClientProfileFormData } from '../../Services/ClientProfilingService';
import type { OwnershipType, BusinessSector } from '../../Types/checklist';

interface BusinessInfoSectionProps {
  formData: ClientProfileFormData;
  onInputChange: (field: keyof ClientProfileFormData, value: string) => void;
  ownershipTypes: OwnershipType[];
  businessSectors: BusinessSector[];
  apiStatus: 'idle' | 'initializing' | 'ready' | 'error';
  isReadOnly?: boolean;
}

export const BusinessInfoSection: React.FC<BusinessInfoSectionProps> = ({
  formData,
  onInputChange,
  ownershipTypes,
  businessSectors,
  apiStatus,
  isReadOnly = false
}) => {
  const inputStyles = `w-full rounded-md border-[0.5px] border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 ${isReadOnly ? 'bg-gray-50 cursor-not-allowed' : ''}`;
  const labelStyles = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div className="space-y-6">
      {/* Nature of Ownership */}
      <div>
        <label className={labelStyles}>
          Nature of Ownership
        </label>
        <select
          value={formData.nature_of_ownership}
          onChange={(e) => onInputChange('nature_of_ownership', e.target.value)}
          className={inputStyles}
          disabled={apiStatus === 'initializing' || isReadOnly}
        >
          <option value="">Select nature of ownership...</option>
          {ownershipTypes.length > 0 ? (
            ownershipTypes.map((type: OwnershipType) => (
              <option key={type.id} value={type.name}>
                {type.name}
              </option>
            ))
          ) : (
            // Fallback options when API is unavailable
            <>
              <option value="private">Private Limited Company</option>
              <option value="public">Public Limited Company</option>
              <option value="public_quoted">Public Quoted Company</option>
              <option value="limited_by_guarantee">Limited by Guarantee</option>
              <option value="partnership">Partnership</option>
              <option value="sole_proprietorship">Sole Proprietorship</option>
              <option value="other">Other</option>
            </>
          )}
        </select>
        {formData.nature_of_ownership === 'other' && (
          <Input
            type="text"
            value={formData.nature_of_ownership_other}
            onChange={(e) => onInputChange('nature_of_ownership_other', e.target.value)}
            className={`${inputStyles} mt-2`}
            placeholder="Please specify the nature of ownership..."
            readOnly={isReadOnly}
          />
        )}
      </div>

      {/* Business Sector */}
      <div>
        <label className={labelStyles}>
          Business Sector
        </label>
        <select
          value={formData.business_sector}
          onChange={(e) => onInputChange('business_sector', e.target.value)}
          className={inputStyles}
          disabled={apiStatus === 'initializing' || isReadOnly}
        >
          <option value="">Select business sector...</option>
          {businessSectors.length > 0 ? (
            businessSectors.map((sector: BusinessSector) => (
              <option key={sector.id} value={sector.name}>
                {sector.name}
              </option>
            ))
          ) : (
            // Fallback options when API is unavailable
            <>
              <option value="manufacturing">Manufacturing</option>
              <option value="retail_trade">Retail Trade</option>
              <option value="wholesale_trade">Wholesale Trade</option>
              <option value="construction">Construction</option>
              <option value="real_estate">Real Estate</option>
              <option value="professional_services">Professional Services</option>
              <option value="financial_services">Financial Services</option>
              <option value="technology">Technology</option>
              <option value="healthcare">Healthcare</option>
              <option value="education">Education</option>
              <option value="hospitality">Hospitality</option>
              <option value="transportation">Transportation</option>
              <option value="agriculture">Agriculture</option>
              <option value="energy">Energy</option>
              <option value="telecommunications">Telecommunications</option>
              <option value="other">Other</option>
            </>
          )}
        </select>
      </div>

      {/* Primary Activity */}
      <div>
        <label className={labelStyles}>
          Primary Activity / Activities
        </label>
        <textarea
          value={formData.primary_activity}
          onChange={(e) => onInputChange('primary_activity', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="Describe the primary business activities..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Secondary Activity */}
      <div>
        <label className={labelStyles}>
          Secondary Activity / Activities
        </label>
        <textarea
          value={formData.secondary_activity}
          onChange={(e) => onInputChange('secondary_activity', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="Describe any secondary business activities..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Key Products and Services */}
      <div>
        <label className={labelStyles}>
          Key Products and Services
        </label>
        <textarea
          value={formData.key_products_services}
          onChange={(e) => onInputChange('key_products_services', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="List the key products and services offered..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Position in the Industry / Sector */}
      <div>
        <label className={labelStyles}>
          Position in the Industry / Sector
        </label>
        <textarea
          value={formData.position_in_industry}
          onChange={(e) => onInputChange('position_in_industry', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="Describe the company's position and ranking in the industry..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Details of Major Competitors and Their Position */}
      <div>
        <label className={labelStyles}>
          Details of Major Competitors and Their Position
        </label>
        <textarea
          value={formData.major_competitors_details}
          onChange={(e) => onInputChange('major_competitors_details', e.target.value)}
          rows={4}
          className={inputStyles}
          placeholder="List major competitors and describe their market position..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Specialised Accounting Policies */}
      <div>
        <label className={labelStyles}>
          Specialised Accounting Policies (industry specific)
        </label>
        <textarea
          value={formData.specialised_accounting_policies}
          onChange={(e) => onInputChange('specialised_accounting_policies', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="Describe any industry-specific accounting policies..."
          readOnly={isReadOnly}
        />
      </div>

      {/* Specialised Laws / Regulations */}
      <div>
        <label className={labelStyles}>
          Specialised Laws / Regulations Applicable to Company / Sector
        </label>
        <textarea
          value={formData.specialised_laws_regulations_general}
          onChange={(e) => onInputChange('specialised_laws_regulations_general', e.target.value)}
          rows={3}
          className={inputStyles}
          placeholder="List any specialized laws or regulations that apply..."
          readOnly={isReadOnly}
        />
      </div>
    </div>
  );
};
