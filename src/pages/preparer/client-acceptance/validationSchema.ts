/**
 * Formik Validation Schema for Client Acceptance Form
 * Based on ISA 220 requirements and backend ClientAcceptance model
 */

import * as Yup from 'yup';

// ================================
// REUSABLE FIELD VALIDATORS
// ================================

const yesNoField = Yup.string()
  .oneOf(['Yes', 'No'], 'Must be either Yes or No')
  .nullable();

const yesNoRequiredField = Yup.string()
  .oneOf(['Yes', 'No'], 'Must be either Yes or No')
  .required('This field is required');

const riskRatingField = Yup.string()
  .oneOf(['High', 'Medium', 'Low'], 'Must be High, Medium, or Low')
  .nullable();

const riskRatingRequiredField = Yup.string()
  .oneOf(['High', 'Medium', 'Low'], 'Must be High, Medium, or Low')
  .required('This field is required');

const textField = Yup.string().nullable();
const textRequiredField = Yup.string().required('This field is required');

const decimalField = Yup.number()
  .min(0, 'Must be a positive number')
  .nullable()
  .transform((value, originalValue) => 
    originalValue === '' ? null : value
  );

const integerField = Yup.number()
  .integer('Must be a whole number')
  .min(0, 'Must be a positive number')
  .nullable()
  .transform((value, originalValue) => 
    originalValue === '' ? null : value
  );

// ================================
// MAIN VALIDATION SCHEMA
// ================================

export const clientAcceptanceValidationSchema = Yup.object().shape({
  // ========================================
  // CORE METADATA (Required)
  // ========================================
  client: Yup.number()
    .required('Client is required')
    .positive('Invalid client ID'),
  
  prepared_date: Yup.date()
    .required('Prepared date is required')
    .max(new Date(), 'Prepared date cannot be in the future'),
  
  period_ended: Yup.date()
    .required('Period ended date is required'),
  
  // ========================================
  // SECTION 2: Environment (Q1-Q6)
  // ========================================
  specialist_legal_environment: yesNoField,
  specialist_legal_details: textField,
  
  economic_downturn_issue: yesNoField,
  economic_downturn_details: textField,
  
  is_public_interest_entity: textField, // Can be 'Yes', 'No', or 'Subsidiary of PIE'
  
  complex_entity_structure: yesNoField,
  complex_structure_details: textField,
  
  complex_tax_arrangements: yesNoField,
  negative_media_portrayal: yesNoField,
  
  // ========================================
  // SECTION 3: Ownership & Management (Q7-Q19)
  // ========================================
  ownership_concerns: yesNoField,
  personality_risk: yesNoField,
  management_competence_concerns: yesNoField,
  ownership_changes_expected: yesNoField,
  integrity_concerns: yesNoField,
  
  dominant_individual_risk: yesNoField,
  dominant_individual_risk_details: textField,
  
  aggressive_accounting: yesNoField,
  unreliable_accounting_history: yesNoField,
  internal_control_concerns: yesNoField,
  has_internal_audit: yesNoField,
  internal_controls_circumvented: yesNoField,
  management_turnover_impact: yesNoField,
  internal_control_ineffectiveness: yesNoField,
  
  // ========================================
  // SECTION 4: Overall Assessment (Q20-Q22) - CRITICAL
  // ========================================
  overall_client_risk: riskRatingRequiredField,
  overall_risk_justification: textField,
  
  client_risk_rating: riskRatingField,
  partner_risk_reduction_agreed: yesNoField,
  
  // ========================================
  // SECTION 5: Reliance (Q23-Q24)
  // ========================================
  statements_for_non_active_owners: yesNoField,
  regulatory_credit_obligations: yesNoField,
  
  // ========================================
  // SECTION 6: Legal & Regulatory (Q25-Q33)
  // ========================================
  frequent_auditor_changes: yesNoField,
  auditor_change_reasons: textField,
  
  previous_auditor_clearance: yesNoRequiredField, // CRITICAL - ISA 510
  
  significant_litigation: yesNoField,
  firm_litigation_with_client: yesNoField,
  money_laundering_exposure: yesNoField,
  client_money_laundering_indicators: yesNoField,
  client_reputation_concerns: yesNoField,
  legal_regulatory_issues: yesNoField,
  has_management_letter: yesNoField,
  
  // ========================================
  // SECTION 7: Financial Condition (Q34-Q36)
  // ========================================
  going_concern_indicators: textField,
  
  entity_annual_turnover: decimalField,
  entity_gross_assets: decimalField,
  entity_annual_expense: decimalField,
  entity_total_staff: integerField,
  
  financial_viability_dependent: yesNoField,
  financial_viability_details: textField,
  
  // ========================================
  // SECTION 8: Accounting & Audit (Q37-Q46)
  // ========================================
  financial_reporting_framework: textField,
  special_accounting_policies: yesNoField,
  
  qualified_reports_or_delays: yesNoField,
  accounting_policies_integrity_doubt: yesNoField,
  part_of_complex_group: yesNoField,
  related_party_transactions: yesNoField,
  related_party_concerns: yesNoField,
  related_party_complexity: yesNoField,
  client_trade_overseas: yesNoField,
  
  tax_complexities: yesNoField,
  tax_complexity_details: textField,
  
  inappropriate_scope_limitation: yesNoField,
  
  // ========================================
  // SECTION 9: Independence (Q47-Q65) - CRITICAL
  // ========================================
  client_15_percent_income: yesNoField,
  audit_fee_10_percent: yesNoField,
  client_fee_concerns: yesNoField,
  time_fee_constraints: yesNoField,
  deferred_unpaid_fees: yesNoField,
  non_audit_services_concern: yesNoField,
  partner_family_relationships: yesNoField,
  team_relationships: yesNoField,
  former_staff_at_client: yesNoField,
  commission_contingent_fee: yesNoField,
  shares_held_on_trust: yesNoField,
  
  conflicts_of_interest: yesNoField,
  conflicts_list: textField,
  
  other_services_independence_impact: yesNoField,
  other_services_details: textField,
  
  team_employment_potential: yesNoField,
  former_partner_at_client: yesNoField,
  
  // BLOCKING VALIDATIONS
  acceptance_independence_violation: yesNoRequiredField
    .test(
      'no-independence-violation',
      '❌ Cannot accept engagement: Independence violation identified',
      (value) => value !== 'Yes'
    ),
  
  acceptance_conflict_of_interest: yesNoRequiredField
    .test(
      'no-conflict-of-interest',
      '❌ Cannot accept engagement: Conflict of interest exists',
      (value) => value !== 'Yes'
    ),
  
  independence_risk_rating: riskRatingRequiredField,
  conflict_of_interest_risk_rating: riskRatingRequiredField,
  
  // ========================================
  // SECTION 10: Competence (Q66-Q73)
  // ========================================
  partner_industry_experience_years: integerField,
  partner_rotation_required: yesNoField,
  
  significant_activities: yesNoField,
  significant_activities_details: textField,
  
  staff_availability_concerns: yesNoField,
  staff_availability_details: textField,
  
  insufficient_knowledge_risk: yesNoField,
  insufficient_knowledge_details: textField,
  
  experts_or_quality_reviewer_required: yesNoField,
  experts_required_details: textField,
  
  special_licenses_required: yesNoField,
  engagement_should_not_be_accepted: yesNoField,
  
  // ========================================
  // SECTION 11: Consultations (Q74)
  // ========================================
  consultation_required: yesNoField,
  consultation_details: textField,
  
  // ========================================
  // SECTION 12: Team Assessment (Q75) - CRITICAL
  // ========================================
  team_has_competence_time: yesNoRequiredField
    .test(
      'has-competence',
      '❌ Cannot accept engagement: Team lacks necessary competence or time',
      (value) => value !== 'No'
    ),
  
  team_competence_details: textField,
  
  // ========================================
  // SECTION 13: Previous Auditors (Q76-Q82)
  // ========================================
  communicated_with_previous_auditor: yesNoField,
  predecessor_concerns: yesNoField,
  reasons_for_non_reappointment: textField,
  high_auditor_change_frequency: yesNoField,
  firms_refused_services: yesNoField,
  issues_from_predecessor: yesNoField,
  payment_ability_concerns: yesNoField,
  
  // ========================================
  // SECTION 14: Continuance (Q83-Q89)
  // ========================================
  new_independence_issues: yesNoField,
  new_independence_details: textField,
  
  recent_acquisitions: yesNoField,
  entity_requested_staff_change: yesNoField,
  disagreement_or_regulator_communication: yesNoField,
  management_team_change: yesNoField,
  audit_fee_payment_issues: yesNoField,
  staffing_issues: yesNoField,
  
  // ========================================
  // CONCLUSION (Required)
  // ========================================
  conclusion_summary: textRequiredField,
  decision_justification: textField,
  
  // ========================================
  // STATUS
  // ========================================
  status: Yup.string()
    .oneOf(['Draft', 'Under Review', 'Approved', 'Rejected'])
    .default('Draft'),
});

// ================================
// VALIDATION HELPERS
// ================================

/**
 * Validates a single field and returns error message if any
 */
export const validateField = async (
  fieldName: string,
  value: unknown
): Promise<string | undefined> => {
  try {
    await clientAcceptanceValidationSchema.validateAt(fieldName, { [fieldName]: value });
    return undefined;
  } catch (error) {
    return (error as Error & { message: string }).message;
  }
};

/**
 * Validates entire form and returns all errors
 */
export const validateForm = async (
  values: Record<string, unknown>
): Promise<Record<string, string> | undefined> => {
  try {
    await clientAcceptanceValidationSchema.validate(values, { abortEarly: false });
    return undefined;
  } catch (error) {
    const errors: Record<string, string> = {};
    const validationError = error as { inner?: Array<{ path?: string; message: string }> };
    validationError.inner?.forEach((err) => {
      if (err.path) {
        errors[err.path] = err.message;
      }
    });
    return errors;
  }
};

/**
 * Check if form has blocking validation errors
 * Returns array of blocking errors (independence, conflict, competence)
 */
export const getBlockingErrors = (values: Record<string, unknown>): string[] => {
  const blockingErrors: string[] = [];
  
  if (values.acceptance_independence_violation === 'Yes') {
    blockingErrors.push(
      '❌ Independence Violation: Cannot accept engagement due to independence concerns'
    );
  }
  
  if (values.acceptance_conflict_of_interest === 'Yes') {
    blockingErrors.push(
      '❌ Conflict of Interest: Cannot accept engagement due to existing conflicts'
    );
  }
  
  if (values.team_has_competence_time === 'No') {
    blockingErrors.push(
      '❌ Insufficient Competence: Team lacks necessary capabilities or time'
    );
  }
  
  if (
    values.communicated_with_previous_auditor === 'Yes' &&
    values.previous_auditor_clearance === 'No'
  ) {
    blockingErrors.push(
      '❌ Previous Auditor Clearance: Must obtain clearance before accepting engagement'
    );
  }
  
  return blockingErrors;
};
