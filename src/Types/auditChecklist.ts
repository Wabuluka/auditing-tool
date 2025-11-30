// Audit Checklist TypeScript Interfaces

export interface AuditChecklistAPIPayload {
  // Required fields
  client: string;
  prepared_date: string;
  period_ended: string;
  reviewed_date: string;
  engagement: number;
  prepared_by: string; // UUID
  reviewed_by: string; // UUID
  firm: string; // UUID
  planning_items: string[]; // Array of UUIDs
  
  // Optional checklist content fields
  subject?: string;
  objectives?: string;
  terms_of_engagement?: string;
  review_last_year_file?: string;
  review_correspondence_tax?: string;
  review_business_environment?: string;
  understanding_entity_internal_control?: string;
  understanding_client_internal_control_it?: string;
  analytical_review_factors?: string;
  risk_assessment?: string;
  overall_audit_strategy_plan?: string;
  materiality?: string;
  key_audit_risks_approach?: string;
  sampling_techniques?: string;
  analytical_review_strategy?: string;
  tax?: string;
  allocation_audit_areas?: string;
  timetable?: string;
  other_matters?: string;
  conclusions?: string;
}

export interface AuditChecklistAPIResponse extends AuditChecklistAPIPayload {
  id: number;
  created_at: string;
  updated_at: string;
  status?: string;
}

export interface AuditChecklistListResponse {
  results: AuditChecklistAPIResponse[];
  count: number;
  next: string | null;
  previous: string | null;
}
