/**
 * TypeScript types for Client Acceptance API
 * Matches Django backend ClientAcceptance model exactly
 */

// ================================
// API REQUEST/RESPONSE TYPES
// ================================

export interface ClientAcceptanceAPIPayload {
  // Core relationships - INTEGER FK (not string!)
  client: number;
  firm?: number | null;
  
  // Status
  status?: 'Draft' | 'Under Review' | 'Approved' | 'Rejected';
  
  // Metadata
  prepared_by?: number | null;
  prepared_date: string; // ISO date string YYYY-MM-DD
  period_ended: string; // ISO date string YYYY-MM-DD
  
  reviewed_by?: number | null;
  reviewed_date?: string | null;
  
  partner_approved_by?: number | null;
  partner_approval_date?: string | null;
  
  // SECTION 2: Environment (Q1-Q6)
  specialist_legal_environment?: 'Yes' | 'No' | '';
  specialist_legal_details?: string;
  
  economic_downturn_issue?: 'Yes' | 'No' | '';
  economic_downturn_details?: string;
  
  is_public_interest_entity?: string; // Can be 'Yes', 'No', 'Subsidiary of PIE'
  
  complex_entity_structure?: 'Yes' | 'No' | '';
  complex_structure_details?: string;
  
  complex_tax_arrangements?: 'Yes' | 'No' | '';
  negative_media_portrayal?: 'Yes' | 'No' | '';
  
  // SECTION 3: Ownership & Management (Q7-Q19)
  ownership_concerns?: 'Yes' | 'No' | '';
  personality_risk?: 'Yes' | 'No' | '';
  management_competence_concerns?: 'Yes' | 'No' | '';
  ownership_changes_expected?: 'Yes' | 'No' | '';
  integrity_concerns?: 'Yes' | 'No' | '';
  
  dominant_individual_risk?: 'Yes' | 'No' | '';
  dominant_individual_risk_details?: string;
  
  aggressive_accounting?: 'Yes' | 'No' | '';
  unreliable_accounting_history?: 'Yes' | 'No' | '';
  internal_control_concerns?: 'Yes' | 'No' | '';
  has_internal_audit?: 'Yes' | 'No' | '';
  internal_controls_circumvented?: 'Yes' | 'No' | '';
  management_turnover_impact?: 'Yes' | 'No' | '';
  internal_control_ineffectiveness?: 'Yes' | 'No' | '';
  
  // SECTION 4: Overall Assessment (Q20-Q22) - REQUIRED
  overall_client_risk: 'High' | 'Medium' | 'Low'; // REQUIRED
  overall_risk_justification?: string;
  
  client_risk_rating?: 'High' | 'Medium' | 'Low' | '';
  partner_risk_reduction_agreed?: 'Yes' | 'No' | '';
  
  // SECTION 5: Reliance (Q23-Q24)
  statements_for_non_active_owners?: 'Yes' | 'No' | '';
  regulatory_credit_obligations?: 'Yes' | 'No' | '';
  
  // SECTION 6: Legal & Regulatory (Q25-Q33)
  frequent_auditor_changes?: 'Yes' | 'No' | '';
  auditor_change_reasons?: string;
  
  previous_auditor_clearance: 'Yes' | 'No'; // REQUIRED - ISA 510
  
  significant_litigation?: 'Yes' | 'No' | '';
  firm_litigation_with_client?: 'Yes' | 'No' | '';
  money_laundering_exposure?: 'Yes' | 'No' | '';
  client_money_laundering_indicators?: 'Yes' | 'No' | '';
  client_reputation_concerns?: 'Yes' | 'No' | '';
  legal_regulatory_issues?: 'Yes' | 'No' | '';
  has_management_letter?: 'Yes' | 'No' | '';
  
  // SECTION 7: Financial Condition (Q34-Q36)
  going_concern_indicators?: string;
  
  entity_annual_turnover?: number | null; // DecimalField
  entity_gross_assets?: number | null; // DecimalField
  entity_annual_expense?: number | null; // DecimalField
  entity_total_staff?: number | null; // PositiveIntegerField
  
  financial_viability_dependent?: 'Yes' | 'No' | '';
  financial_viability_details?: string;
  
  // SECTION 8: Accounting & Audit (Q37-Q46)
  financial_reporting_framework?: string;
  special_accounting_policies?: 'Yes' | 'No' | '';
  
  qualified_reports_or_delays?: 'Yes' | 'No' | '';
  accounting_policies_integrity_doubt?: 'Yes' | 'No' | '';
  part_of_complex_group?: 'Yes' | 'No' | '';
  related_party_transactions?: 'Yes' | 'No' | '';
  related_party_concerns?: 'Yes' | 'No' | '';
  related_party_complexity?: 'Yes' | 'No' | '';
  client_trade_overseas?: 'Yes' | 'No' | '';
  
  tax_complexities?: 'Yes' | 'No' | '';
  tax_complexity_details?: string;
  
  inappropriate_scope_limitation?: 'Yes' | 'No' | '';
  
  // SECTION 9: Independence (Q47-Q65) - CRITICAL REQUIRED
  client_15_percent_income?: 'Yes' | 'No' | '';
  audit_fee_10_percent?: 'Yes' | 'No' | '';
  client_fee_concerns?: 'Yes' | 'No' | '';
  time_fee_constraints?: 'Yes' | 'No' | '';
  deferred_unpaid_fees?: 'Yes' | 'No' | '';
  non_audit_services_concern?: 'Yes' | 'No' | '';
  partner_family_relationships?: 'Yes' | 'No' | '';
  team_relationships?: 'Yes' | 'No' | '';
  former_staff_at_client?: 'Yes' | 'No' | '';
  commission_contingent_fee?: 'Yes' | 'No' | '';
  shares_held_on_trust?: 'Yes' | 'No' | '';
  
  conflicts_of_interest?: 'Yes' | 'No' | '';
  conflicts_list?: string;
  
  other_services_independence_impact?: 'Yes' | 'No' | '';
  other_services_details?: string;
  
  team_employment_potential?: 'Yes' | 'No' | '';
  former_partner_at_client?: 'Yes' | 'No' | '';
  
  // BLOCKING FIELDS - REQUIRED
  acceptance_independence_violation: 'Yes' | 'No'; // REQUIRED - BLOCKING
  acceptance_conflict_of_interest: 'Yes' | 'No'; // REQUIRED - BLOCKING
  
  independence_risk_rating: 'High' | 'Medium' | 'Low'; // REQUIRED
  conflict_of_interest_risk_rating: 'High' | 'Medium' | 'Low'; // REQUIRED
  
  // SECTION 10: Competence (Q66-Q73)
  partner_industry_experience_years?: number | null; // PositiveIntegerField
  partner_rotation_required?: 'Yes' | 'No' | '';
  
  significant_activities?: 'Yes' | 'No' | '';
  significant_activities_details?: string;
  
  staff_availability_concerns?: 'Yes' | 'No' | '';
  staff_availability_details?: string;
  
  insufficient_knowledge_risk?: 'Yes' | 'No' | '';
  insufficient_knowledge_details?: string;
  
  experts_or_quality_reviewer_required?: 'Yes' | 'No' | '';
  experts_required_details?: string;
  
  special_licenses_required?: 'Yes' | 'No' | '';
  engagement_should_not_be_accepted?: 'Yes' | 'No' | '';
  
  // SECTION 11: Consultations (Q74)
  consultation_required?: 'Yes' | 'No' | '';
  consultation_details?: string;
  
  // SECTION 12: Team Assessment (Q75) - REQUIRED
  team_has_competence_time: 'Yes' | 'No'; // REQUIRED - BLOCKING
  team_competence_details?: string;
  
  // SECTION 13: Previous Auditors (Q76-Q82)
  communicated_with_previous_auditor?: 'Yes' | 'No' | '';
  predecessor_concerns?: 'Yes' | 'No' | '';
  reasons_for_non_reappointment?: string;
  high_auditor_change_frequency?: 'Yes' | 'No' | '';
  firms_refused_services?: 'Yes' | 'No' | '';
  issues_from_predecessor?: 'Yes' | 'No' | '';
  payment_ability_concerns?: 'Yes' | 'No' | '';
  
  // SECTION 14: Continuance (Q83-Q89)
  new_independence_issues?: 'Yes' | 'No' | '';
  new_independence_details?: string;
  
  recent_acquisitions?: 'Yes' | 'No' | '';
  entity_requested_staff_change?: 'Yes' | 'No' | '';
  disagreement_or_regulator_communication?: 'Yes' | 'No' | '';
  management_team_change?: 'Yes' | 'No' | '';
  audit_fee_payment_issues?: 'Yes' | 'No' | '';
  staffing_issues?: 'Yes' | 'No' | '';
  
  // CONCLUSION - REQUIRED
  conclusion_summary: string; // REQUIRED
  decision_justification?: string;
}

export interface ClientAcceptanceAPIResponse extends ClientAcceptanceAPIPayload {
  id: number;
  created_at: string;
  updated_at: string;
  
  // Nested serializers
  client_details?: {
    id: number;
    client_name: string;
    business_sector: string;
    industry?: string;
    primary_activity?: string;
    registered_office?: string;
    date_of_incorporation?: string;
    company_registration_number?: string;
    tax_identification_number?: string;
    annual_turnover?: number;
    gross_assets?: number;
    total_employees?: number;
    shareholders?: Array<Record<string, unknown>>;
    directors?: Array<Record<string, unknown>>;
    key_management?: Array<Record<string, unknown>>;
    competitors?: Array<Record<string, unknown>>;
    related_parties?: Array<Record<string, unknown>>;
    [key: string]: unknown; // Allow additional fields
  };
  
  prepared_by_details?: {
      id: number;
      username: string;
      email: string;
      first_name: string;
      last_name: string;
      full_name: string;
  };
  
  reviewed_by_details?: {
    id: number | string;
    username: string;
    email: string;
    full_name?: string;
    role?: string;
  } | null;

  partner_approved_by_details?: {
    id: number | string;
    username: string;
    email: string;
    full_name?: string;
    role?: string;
  } | null;
}

// ================================
// HELPER TYPES
// ================================

export interface ClientAcceptanceListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: ClientAcceptanceAPIResponse[];
}

export interface APIError {
  detail?: string;
  [key: string]: unknown;
}

// ================================
// DATA TRANSFORMATION HELPERS
// ================================

/**
 * Transform form data to API payload
 * Ensures correct data types for backend
 */
export const transformFormToAPI = (formData: Record<string, unknown>): ClientAcceptanceAPIPayload => {
  return {
    // Core - ensure integer
    client: parseInt(String(formData.client), 10),
    firm: formData.firm ? parseInt(String(formData.firm), 10) : null,
    
    // Dates - ensure ISO format
    prepared_date: String(formData.prepared_date),
    period_ended: String(formData.period_ended),
    
    // Status
    status: (formData.status as 'Draft' | 'Under Review' | 'Approved' | 'Rejected') || 'Draft',
    
    // Financial fields - ensure numbers or null
    entity_annual_turnover: formData.entity_annual_turnover 
      ? parseFloat(String(formData.entity_annual_turnover)) 
      : null,
    entity_gross_assets: formData.entity_gross_assets 
      ? parseFloat(String(formData.entity_gross_assets)) 
      : null,
    entity_annual_expense: formData.entity_annual_expense 
      ? parseFloat(String(formData.entity_annual_expense)) 
      : null,
    entity_total_staff: formData.entity_total_staff 
      ? parseInt(String(formData.entity_total_staff), 10) 
      : null,
    
    partner_industry_experience_years: formData.partner_industry_experience_years
      ? parseInt(String(formData.partner_industry_experience_years), 10)
      : null,
    
    // All other fields pass through
    ...formData,
  } as ClientAcceptanceAPIPayload;
};

/**
 * Transform API response to form data
 * Ensures form-friendly data types
 */
export const transformAPIToForm = (apiData: ClientAcceptanceAPIResponse): Record<string, unknown> => {
  return {
    ...apiData,
    // Convert numbers to strings for form inputs
    entity_annual_turnover: apiData.entity_annual_turnover?.toString() || '',
    entity_gross_assets: apiData.entity_gross_assets?.toString() || '',
    entity_annual_expense: apiData.entity_annual_expense?.toString() || '',
    entity_total_staff: apiData.entity_total_staff?.toString() || '',
    partner_industry_experience_years: apiData.partner_industry_experience_years?.toString() || '',
    
    // Ensure all Yes/No fields have values
    specialist_legal_environment: apiData.specialist_legal_environment || '',
    economic_downturn_issue: apiData.economic_downturn_issue || '',
    // ... (other fields default to empty string if null)
  };
};
