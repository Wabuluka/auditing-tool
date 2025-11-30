export interface AuditStrategyDocument {
  // Core identification
  id?: string; // UUID
  engagement: number;
  engagement_name?: string; // Read-only
  status: AuditStrategyStatus;
  introduction: string;
  
  // Engagement terms and references
  engagement_terms_reference: string;
  
  // Scope and responsibilities
  audit_opinion_scope: string;
  fraud_responsibilities: string;
  risk_assessment_approach: string;
  internal_controls_approach: string;
  accounting_policies_evaluation: string;
  fair_presentation_approach: string;
  value_for_money_scope: string;
  group_audit_scope: string;
  other_scope_responsibilities: string;
  going_concern_assessment: string;
  management_responsibilities: string;
  auditor_responsibilities: string;
  
  // Team and approach details
  audit_team_details: string;
  audit_scope_description: string;
  audit_approach_description: string;
  risk_based_approach_details: string;
  substantive_vs_controls_strategy: string;
  
  // Timeline dates (all nullable)
  planning_start_date?: string | null;
  planning_end_date?: string | null;
  interim_start_date?: string | null;
  interim_end_date?: string | null;
  fieldwork_start_date?: string | null;
  fieldwork_end_date?: string | null;
  completion_start_date?: string | null;
  completion_end_date?: string | null;
  
  // Experts and service organizations
  management_experts_used: string;
  audit_experts_used: string;
  service_organizations: string;
  expert_competence_assessment: string;
  service_org_controls_evaluation: string;
  
  // Materiality
  materiality_benchmark: string;
  materiality_percentage?: string | null;
  overall_materiality?: string | null;
  performance_materiality?: string | null;
  clearly_trivial_threshold?: string | null;
  materiality_benchmark_justification: string;
  materiality_revision_circumstances: string;
  
  // Difficulties and internal audit
  significant_difficulties: string;
  internal_audit_reliance: string;
  internal_audit_organizational_status: string;
  internal_audit_competence: string;
  internal_audit_systematic_approach: string;
  internal_audit_reports_review: string;
  
  // Fees
  audit_fees?: string | null;
  other_services_fees?: string | null;
  fee_breakdown: string;
  
  // Independence and compliance
  independence_confirmation: string;
  independence_policies_procedures: string;
  rotation_policies: string;
  new_standards_amendments: string;
  accounting_system_changes: string;
  business_regulatory_changes: string;
  key_communication_points: string;
  
  // Team attestation
  team_attestation_completed: boolean;
  attestation_date?: string | null;
  
  // Approval workflow
  prepared_by?: string | null;
  prepared_by_name?: string;
  approved_by?: string | null;
  approved_by_name?: string;
  prepared_date: string;
  approved_date?: string | null;
  
  // Comments
  comments: string;

  // Metadata
  firm?: string;
  created_at?: string;
  updated_at?: string;
  is_complete?: string;
  completion_percentage?: string;
  
  // Identified risks
  identified_risks?: IdentifiedRisk[];
}

export interface IdentifiedRisk {
  id: string;
  strategy_document: string;
  strategy_document_name: string;
  risk_description: string;
  risk_category: string;
  risk_type: string;
  is_fraud_risk: boolean;
  is_error_risk: boolean;
  is_judgment_risk: boolean;
  planned_response: string;
  testing_strategy: string;
  order: number;
  firm: string;
  created_at: string;
  updated_at: string;
}

export type AuditStrategyStatus = 'draft' | 'in_review' | 'approved' | 'completed';

export interface CreateAuditStrategyData {
  engagement: number;
  status: AuditStrategyStatus;
  introduction: string;
  engagement_terms_reference: string;
  audit_opinion_scope: string;
  fraud_responsibilities: string;
  risk_assessment_approach: string;
  internal_controls_approach: string;
  accounting_policies_evaluation: string;
  fair_presentation_approach: string;
  value_for_money_scope: string;
  group_audit_scope: string;
  other_scope_responsibilities: string;
  going_concern_assessment: string;
  management_responsibilities: string;
  auditor_responsibilities: string;
  audit_team_details: string;
  audit_scope_description: string;
  audit_approach_description: string;
  risk_based_approach_details: string;
  substantive_vs_controls_strategy: string;
  planning_start_date?: string | null;
  planning_end_date?: string | null;
  interim_start_date?: string | null;
  interim_end_date?: string | null;
  fieldwork_start_date?: string | null;
  fieldwork_end_date?: string | null;
  completion_start_date?: string | null;
  completion_end_date?: string | null;
  management_experts_used: string;
  audit_experts_used: string;
  service_organizations: string;
  expert_competence_assessment: string;
  service_org_controls_evaluation: string;
  materiality_benchmark: string;
  materiality_percentage?: string | null;
  overall_materiality?: string | null;
  performance_materiality?: string | null;
  clearly_trivial_threshold?: string | null;
  materiality_benchmark_justification: string;
  materiality_revision_circumstances: string;
  significant_difficulties: string;
  internal_audit_reliance: string;
  internal_audit_organizational_status: string;
  internal_audit_competence: string;
  internal_audit_systematic_approach: string;
  internal_audit_reports_review: string;
  audit_fees?: string | null;
  other_services_fees?: string | null;
  fee_breakdown: string;
  independence_confirmation: string;
  independence_policies_procedures: string;
  rotation_policies: string;
  new_standards_amendments: string;
  accounting_system_changes: string;
  business_regulatory_changes: string;
  key_communication_points: string;
  team_attestation_completed: boolean;
  attestation_date?: string | null;
  prepared_by?: string | null;
  approved_by?: string | null;
  prepared_date: string;
  approved_date?: string | null;
  comments: string;
}

export type UpdateAuditStrategyData = Partial<CreateAuditStrategyData>;

export interface AuditStrategyApiResponse {
  data: AuditStrategyDocument;
  success: boolean;
  message: string;
}

export interface PaginatedAuditStrategyResponse {
  results: AuditStrategyDocument[];
  count: number;
  next: string | null;
  previous: string | null;
}