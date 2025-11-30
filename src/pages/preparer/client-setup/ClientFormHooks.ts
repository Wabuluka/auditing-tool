// Custom Hooks for Client Form
// Separation of state management logic from UI components

import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import type { 
  ClientAcceptanceFormData, 
  SavedClient, 
  ValidationErrors,
  SaveStatus,
  ApiStatus,
  OwnershipType,
  BusinessSector
} from './ClientFormTypes';
import { ClientAcceptanceFormManager } from './ClientFormService';

// ================================
// FORM VALIDATION HOOK
// ================================

export const useFormValidation = (
  formData: ClientAcceptanceFormData,
  currentSection: number,
  formManager: ClientAcceptanceFormManager
) => {
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [sectionErrors, setSectionErrors] = useState<Set<number>>(new Set());

  const validateCurrentSection = useCallback((): boolean => {
    const validation = formManager.validation.validateSection(currentSection, formData);
    
    if (!validation.isValid) {
      // Show validation errors
      const errorObj: ValidationErrors = {};
      validation.errors.forEach((error, index) => {
        errorObj[`section_${currentSection}_error_${index}`] = error;
      });
      setValidationErrors(errorObj);
      
      // Update section errors
      setSectionErrors(prev => new Set([...prev, currentSection]));
      
      return false;
    } else {
      // Clear validation errors for this section
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        Object.keys(newErrors).forEach(key => {
          if (key.startsWith(`section_${currentSection}_`)) {
            delete newErrors[key];
          }
        });
        return newErrors;
      });
      
      // Remove from section errors
      setSectionErrors(prev => {
        const newSet = new Set(prev);
        newSet.delete(currentSection);
        return newSet;
      });
      
      return true;
    }
  }, [currentSection, formData, formManager.validation]);

  const validateAllSections = useCallback((): boolean => {
    let allValid = true;
    const allErrors = new Set<number>();
    
    for (let i = 0; i <= currentSection; i++) {
      const validation = formManager.validation.validateSection(i, formData);
      if (!validation.isValid) {
        allValid = false;
        allErrors.add(i);
      }
    }
    
    setSectionErrors(allErrors);
    return allValid;
  }, [currentSection, formData, formManager.validation]);

  const clearValidationErrors = useCallback(() => {
    setValidationErrors({});
    setSectionErrors(new Set());
  }, []);

  return {
    validationErrors,
    sectionErrors,
    validateCurrentSection,
    validateAllSections,
    clearValidationErrors
  };
};

// ================================
// FORM PERSISTENCE HOOK
// ================================

export const useFormPersistence = (
  formData: ClientAcceptanceFormData,
  currentSection: number,
  formManager: ClientAcceptanceFormManager
) => {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [lastSavedTime, setLastSavedTime] = useState<Date | null>(null);

  const saveFormData = useCallback(async () => {
    try {
      setSaveStatus('saving');
      
      // Save to localStorage
      formManager.persistence.saveToLocalStorage(formData, currentSection);
      setLastSavedTime(new Date());

      // Save as draft to client files if we have a company name
      if (formData.name_of_company) {
        await formManager.persistence.saveDraftToClientFiles(
          formData, 
          currentSection, 
          formManager.fileHandling
        );
      }

      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      console.error('Error saving form data:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  }, [formData, currentSection, formManager]);

  const loadFormData = useCallback((): Partial<ClientAcceptanceFormData> | null => {
    return formManager.persistence.loadFromLocalStorage();
  }, [formManager.persistence]);

  const clearSavedData = useCallback(() => {
    formManager.persistence.clearLocalStorage();
    
    // Also clear draft from client_files if we have a company name
    if (formData.name_of_company) {
      try {
        const existingFiles = formManager.persistence.getSavedClients();
        const updatedFiles = existingFiles.map((client: SavedClient) => {
          if (client.name_of_company === formData.name_of_company || client.name === formData.name_of_company) {
            // Remove draft but keep client data
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { draft, lastDraftSaved, ...clientWithoutDraft } = client;
            return clientWithoutDraft;
          }
          return client;
        });
        localStorage.setItem('client_files', JSON.stringify(updatedFiles));
      } catch (error) {
        console.error('Error clearing draft from client_files:', error);
      }
    }
  }, [formData.name_of_company, formManager.persistence]);

  // Auto-save when form data changes (debounced)
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (saveStatus !== 'saving') {
        saveFormData();
      }
    }, 2000); // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(autoSaveTimer);
  }, [formData, saveFormData, saveStatus]);

  return {
    saveStatus,
    lastSavedTime,
    saveFormData,
    loadFormData,
    clearSavedData
  };
};

// ================================
// CLIENT SELECTION HOOK
// ================================

export const useClientSelection = (formManager: ClientAcceptanceFormManager) => {
  const [savedClients, setSavedClients] = useState<SavedClient[]>([]);
  const location = useLocation();

  // Get all saved clients for selection
  useEffect(() => {
    setSavedClients(formManager.persistence.getSavedClients());
  }, [formManager.persistence]);

  const handleClientSelect = useCallback(async (
    selectedId: string,
    setFormData: React.Dispatch<React.SetStateAction<ClientAcceptanceFormData>>,
    setCurrentSection: React.Dispatch<React.SetStateAction<number>>,
    clearValidationErrors: () => void
  ) => {
    const selected = savedClients.find((c) => 
      c.id === selectedId || c.name_of_company === selectedId || c.name === selectedId
    );
    
    if (selected) {
      const hasDraft = selected.draft && selected.draft.isDraft;
      
      if (hasDraft && selected.draft) {
        // Load draft data
        const draftData = selected.draft;
        
        // Handle certificate file restoration from draft
        let certificateFile = null;
        if (draftData.certificate_of_incorporation_base64 && draftData.certificate_of_incorporation_filename) {
          try {
            certificateFile = formManager.fileHandling.base64ToFile(
              draftData.certificate_of_incorporation_base64, 
              draftData.certificate_of_incorporation_filename
            );
          } catch (error) {
            console.error('Error restoring certificate file from draft:', error);
          }
        }

        // Load complete draft form data
        setFormData({
          ...draftData,
          certificate_of_incorporation: certificateFile,
        } as ClientAcceptanceFormData);
        
        // Restore current section from draft
        if (typeof draftData.currentSection === 'number') {
          setCurrentSection(draftData.currentSection);
        }
        
        console.log('Loaded draft for client:', selected.name_of_company || selected.name);
      } else {
        // Load basic client data (no draft available)
        let certificateFile = null;
        if (selected.certificate_of_incorporation_base64 && selected.certificate_of_incorporation_filename) {
          try {
            certificateFile = formManager.fileHandling.base64ToFile(
              selected.certificate_of_incorporation_base64,
              selected.certificate_of_incorporation_filename
            );
          } catch (error) {
            console.error('Error restoring certificate file:', error);
          }
        }

        setFormData((prev) => ({
          ...prev,
          name_of_company: selected.name_of_company || selected.name || '',
          date_of_incorporation: selected.date_of_incorporation || '',
          registered_office: selected.registered_office || '',
          location_of_principal_office: selected.location_of_principal_office || '',
          nature_of_ownership: selected.nature_of_ownership || '',
          nature_of_ownership_other: selected.nature_of_ownership_other || '',
          business_sector: selected.business_sector || '',
          business_sector_other: selected.business_sector_other || '',
          primary_activity: selected.primary_activity || '',
          secondary_activity: selected.secondary_activity || '',
          key_products_services: selected.key_products_services || '',
          position_in_industry: selected.position_in_industry || '',
          major_competitors_details: selected.major_competitors_details || '',
          company_secretaries: selected.company_secretaries || '',
          accounting_period: selected.accounting_period || '',
          certificate_of_incorporation: certificateFile,
        }));
        
        // Reset to first section for new client
        setCurrentSection(0);
      }
      
      // Clear any validation errors when loading client
      clearValidationErrors();
    }
  }, [savedClients, formManager.fileHandling]);

  const getClientDraftInfo = useCallback((clientName: string) => {
    const client = savedClients.find(c => 
      (c.name_of_company === clientName || c.name === clientName) && 
      c.draft && c.draft.isDraft
    );
    return client?.draft || null;
  }, [savedClients]);

  // Prefill general info from router state if available
  const getInitialFormData = useCallback((): Partial<ClientAcceptanceFormData> => {
    const client = location.state?.client;
    
    if (client) {
      return {
        name_of_company: client.name_of_company || client.name || '',
        date_of_incorporation: client.date_of_incorporation || '',
        registered_office: client.registered_office || '',
        location_of_principal_office: client.location_of_principal_office || '',
        nature_of_ownership: client.nature_of_ownership || '',
        nature_of_ownership_other: client.nature_of_ownership_other || '',
        business_sector: client.business_sector || '',
        business_sector_other: client.business_sector_other || '',
        primary_activity: client.primary_activity || '',
        secondary_activity: client.secondary_activity || '',
        key_products_services: client.key_products_services || '',
        position_in_industry: client.position_in_industry || '',
        major_competitors_details: client.major_competitors_details || '',
        company_secretaries: client.company_secretaries || '',
        accounting_period: client.accounting_period || '',
      };
    }

    return {};
  }, [location.state]);

  return {
    savedClients,
    setSavedClients,
    handleClientSelect,
    getClientDraftInfo,
    getInitialFormData
  };
};

// ================================
// API INTEGRATION HOOK
// ================================

export const useAPIIntegration = (formManager: ClientAcceptanceFormManager) => {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('idle');
  const [ownershipTypes, setOwnershipTypes] = useState<OwnershipType[]>([]);
  const [businessSectors, setBusinessSectors] = useState<BusinessSector[]>([]);

  const initializeAPI = useCallback(async () => {
    try {
      setApiStatus('initializing');
      
      const { ownershipTypes: types, businessSectors: sectors } = await formManager.api.initialize();
      
      setOwnershipTypes(types);
      setBusinessSectors(sectors);
      setApiStatus('ready');
      
      console.log('API initialized successfully');
      console.log(`Loaded ${types.length} ownership types and ${sectors.length} business sectors`);
    } catch (error) {
      console.error('Failed to initialize API:', error);
      setApiStatus('error');
      // Continue with localStorage-only mode
    }
  }, [formManager.api]);

  const submitFormToAPI = useCallback(async (formData: ClientAcceptanceFormData) => {
    try {
      await formManager.api.submitForm(formData);
      console.log('Form submitted to API successfully');
      return true;
    } catch (error) {
      console.error('API submission failed:', error);
      throw error;
    }
  }, [formManager.api]);

  return {
    apiStatus,
    ownershipTypes,
    businessSectors,
    initializeAPI,
    submitFormToAPI
  };
};

// ================================
// FORM NAVIGATION HOOK
// ================================

export const useFormNavigation = (
  totalSections: number,
  validateCurrentSection: () => boolean,
  saveFormData: () => Promise<void>
) => {
  const [currentSection, setCurrentSection] = useState(0);

  const previousSection = useCallback(() => {
    if (currentSection > 0) {
      saveFormData(); // Save before moving to previous section
      setCurrentSection(currentSection - 1);
    }
  }, [currentSection, saveFormData]);

  const nextSection = useCallback(async () => {
    if (!validateCurrentSection()) {
      return false; // Don't proceed if validation fails
    }
    
    await saveFormData();
    if (currentSection < totalSections - 1) {
      setCurrentSection(currentSection + 1);
      return true;
    }
    return false;
  }, [currentSection, totalSections, validateCurrentSection, saveFormData]);

  const goToSection = useCallback((sectionIndex: number) => {
    if (sectionIndex >= 0 && sectionIndex < totalSections) {
      if (sectionIndex <= currentSection || validateCurrentSection()) {
        setCurrentSection(sectionIndex);
        return true;
      }
    }
    return false;
  }, [currentSection, totalSections, validateCurrentSection]);

  return {
    currentSection,
    setCurrentSection,
    previousSection,
    nextSection,
    goToSection,
    isFirstSection: currentSection === 0,
    isLastSection: currentSection === totalSections - 1
  };
};

// ================================
// MASTER FORM HOOK
// ================================

export const useClientForm = () => {
  const formManager = new ClientAcceptanceFormManager();
  
  // Initialize default form data
  const getDefaultFormData = (): ClientAcceptanceFormData => ({
    // Header Information
    client: '',
    period_ended: '',
    prepared_by: '',
    prepared_date: '',
    reviewed_by_1: '',
    reviewed_date_1: '',
    
    // General Information
    name_of_company: '',
    date_of_incorporation: '',
    registered_office: '',
    location_of_principal_office: '',
    nature_of_ownership: '',
    nature_of_ownership_other: '',
    business_sector: '',
    business_sector_other: '',
    primary_activity: '',
    secondary_activity: '',
    key_products_services: '',
    position_in_industry: '',
    major_competitors_details: '',
    company_secretaries: '',
    accounting_period: '',
    specialised_accounting_policies: '',
    specialised_laws_regulations_general: '',
    certificate_of_incorporation: null,
    
    // All other fields with empty defaults...
    client_specialist_legal_environment: '',
    client_economic_downturn_operations: '',
    client_public_interest_entity: '',
    client_entity_structure_complexity: '',
    client_complex_tax_arrangements: '',
    client_media_portrayal_concerns: '',
    ownership_management_concerns_q7: '',
    ownership_management_concerns_details: '',
    personality_profiles_management_q8: '',
    personality_profiles_management_details: '',
    management_competence_concerns_q9: '',
    management_competence_details_q9: '',
    ownership_changes_q10: '',
    ownership_changes_details: '',
    integrity_business_reputation_q11: '',
    integrity_business_reputation_details: '',
    dominant_individual_q12: '',
    dominant_individual_details: '',
    attitude_aggressive_interpretation_q13: '',
    attitude_aggressive_details: '',
    unreliable_accounting_estimates_q14: '',
    unreliable_estimates_details: '',
    internal_control_attitude_q15: '',
    internal_control_attitude_details: '',
    internal_audit_unit_q16: '',
    internal_controls_circumvented_q17: '',
    internal_controls_circumvented_details: '',
    management_turnover_impact_q18: '',
    management_turnover_details: '',
    ineffective_internal_control_q19: '',
    ineffective_control_details: '',
    entity_integrity_risk_q20: '',
    entity_integrity_details: '',
    client_risk_rating_q21: '',
    partner_risk_reduction_plans_q22: '',
    partner_risk_reduction_details: '',
    
    // Complex data structures
    principal_shareholders: [],
    directors: [],
    key_management: [],
    related_parties: [],
    
    // ... (all other form fields with empty string defaults)
    specialised_laws_regulations: '',
    specialist_legal_environment: '',
    specialist_legal_requirements: '',
    economic_downturn_industry: '',
    public_interest_entity: '',
    entity_structure_complexity: '',
    complex_tax_arrangements: '',
    entity_operations_tax_arrangements: '',
    media_portrayal_concerns: '',
    ownership_management_concerns: '',
    personality_profiles_concerns: '',
    management_competence_concerns: '',
    management_competence_details: '',
    ownership_changes: '',
    integrity_business_reputation_concerns: '',
    dominant_individual_influence: '',
    attitude_aggressive_interpretation: '',
    unreliable_accounting_estimates: '',
    entity_annual_turnover: '',
    entity_gross_assets: '',
    entity_annual_expense: '',
    entity_total_staff: '',
    financial_viability_dependent: '',
    entity_financial_reporting_framework: '',
    independence_risk_rating: '',
    independence_threats_identified: '',
    independence_safeguards_implemented: '',
    audit_engagement_team_independence: '',
    client_audit_fees_percentage: '',
    conflict_interest_risk_rating: '',
    financial_statements_used_by_inactive_owners: '',
    financial_statements_for_obligations: '',
    client_changed_auditors: '',
    concerns_previous_auditors: '',
    client_significant_litigation: '',
    firm_litigation_with_client: '',
    entity_money_laundering_exposure: '',
    client_money_laundering_indicators: '',
    client_operations_integrity_concerns: '',
    regulatory_issues_press_reports: '',
    management_letter_exists: '',
    going_concern_inappropriate: '',
    going_concern_considerations: [],
    entity_annual_turnover_q35: '',
    entity_gross_assets_q35: '',
    entity_annual_expense_q35: '',
    entity_total_staff_q35: '',
    financial_viability_future_plans: '',
    entity_financial_reporting_framework_q37: '',
    qualified_audit_reports_delays: '',
    accounting_policies_integrity_doubt: '',
    client_complex_group_structure: '',
    significant_related_party_transactions: '',
    concerns_related_party_transactions: '',
    related_party_complexity_integrity: '',
    client_overseas_interests: '',
    tax_complexities_accounting: '',
    inappropriate_scope_limitation: '',
    client_firm_income_15_percent: '',
    audit_fee_10_percent: '',
    client_fee_payment_concerns: '',
    significant_time_fee_constraints: '',
    firm_deferred_credit_unpaid_fees: '',
    non_audit_services_independence: '',
    partner_family_financial_interest: '',
    staff_family_financial_interest: '',
    former_partner_staff_client_role: '',
    commission_contingent_fee_arrangement: '',
    partner_shares_on_trust: '',
    conflicts_of_interest_existing_client: '',
    conflicts_of_interest_details: '',
    conflicts_other_services_independence: '',
    other_services_independence_details: '',
    partners_staff_potential_employment: '',
    former_partner_client_employee: '',
    acceptance_independence_violation: '',
    acceptance_conflict_of_interest: '',
    independence_risk_rating_q64: '',
    conflict_interest_risk_rating_q65: '',
    engagement_partner_industry_experience: '',
    engagement_partner_rotation_required: '',
    experts_engagement_quality_reviewer_required: '',
    entity_significant_activities_areas: [],
    entity_activities_other_specify: '',
    concerns_professional_staff_availability: '',
    risk_insufficient_knowledge_experience: '',
    engagement_require_experts_reviewer: '',
    experts_reviewer_details: '',
    special_licenses_permits_required: '',
    special_licenses_details: '',
    staffing_matters_reject_engagement: '',
    consultation_required_q74: '',
    consultation_details: '',
    engagement_team_competence_assessment: '',
    communicated_previous_auditor: '',
    predecessor_auditor_concerns: '',
    previous_auditors_not_reappointed: '',
    high_frequency_changing_auditors: '',
    firms_refused_services: '',
    previous_auditor_issues_decline: '',
    management_payment_concerns: '',
    new_circumstances_impair_independence_q83: '',
    new_circumstances_impair_independence_details: '',
    entity_recent_significant_acquisitions: '',
    entity_acquisitions_details: '',
    entity_requested_engagement_leader_change_q85: '',
    engagement_leader_change_details: '',
    disagreement_entity_regulator_matters_q86: '',
    disagreement_regulator_details: '',
    management_team_changes_last_year: '',
    management_team_changes_details: '',
    issues_payment_related_q88: '',
    payment_issues_details: '',
    concerns_entity_adequate_records: '',
    engagement_require_experts: '',
    special_licenses_required: '',
    staffing_matters_indicate_rejection: '',
    legal_regulatory_compliance: '',
    litigation_claims_assessments: '',
    regulatory_investigation_concerns: '',
    compliance_laws_regulations: '',
    legal_matters_affect_audit: '',
    regulatory_requirements_expertise: '',
    overall_client_acceptance_assessment: '',
    consultation_required: '',
    dealings_predecessor_concerns: '',
    issues_suggest_decline_appointment: '',
    concerns_management_payment_ability: '',
    new_circumstances_impair_independence: '',
    entity_significant_acquisitions: '',
    entity_requested_engagement_leader_change: '',
    disagreement_entity_regulator_matters: '',
    management_team_changes: '',
    issues_payment_related: '',
    issues_adequately_staff_audit: '',
    overall_assessment_acceptance: '',
    overall_assessment_independence: '',
    overall_assessment_competence: '',
    overall_assessment_resources: '',
    overall_assessment_risk_rating: '',
    recommendation_accept_continue: '',
    specific_conditions_restrictions: '',
    conclusion: '',
    partner_name: '',
    partner_date: '',
    
    // Additional required fields
    overall_client_risk: '',
    previous_auditor_clearance: '',
    special_accounting_policies: '',
    staffing_issues: '',
    decision_justification: '',
  });

  return {
    formManager,
    getDefaultFormData
  };
};