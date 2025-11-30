// Client Acceptance Form Types
// Extracted from ClientSetup.tsx for better type safety and reusability

// ================================
// CORE FORM DATA INTERFACES
// ================================

export interface ClientAcceptanceFormData {
  // Header Information
  client: string;
  status?: 'Draft' | 'Under Review' | 'Approved' | 'Rejected';
  period_ended: string;
  prepared_by: string;
  prepared_date: string;
  reviewed_by_1: string; // Maps to backend's reviewed_by
  reviewed_date_1: string; // Maps to backend's reviewed_date
  
  // General Information
  name_of_company: string;
  date_of_incorporation: string;
  registered_office: string;
  location_of_principal_office: string;
  nature_of_ownership: string;
  nature_of_ownership_other?: string;
  business_sector: string;
  business_sector_other?: string;
  primary_activity: string;
  secondary_activity: string;
  key_products_services: string;
  position_in_industry: string;
  major_competitors_details: string;
  company_secretaries: string;
  accounting_period: string;
  specialised_accounting_policies: string;
  specialised_laws_regulations_general: string;
  certificate_of_incorporation: File | null;

  // CLIENT MATTERS Environment Questions (1-6)
  client_specialist_legal_environment: string;
  client_economic_downturn_operations: string;
  client_public_interest_entity: string;
  client_entity_structure_complexity: string;
  client_complex_tax_arrangements: string;
  client_media_portrayal_concerns: string;
  
  // Ownership and Management Questions (7-10)
  ownership_management_concerns_q7: string;
  ownership_management_concerns_details: string;
  personality_profiles_management_q8: string;
  personality_profiles_management_details: string;
  management_competence_concerns_q9: string;
  management_competence_details_q9: string;
  ownership_changes_q10: string;
  ownership_changes_details: string;
  
  // Additional Ownership and Management Questions (11-19)
  integrity_business_reputation_q11: string;
  integrity_business_reputation_details: string;
  dominant_individual_q12: string;
  dominant_individual_details: string;
  attitude_aggressive_interpretation_q13: string;
  attitude_aggressive_details: string;
  unreliable_accounting_estimates_q14: string;
  unreliable_estimates_details: string;
  internal_control_attitude_q15: string;
  internal_control_attitude_details: string;
  internal_audit_unit_q16: string;
  internal_controls_circumvented_q17: string;
  internal_controls_circumvented_details: string;
  management_turnover_impact_q18: string;
  management_turnover_details: string;
  ineffective_internal_control_q19: string;
  ineffective_control_details: string;
  
  // Overall Assessment Questions (20-22)
  entity_integrity_risk_q20: string;
  entity_integrity_details: string;
  client_risk_rating_q21: string;
  partner_risk_reduction_plans_q22: string;
  partner_risk_reduction_details: string;
  
  // Complex data structures
  principal_shareholders: PrincipalShareholder[];
  directors: Director[];
  key_management: KeyManagement[];
  related_parties: RelatedParty[];
  
  // Additional fields
  specialised_laws_regulations: string;
  specialist_legal_environment: string;
  specialist_legal_requirements: string;
  economic_downturn_industry: string;
  public_interest_entity: string;
  entity_structure_complexity: string;
  complex_tax_arrangements: string;
  entity_operations_tax_arrangements: string;
  media_portrayal_concerns: string;
  ownership_management_concerns: string;
  personality_profiles_concerns: string;
  management_competence_concerns: string;
  management_competence_details: string;
  ownership_changes: string;
  integrity_business_reputation_concerns: string;
  dominant_individual_influence: string;
  attitude_aggressive_interpretation: string;
  unreliable_accounting_estimates: string;
  
  // Financial and operational fields
  entity_annual_turnover: string;
  entity_gross_assets: string;
  entity_annual_expense: string;
  entity_total_staff: string;
  financial_viability_dependent: string;
  entity_financial_reporting_framework: string;
  
  // Independence and conflicts
  independence_risk_rating: string;
  independence_threats_identified: string;
  independence_safeguards_implemented: string;
  audit_engagement_team_independence: string;
  client_audit_fees_percentage: string;
  conflict_interest_risk_rating: string;
  
  // Critical acceptance fields (ISA 220 requirements)
  overall_client_risk: string; // Q20 - High/Medium/Low dropdown
  previous_auditor_clearance: string; // Q26 - Yes/No
  special_accounting_policies: string; // Q37b - Yes/No
  staffing_issues: string; // Q89 - Yes/No
  
  // Reliance Questions (23-24)
  financial_statements_used_by_inactive_owners: string;
  financial_statements_for_obligations: string;
  
  // Additional Acceptance Evaluation Questions (25-46)
  client_changed_auditors: string;
  concerns_previous_auditors: string;
  client_significant_litigation: string;
  firm_litigation_with_client: string;
  entity_money_laundering_exposure: string;
  client_money_laundering_indicators: string;
  client_operations_integrity_concerns: string;
  regulatory_issues_press_reports: string;
  management_letter_exists: string;
  going_concern_inappropriate: string;
  going_concern_considerations?: string[];
  entity_annual_turnover_q35: string;
  entity_gross_assets_q35: string;
  entity_annual_expense_q35: string;
  entity_total_staff_q35: string;
  financial_viability_future_plans: string;
  entity_financial_reporting_framework_q37: string;
  qualified_audit_reports_delays: string;
  accounting_policies_integrity_doubt: string;
  client_complex_group_structure: string;
  significant_related_party_transactions: string;
  concerns_related_party_transactions: string;
  related_party_complexity_integrity: string;
  client_overseas_interests: string;
  tax_complexities_accounting: string;
  inappropriate_scope_limitation: string;
  
  // FIRM MATTERS - Legal and Regulatory Questions (47-82)
  client_firm_income_15_percent: string;
  audit_fee_10_percent: string;
  client_fee_payment_concerns: string;
  significant_time_fee_constraints: string;
  firm_deferred_credit_unpaid_fees: string;
  non_audit_services_independence: string;
  partner_family_financial_interest: string;
  staff_family_financial_interest: string;
  former_partner_staff_client_role: string;
  commission_contingent_fee_arrangement: string;
  partner_shares_on_trust: string;
  conflicts_of_interest_existing_client: string;
  conflicts_of_interest_details: string;
  conflicts_other_services_independence: string;
  other_services_independence_details: string;
  partners_staff_potential_employment: string;
  former_partner_client_employee: string;
  acceptance_independence_violation: string;
  acceptance_conflict_of_interest: string;
  independence_risk_rating_q64: string;
  conflict_interest_risk_rating_q65: string;
  engagement_partner_industry_experience: string;
  engagement_partner_rotation_required: string;
  experts_engagement_quality_reviewer_required: string;
  entity_significant_activities_areas?: string[];
  entity_activities_other_specify: string;
  concerns_professional_staff_availability: string;
  risk_insufficient_knowledge_experience: string;
  engagement_require_experts_reviewer: string;
  experts_reviewer_details: string;
  special_licenses_permits_required: string;
  special_licenses_details: string;
  staffing_matters_reject_engagement: string;
  consultation_required_q74: string;
  consultation_details: string;
  engagement_team_competence_assessment: string;
  communicated_previous_auditor: string;
  predecessor_auditor_concerns: string;
  previous_auditors_not_reappointed: string;
  high_frequency_changing_auditors: string;
  firms_refused_services: string;
  previous_auditor_issues_decline: string;
  management_payment_concerns: string;
  
  // Additional Client Continuance Considerations (Questions 83-88)
  new_circumstances_impair_independence_q83: string;
  new_circumstances_impair_independence_details: string;
  entity_recent_significant_acquisitions: string;
  entity_acquisitions_details: string;
  entity_requested_engagement_leader_change_q85: string;
  engagement_leader_change_details: string;
  disagreement_entity_regulator_matters_q86: string;
  disagreement_regulator_details: string;
  management_team_changes_last_year: string;
  management_team_changes_details: string;
  issues_payment_related_q88: string;
  payment_issues_details: string;
  
  // Additional fields
  concerns_entity_adequate_records: string;
  engagement_require_experts: string;
  special_licenses_required: string;
  staffing_matters_indicate_rejection: string;
  legal_regulatory_compliance: string;
  litigation_claims_assessments: string;
  regulatory_investigation_concerns: string;
  compliance_laws_regulations: string;
  legal_matters_affect_audit: string;
  regulatory_requirements_expertise: string;
  overall_client_acceptance_assessment: string;
  consultation_required: string;
  dealings_predecessor_concerns: string;
  issues_suggest_decline_appointment: string;
  concerns_management_payment_ability: string;
  new_circumstances_impair_independence: string;
  entity_significant_acquisitions: string;
  entity_requested_engagement_leader_change: string;
  disagreement_entity_regulator_matters: string;
  management_team_changes: string;
  issues_payment_related: string;
  issues_adequately_staff_audit: string;
  
  // Overall Assessment sections
  overall_assessment_acceptance: string;
  overall_assessment_independence: string;
  overall_assessment_competence: string;
  overall_assessment_resources: string;
  overall_assessment_risk_rating: string;
  recommendation_accept_continue: string;
  specific_conditions_restrictions: string;
  
  // Conclusion and approval
  conclusion: string;
  decision_justification: string; // Justification for the accept/reject decision
  partner_name: string;
  partner_date: string;
}

// ================================
// COMPLEX DATA STRUCTURES
// ================================

export interface PrincipalShareholder {
  name_address: string;
  percentage: string;
  active_in_business: string;
}

export interface Director {
  name_address: string;
  executive_responsibility: string;
  other_relevant_info: string;
}

export interface KeyManagement {
  name: string;
  position_responsibility: string;
  other_relevant_info: string;
}

export interface RelatedParty {
  name: string;
  relationship: string;
  nature_transactions_pricing: string;
}

// ================================
// FORM NAVIGATION & STRUCTURE
// ================================

export interface FormSection {
  id: string;
  title: string;
  description: string;
}

// ================================
// CLIENT MANAGEMENT
// ================================

export interface SavedClient {
  id?: string;
  name_of_company?: string;
  name?: string;
  business_sector?: string;
  date_of_incorporation?: string;
  registered_office?: string;
  location_of_principal_office?: string;
  nature_of_ownership?: string;
  nature_of_ownership_other?: string;
  business_sector_other?: string;
  primary_activity?: string;
  secondary_activity?: string;
  key_products_services?: string;
  position_in_industry?: string;
  major_competitors_details?: string;
  company_secretaries?: string;
  accounting_period?: string;
  certificate_of_incorporation_base64?: string;
  certificate_of_incorporation_filename?: string;
  status?: string;
  created_at?: string;
  draft?: ClientDraft;
  lastDraftSaved?: string;
}

export interface ClientDraft extends ClientAcceptanceFormData {
  isDraft: boolean;
  lastSaved: string;
  currentSection: number;
  certificate_of_incorporation_base64?: string;
  certificate_of_incorporation_filename?: string;
}

// ================================
// VALIDATION
// ================================

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface ValidationErrors {
  [key: string]: string;
}

// ================================
// API INTEGRATION
// ================================

export interface OwnershipType {
  id: number;
  name: string;
}

export interface BusinessSector {
  id: number;
  name: string;
}

export interface ChecklistInstance {
  clientId?: number;
  profileId?: number;
  instanceId?: number;
}

// ================================
// UI STATE MANAGEMENT
// ================================

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
export type ApiStatus = 'idle' | 'initializing' | 'ready' | 'error';

// ================================
// FORM ELEMENT PROPS
// ================================

export interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'date' | 'number' | 'email';
  placeholder?: string;
  required?: boolean;
  className?: string;
  disabled?: boolean;
  readOnly?: boolean;
  helperText?: string;
}

export interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  required?: boolean;
  className?: string;
  disabled?: boolean;
  readOnly?: boolean;
  helperText?: string;
}

export interface FormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  required?: boolean;
  className?: string;
  disabled?: boolean;
  readOnly?: boolean;
  helperText?: string;
}

export interface FormFileUploadProps {
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  acceptedFormats?: string;
  maxSize?: number;
  required?: boolean;
  className?: string;
}

// ================================
// CONSTANTS
// ================================

export const FORM_SECTIONS: FormSection[] = [
  { id: 'general', title: 'General Information', description: 'Company details and incorporation' },
  { id: 'ownership', title: 'Ownership', description: 'Shareholders, directors, and key management' },
  { id: 'acceptance', title: 'Client Matters Evaluation', description: 'Client acceptance assessment' },
  { id: 'reliance', title: 'Reliance Evaluation', description: 'Client acceptance evaluation' },
  { id: 'legal', title: 'Firm Matters Evaluation', description: 'FIRM MATTERS acceptance evaluation' },
  { id: 'continuance', title: 'Additional Continuance', description: 'Additional client continuance considerations' },
  { id: 'conclusion', title: 'Conclusion & Signature', description: 'Final assessment and approval' }
];

// ================================
// STYLING CONSTANTS
// ================================

export const FORM_STYLES = {
  input: "w-full px-4 py-3 border border-gray-400 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
  select: "w-full px-4 py-3 border border-gray-400 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
  textarea: "w-full px-4 py-3 border border-gray-400 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical",
  label: "block text-sm font-medium text-gray-700 mb-2",
  section: "bg-white p-8 rounded-xl shadow-sm border border-gray-200",
  sectionHeader: "text-lg font-semibold text-gray-900 mb-6",
  grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
} as const;

// ================================
// UTILITY TYPES
// ================================

export type FormFieldName = keyof ClientAcceptanceFormData;
export type FormFieldValue = string | File | null | string[] | PrincipalShareholder[] | Director[] | KeyManagement[] | RelatedParty[];