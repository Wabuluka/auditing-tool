/**
 * Client Data Adapter
 * Converts between different client data formats (API Client, localStorage ClientFileType, Form data)
 */

import type { Client } from '../Types/client';

export interface ClientFileType {
  name_of_company: string;
  date_of_incorporation: string;
  registered_office: string;
  location_of_principal_office: string;
  nature_of_ownership: string;
  nature_of_ownership_other: string;
  business_sector: string;
  primary_activity: string;
  secondary_activity: string;
  key_products_services: string;
  position_in_industry: string;
  major_competitors_details: string;
  company_secretaries: string;
  accounting_period: string;
  specialised_accounting_policies: string;
  specialised_laws_regulations_general: string;
  certificate_of_incorporation: string | null;
  savedAt: string;
}

export interface ClientFormData {
  name_of_company: string;
  date_of_incorporation: string;
  registered_office: string;
  location_of_principal_office: string;
  nature_of_ownership: string;
  nature_of_ownership_other: string;
  business_sector: string;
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
}

export class ClientDataAdapter {
  /**
   * Convert API Client to form data
   */
  static apiClientToFormData(client: Client): ClientFormData {
    return {
      name_of_company: client.client_name || '',
      date_of_incorporation: client.date_of_incorporation || '',
      registered_office: client.address || '',
      location_of_principal_office: '',
      nature_of_ownership: client.entity_type || '',
      nature_of_ownership_other: '',
      business_sector: client.business_sector || '',
      primary_activity: client.line_of_service || '',
      secondary_activity: '',
      key_products_services: '',
      position_in_industry: '',
      major_competitors_details: '',
      company_secretaries: '',
      accounting_period: '',
      specialised_accounting_policies: '',
      specialised_laws_regulations_general: '',
      certificate_of_incorporation: null
    };
  }

  /**
   * Convert localStorage ClientFileType to form data
   */
  static fileTypeToFormData(file: ClientFileType): ClientFormData {
    return {
      name_of_company: file.name_of_company || '',
      date_of_incorporation: file.date_of_incorporation || '',
      registered_office: file.registered_office || '',
      location_of_principal_office: file.location_of_principal_office || '',
      nature_of_ownership: file.nature_of_ownership || '',
      nature_of_ownership_other: file.nature_of_ownership_other || '',
      business_sector: file.business_sector || '',
      primary_activity: file.primary_activity || '',
      secondary_activity: file.secondary_activity || '',
      key_products_services: file.key_products_services || '',
      position_in_industry: file.position_in_industry || '',
      major_competitors_details: file.major_competitors_details || '',
      company_secretaries: file.company_secretaries || '',
      accounting_period: file.accounting_period || '',
      specialised_accounting_policies: file.specialised_accounting_policies || '',
      specialised_laws_regulations_general: file.specialised_laws_regulations_general || '',
      certificate_of_incorporation: null
    };
  }

  /**
   * Convert any client data (API or localStorage) to form data
   */
  static toFormData(client: Client | ClientFileType): ClientFormData {
    // Check if it's an API Client or localStorage ClientFileType
    const isApiClient = 'client_name' in client;
    
    if (isApiClient) {
      return this.apiClientToFormData(client as Client);
    } else {
      return this.fileTypeToFormData(client as ClientFileType);
    }
  }

  /**
   * Check if client data is from API
   */
  static isApiClient(client: Client | ClientFileType): client is Client {
    return 'client_name' in client;
  }

  /**
   * Check if client data is from localStorage
   */
  static isFileType(client: Client | ClientFileType): client is ClientFileType {
    return 'name_of_company' in client;
  }
}
