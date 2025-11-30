export interface ClientAcceptance {
  id: number;
  client: number;
  client_name: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Rejected';
  final_decision?: string;
  overall_client_risk?: 'High' | 'Medium' | 'Low';
  independence_risk_rating?: 'High' | 'Medium' | 'Low';
  conflict_of_interest_risk_rating?: 'High' | 'Medium' | 'Low';
  prepared_by_name?: string;
  prepared_date: string;
  reviewed_by_name?: string;
  reviewed_date?: string;
  partner_name?: string;
  partner_approval_date?: string;
  created_at: string;
  updated_at: string;
}

export interface ClientAcceptanceResponse {
  results: ClientAcceptance[];
  count: number;
  next: string | null;
  previous: string | null;
}
