// Checklist TypeScript Interfaces for Client Acceptance Form Integration

// Base types for checklist structure
export interface ChecklistCategory {
  id: number;
  name: string;
  description?: string;
  order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ChecklistSection {
  id: number;
  name: string;
  description?: string;
  category: number;
  order: number;
  created_at?: string;
  updated_at?: string;
}

export interface ChecklistQuestion {
  id: number;
  text: string;
  question_type: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'file' | 'date' | 'number';
  options?: string[];
  section: number;
  category?: number;
  order: number;
  required: boolean;
  help_text?: string;
  created_at?: string;
  updated_at?: string;
}

// Checklist instance - represents one filled form
export interface ChecklistInstance {
  id?: number;
  client_profile: number;
  category?: number;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  created_by?: number;
  created_at?: string;
  updated_at?: string;
  submitted_at?: string;
  approved_at?: string;
  approved_by?: number;
}

// Individual question response
export interface ChecklistResponse {
  id?: number;
  instance: number;
  question: number;
  answer: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

// Client Profile (links to Client)
export interface ClientProfile {
  id?: number;
  client: number;
  name_of_company?: string;
  date_of_incorporation?: string;
  registered_office?: string;
  location_of_principal_office?: string;
  nature_of_ownership?: string;
  business_sector?: string;
  primary_activity?: string;
  secondary_activity?: string;
  key_products_services?: string;
  position_in_industry?: string;
  major_competitors_details?: string;
  company_secretaries?: string;
  accounting_period?: string;
  specialised_accounting_policies?: string;
  specialised_laws_regulations?: string;
  certificate_of_incorporation?: string;
  created_at?: string;
  updated_at?: string;
}

// Reference data types
export interface OwnershipType {
  id: number;
  name: string;
  description?: string;
  created_at?: string;
}

export interface BusinessSector {
  id: number;
  name: string;
  description?: string;
  created_at?: string;
}

// API request/response types
export interface CreateChecklistInstanceRequest {
  client_profile: number;
  category?: number;
  status?: 'draft' | 'submitted';
}

export interface CreateChecklistResponseRequest {
  instance: number;
  question: number;
  answer: string;
  notes?: string;
}

export interface UpdateChecklistInstanceRequest {
  status?: 'draft' | 'submitted' | 'approved' | 'rejected';
  submitted_at?: string;
  approved_at?: string;
}

export interface CreateClientProfileRequest {
  client: number;
  name_of_company?: string;
  date_of_incorporation?: string;
  registered_office?: string;
  location_of_principal_office?: string;
  nature_of_ownership?: string;
  business_sector?: string;
  primary_activity?: string;
  secondary_activity?: string;
  key_products_services?: string;
  position_in_industry?: string;
  major_competitors_details?: string;
  company_secretaries?: string;
  accounting_period?: string;
  specialised_accounting_policies?: string;
  specialised_laws_regulations?: string;
  certificate_of_incorporation?: string;
}

// Form field to question mapping
export interface FieldMapping {
  formFieldName: string;
  questionId: number;
  questionText: string;
  section: string;
  category: string;
}

// Bulk response creation for multiple answers
export interface BulkResponseRequest {
  instance: number;
  responses: Array<{
    question: number;
    answer: string;
    notes?: string;
  }>;
}

// API response wrappers
export interface ChecklistApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedChecklistResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}