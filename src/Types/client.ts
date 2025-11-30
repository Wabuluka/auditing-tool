// Client types based on your Swagger schema and actual backend API response
export interface Client {
  id: number;
  client_name: string;
  date_of_incorporation?: string | null;
  registered_office?: string;
  principal_office?: string;
  company_registration_number?: string;
  tax_identification_number?: string;
  industry?: string;
  incorporation_type?: string;
  ownership_nature?: string;
  nature_of_ownership?: string | null;
  primary_activity?: string;
  secondary_activity?: string;
  financial_year_end?: string;
  annual_turnover?: string | null;
  gross_assets?: string | null;
  annual_expense?: string | null;
  total_employees?: number | null;
  contact_email?: string;
  contact_phone?: string;
  firm?: string;
  firm_name?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  
  // Additional fields from backend
  business_sector?: string | null;
  audit_scale?: string;
  entity_type?: string;
  address?: string;
  country?: string;
  expected_report_signing_date?: string;
  line_of_service?: string;
  is_branch_audit?: boolean;
  name?: string;
  corporation_type?: string;
  crn_number?: string;
  status?: string;
  aqi_score?: number;
  risk_level?: string;
  
  // Additional optional fields
  key_products_services?: string | null;
  position_in_industry?: string | null;
  major_competitors?: string | null;
  company_secretaries?: string | null;
  accounting_period?: string | null;
  specialised_accounting_policies?: string | null;
  specialised_laws_regulations?: string | null;
  
  // Related entities
  acceptance?: {
    id: number;
    status: string;
    final_decision: string;
  } | null;
  competitors: Array<{ 
    id?: number;
    name: string; 
    position: string;
  }>;
  shareholders: Array<{ 
    id?: number;
    name: string; 
    address?: string;
    percent_ownership: string; 
    active_in_business: boolean;
  }>;
  directors: Array<{ 
    id?: number;
    name: string; 
    address: string; 
    executive_responsibility: string;
    other_info?: string;
  }>;
  key_management: Array<{ 
    id?: number;
    name: string; 
    position: string;
    other_info?: string;
  }>;
  related_parties: Array<{ 
    id?: number;
    name: string; 
    relationship: string;
    nature_of_transactions?: string;
    pricing?: string;
  }>;
}

// Form data type for client creation
export interface CreateClientData {
  business_sector: string;
  client_name: string;
  date_of_incorporation?: string;
  audit_scale: string;
  industry: string;
  entity_type: string;
  incorporation_type: string;
  tax_identification_number: string;
  company_registration_number: string;
  address: string;
  country: string;
  expected_report_signing_date?: string;
  line_of_service: string;
  is_branch_audit: boolean;
  name: string;
  corporation_type: string;
  crn_number: string;
  status: string;
  aqi_score: number;
  risk_level: string;
  contact_email: string;
  contact_phone: string;
}

// Dashboard statistics type
export interface DashboardStats {
  total_clients: number;
  pending_submissions: number;
  open_engagements: number;
}

// Recent activity type
export interface RecentActivity {
  id: number;
  type: string;
  title: string;
  time: string;
  icon_type: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}