// Client Form Service Classes
// Business logic separated from UI components following SOLID principles

import jsPDF from 'jspdf';
import type { 
  ClientAcceptanceFormData, 
  ValidationResult, 
  SavedClient, 
  ClientDraft,
  FormFieldName,
  ChecklistInstance,
  OwnershipType,
  BusinessSector
} from './ClientFormTypes';
import { clientAcceptanceService } from '../../../Services/clientAcceptanceService';
import type { ClientAcceptanceFormData as ApiFormData } from '../../../Services/clientAcceptanceService';

// ================================
// FORM VALIDATION SERVICE
// ================================

export class FormValidationService {
  /**
   * Validates a specific form section
   * @param sectionIndex Section to validate
   * @param formData Current form data
   * @returns ValidationResult with isValid flag and error messages
   */
  public validateSection(sectionIndex: number, formData: ClientAcceptanceFormData): ValidationResult {
    const errors: string[] = [];
    
    switch (sectionIndex) {
      case 0: // General Information
        this.validateGeneralSection(formData, errors);
        break;
      case 1: // Ownership
        this.validateOwnershipSection(formData, errors);
        break;
      case 2: // Client Matters Evaluation
        this.validateClientMattersSection(formData, errors);
        break;
      case 3: // Reliance Evaluation
        this.validateRelianceSection(formData, errors);
        break;
      case 4: // Firm Matters Evaluation
        this.validateFirmMattersSection(formData, errors);
        break;
      case 5: // Additional Continuance
        this.validateContinuanceSection(formData, errors);
        break;
      case 6: // Conclusion & Signature
        this.validateConclusionSection(formData, errors);
        break;
      default:
        errors.push('Invalid section index');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  private validateGeneralSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    if (!formData.name_of_company.trim()) errors.push('Company name is required');
    if (!formData.date_of_incorporation.trim()) errors.push('Date of incorporation is required');
    if (!formData.registered_office.trim()) errors.push('Registered office is required');
    if (!formData.location_of_principal_office.trim()) errors.push('Principal office location is required');
    if (!formData.nature_of_ownership.trim()) errors.push('Nature of ownership is required');
    if (!formData.business_sector.trim()) errors.push('Business sector is required');
    if (!formData.primary_activity.trim()) errors.push('Primary activity is required');
  }

  private validateOwnershipSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    if (formData.principal_shareholders.length === 0 || 
        formData.principal_shareholders.some(s => !s.name_address.trim() || !s.percentage.trim())) {
      errors.push('At least one complete principal shareholder is required');
    }
    if (formData.directors.length === 0 || 
        formData.directors.some(d => !d.name_address.trim() || !d.executive_responsibility.trim())) {
      errors.push('At least one complete director is required');
    }
    if (formData.key_management.length === 0 || 
        formData.key_management.some(k => !k.name.trim() || !k.position_responsibility.trim())) {
      errors.push('At least one complete key management member is required');
    }
  }

  private validateClientMattersSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    const clientMatters = [
      'client_specialist_legal_environment',
      'client_economic_downturn_operations', 
      'client_public_interest_entity',
      'client_entity_structure_complexity',
      'client_complex_tax_arrangements',
      'client_media_portrayal_concerns'
    ];
    
    clientMatters.forEach(field => {
      if (!formData[field as FormFieldName] || 
          (formData[field as FormFieldName] as string).trim() === '') {
        errors.push(`${field.replace(/_/g, ' ').replace('client ', '').toUpperCase()} response is required`);
      }
    });
  }

  private validateRelianceSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    const relianceFields = [
      'financial_statements_used_by_inactive_owners',
      'financial_statements_for_obligations'
    ];
    
    relianceFields.forEach(field => {
      if (!formData[field as FormFieldName] || 
          (formData[field as FormFieldName] as string).trim() === '') {
        errors.push(`${field.replace(/_/g, ' ').toUpperCase()} response is required`);
      }
    });
  }

  private validateFirmMattersSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    const firmMatters = [
      'independence_threats_identified',
      'independence_safeguards_implemented',
      'audit_engagement_team_independence',
      'client_audit_fees_percentage'
    ];
    
    firmMatters.forEach(field => {
      if (!formData[field as FormFieldName] || 
          (formData[field as FormFieldName] as string).trim() === '') {
        errors.push(`${field.replace(/_/g, ' ').toUpperCase()} response is required`);
      }
    });
  }

  private validateContinuanceSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    const continuanceFields = [
      'concerns_management_payment_ability',
      'new_circumstances_impair_independence',
      'overall_assessment_acceptance',
      'overall_assessment_independence',
      'overall_assessment_competence',
      'recommendation_accept_continue'
    ];
    
    continuanceFields.forEach(field => {
      if (!formData[field as FormFieldName] || 
          (formData[field as FormFieldName] as string).trim() === '') {
        errors.push(`${field.replace(/_/g, ' ').toUpperCase()} response is required`);
      }
    });
  }

  private validateConclusionSection(formData: ClientAcceptanceFormData, errors: string[]): void {
    if (!formData.conclusion.trim()) errors.push('Conclusion is required');
    if (!formData.partner_name.trim()) errors.push('Partner name is required');
    if (!formData.partner_date.trim()) errors.push('Partner date is required');
  }
}

// ================================
// FORM PERSISTENCE SERVICE
// ================================

export class FormPersistenceService {
  private readonly STORAGE_KEY = 'client_acceptance_form_draft';
  private readonly CLIENT_FILES_KEY = 'client_files';

  /**
   * Save form data to localStorage
   */
  public saveToLocalStorage(formData: ClientAcceptanceFormData, currentSection: number): void {
    try {
      const saveData = {
        ...formData,
        lastSaved: new Date().toISOString(),
        currentSection
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(saveData));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      throw new Error('Failed to save form data locally');
    }
  }

  /**
   * Load form data from localStorage
   */
  public loadFromLocalStorage(): Partial<ClientAcceptanceFormData> | null {
    try {
      const savedData = localStorage.getItem(this.STORAGE_KEY);
      return savedData ? JSON.parse(savedData) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  }

  /**
   * Clear saved form data
   */
  public clearLocalStorage(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Get all saved clients
   */
  public getSavedClients(): SavedClient[] {
    try {
      const data = localStorage.getItem(this.CLIENT_FILES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading saved clients:', error);
      return [];
    }
  }

  /**
   * Save client draft
   */
  public async saveDraftToClientFiles(
    formData: ClientAcceptanceFormData, 
    currentSection: number,
    fileService: FileHandlingService
  ): Promise<void> {
    try {
      if (!formData.name_of_company) return;

      let certificateBase64 = null;
      let certificateFilename = null;
      
      if (formData.certificate_of_incorporation) {
        try {
          certificateBase64 = await fileService.fileToBase64(formData.certificate_of_incorporation);
          certificateFilename = formData.certificate_of_incorporation.name;
        } catch (error) {
          console.error('Error converting certificate to base64:', error);
        }
      }

      const existingFiles = this.getSavedClients();
      
      const existingIndex = existingFiles.findIndex(
        (client: SavedClient) => client.name_of_company === formData.name_of_company || client.name === formData.name_of_company
      );

      const clientDraftData: ClientDraft = {
        ...formData,
        certificate_of_incorporation_base64: certificateBase64 || undefined,
        certificate_of_incorporation_filename: certificateFilename || undefined,
        lastSaved: new Date().toISOString(),
        currentSection,
        isDraft: true
      };

      let updatedFiles;
      if (existingIndex >= 0) {
        updatedFiles = [...existingFiles];
        updatedFiles[existingIndex] = {
          ...updatedFiles[existingIndex],
          draft: clientDraftData,
          lastDraftSaved: new Date().toISOString()
        };
      } else {
        const newClient: SavedClient = {
          id: Date.now().toString(),
          name_of_company: formData.name_of_company,
          name: formData.name_of_company,
          business_sector: formData.business_sector || 'Unknown',
          status: 'Draft',
          created_at: new Date().toISOString(),
          draft: clientDraftData,
          lastDraftSaved: new Date().toISOString()
        };
        updatedFiles = [...existingFiles, newClient];
      }

      localStorage.setItem(this.CLIENT_FILES_KEY, JSON.stringify(updatedFiles));
    } catch (error) {
      console.error('Error saving draft to client_files:', error);
      throw new Error('Failed to save draft');
    }
  }
}

// ================================
// FILE HANDLING SERVICE
// ================================

export class FileHandlingService {
  /**
   * Convert file to base64 string
   */
  public fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  }

  /**
   * Convert base64 string to file
   */
  public base64ToFile(base64: string, filename: string): File {
    const arr = base64.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || '';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }

  /**
   * Validate file type and size
   */
  public validateFile(file: File, maxSizeMB: number = 10, allowedTypes: string[] = ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx']): { isValid: boolean; error?: string } {
    // Check file size
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return { isValid: false, error: `File size must be less than ${maxSizeMB}MB` };
    }

    // Check file type
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!allowedTypes.includes(fileExtension)) {
      return { isValid: false, error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}` };
    }

    return { isValid: true };
  }
}

// ================================
// PDF GENERATION SERVICE
// ================================

export class PDFGenerationService {
  /**
   * Generate PDF from form data
   */
  public generatePDF(formData: ClientAcceptanceFormData): void {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 15;
    const maxWidth = pageWidth - (2 * margin);
    let yPosition = margin;

    // Helper function to add new page if needed
    const checkAddPage = (additionalHeight: number) => {
      if (yPosition + additionalHeight > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
        return true;
      }
      return false;
    };

    // Helper function to add text with word wrap
    const addText = (text: string, fontSize: number = 10, isBold: boolean = false) => {
      pdf.setFontSize(fontSize);
      pdf.setFont('helvetica', isBold ? 'bold' : 'normal');
      const lines = pdf.splitTextToSize(text, maxWidth);
      
      lines.forEach((line: string) => {
        checkAddPage(7);
        pdf.text(line, margin, yPosition);
        yPosition += 7;
      });
    };

    // Generate PDF content
    this.addPDFHeader(pdf, pageWidth, yPosition);
    this.addGeneralInformation(formData, addText, checkAddPage);
    this.addClientMatters(formData, addText, checkAddPage);
    this.addOwnershipManagement(formData, addText, checkAddPage);
    this.addOverallAssessment(formData, addText, checkAddPage);
    this.addConclusion(formData, addText, checkAddPage);

    // Save the PDF
    const fileName = `Client_Acceptance_${formData.name_of_company || 'Form'}_${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
  }

  private addPDFHeader(pdf: jsPDF, pageWidth: number, yPosition: number): void {
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('CLIENT ACCEPTANCE AND ENGAGEMENT CONTINUANCE FORM', pageWidth / 2, yPosition, { align: 'center' });
  }

  private addGeneralInformation(formData: ClientAcceptanceFormData, addText: (text: string, fontSize?: number, isBold?: boolean) => void, checkAddPage: (additionalHeight: number) => boolean): void {
    checkAddPage(20);
    addText('1. INITIAL DETAILS', 14, true);
    addText(`Client: ${formData.client || 'N/A'}`);
    addText(`Period Ended: ${formData.period_ended || 'N/A'}`);
    addText(`Prepared By: ${formData.prepared_by || 'N/A'}`);
    addText(`Prepared Date: ${formData.prepared_date || 'N/A'}`);

    checkAddPage(20);
    addText('2. GENERAL INFORMATION', 14, true);
    addText(`Name of Company: ${formData.name_of_company || 'N/A'}`);
    addText(`Date of Incorporation: ${formData.date_of_incorporation || 'N/A'}`);
    addText(`Registered Office: ${formData.registered_office || 'N/A'}`);
    addText(`Principal Office: ${formData.location_of_principal_office || 'N/A'}`);
    addText(`Nature of Ownership: ${formData.nature_of_ownership || 'N/A'}`);
    addText(`Business Sector: ${formData.business_sector || 'N/A'}`);
    addText(`Primary Activity: ${formData.primary_activity || 'N/A'}`);
  }

  private addClientMatters(formData: ClientAcceptanceFormData, addText: (text: string, fontSize?: number, isBold?: boolean) => void, checkAddPage: (additionalHeight: number) => boolean): void {
    checkAddPage(20);
    addText('3. CLIENT MATTERS - ENVIRONMENT', 14, true);
    
    addText('Q1. Specialist legal/regulatory environment:', 11, true);
    addText(`Answer: ${formData.client_specialist_legal_environment || 'N/A'}`);
    
    addText('Q2. Economic downturn/retrenchment:', 11, true);
    addText(`Answer: ${formData.client_economic_downturn_operations || 'N/A'}`);
    
    addText('Q3. Public Interest Entity:', 11, true);
    addText(`Answer: ${formData.client_public_interest_entity || 'N/A'}`);
  }

  private addOwnershipManagement(formData: ClientAcceptanceFormData, addText: (text: string, fontSize?: number, isBold?: boolean) => void, checkAddPage: (additionalHeight: number) => boolean): void {
    checkAddPage(20);
    addText('OWNERSHIP AND MANAGEMENT', 14, true);
    
    const ownershipQuestions = [
      { q: 'Q7', label: 'Concerns identifying ownership/management', answer: formData.ownership_management_concerns_q7, details: formData.ownership_management_concerns_details },
      { q: 'Q8', label: 'Personality profiles concerns', answer: formData.personality_profiles_management_q8, details: formData.personality_profiles_management_details },
      { q: 'Q9', label: 'Management competence concerns', answer: formData.management_competence_concerns_q9, details: formData.management_competence_details_q9 }
    ];

    ownershipQuestions.forEach(item => {
      checkAddPage(15);
      addText(`${item.q}. ${item.label}:`, 11, true);
      addText(`Answer: ${item.answer || 'N/A'}`);
      if (item.details) {
        addText(`Details: ${item.details}`);
      }
    });
  }

  private addOverallAssessment(formData: ClientAcceptanceFormData, addText: (text: string, fontSize?: number, isBold?: boolean) => void, checkAddPage: (additionalHeight: number) => boolean): void {
    checkAddPage(20);
    addText('OVERALL ASSESSMENT', 14, true);
    
    addText('Q20. Entity integrity risk:', 11, true);
    addText(`Answer: ${formData.entity_integrity_risk_q20 || 'N/A'}`);
    
    addText('Q21. Client risk rating:', 11, true);
    addText(`Answer: ${formData.client_risk_rating_q21 || 'N/A'}`);
  }

  private addConclusion(formData: ClientAcceptanceFormData, addText: (text: string, fontSize?: number, isBold?: boolean) => void, checkAddPage: (additionalHeight: number) => boolean): void {
    checkAddPage(20);
    addText('CONCLUSION', 14, true);
    addText(`${formData.conclusion || 'N/A'}`);
    
    addText('PARTNER APPROVAL', 14, true);
    addText(`Partner Name: ${formData.partner_name || 'N/A'}`);
    addText(`Date: ${formData.partner_date || 'N/A'}`);
  }
}

// ================================
// API INTEGRATION SERVICE
// ================================

export class APIIntegrationService {
  private checklistInstance: ChecklistInstance | null = null;

  /**
   * Initialize API connection
   */
  public async initialize(): Promise<{ ownershipTypes: OwnershipType[]; businessSectors: BusinessSector[] }> {
    try {
      await clientAcceptanceService.initialize();
      
      const ownershipTypes = clientAcceptanceService.getOwnershipTypes();
      const businessSectors = clientAcceptanceService.getBusinessSectors();
      
      return { ownershipTypes, businessSectors };
    } catch (error) {
      console.error('Failed to initialize API:', error);
      throw new Error('API initialization failed');
    }
  }

  /**
   * Submit form to API
   */
  public async submitForm(formData: ClientAcceptanceFormData): Promise<void> {
    try {
      if (!this.checklistInstance && formData.name_of_company) {
        const result = await clientAcceptanceService.processCompleteForm(formData as unknown as ApiFormData);
        this.checklistInstance = {
          clientId: result.clientId,
          profileId: result.profileId,
          instanceId: result.instanceId
        };
      } else if (this.checklistInstance) {
        await clientAcceptanceService.saveFormData(formData as unknown as ApiFormData);
      }
      
      await clientAcceptanceService.submitForm();
    } catch (error) {
      console.error('API submission failed:', error);
      throw new Error('Failed to submit form to API');
    }
  }

  /**
   * Get checklist instance
   */
  public getChecklistInstance(): ChecklistInstance | null {
    return this.checklistInstance;
  }

  /**
   * Set checklist instance
   */
  public setChecklistInstance(instance: ChecklistInstance): void {
    this.checklistInstance = instance;
  }
}

// ================================
// MAIN FORM MANAGER
// ================================

export class ClientAcceptanceFormManager {
  private validationService: FormValidationService;
  private persistenceService: FormPersistenceService;
  private fileService: FileHandlingService;
  private pdfService: PDFGenerationService;
  private apiService: APIIntegrationService;

  constructor() {
    this.validationService = new FormValidationService();
    this.persistenceService = new FormPersistenceService();
    this.fileService = new FileHandlingService();
    this.pdfService = new PDFGenerationService();
    this.apiService = new APIIntegrationService();
  }

  // Expose services through manager
  public get validation() { return this.validationService; }
  public get persistence() { return this.persistenceService; }
  public get fileHandling() { return this.fileService; }
  public get pdfGeneration() { return this.pdfService; }
  public get api() { return this.apiService; }

  /**
   * Save draft to client files
   */
  public async saveDraft(formData: ClientAcceptanceFormData, currentSection: number): Promise<void> {
    try {
      // Save to localStorage first
      this.persistenceService.saveToLocalStorage(formData, currentSection);
      
      // Save draft to client files
      await this.persistenceService.saveDraftToClientFiles(formData, currentSection, this.fileService);
    } catch (error) {
      console.error('Draft save failed:', error);
      throw error;
    }
  }

  /**
   * Complete form submission workflow
   */
  public async submitCompleteForm(formData: ClientAcceptanceFormData, currentSection: number): Promise<void> {
    try {
      // Save to localStorage first
      this.persistenceService.saveToLocalStorage(formData, currentSection);
      
      // Save draft to client files
      await this.persistenceService.saveDraftToClientFiles(formData, currentSection, this.fileService);
      
      // Submit to API if available
      await this.apiService.submitForm(formData);
    } catch (error) {
      console.error('Form submission failed:', error);
      throw error;
    }
  }
}