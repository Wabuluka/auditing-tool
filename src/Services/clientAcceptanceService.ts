// Client Acceptance Form API Integration Service


import { checklistApi, clientProfileApi, referenceDataApi, clientApi } from '../lib/api';
import type { 
  ChecklistQuestion, 
  ChecklistInstance,
  CreateChecklistInstanceRequest,
  CreateChecklistResponseRequest
} from '../Types/checklist';
import type { CreateClientData } from '../Types/client';

// This interface matches your existing form data structure
export interface ClientAcceptanceFormData {
  // Header fields
  client: string;
  period_ended: string;
  prepared_by: string;
  prepared_date: string;
  reviewed_by_1: string;
  reviewed_date_1: string;
  reviewed_by_2: string;
  reviewed_date_2: string;

  // General Information
  name_of_company: string;
  date_of_incorporation: string;
  registered_office: string;
  location_of_principal_office: string;
  nature_of_ownership: string;
  nature_of_ownership_other: string;
  business_sector: string;
  business_sector_other: string;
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
  specialised_laws_regulations: string;

  // Ownership data (arrays)
  principal_shareholders: Array<{
    name_address: string;
    percentage: string;
    active_in_business: string;
  }>;
  directors: Array<{
    name_address: string;
    executive_responsibility: string;
    other_relevant_info: string;
  }>;
  key_management: Array<{
    name: string;
    position_responsibility: string;
    other_relevant_info: string;
  }>;
  related_parties: Array<{
    name: string;
    relationship: string;
    nature_transactions_pricing: string;
  }>;

  // Client Matters questions
  client_specialist_legal_environment: string;
  client_economic_downturn_operations: string;
  client_public_interest_entity: string;
  client_entity_structure_complexity: string;
  client_complex_tax_arrangements: string;
  client_media_portrayal_concerns: string;

  // Ownership and Management questions
  ownership_management_concerns_q7: string;
  ownership_management_concerns_details: string;
  personality_profiles_management_q8: string;
  personality_profiles_management_details: string;
  management_competence_concerns_q9: string;
  management_competence_details_q9: string;
  ownership_changes_q10: string;
  ownership_changes_details: string;

  // Additional fields (all other form fields)
  [key: string]: string | File | null | Array<{
    name_address?: string;
    percentage?: string;
    active_in_business?: string;
    name?: string;
    executive_responsibility?: string;
    other_relevant_info?: string;
    position_responsibility?: string;
    relationship?: string;
    nature_transactions_pricing?: string;
  }>;
}

export class ClientAcceptanceFormService {
  private questionMapping: Map<string, ChecklistQuestion> = new Map();
  private ownershipTypes: Array<{ id: number; name: string }> = [];
  private businessSectors: Array<{ id: number; name: string }> = [];
  private checklistInstance: ChecklistInstance | null = null;

  // Initialize the service by fetching questions and reference data
  async initialize(): Promise<void> {
    try {
      // Fetch checklist questions and build mapping
      const questionsResponse = await checklistApi.getQuestions();
      questionsResponse.results.forEach(question => {
        // Create a simple mapping based on question text keywords
        const fieldName = this.mapQuestionToField(question);
        if (fieldName) {
          this.questionMapping.set(fieldName, question);
        }
      });

      // Fetch reference data for dropdowns
      const [ownershipResponse, sectorsResponse] = await Promise.all([
        referenceDataApi.getOwnershipTypes(),
        referenceDataApi.getBusinessSectors()
      ]);

      this.ownershipTypes = ownershipResponse.results.map(type => ({
        id: type.id,
        name: type.name
      }));

      this.businessSectors = sectorsResponse.results.map(sector => ({
        id: sector.id,
        name: sector.name
      }));

      console.log('Client Acceptance Form Service initialized');
      console.log(`Mapped ${this.questionMapping.size} questions`);
    } catch (error) {
      console.error('Failed to initialize Client Acceptance Form Service:', error);
      throw error;
    }
  }

  // Map question text to form field names (this is where you can customize the mapping)
  private mapQuestionToField(question: ChecklistQuestion): string | null {
    const text = question.text.toLowerCase();
    
    // Simple keyword-based mapping (you can enhance this)
    if (text.includes('client name') || text.includes('name of company')) return 'name_of_company';
    if (text.includes('date of incorporation')) return 'date_of_incorporation';
    if (text.includes('registered office')) return 'registered_office';
    if (text.includes('principal office')) return 'location_of_principal_office';
    if (text.includes('nature of ownership')) return 'nature_of_ownership';
    if (text.includes('business sector')) return 'business_sector';
    if (text.includes('primary activity')) return 'primary_activity';
    if (text.includes('secondary activity')) return 'secondary_activity';
    if (text.includes('specialist legal') || text.includes('regulatory environment')) return 'client_specialist_legal_environment';
    if (text.includes('economic downturn')) return 'client_economic_downturn_operations';
    if (text.includes('public interest entity')) return 'client_public_interest_entity';
    if (text.includes('entity structure') && text.includes('complex')) return 'client_entity_structure_complexity';
    if (text.includes('tax arrangements')) return 'client_complex_tax_arrangements';
    if (text.includes('media portrayal')) return 'client_media_portrayal_concerns';
    
    // Add more mappings as needed...
    
    return null;
  }

  // Create or get existing client
  async createOrGetClient(formData: ClientAcceptanceFormData): Promise<number> {
    try {
      // Create basic client data from form
      const clientData: CreateClientData = {
        client_name: formData.name_of_company,
        name: formData.name_of_company,
        business_sector: formData.business_sector,
        date_of_incorporation: formData.date_of_incorporation,
        address: formData.registered_office,
        contact_email: '', // You might want to add this to your form
        contact_phone: '', // You might want to add this to your form
        // Add other required fields with sensible defaults
        audit_scale: 'Standard',
        industry: formData.business_sector,
        entity_type: formData.nature_of_ownership,
        incorporation_type: 'Standard',
        tax_identification_number: '',
        company_registration_number: '',
        country: 'Uganda', // Default or add to form
        line_of_service: 'Audit',
        is_branch_audit: false,
        corporation_type: formData.nature_of_ownership,
        crn_number: '',
        status: 'Active',
        aqi_score: 0,
        risk_level: 'Medium'
      };

      const response = await clientApi.createClient(clientData);
      return response.data.id!;
    } catch (error) {
      console.error('Failed to create client:', error);
      throw error;
    }
  }

  // Create client profile
  async createClientProfile(clientId: number, formData: ClientAcceptanceFormData): Promise<number> {
    try {
      const profileData = {
        client: clientId,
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
        // certificate_of_incorporation: Handle file upload separately
      };

      const response = await clientProfileApi.createProfile(profileData);
      return response.data.id!;
    } catch (error) {
      console.error('Failed to create client profile:', error);
      throw error;
    }
  }

  // Create checklist instance
  async createChecklistInstance(clientProfileId: number): Promise<number> {
    try {
      const instanceData: CreateChecklistInstanceRequest = {
        client_profile: clientProfileId,
        status: 'draft'
      };

      const response = await checklistApi.createInstance(instanceData);
      this.checklistInstance = response.data;
      return response.data.id!;
    } catch (error) {
      console.error('Failed to create checklist instance:', error);
      throw error;
    }
  }

  // Save form data to API
  async saveFormData(formData: ClientAcceptanceFormData): Promise<void> {
    try {
      if (!this.checklistInstance?.id) {
        throw new Error('Checklist instance not created. Call createChecklistInstance first.');
      }

      const responses: CreateChecklistResponseRequest[] = [];

      // Convert form data to API responses
      Object.entries(formData).forEach(([fieldName, value]) => {
        const question = this.questionMapping.get(fieldName);
        if (question && value !== '' && value !== null && value !== undefined) {
          let answerValue = value;

          // Handle different types of values
          if (Array.isArray(value)) {
            answerValue = JSON.stringify(value);
          } else if (typeof value === 'object' && value !== null) {
            answerValue = JSON.stringify(value);
          } else {
            answerValue = String(value);
          }

          responses.push({
            instance: this.checklistInstance!.id!,
            question: question.id,
            answer: answerValue
          });
        }
      });

      // Create responses in batches to avoid overwhelming the API
      const batchSize = 10;
      for (let i = 0; i < responses.length; i += batchSize) {
        const batch = responses.slice(i, i + batchSize);
        await Promise.all(
          batch.map(response => checklistApi.createResponse(response))
        );
      }

      console.log(`Saved ${responses.length} form responses to API`);
    } catch (error) {
      console.error('Failed to save form data:', error);
      throw error;
    }
  }

  // Submit form for approval
  async submitForm(): Promise<void> {
    try {
      if (!this.checklistInstance?.id) {
        throw new Error('Checklist instance not found');
      }

      await checklistApi.updateInstance(this.checklistInstance.id, {
        status: 'submitted',
        submitted_at: new Date().toISOString()
      });

      console.log('Form submitted for approval');
    } catch (error) {
      console.error('Failed to submit form:', error);
      throw error;
    }
  }

  // Get reference data for dropdowns
  getOwnershipTypes() {
    return this.ownershipTypes;
  }

  getBusinessSectors() {
    return this.businessSectors;
  }

  // Get current instance
  getCurrentInstance() {
    return this.checklistInstance;
  }

  // Complete workflow: create client, profile, instance, and save data
  async processCompleteForm(formData: ClientAcceptanceFormData): Promise<{
    clientId: number;
    profileId: number;
    instanceId: number;
  }> {
    try {
      // Step 1: Initialize if not already done
      if (this.questionMapping.size === 0) {
        await this.initialize();
      }

      // Step 2: Create client
      const clientId = await this.createOrGetClient(formData);

      // Step 3: Create client profile
      const profileId = await this.createClientProfile(clientId, formData);

      // Step 4: Create checklist instance
      const instanceId = await this.createChecklistInstance(profileId);

      // Step 5: Save form data
      await this.saveFormData(formData);

      return { clientId, profileId, instanceId };
    } catch (error) {
      console.error('Failed to process complete form:', error);
      throw error;
    }
  }
}

// Export a singleton instance
export const clientAcceptanceService = new ClientAcceptanceFormService();