/**
 * Client Profiling Service
 * Handles business logic for client profiling operations
 */

import { clientProfileApi, clientApi } from '../lib/api';
import type { CreateClientProfileRequest } from '../Types/checklist';
import type { CreateClientData } from '../Types/client';
import { FileConversionService } from './FileConversionService';

export interface ClientProfileFormData {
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

export class ClientProfilingService {
  private static readonly STORAGE_KEY = 'client_profiling_form_draft';
  private static readonly CLIENT_FILES_KEY = 'client_files';

  /**
   * Save client profile via API and localStorage
   */
  static async saveProfile(formData: ClientProfileFormData): Promise<void> {
    // Convert file to base64 if present
    let certificateBase64 = '';
    if (formData.certificate_of_incorporation) {
      certificateBase64 = await FileConversionService.toBase64(
        formData.certificate_of_incorporation
      );
    }

    // Prepare client data for the clients API (so it appears in workspace)
    const clientData: CreateClientData = {
      client_name: formData.name_of_company,
      name: formData.name_of_company,
      business_sector: formData.business_sector,
      industry: formData.business_sector, // Use business sector as industry
      date_of_incorporation: formData.date_of_incorporation,
      entity_type: 'Corporation', // Default value
      incorporation_type: 'Private', // Default value
      audit_scale: 'Medium', // Default value
      tax_identification_number: '', // Will need to be collected
      company_registration_number: '', // Will need to be collected
      address: formData.registered_office,
      country: 'Uganda', // Default value
      line_of_service: 'Audit', // Default value
      is_branch_audit: false,
      corporation_type: 'Private Limited Company', // Default value
      crn_number: '', // Will need to be collected
      status: 'profiling', // Initial status
      aqi_score: 0, // Default value
      risk_level: 'Medium', // Default value
      contact_email: '', // Will need to be collected
      contact_phone: '', // Will need to be collected
    };

    // Prepare client profile data
    const clientProfileData: CreateClientProfileRequest = {
      client: 1, // TODO: Get from actual client context
      name_of_company: formData.name_of_company,
      date_of_incorporation: formData.date_of_incorporation,
      registered_office: formData.registered_office,
      location_of_principal_office: formData.location_of_principal_office,
      nature_of_ownership: formData.nature_of_ownership,
      business_sector: formData.business_sector,
      primary_activity: formData.primary_activity,
      secondary_activity: formData.secondary_activity,
      key_products_services: formData.key_products_services,
      position_in_industry: formData.position_in_industry,
      major_competitors_details: formData.major_competitors_details,
      company_secretaries: formData.company_secretaries,
      accounting_period: formData.accounting_period,
      specialised_accounting_policies: formData.specialised_accounting_policies,
      specialised_laws_regulations: formData.specialised_laws_regulations_general,
      certificate_of_incorporation: certificateBase64
    };

    // Try API save (both client and profile)
    let apiSuccess = false;
    let createdClientId = null;
    
    try {
      // First, create the client record (so it appears in workspace)
      const clientResponse = await clientApi.createClient(clientData);
      createdClientId = clientResponse.data?.id;
      
      // Then create the client profile with the correct client ID
      if (createdClientId) {
        clientProfileData.client = createdClientId;
      }
      await clientProfileApi.createProfile(clientProfileData);
      
      apiSuccess = true;
      console.log('✅ Client and profile created successfully');
    } catch (apiError) {
      console.error('API save failed, falling back to localStorage:', apiError);
    }

    // Always save to localStorage as backup
    await this.saveToLocalStorage(formData, apiSuccess);
  }

  /**
   * Save to localStorage (backup/fallback storage)
   */
  private static async saveToLocalStorage(
    formData: ClientProfileFormData,
    apiSuccess: boolean
  ): Promise<void> {
    const dataToSave = { ...formData };
    // Remove file objects for localStorage
    if (dataToSave.certificate_of_incorporation instanceof File) {
      dataToSave.certificate_of_incorporation = null;
    }

    const existing = localStorage.getItem(this.CLIENT_FILES_KEY);
    let clientFiles = [];
    if (existing) {
      clientFiles = JSON.parse(existing);
    }

    clientFiles.push({
      ...dataToSave,
      savedAt: new Date().toISOString(),
      savedVia: apiSuccess ? 'api' : 'localStorage',
      status: 'pending' // Default status for new clients
    });

    localStorage.setItem(this.CLIENT_FILES_KEY, JSON.stringify(clientFiles));
  }

  /**
   * Save draft to localStorage (auto-save)
   */
  static saveDraft(formData: ClientProfileFormData): void {
    const dataToSave = { ...formData };
    // Remove file objects for localStorage
    if (dataToSave.certificate_of_incorporation instanceof File) {
      dataToSave.certificate_of_incorporation = null;
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dataToSave));
  }

  /**
   * Load draft from localStorage
   */
  static loadDraft(): Partial<ClientProfileFormData> | null {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Failed to load draft:', error);
    }
    return null;
  }

  /**
   * Clear draft from localStorage
   */
  static clearDraft(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Get empty form data
   */
  static getEmptyFormData(): ClientProfileFormData {
    return {
      name_of_company: '',
      date_of_incorporation: '',
      registered_office: '',
      location_of_principal_office: '',
      nature_of_ownership: '',
      nature_of_ownership_other: '',
      business_sector: '',
      primary_activity: '',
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
}
