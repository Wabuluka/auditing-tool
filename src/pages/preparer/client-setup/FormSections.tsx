// Form Section Components
// Each section extracted into focused, reusable components

import React, { useState } from 'react';
import type { 
  ClientAcceptanceFormData, 
  OwnershipType, 
  BusinessSector,
  PrincipalShareholder,
  Director,
  KeyManagement,
  RelatedParty 
} from './ClientFormTypes';
import { 
  FormInput, 
  FormSelect, 
  FormTextarea, 
  FormGroup, 
  FormGrid,
  DynamicFormSection,
  QuestionResponse 
} from './FormElements';

// ================================
// SECTION COMPONENT PROPS
// ================================

interface SectionProps {
  formData: ClientAcceptanceFormData;
  onFieldChange: (field: keyof ClientAcceptanceFormData, value: string | boolean | string[] | PrincipalShareholder[] | Director[] | KeyManagement[] | RelatedParty[] | File | null) => void;
  ownershipTypes?: OwnershipType[];
  businessSectors?: BusinessSector[];
  isClientDataPreFilled?: boolean; // Indicates if data is auto-populated from client
}

// ================================
// 1. GENERAL INFORMATION SECTION
// ================================

export const GeneralInformationSection: React.FC<SectionProps> = ({
  formData,
  onFieldChange: _onFieldChange,
  ownershipTypes: _ownershipTypes = [],
  businessSectors: _businessSectors = [],
  isClientDataPreFilled: _isClientDataPreFilled = false
}) => {
  // Define info field type
  interface InfoField {
    label: string;
    value: string | undefined;
  }

  // Helper to render info field
  const InfoField: React.FC<InfoField> = ({ label, value }) => (
    <div>
      <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{label}</div>
      <div className="text-sm text-gray-900">{value || 'N/A'}</div>
    </div>
  );

  return (
    <>
      {/* Basic Information Card */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="grid grid-cols-3 gap-6">
            <InfoField label="CLIENT NAME" value={formData.name_of_company} />
            <InfoField label="INDUSTRY" value={formData.business_sector} />
            <InfoField label="OWNERSHIP NATURE" value={formData.nature_of_ownership} />
            <InfoField label="DATE OF INCORPORATION" value={formData.date_of_incorporation} />
            <InfoField label="REGISTERED OFFICE" value={formData.registered_office} />
            <InfoField label="PRINCIPAL OFFICE" value={formData.location_of_principal_office} />
          </div>
        </div>
      </div>

      {/* Business Activity Card */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900">Business Activity</h3>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="space-y-4">
            <InfoField label="PRIMARY ACTIVITY" value={formData.primary_activity} />
            {formData.secondary_activity && (
              <InfoField label="SECONDARY ACTIVITY" value={formData.secondary_activity} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

// ================================
// 2. OWNERSHIP SECTION
// ================================

export const OwnershipSection: React.FC<SectionProps> = ({ formData, onFieldChange, isClientDataPreFilled = false }) => {
  const updatePrincipalShareholders = (index: number, field: keyof PrincipalShareholder, value: string) => {
    const updated = [...formData.principal_shareholders];
    updated[index] = { ...updated[index], [field]: value };
    onFieldChange('principal_shareholders', updated);
  };

  const updateDirectors = (index: number, field: keyof Director, value: string) => {
    const updated = [...formData.directors];
    updated[index] = { ...updated[index], [field]: value };
    onFieldChange('directors', updated);
  };

  const updateKeyManagement = (index: number, field: keyof KeyManagement, value: string) => {
    const updated = [...formData.key_management];
    updated[index] = { ...updated[index], [field]: value };
    onFieldChange('key_management', updated);
  };

  const updateRelatedParties = (index: number, field: keyof RelatedParty, value: string) => {
    const updated = [...formData.related_parties];
    updated[index] = { ...updated[index], [field]: value };
    onFieldChange('related_parties', updated);
  };

  return (
    <div className="space-y-8">
      {/* Principal Shareholders */}
      <DynamicFormSection
        title="Principal Shareholders"
        items={formData.principal_shareholders}
        onAdd={() => onFieldChange('principal_shareholders', [
          ...formData.principal_shareholders, 
          { name_address: '', percentage: '', active_in_business: '' }
        ])}
        onRemove={(index) => onFieldChange('principal_shareholders', 
          formData.principal_shareholders.filter((_, i) => i !== index)
        )}
        renderItem={(shareholder, index, onChange, readOnly) => (
          <FormGrid columns={3}>
            <FormTextarea
              label="Name and Address"
              value={shareholder.name_address}
              onChange={(value) => onChange(index, 'name_address', value)}
              rows={3}
              placeholder="Enter name and address..."
              required
              readOnly={readOnly}
            />
            <FormInput
              label="% Ownership"
              value={shareholder.percentage}
              onChange={(value) => onChange(index, 'percentage', value)}
              placeholder="e.g., 25%"
              required
              readOnly={readOnly}
            />
            <FormSelect
              label="Active In Business - Yes / No"
              value={shareholder.active_in_business}
              onChange={(value) => onChange(index, 'active_in_business', value)}
              options={[
                { value: 'Yes', label: 'Yes' },
                { value: 'No', label: 'No' },
                { value: 'N/A', label: 'N/A' }
              ]}
              placeholder="Select..."
              required
              readOnly={readOnly}
            />
          </FormGrid>
        )}
        onChange={updatePrincipalShareholders}
        addButtonText="Add Shareholder"
        emptyMessage="No shareholders added yet"
        readOnly={isClientDataPreFilled}
      />

      {/* Directors */}
      <DynamicFormSection
        title="Directorship"
        items={formData.directors}
        onAdd={() => onFieldChange('directors', [
          ...formData.directors, 
          { name_address: '', executive_responsibility: '', other_relevant_info: '' }
        ])}
        onRemove={(index) => onFieldChange('directors', 
          formData.directors.filter((_, i) => i !== index)
        )}
        renderItem={(director, index, onChange, readOnly) => (
          <FormGrid columns={3}>
            <FormTextarea
              label="Name and Address"
              value={director.name_address}
              onChange={(value) => onChange(index, 'name_address', value)}
              rows={3}
              placeholder="Enter name and address..."
              required
              readOnly={readOnly}
            />
            <FormTextarea
              label="Executive Responsibility"
              value={director.executive_responsibility}
              onChange={(value) => onChange(index, 'executive_responsibility', value)}
              rows={3}
              placeholder="Describe executive responsibilities..."
              required
              readOnly={readOnly}
            />
            <FormTextarea
              label="Other Relevant Information"
              value={director.other_relevant_info}
              onChange={(value) => onChange(index, 'other_relevant_info', value)}
              rows={3}
              placeholder="Other relevant information..."
              readOnly={readOnly}
            />
          </FormGrid>
        )}
        onChange={updateDirectors}
        addButtonText="Add Director"
        emptyMessage="No directors added yet"
        readOnly={isClientDataPreFilled}
      />

      {/* Key Management */}
      <DynamicFormSection
        title="Key Management"
        items={formData.key_management}
        onAdd={() => onFieldChange('key_management', [
          ...formData.key_management, 
          { name: '', position_responsibility: '', other_relevant_info: '' }
        ])}
        onRemove={(index) => onFieldChange('key_management', 
          formData.key_management.filter((_, i) => i !== index)
        )}
        renderItem={(member, index, onChange, readOnly) => (
          <FormGrid columns={3}>
            <FormInput
              label="Name"
              value={member.name}
              onChange={(value) => onChange(index, 'name', value)}
              placeholder="Enter name..."
              required
              readOnly={readOnly}
            />
            <FormTextarea
              label="Position / Responsibility"
              value={member.position_responsibility}
              onChange={(value) => onChange(index, 'position_responsibility', value)}
              rows={3}
              placeholder="Describe position and responsibilities..."
              required
              readOnly={readOnly}
            />
            <FormTextarea
              label="Other Relevant Information"
              value={member.other_relevant_info}
              onChange={(value) => onChange(index, 'other_relevant_info', value)}
              rows={3}
              placeholder="Other relevant information..."
              readOnly={readOnly}
            />
          </FormGrid>
        )}
        onChange={updateKeyManagement}
        addButtonText="Add Management Member"
        emptyMessage="No key management members added yet"
        readOnly={isClientDataPreFilled}
      />

      {/* Related Parties */}
      <DynamicFormSection
        title="Related Parties"
        items={formData.related_parties}
        onAdd={() => onFieldChange('related_parties', [
          ...formData.related_parties, 
          { name: '', relationship: '', nature_transactions_pricing: '' }
        ])}
        onRemove={(index) => onFieldChange('related_parties', 
          formData.related_parties.filter((_, i) => i !== index)
        )}
        renderItem={(party, index, onChange, readOnly) => (
          <FormGrid columns={3}>
            <FormInput
              label="Name"
              value={party.name}
              onChange={(value) => onChange(index, 'name', value)}
              placeholder="Enter name..."
              readOnly={readOnly}
            />
            <FormInput
              label="Relationship"
              value={party.relationship}
              onChange={(value) => onChange(index, 'relationship', value)}
              placeholder="e.g., Subsidiary, Associate..."
              readOnly={readOnly}
            />
            <FormTextarea
              label="Nature of Transactions and Pricing"
              value={party.nature_transactions_pricing}
              onChange={(value) => onChange(index, 'nature_transactions_pricing', value)}
              rows={3}
              placeholder="Describe transactions and pricing..."
              readOnly={readOnly}
            />
          </FormGrid>
        )}
        onChange={updateRelatedParties}
        addButtonText="Add Related Party"
        emptyMessage="No related parties added yet"
        readOnly={isClientDataPreFilled}
      />
    </div>
  );
};

// ================================
// 3. CLIENT MATTERS EVALUATION SECTION
// ================================

export const AcceptanceEvaluationSection: React.FC<SectionProps> = ({ formData, onFieldChange }) => {
  const [openSections, setOpenSections] = useState({
    clientMatters: false,
    ownershipManagement: false,
    overallAssessment: false
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="space-y-6">
      {/* CLIENT MATTERS - Environment */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('clientMatters')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">CLIENT MATTERS</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 1-6</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.clientMatters ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.clientMatters && (
          <div className="p-6">
            <p className="text-sm text-gray-600 mb-6">
              Environment - Yes / No / Not Applicable. Full details should be attached in respect of the answer together with conclusion on the safeguards to be adopted to enable the acceptance of the appointment.
            </p>
        <div className="space-y-6">
          <QuestionResponse
            questionNumber="1"
            questionText="Does the client operate in a specialist legal or regulatory environment? If yes, note the special requirements."
            response={formData.client_specialist_legal_environment}
            onResponseChange={(value) => onFieldChange('client_specialist_legal_environment', value)}
            details={formData.specialised_laws_regulations}
            onDetailsChange={(value) => onFieldChange('specialised_laws_regulations', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="2"
            questionText="Does the client operate in an industry that is experiencing an economic downturn or any special problems or has it undergone a retrenchment or significant reduction in profitability?"
            response={formData.client_economic_downturn_operations}
            onResponseChange={(value) => onFieldChange('client_economic_downturn_operations', value)}
            details={formData.economic_downturn_industry}
            onDetailsChange={(value) => onFieldChange('economic_downturn_industry', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="3"
            questionText="Is the entity Public Interest Entity or a subsidiary of a Public Interest Entity or not"
            response={formData.client_public_interest_entity}
            onResponseChange={(value) => onFieldChange('client_public_interest_entity', value)}
            details={formData.public_interest_entity}
            onDetailsChange={(value) => onFieldChange('public_interest_entity', value)}
            responseOptions={[
              { value: 'Public Interest Entity', label: 'Public Interest Entity' },
              { value: 'Subsidiary of a Public Interest Entity', label: 'Subsidiary of a Public Interest Entity' },
              { value: 'Not a Public Interest Entity', label: 'Not a Public Interest Entity' }
            ]}
            showDetails={formData.client_public_interest_entity !== 'Not a Public Interest Entity'}
            required
          />

          <QuestionResponse
            questionNumber="4"
            questionText="Does the complexity of the entity's structure provide us with any cause for concern (e.g. is the structure unnecessarily complex, off-shore banking arrangements which seem unnecessary)?"
            response={formData.client_entity_structure_complexity}
            onResponseChange={(value) => onFieldChange('client_entity_structure_complexity', value)}
            details={formData.entity_structure_complexity}
            onDetailsChange={(value) => onFieldChange('entity_structure_complexity', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="5"
            questionText="Do the entity operations involve complex tax arrangements?"
            response={formData.client_complex_tax_arrangements}
            onResponseChange={(value) => onFieldChange('client_complex_tax_arrangements', value)}
            details={formData.entity_operations_tax_arrangements}
            onDetailsChange={(value) => onFieldChange('entity_operations_tax_arrangements', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="6"
            questionText="Is there any media portrayal of the entity/management that causes concern with respect to the client's integrity?"
            response={formData.client_media_portrayal_concerns}
            onResponseChange={(value) => onFieldChange('client_media_portrayal_concerns', value)}
            details={formData.media_portrayal_concerns}
            onDetailsChange={(value) => onFieldChange('media_portrayal_concerns', value)}
            showDetails={true}
            required
          />
            </div>
          </div>
        )}
      </div>

      {/* Ownership and Management Questions */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('ownershipManagement')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">Ownership and Management</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 7-19</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.ownershipManagement ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.ownershipManagement && (
          <div className="p-6">
        <div className="space-y-6">
          <QuestionResponse
            questionNumber="7"
            questionText="Do we have any concerns identifying ownership, key management or those charged with governance of the entity?"
            response={formData.ownership_management_concerns_q7}
            onResponseChange={(value) => onFieldChange('ownership_management_concerns_q7', value)}
            details={formData.ownership_management_concerns_details}
            onDetailsChange={(value) => onFieldChange('ownership_management_concerns_details', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="8"
            questionText="Are there any personality profiles within the management / or those charged with governance of the entity which cast doubt on integrity/pose an audit risk?"
            response={formData.personality_profiles_management_q8}
            onResponseChange={(value) => onFieldChange('personality_profiles_management_q8', value)}
            details={formData.personality_profiles_management_details}
            onDetailsChange={(value) => onFieldChange('personality_profiles_management_details', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="9"
            questionText="Do we have concerns regarding management's competence, in terms of: Experience, Skill (e.g.: effective budget preparation and monitoring), Background (e.g.: criminal convictions)"
            response={formData.management_competence_concerns_q9}
            onResponseChange={(value) => onFieldChange('management_competence_concerns_q9', value)}
            details={formData.management_competence_details_q9}
            onDetailsChange={(value) => onFieldChange('management_competence_details_q9', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="10"
            questionText="Have there been, or are there about to be, changes in the ownership of the company, key management or those charged with governance that give doubt to the client's integrity?"
            response={formData.ownership_changes_q10}
            onResponseChange={(value) => onFieldChange('ownership_changes_q10', value)}
            details={formData.ownership_changes_details}
            onDetailsChange={(value) => onFieldChange('ownership_changes_details', value)}
            showDetails={true}
            required
          />

          <QuestionResponse
            questionNumber="11"
            questionText="Based on the information available, do we have any concerns with the integrity or the business reputation of the owners, key management, related parties and those charged with governance?"
            response={formData.integrity_business_reputation_q11}
            onResponseChange={(value) => onFieldChange('integrity_business_reputation_q11', value)}
            details={formData.integrity_business_reputation_details}
            onDetailsChange={(value) => onFieldChange('integrity_business_reputation_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="12"
            questionText="Is there a dominant individual in the management or board who has the ability to influence matters affecting audit risk?"
            response={formData.dominant_individual_q12}
            onResponseChange={(value) => onFieldChange('dominant_individual_q12', value)}
            details={formData.dominant_individual_details}
            onDetailsChange={(value) => onFieldChange('dominant_individual_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="13"
            questionText="Are there any concerns on the attitude of the principal owners, key management and those charged with governance towards such matters as aggressive interpretation of accounting standards (such as recognition)?"
            response={formData.attitude_aggressive_interpretation_q13}
            onResponseChange={(value) => onFieldChange('attitude_aggressive_interpretation_q13', value)}
            details={formData.attitude_aggressive_details}
            onDetailsChange={(value) => onFieldChange('attitude_aggressive_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="14"
            questionText="Is there a history of unreliable accounting estimates by management (possibly resulting in disputes with past auditors)?"
            response={formData.unreliable_accounting_estimates_q14}
            onResponseChange={(value) => onFieldChange('unreliable_accounting_estimates_q14', value)}
            details={formData.unreliable_estimates_details}
            onDetailsChange={(value) => onFieldChange('unreliable_estimates_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="15"
            questionText="Are there any concerns on the attitude of the principal owners, key management and those charged with governance towards such matters as the internal control environment?"
            response={formData.internal_control_attitude_q15}
            onResponseChange={(value) => onFieldChange('internal_control_attitude_q15', value)}
            details={formData.internal_control_attitude_details}
            onDetailsChange={(value) => onFieldChange('internal_control_attitude_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="16"
            questionText="Does the entity have an internal audit Unit?"
            response={formData.internal_audit_unit_q16}
            onResponseChange={(value) => onFieldChange('internal_audit_unit_q16', value)}
            showDetails={false}
          />

          <QuestionResponse
            questionNumber="17"
            questionText="Do we have any concerns about attitudes within the entity that internal controls may be circumvented?"
            response={formData.internal_controls_circumvented_q17}
            onResponseChange={(value) => onFieldChange('internal_controls_circumvented_q17', value)}
            details={formData.internal_controls_circumvented_details}
            onDetailsChange={(value) => onFieldChange('internal_controls_circumvented_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="18"
            questionText="Do we have any concerns that management turnover has had a negative impact on the internal control environment?"
            response={formData.management_turnover_impact_q18}
            onResponseChange={(value) => onFieldChange('management_turnover_impact_q18', value)}
            details={formData.management_turnover_details}
            onDetailsChange={(value) => onFieldChange('management_turnover_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="19"
            questionText="Are there indications of ineffectiveness of the internal control environment generally?"
            response={formData.ineffective_internal_control_q19}
            onResponseChange={(value) => onFieldChange('ineffective_internal_control_q19', value)}
            details={formData.ineffective_control_details}
            onDetailsChange={(value) => onFieldChange('ineffective_control_details', value)}
            showDetails={true}
          />
            </div>
          </div>
        )}
      </div>

      {/* Overall Assessment */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('overallAssessment')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">Overall Assessment</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 20-22</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.overallAssessment ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.overallAssessment && (
          <div className="p-6">
        <div className="space-y-6">
          <QuestionResponse
            questionNumber="20"
            questionText="Does the integrity of the entity, its principal owners, key management, or those charged with its governance create an unacceptable risk?"
            response={formData.entity_integrity_risk_q20}
            onResponseChange={(value) => onFieldChange('entity_integrity_risk_q20', value)}
            details={formData.entity_integrity_details}
            onDetailsChange={(value) => onFieldChange('entity_integrity_details', value)}
            showDetails={true}
          />

          <QuestionResponse
            questionNumber="21"
            questionText="Please rate the client risk?"
            response={formData.client_risk_rating_q21}
            onResponseChange={(value) => onFieldChange('client_risk_rating_q21', value)}
            responseOptions={[
              { value: 'high', label: 'High' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'low', label: 'Low' }
            ]}
            showDetails={false}
          />

          <FormSelect
            label="Overall Client Risk (Required for acceptance decision)"
            value={formData.overall_client_risk}
            onChange={(value) => onFieldChange('overall_client_risk', value)}
            options={[
              { value: 'High', label: 'High' },
              { value: 'Medium', label: 'Medium' },
              { value: 'Low', label: 'Low' }
            ]}
            placeholder="Select overall risk level..."
            required
          />

          <QuestionResponse
            questionNumber="22"
            questionText="Where applicable, does the Firm's partner agree with plans to reduce risks to an acceptable level (Ref document in the working file)"
            response={formData.partner_risk_reduction_plans_q22}
            onResponseChange={(value) => onFieldChange('partner_risk_reduction_plans_q22', value)}
            details={formData.partner_risk_reduction_details}
            onDetailsChange={(value) => onFieldChange('partner_risk_reduction_details', value)}
            showDetails={true}
          />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ================================
// 4. RELIANCE EVALUATION SECTION
// ================================

export const RelianceEvaluationSection: React.FC<SectionProps> = ({ formData, onFieldChange }) => {
  const [openSections, setOpenSections] = useState({
    reliance: false,
    legalRegulatory: false,
    financialCondition: false,
    accountingAudit: false
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="space-y-6">
      {/* Reliance Questions */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('reliance')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">Reliance</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 23-24</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.reliance ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.reliance && (
          <div className="p-6">
            <div className="space-y-6">
          
          <FormSelect
            label="23. Will the financial statements be used by owners who do not take an active role in the business?"
            value={formData.financial_statements_used_by_inactive_owners}
            onChange={(value) => onFieldChange('financial_statements_used_by_inactive_owners', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A' }
            ]}
            placeholder="Select..."
            required
          />

          <FormSelect
            label="24. Will the financial statements be used to meet regulatory, credit or contractual obligations?"
            value={formData.financial_statements_for_obligations}
            onChange={(value) => onFieldChange('financial_statements_for_obligations', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A' }
            ]}
            placeholder="Select..."
            required
          />
            </div>
          </div>
        )}
      </div>

      {/* Legal and Regulatory */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('legalRegulatory')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">Legal and Regulatory</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 25-33</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.legalRegulatory ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.legalRegulatory && (
          <div className="p-6">
            <div className="space-y-6">

          <FormTextarea
            label="25. Has the client changed auditors in the past? Note the reasons for the proposed change of auditors."
            value={formData.client_changed_auditors}
            onChange={(value) => onFieldChange('client_changed_auditors', value)}
            rows={3}
            placeholder="Note reasons for change of auditors..."
          />

          <FormSelect
            label="26. Have you obtained clearance from the previous auditor? (Required for acceptance)"
            value={formData.previous_auditor_clearance}
            onChange={(value) => onFieldChange('previous_auditor_clearance', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A - No previous auditor' }
            ]}
            placeholder="Select..."
            required
          />

          <FormTextarea
            label="26a. Are there any concerns as to why the previous auditors have not been re-appointed?"
            value={formData.concerns_previous_auditors}
            onChange={(value) => onFieldChange('concerns_previous_auditors', value)}
            rows={3}
            placeholder="Note any concerns..."
          />

          <FormTextarea
            label="27. Is the client involved with significant litigation currently, or has this been the case in the past?"
            value={formData.client_significant_litigation}
            onChange={(value) => onFieldChange('client_significant_litigation', value)}
            rows={3}
            placeholder="Describe any litigation..."
          />

          <FormTextarea
            label="28. Is the firm involved in any litigation with the client, or is any threatened?"
            value={formData.firm_litigation_with_client}
            onChange={(value) => onFieldChange('firm_litigation_with_client', value)}
            rows={3}
            placeholder="Describe any litigation with client..."
          />

          <FormTextarea
            label="29. Is the entity operating in an industry or sector or geographical location which has an exposure to money laundering or criminal activities?"
            value={formData.entity_money_laundering_exposure}
            onChange={(value) => onFieldChange('entity_money_laundering_exposure', value)}
            rows={3}
            placeholder="Describe any exposure..."
          />

          <FormTextarea
            label="30. Are there indications that the client might be involved in money laundering or criminal activities?"
            value={formData.client_money_laundering_indicators}
            onChange={(value) => onFieldChange('client_money_laundering_indicators', value)}
            rows={3}
            placeholder="Note any indications..."
          />

          <FormTextarea
            label="31. Is there concern on the mode of the client's operations or business practices which cast a doubt on its reputation and integrity?"
            value={formData.client_operations_integrity_concerns}
            onChange={(value) => onFieldChange('client_operations_integrity_concerns', value)}
            rows={3}
            placeholder="Note any concerns..."
          />

          <FormTextarea
            label="32. Where applicable, are there any significant issues with the legal and regulatory authorities / unfavourable press reports?"
            value={formData.regulatory_issues_press_reports}
            onChange={(value) => onFieldChange('regulatory_issues_press_reports', value)}
            rows={3}
            placeholder="Note any issues..."
          />

          <FormSelect
            label="33. Is there a management letter for the most recent past period?"
            value={formData.management_letter_exists}
            onChange={(value) => onFieldChange('management_letter_exists', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A' }
            ]}
            placeholder="Select..."
          />
            </div>
          </div>
        )}
      </div>

      {/* Financial Condition */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('financialCondition')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">Financial Condition</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 34-36</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.financialCondition ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.financialCondition && (
          <div className="p-6">
            <div className="space-y-6">

          <div>
            <FormSelect
              label="34. From a review of the financial statements, management accounts and forecasts, is there any indication that the going concern basis may not be appropriate?"
              value={formData.going_concern_inappropriate}
              onChange={(value) => onFieldChange('going_concern_inappropriate', value)}
              options={[
                { value: 'Yes', label: 'Yes' },
                { value: 'No', label: 'No' },
                { value: 'N/A', label: 'N/A' }
              ]}
              placeholder="Select..."
            />
            
            {formData.going_concern_inappropriate === 'Yes' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  If yes, select applicable considerations:
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    'Financial statement analysis',
                    'Profitability margins and their consistency',
                    'Debt covenants / credit ratings',
                    'Dependence upon an important project, contract, or new business model or concept',
                    'Products (current and planned) and services of the entity/industry',
                    'Market presence and growth',
                    'Doubtable relationship with Regulators say based on failed filings',
                    'Supplier/customer concentration',
                    'Planning for significant mergers / acquisitions/ disposals/financing',
                    'Sensitivity of entity assets to market conditions',
                    'Expiration or violations of licences or permits',
                    'Presence of off-balance sheet financing structures or similar',
                    'Any other – specify'
                  ].map((consideration, index) => (
                    <div key={index} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`consideration_${index}`}
                        checked={formData.going_concern_considerations?.includes(consideration) || false}
                        onChange={(e) => {
                          const considerations = formData.going_concern_considerations || [];
                          if (e.target.checked) {
                            onFieldChange('going_concern_considerations', [...considerations, consideration]);
                          } else {
                            onFieldChange('going_concern_considerations', considerations.filter(c => c !== consideration));
                          }
                        }}
                        className="mr-2"
                      />
                      <label htmlFor={`consideration_${index}`} className="text-sm text-gray-700">
                        {consideration}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              35. What is the entity's:
            </label>
            <FormGrid columns={2}>
              <FormInput
                label="Annual Turnover"
                value={formData.entity_annual_turnover_q35}
                onChange={(value) => onFieldChange('entity_annual_turnover_q35', value)}
                placeholder="Annual Turnover"
              />
              <FormInput
                label="Gross Assets"
                value={formData.entity_gross_assets_q35}
                onChange={(value) => onFieldChange('entity_gross_assets_q35', value)}
                placeholder="Gross Assets"
              />
              <FormInput
                label="Annual Expense"
                value={formData.entity_annual_expense_q35}
                onChange={(value) => onFieldChange('entity_annual_expense_q35', value)}
                placeholder="Annual Expense"
              />
              <FormInput
                label="Total Number of staff/employees"
                value={formData.entity_total_staff_q35}
                onChange={(value) => onFieldChange('entity_total_staff_q35', value)}
                placeholder="Total Staff"
              />
            </FormGrid>
          </div>

          <FormTextarea
            label="36. Is the financial viability of the client dependent of future plans e.g., cost reductions through restructuring, takeover or merger, proposed listing or private placement?"
            value={formData.financial_viability_future_plans}
            onChange={(value) => onFieldChange('financial_viability_future_plans', value)}
            rows={3}
            placeholder="Describe financial viability dependencies..."
          />
            </div>
          </div>
        )}
      </div>

      {/* Accounting and Audit */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('accountingAudit')}
          className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-900">Accounting and Audit</span>
            <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded">Questions 37-46</span>
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${openSections.accountingAudit ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.accountingAudit && (
          <div className="p-6">
            <div className="space-y-6">

          <FormTextarea
            label="37. What is the entity's Financial Reporting Framework? Are there any special accounting policies that require the use of complex judgements and estimates? If yes, are such judgements and estimates common to the industry?"
            value={formData.entity_financial_reporting_framework_q37}
            onChange={(value) => onFieldChange('entity_financial_reporting_framework_q37', value)}
            rows={4}
            placeholder="Describe financial reporting framework and special accounting policies..."
          />

          <FormSelect
            label="37b. Does the client use special accounting policies?"
            value={formData.special_accounting_policies}
            onChange={(value) => onFieldChange('special_accounting_policies', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' }
            ]}
            placeholder="Select..."
            required
          />

          <FormTextarea
            label="38. Has the client received any qualified audit reports or are there any unreasonable delays in the production of audited financial statements in the past 3 years?"
            value={formData.qualified_audit_reports_delays}
            onChange={(value) => onFieldChange('qualified_audit_reports_delays', value)}
            rows={3}
            placeholder="Note any qualified reports or delays..."
          />

          <FormTextarea
            label="39. Do the accounting policies or treatment of specific transactions cast a doubt on the integrity of the financial information?"
            value={formData.accounting_policies_integrity_doubt}
            onChange={(value) => onFieldChange('accounting_policies_integrity_doubt', value)}
            rows={3}
            placeholder="Note any concerns about accounting policies..."
          />

          <FormSelect
            label="40. Is the client part of a complex group structure?"
            value={formData.client_complex_group_structure}
            onChange={(value) => onFieldChange('client_complex_group_structure', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A' }
            ]}
            placeholder="Select..."
          />

          <FormTextarea
            label="41. Are there significant transactions with related parties and are these at arms length?"
            value={formData.significant_related_party_transactions}
            onChange={(value) => onFieldChange('significant_related_party_transactions', value)}
            rows={3}
            placeholder="Describe related party transactions..."
          />

          <FormTextarea
            label="42. Do we have any concerns with related party transactions outside the ordinary course of business?"
            value={formData.concerns_related_party_transactions}
            onChange={(value) => onFieldChange('concerns_related_party_transactions', value)}
            rows={3}
            placeholder="Note any concerns..."
          />

          <FormTextarea
            label="43. Does the complexity of related party transactions give concern with respect to integrity?"
            value={formData.related_party_complexity_integrity}
            onChange={(value) => onFieldChange('related_party_complexity_integrity', value)}
            rows={3}
            placeholder="Note any integrity concerns..."
          />

          <FormSelect
            label="44. Does the client trade or have interests overseas?"
            value={formData.client_overseas_interests}
            onChange={(value) => onFieldChange('client_overseas_interests', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A' }
            ]}
            placeholder="Select..."
          />

          <FormTextarea
            label="45. Are there likely to be tax complexities arising from the accounting treatment of transactions? If Yes, describe them"
            value={formData.tax_complexities_accounting}
            onChange={(value) => onFieldChange('tax_complexities_accounting', value)}
            rows={3}
            placeholder="Describe any tax complexities..."
          />

          <FormTextarea
            label="46. Is there any indication of an inappropriate limitation in the scope of work?"
            value={formData.inappropriate_scope_limitation}
            onChange={(value) => onFieldChange('inappropriate_scope_limitation', value)}
            rows={3}
            placeholder="Note any scope limitations..."
          />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ================================
// 5. FIRM MATTERS EVALUATION SECTION
// ================================

export const FirmMattersEvaluationSection: React.FC<SectionProps> = ({ formData, onFieldChange }) => {
  return (
    <div className="space-y-8">
      <FormGroup 
        title="Firm Matters Evaluation" 
        description="FIRM MATTERS - Yes / No. Other Relevant Information. Full details should be attached in respect of Yes answers together with conclusion on the safeguards to be adopted to enable the acceptance of the appointment."
      >
        <div className="space-y-6">
          <h4 className="text-md font-semibold text-blue-800 mb-4">Compliance with Ethical Requirements - Independence:</h4>
          
          {/* Questions 47-82 simplified using QuestionResponse */}
          <QuestionResponse
            questionNumber="47"
            questionText="Will the client account for 15% or more of the firm's income?"
            response={formData.client_firm_income_15_percent}
            onResponseChange={(value) => onFieldChange('client_firm_income_15_percent', value)}
            required
          />

          <QuestionResponse
            questionNumber="48"
            questionText="Will the audit fee from this client account for 10% or more of the firm's income?"
            response={formData.audit_fee_10_percent}
            onResponseChange={(value) => onFieldChange('audit_fee_10_percent', value)}
            required
          />

          <QuestionResponse
            questionNumber="49"
            questionText="Is there an indication that the client is aggressively concerned with maintaining the fees as low as possible or has a history of slow payments?"
            response={formData.client_fee_payment_concerns}
            onResponseChange={(value) => onFieldChange('client_fee_payment_concerns', value)}
            required
          />

          <QuestionResponse
            questionNumber="50"
            questionText="Are there likely to be any significant time or fee constraints on the work to be carried out?"
            response={formData.significant_time_fee_constraints}
            onResponseChange={(value) => onFieldChange('significant_time_fee_constraints', value)}
            required
          />

          {/* Continue with more questions... */}
          <QuestionResponse
            questionNumber="51"
            questionText="Does the Firm have deferred credit terms with the entity or unpaid fees which extend beyond one year?"
            response={formData.firm_deferred_credit_unpaid_fees}
            onResponseChange={(value) => onFieldChange('firm_deferred_credit_unpaid_fees', value)}
          />

          <QuestionResponse
            questionNumber="52"
            questionText="Does the Firm deliver non-audit services to the entity in a manner that non-audit fees may exceed audit fees or be seen to impair auditor independence?"
            response={formData.non_audit_services_independence}
            onResponseChange={(value) => onFieldChange('non_audit_services_independence', value)}
          />

          <QuestionResponse
            questionNumber="64"
            questionText="Please rate the independence risk?"
            response={formData.independence_risk_rating_q64}
            onResponseChange={(value) => onFieldChange('independence_risk_rating_q64', value)}
            responseOptions={[
              { value: 'high', label: 'High' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'low', label: 'Low' }
            ]}
          />

          <QuestionResponse
            questionNumber="65"
            questionText="Please rate the potential conflict of interest risk? (document in the working file)"
            response={formData.conflict_interest_risk_rating_q65}
            onResponseChange={(value) => onFieldChange('conflict_interest_risk_rating_q65', value)}
            responseOptions={[
              { value: 'high', label: 'High' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'low', label: 'Low' }
            ]}
          />

          <h4 className="text-md font-semibold text-blue-800 mb-4 mt-8">Competence:</h4>

          <FormInput
            label="66. Indicate the number of years of experience the engagement partner has in the entity's industry."
            type="number"
            value={formData.engagement_partner_industry_experience}
            onChange={(value) => onFieldChange('engagement_partner_industry_experience', value)}
            placeholder="Years of experience"
          />

          <FormSelect
            label="67. Is this engagement subject to partner rotation requirements?"
            value={formData.engagement_partner_rotation_required}
            onChange={(value) => onFieldChange('engagement_partner_rotation_required', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' },
              { value: 'N/A', label: 'N/A' }
            ]}
            placeholder="Select..."
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              68. Does the entity have significant activities related to any of the following areas:
            </label>
            <div className="space-y-2 mt-2">
              {[
                'Acquisition accounting',
                'Reorganization',
                'Restructuring',
                'Use of derivatives',
                'Debt covenants',
                'Other (specify)'
              ].map((activity, index) => (
                <div key={index} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`activity_${index}`}
                    checked={formData.entity_significant_activities_areas?.includes(activity) || false}
                    onChange={(e) => {
                      const activities = formData.entity_significant_activities_areas || [];
                      if (e.target.checked) {
                        onFieldChange('entity_significant_activities_areas', [...activities, activity]);
                      } else {
                        onFieldChange('entity_significant_activities_areas', activities.filter(a => a !== activity));
                      }
                    }}
                    className="mr-2"
                  />
                  <label htmlFor={`activity_${index}`} className="text-sm text-gray-700">
                    {activity}
                  </label>
                </div>
              ))}
            </div>
            {formData.entity_significant_activities_areas?.includes('Other (specify)') && (
              <FormTextarea
                label="Please specify other activities:"
                value={formData.entity_activities_other_specify}
                onChange={(value) => onFieldChange('entity_activities_other_specify', value)}
                rows={2}
                placeholder="Please specify other activities..."
                className="mt-2"
              />
            )}
          </div>

          <QuestionResponse
            questionNumber="75"
            questionText="Does the engagement team, including appropriate industry and specialty experts who will be part of the team, have the relevant experience and competence and sufficient available time; to handle the engagement?"
            response={formData.engagement_team_competence_assessment}
            onResponseChange={(value) => onFieldChange('engagement_team_competence_assessment', value)}
            responseOptions={[
              { value: 'high', label: 'High' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'low', label: 'Low' }
            ]}
          />
        </div>
      </FormGroup>
    </div>
  );
};

// ================================
// 6. ADDITIONAL CONTINUANCE SECTION
// ================================

export const AdditionalContinuanceSection: React.FC<SectionProps> = ({ formData, onFieldChange }) => {
  return (
    <div className="space-y-8">
      <FormGroup title="Additional Client Continuance Considerations" description="Questions 83-88">
        <div className="space-y-6">
          <QuestionResponse
            questionNumber="83"
            questionText="Compared to the previous year, and based on your enquiries, are there any new circumstances that might impair our independence as auditors of this entity under the Firm's policies or the applicable professional or regulatory independence requirements?"
            response={formData.new_circumstances_impair_independence_q83}
            onResponseChange={(value) => onFieldChange('new_circumstances_impair_independence_q83', value)}
            details={formData.new_circumstances_impair_independence_details}
            onDetailsChange={(value) => onFieldChange('new_circumstances_impair_independence_details', value)}
            showDetails={formData.new_circumstances_impair_independence_q83 === 'yes'}
          />

          <QuestionResponse
            questionNumber="84"
            questionText="Has the entity recently had significant acquisitions?"
            response={formData.entity_recent_significant_acquisitions}
            onResponseChange={(value) => onFieldChange('entity_recent_significant_acquisitions', value)}
            details={formData.entity_acquisitions_details}
            onDetailsChange={(value) => onFieldChange('entity_acquisitions_details', value)}
            showDetails={formData.entity_recent_significant_acquisitions === 'yes'}
          />

          <QuestionResponse
            questionNumber="85"
            questionText="Is there any indication that in the past three years, the entity requested a change in Engagement Leader or staff?"
            response={formData.entity_requested_engagement_leader_change_q85}
            onResponseChange={(value) => onFieldChange('entity_requested_engagement_leader_change_q85', value)}
            details={formData.engagement_leader_change_details}
            onDetailsChange={(value) => onFieldChange('engagement_leader_change_details', value)}
            showDetails={formData.entity_requested_engagement_leader_change_q85 === 'yes'}
          />

          <QuestionResponse
            questionNumber="86"
            questionText="Have we had any disagreement with the entity or communicated a significant matter to the entity's regulator?"
            response={formData.disagreement_entity_regulator_matters_q86}
            onResponseChange={(value) => onFieldChange('disagreement_entity_regulator_matters_q86', value)}
            details={formData.disagreement_regulator_details}
            onDetailsChange={(value) => onFieldChange('disagreement_regulator_details', value)}
            showDetails={formData.disagreement_entity_regulator_matters_q86 === 'yes'}
          />

          <QuestionResponse
            questionNumber="87"
            questionText="Has there been any change in management team of the of the entity within the last year?"
            response={formData.management_team_changes_last_year}
            onResponseChange={(value) => onFieldChange('management_team_changes_last_year', value)}
            details={formData.management_team_changes_details}
            onDetailsChange={(value) => onFieldChange('management_team_changes_details', value)}
            showDetails={formData.management_team_changes_last_year === 'yes'}
          />

          <QuestionResponse
            questionNumber="88"
            questionText="Are there any issues related to payment?"
            response={formData.issues_payment_related_q88}
            onResponseChange={(value) => onFieldChange('issues_payment_related_q88', value)}
            details={formData.payment_issues_details}
            onDetailsChange={(value) => onFieldChange('payment_issues_details', value)}
            showDetails={formData.issues_payment_related_q88 === 'yes'}
          />

          <FormSelect
            label="89. Are there any staffing issues that might affect the audit?"
            value={formData.staffing_issues}
            onChange={(value) => onFieldChange('staffing_issues', value)}
            options={[
              { value: 'Yes', label: 'Yes' },
              { value: 'No', label: 'No' }
            ]}
            placeholder="Select..."
            required
          />
        </div>
      </FormGroup>
    </div>
  );
};

// ================================
// 7. CONCLUSION & SIGNATURE SECTION
// ================================

export const ConclusionSection: React.FC<SectionProps> = ({ formData, onFieldChange }) => {
  return (
    <div className="space-y-6">
      {/* Form fields section */}
      <FormGroup title="Form Administration" description="Complete the initial form details">
        <FormGrid columns={2}>
          <FormInput
            label="Client Name"
            value={formData.name_of_company}
            onChange={(value) => onFieldChange('name_of_company', value)}
            placeholder="Client name..."
            readOnly={true}
            helperText="Auto-populated from client record"
          />
          
          <FormInput
            label="Period Ended"
            type="date"
            value={formData.period_ended}
            onChange={(value) => onFieldChange('period_ended', value)}
            required
          />
          
          <FormInput
            label="Prepared By"
            value={formData.prepared_by}
            onChange={(value) => onFieldChange('prepared_by', value)}
            placeholder="Preparer name..."
            readOnly={true}
            helperText="Auto-filled from logged-in user"
          />
          
          <FormInput
            label="Prepared Date"
            type="date"
            value={formData.prepared_date}
            onChange={(value) => onFieldChange('prepared_date', value)}
            required
          />
          
          <FormInput
            label="Reviewed By"
            value={formData.reviewed_by_1}
            onChange={(value) => onFieldChange('reviewed_by_1', value)}
            placeholder="Assigned during review workflow..."
            readOnly={true}
            helperText="Auto-assigned when submitted for review"
          />
          
          <FormInput
            label="Review Date"
            type="date"
            value={formData.reviewed_date_1}
            onChange={(value) => onFieldChange('reviewed_date_1', value)}
            readOnly={true}
            helperText="Auto-filled during review"
          />
          
          <FormInput
            label="Partner Name"
            value={formData.partner_name || ''}
            onChange={(value) => onFieldChange('partner_name', value)}
            placeholder="Partner approval pending..."
            readOnly={true}
            helperText="Auto-filled when partner approves/rejects"
          />
          
          <FormInput
            label="Partner Approval Date"
            type="date"
            value={formData.partner_date || ''}
            onChange={(value) => onFieldChange('partner_date', value)}
            readOnly={true}
            helperText="Auto-filled on approval/rejection"
          />
        </FormGrid>
      </FormGroup>

      {/* Overall Assessment */}
      <FormGroup title="Overall Assessment" description="Provide final assessment and recommendations">
        <div className="space-y-6">
          <FormSelect
            label="Overall Assessment - Acceptance"
            value={formData.overall_assessment_acceptance}
            onChange={(value) => onFieldChange('overall_assessment_acceptance', value)}
            options={[
              { value: 'acceptable', label: 'Acceptable' },
              { value: 'acceptable_with_conditions', label: 'Acceptable with Conditions' },
              { value: 'not_acceptable', label: 'Not Acceptable' }
            ]}
            placeholder="Select assessment..."
            required
          />

          <FormSelect
            label="Overall Assessment - Independence"
            value={formData.overall_assessment_independence}
            onChange={(value) => onFieldChange('overall_assessment_independence', value)}
            options={[
              { value: 'satisfactory', label: 'Satisfactory' },
              { value: 'requires_attention', label: 'Requires Attention' },
              { value: 'unsatisfactory', label: 'Unsatisfactory' }
            ]}
            placeholder="Select assessment..."
            required
          />

          <FormSelect
            label="Overall Assessment - Competence"
            value={formData.overall_assessment_competence}
            onChange={(value) => onFieldChange('overall_assessment_competence', value)}
            options={[
              { value: 'sufficient', label: 'Sufficient' },
              { value: 'adequate_with_support', label: 'Adequate with Support' },
              { value: 'insufficient', label: 'Insufficient' }
            ]}
            placeholder="Select assessment..."
            required
          />

          <FormSelect
            label="Overall Risk Rating"
            value={formData.overall_assessment_risk_rating}
            onChange={(value) => onFieldChange('overall_assessment_risk_rating', value)}
            options={[
              { value: 'low', label: 'Low' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'high', label: 'High' }
            ]}
            placeholder="Select risk rating..."
            required
          />

          <FormSelect
            label="Recommendation (Accept/Continue)"
            value={formData.recommendation_accept_continue}
            onChange={(value) => onFieldChange('recommendation_accept_continue', value)}
            options={[
              { value: 'accept', label: 'Accept' },
              { value: 'continue', label: 'Continue' },
              { value: 'decline', label: 'Decline' },
              { value: 'accept_with_conditions', label: 'Accept with Conditions' }
            ]}
            placeholder="Select recommendation..."
            required
          />

          <FormTextarea
            label="Specific Conditions or Restrictions (if applicable)"
            value={formData.specific_conditions_restrictions}
            onChange={(value) => onFieldChange('specific_conditions_restrictions', value)}
            rows={3}
            placeholder="Specify any conditions or restrictions..."
          />
        </div>
      </FormGroup>

      {/* Final Conclusion */}
      <FormGroup title="Final Conclusion" description="Provide comprehensive conclusion">
        <FormTextarea
          label="90. Final Assessment and Conclusion:"
          value={formData.conclusion}
          onChange={(value) => onFieldChange('conclusion', value)}
          rows={6}
          placeholder="Provide a comprehensive conclusion regarding client acceptance and engagement continuance, including rationale for the decision and any key considerations..."
          required
        />
        
        <FormTextarea
          label="Justification for Accept/Reject Decision:"
          value={formData.decision_justification}
          onChange={(value) => onFieldChange('decision_justification', value)}
          rows={4}
          placeholder="Provide detailed justification for the acceptance or rejection decision..."
          required
        />
      </FormGroup>
    </div>
  );
};