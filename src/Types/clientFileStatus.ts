// src/types/ClientFileStatus.ts
export interface ClientFileStatus {
  client_id: number;
  client_name: string;
  engagement_type: string;
  status: string;
  updated_at: string; // ISO 8601 date string
}
