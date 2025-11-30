import React, { useState, useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from '../../components/ui/use-toast';
import { clientAcceptanceApi } from '../../lib/api';
import { useAuth } from '../../hooks/useAuth';
import type { ClientAcceptanceAPIResponse } from './client-acceptance/types';
import type { Client } from '../../Types/client';
import type { ClientAcceptanceFormData } from './client-setup/ClientFormTypes';
import type { ClientAcceptanceAPIPayload } from './client-acceptance/types';
import { Button } from '../../components/ui/button';
import {
  GeneralInformationSection,
  OwnershipSection,
  AcceptanceEvaluationSection,
  RelianceEvaluationSection,
  FirmMattersEvaluationSection,
  AdditionalContinuanceSection,
  ConclusionSection
} from './client-setup/FormSections';

// ================================
// FORM PERSISTENCE CONSTANTS
// ================================
const FORM_STORAGE_KEY = 'client_acceptance_draft';
const SECTION_STORAGE_KEY = 'client_acceptance_section';
const AUTO_SAVE_INTERVAL = 30000; // 30 seconds

// Form persistence utilities
const saveToLocalStorage = (clientId: string, formData: Partial<ClientAcceptanceFormData>, section: number) => {
  try {
    const draftKey = `${FORM_STORAGE_KEY}_${clientId}`;
    const sectionKey = `${SECTION_STORAGE_KEY}_${clientId}`;
    
    localStorage.setItem(draftKey, JSON.stringify({
      formData,
      lastSaved: new Date().toISOString(),
      clientId,
    }));
    
    localStorage.setItem(sectionKey, section.toString());
  } catch (error) {
    console.warn('Failed to save form to localStorage:', error);
  }
};

const loadFromLocalStorage = (clientId: string): { formData: Partial<ClientAcceptanceFormData> | null; section: number } => {
  try {
    const draftKey = `${FORM_STORAGE_KEY}_${clientId}`;
    const sectionKey = `${SECTION_STORAGE_KEY}_${clientId}`;
    
    const savedForm = localStorage.getItem(draftKey);
    const savedSection = localStorage.getItem(sectionKey);
    
    const formData = savedForm ? JSON.parse(savedForm).formData : null;
    const section = savedSection ? parseInt(savedSection, 10) : 0;
    
    return { formData, section: Math.max(0, section) };
  } catch (error) {
    console.warn('Failed to load form from localStorage:', error);
    return { formData: null, section: 0 };
  }
};

const clearLocalStorage = (clientId: string) => {
  try {
    const draftKey = `${FORM_STORAGE_KEY}_${clientId}`;
    const sectionKey = `${SECTION_STORAGE_KEY}_${clientId}`;
    
    localStorage.removeItem(draftKey);
    localStorage.removeItem(sectionKey);
  } catch (error) {
    console.warn('Failed to clear localStorage:', error);
  }
};

const SECTIONS = [
  { id: 0, name: 'General Information', icon: '📋', color: 'blue' },
  { id: 1, name: 'Ownership Structure', icon: '👥', color: 'purple' },
  { id: 2, name: 'Client Matters', icon: '🏢', color: 'green' },
  { id: 3, name: 'Reliance & Legal', icon: '⚖️', color: 'yellow' },
  { id: 4, name: 'Firm Matters', icon: '🏛️', color: 'red' },
  { id: 5, name: 'Continuance', icon: '🔄', color: 'indigo' },
  { id: 6, name: 'Conclusion', icon: '✅', color: 'emerald' }
];

/**
 * Transform form data to API payload with proper type conversions
 * 
 * ARCHITECTURE: Single Source of Truth
 * - Client fields are READ-ONLY (sourced from Client model)
 * - prepared_by, reviewed_by, partner_approved_by are AUTO-ASSIGNED by backend
 * - Only send ClientAcceptance-specific fields (acceptance decisions, questionnaire answers)
 * - Removes duplicate data entry and ensures data consistency
 * 
 * Type conversions:
 * - String IDs to numbers for ForeignKeys
 * - String financial values to numbers
 * - Maps form field names to backend field names
 * - Provides defaults for required fields when saving drafts
 */
const transformFormDataToPayload = (formData: Partial<ClientAcceptanceFormData>, isDraft: boolean = false): ClientAcceptanceAPIPayload => {
  // Helper to convert string to number or null
  const toNumber = (value: string | undefined): number | null => {
    if (!value || value === '') return null;
    const num = Number(value);
    return isNaN(num) ? null : num;
  };

  // Helper to get value or default for required fields
  const getRequiredValue = <T extends string>(value: T | undefined | '', defaultValue: T): T => {
    return (value && value !== '') ? value as T : defaultValue;
  };

  // Get client ID or throw error
  const clientId = toNumber(formData.client);
  if (!clientId) {
    throw new Error('Client ID is required');
  }

  return {
    // ========================================================================
    // ONLY INCLUDE CLIENTACCEPTANCE-SPECIFIC FIELDS
    // ========================================================================
    // Client general info is READ-ONLY from Client model (single source of truth)
    
    // Core relationship
    client: clientId, // REQUIRED - links to Client
    
    // Status
    status: (formData.status || 'Draft') as 'Draft' | 'Under Review' | 'Approved' | 'Rejected',
    
    // Dates (specific to this acceptance, not client info)
    prepared_date: formData.prepared_date || new Date().toISOString().split('T')[0],
    period_ended: formData.period_ended || new Date().toISOString().split('T')[0],
    
    // ✅ INCLUDE THESE - Acceptance-specific questions
    // REQUIRED blocking fields
    overall_client_risk: getRequiredValue(
      formData.overall_client_risk,
      isDraft ? 'Low' : 'Low'
    ) as 'High' | 'Medium' | 'Low',
    
    previous_auditor_clearance: getRequiredValue(
      formData.previous_auditor_clearance,
      isDraft ? 'No' : 'No'
    ) as 'Yes' | 'No',
    
    acceptance_independence_violation: getRequiredValue(
      formData.acceptance_independence_violation,
      isDraft ? 'No' : 'No'
    ) as 'Yes' | 'No',
    
    acceptance_conflict_of_interest: getRequiredValue(
      formData.acceptance_conflict_of_interest,
      isDraft ? 'No' : 'No'
    ) as 'Yes' | 'No',
    
    independence_risk_rating: getRequiredValue(
      formData.independence_risk_rating,
      isDraft ? 'Low' : 'Low'
    ) as 'High' | 'Medium' | 'Low',
    
    conflict_of_interest_risk_rating: getRequiredValue(
      formData.conflict_interest_risk_rating,
      isDraft ? 'Low' : 'Low'
    ) as 'High' | 'Medium' | 'Low',
    
    team_has_competence_time: getRequiredValue(
      formData.engagement_team_competence_assessment,
      isDraft ? 'Yes' : 'Yes'
    ) as 'Yes' | 'No',
    
    conclusion_summary: formData.conclusion || (isDraft ? 'Draft - To be completed' : ''),
    
    // All other form fields can be included as they are
    // Let TypeScript compiler handle which fields exist vs don't exist
    ...Object.fromEntries(
      Object.entries(formData)
        .filter(([key, _]) => 
          // Exclude client fields, core fields, and display-only fields
          !['client', 'status', 'prepared_date', 
            // Client fields (read-only from Client model)
            'name_of_company', 'date_of_incorporation', 'certificate_of_incorporation',
            'registered_office', 'location_of_principal_office', 'nature_of_ownership', 'business_sector',
            'primary_activity', 'secondary_activity', 'key_products_services',
            'position_in_industry', 'major_competitors_details', 'company_secretaries',
            'accounting_period', 'specialised_accounting_policies', 
            'specialised_laws_regulations_general',
            // Acceptance fields already handled above
            'overall_client_risk', 'previous_auditor_clearance', 
            'acceptance_independence_violation', 'acceptance_conflict_of_interest',
            'independence_risk_rating', 'conflict_interest_risk_rating',
            'engagement_team_competence_assessment', 'conclusion',
            // Display-only fields (auto-assigned by backend)
            'prepared_by', 'reviewed_by_1', 'reviewed_date_1', 
            'partner_name', 'partner_date'].includes(key)
        )
        .filter(([_, value]) => value !== '' && value !== null && value !== undefined)
    ),
  };
};

const ClientAcceptanceForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const client = location.state?.client as Client;
  const queryClient = useQueryClient();
  const { user } = useAuth(); // Get logged-in user
  
  // Form state management
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState<Partial<ClientAcceptanceFormData>>({});
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set([0])); // General info auto-completed
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [acceptanceId, setAcceptanceId] = useState<number | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  // Initialize form data with proper defaults
  const initializeFormData = useCallback((existingData?: Record<string, unknown> | ClientAcceptanceAPIResponse | null): Partial<ClientAcceptanceFormData> => {
    const baseData: Partial<ClientAcceptanceFormData> = {
      client: client?.id?.toString() || '',
      status: 'Draft' as const,
      
      // ========================================================================
      // DISPLAY-ONLY FIELDS (NOT sent to backend - auto-assigned by backend)
      // ========================================================================
      prepared_by: user ? `${user.first_name} ${user.last_name}`.trim() : '', // Shows user's name in UI
      prepared_date: new Date().toISOString().split('T')[0],
      reviewed_by_1: '', // Auto-assigned during review workflow
      reviewed_date_1: '', // Auto-filled during review
      partner_name: '', // Auto-filled on approval
      partner_date: '', // Auto-filled on approval
      period_ended: '',
      
      // ========================================================================
      // GENERAL INFORMATION (READ-ONLY from Client)
      // ========================================================================
      // These fields are displayed as READ-ONLY in the form (not sent in payload)
      // They're automatically fetched from Client via serializer's read-only fields
      // This ensures single source of truth - updates to Client automatically reflect here
      name_of_company: client?.client_name || '',
      date_of_incorporation: client?.date_of_incorporation || '',
      registered_office: client?.registered_office || '',
      location_of_principal_office: client?.principal_office || '',
      nature_of_ownership: client?.nature_of_ownership || '',
      business_sector: client?.business_sector || '',
      primary_activity: client?.primary_activity || '',
      secondary_activity: client?.secondary_activity || '',
      key_products_services: client?.key_products_services || '',
      position_in_industry: client?.position_in_industry || '',
      major_competitors_details: client?.major_competitors || '',
      company_secretaries: client?.company_secretaries || '',
      accounting_period: client?.accounting_period || '',
      specialised_accounting_policies: client?.specialised_accounting_policies || '',
      specialised_laws_regulations_general: client?.specialised_laws_regulations || '',
      
      // Initialize REQUIRED fields with defaults
      overall_client_risk: '', // Q20 - High/Medium/Low (REQUIRED)
      previous_auditor_clearance: '', // Q26 - Yes/No (REQUIRED)
      acceptance_independence_violation: '', // Q62 - Yes/No (REQUIRED - BLOCKING)
      acceptance_conflict_of_interest: '', // Q63 - Yes/No (REQUIRED - BLOCKING)
      independence_risk_rating: '', // Q64 - High/Medium/Low (REQUIRED)
      conflict_interest_risk_rating: '', // Q65 - High/Medium/Low (REQUIRED)
      engagement_team_competence_assessment: '', // Q75 - Yes/No (REQUIRED - BLOCKING)
      conclusion: '', // Conclusion text (REQUIRED)
      
      // Copy complex structures from client (transform to form structure)
      principal_shareholders: client?.shareholders?.map(s => ({
        name_address: s.name || '',
        percentage: s.percent_ownership || '',
        active_in_business: s.active_in_business ? 'yes' : 'no'
      })) || [],
      
      directors: client?.directors?.map(d => ({
        name_address: `${d.name}${d.address ? '\n' + d.address : ''}`,
        executive_responsibility: d.executive_responsibility || '',
        other_relevant_info: ''
      })) || [],
      
      key_management: client?.key_management?.map(k => ({
        name: k.name || '',
        position_responsibility: k.position || '',
        other_relevant_info: ''
      })) || [],
      
      related_parties: client?.related_parties?.map(r => ({
        name: r.name || '',
        relationship: r.relationship || '',
        nature_transactions_pricing: ''
      })) || [],
    };
    
    // Merge with existing data if provided (for resume functionality)
    if (existingData) {
      // Convert client ID to string if it's a number
      const convertedData = existingData as Record<string, unknown>;
      if (typeof convertedData.client === 'number') {
        convertedData.client = String(convertedData.client);
      }
      return { ...baseData, ...convertedData };
    }
    
    return baseData;
  }, [client, user]);
  
  // Initialize form data and load existing draft
  useEffect(() => {
    const initializeForm = async () => {
      if (!client) {
        toast('Please select a client first', { type: 'error' });
        navigate('/admin/clients');
        return;
      }
      
      setIsLoading(true);
      
      try {
        // 1. Check for existing client acceptance in backend
        let existingData = null;
        let resumeSection = 0;
        let existingAcceptanceId = null;
        
        try {
          const existingAcceptance = await clientAcceptanceApi.getClientAcceptanceByClient(client.id);
          if (existingAcceptance?.id) {
            existingAcceptanceId = existingAcceptance.id;
            existingData = existingAcceptance;
            
            // Show resume notification
            toast(`Draft Found! Resuming your client acceptance form for ${client.client_name}`, { type: 'info' });
          }
        } catch {
          console.log('No existing backend draft found');
        }
        
        // 2. Check localStorage for latest changes (might be newer than backend)
        const { formData: localData, section: localSection } = loadFromLocalStorage(client.id.toString());
        
        if (localData) {
          console.log('Found localStorage draft');
          // Use localStorage data if it exists (could have newer changes)
          existingData = { ...existingData, ...localData };
          resumeSection = localSection;
        }
        
        // 3. Initialize form with merged data
        const initializedData = initializeFormData(existingData);
        setFormData(initializedData);
        setAcceptanceId(existingAcceptanceId);
        setCurrentSection(resumeSection);
        
        // 4. Set completed sections based on progress
        if (existingData) {
          const completedSectionsList = [0]; // General info always completed
          
          // Determine completed sections based on filled data
          // Use optional chaining and type checking to avoid errors
          const data = existingData as Record<string, unknown>;
          
          // Section 1: Ownership - check if shareholders/directors exist
          if ((Array.isArray(data.principal_shareholders) && data.principal_shareholders.length > 0) || (Array.isArray(data.directors) && data.directors.length > 0)) {
            completedSectionsList.push(1);
          }
          
          // Section 2: Client Matters - check if key fields filled
          if (data.overall_client_risk) {
            completedSectionsList.push(2);
          }
          
          // Section 3: Reliance - check if key fields filled
          if (data.financial_statements_used_by_inactive_owners) {
            completedSectionsList.push(3);
          }
          
          // Section 4: Firm Matters - check if key fields filled
          if (data.acceptance_independence_violation) {
            completedSectionsList.push(4);
          }
          
          // Section 5: Continuance - check if key fields filled
          if (data.new_circumstances_impair_independence_q83) {
            completedSectionsList.push(5);
          }
          
          // Section 6: Conclusion - check if conclusion filled
          if (data.conclusion || data.conclusion_summary) {
            completedSectionsList.push(6);
          }
          
          setCompletedSections(new Set(completedSectionsList));
          
          // Show progress info
          if (completedSectionsList.length > 1) {
            const progressPercent = Math.round((completedSectionsList.length / SECTIONS.length) * 100);
            setTimeout(() => {
              toast(`${progressPercent}% Complete - You were working on: ${SECTIONS[resumeSection]?.name}`, { type: 'success' });
            }, 1000);
          }
        }
        
        // 5. Mark as loaded
        setIsLoading(false);
        
      } catch (error) {
        console.error('Error initializing form:', error);
        toast('Error loading form data', { type: 'error' });
        
        // Fallback: initialize with defaults
        setFormData(initializeFormData());
        setIsLoading(false);
      }
    };
    
    initializeForm();
  }, [client, navigate, initializeFormData]);

  // Auto-save draft mutation
  const saveDraftMutation = useMutation({
    mutationFn: async (data: Partial<ClientAcceptanceFormData>) => {
      setIsSaving(true);
      try {
        // Transform form data to API payload with proper types (isDraft = true)
        const payload = transformFormDataToPayload({
          ...data,
          status: 'Draft',
        }, true);
        
        // Check if record exists and use appropriate endpoint
        if (acceptanceId) {
          // Update existing record
          const response = await clientAcceptanceApi.updateClientAcceptance(acceptanceId, payload);
          return response;
        } else {
          // Create new record
          const response = await clientAcceptanceApi.createClientAcceptance(payload);
          // Store the ID for future updates
          if (response?.id) {
            setAcceptanceId(response.id);
          }
          return response;
        }
      } finally {
        setIsSaving(false);
      }
    },
    onSuccess: () => {
      setLastSaved(new Date());
      setHasUnsavedChanges(false);
      
      // Update localStorage with successful save timestamp
      if (client?.id) {
        saveToLocalStorage(client.id.toString(), formData, currentSection);
      }
      
      // Only show toast for manual saves, not auto-saves
      if (!document.hidden) {
        toast('Your progress has been saved automatically', { type: 'success', duration: 2000 });
      }
    },
    onError: (error: Error) => {
      toast(`Save failed: ${error.message}`, { type: 'error' });
    },
  });

  // Initialize by checking if acceptance already exists for this client
  useEffect(() => {
    const initializeAcceptance = async () => {
      if (client?.id) {
        try {
          const existing = await clientAcceptanceApi.getClientAcceptanceByClient(client.id);
          if (existing?.id) {
            setAcceptanceId(existing.id);
          }
        } catch {
          // No existing acceptance - that's fine, will create on first save
          console.log('No existing acceptance found, will create on first save');
        }
      }
    };
    
    initializeAcceptance();
  }, [client?.id]);

  // Submit for review mutation - uses dedicated endpoint
  const submitMutation = useMutation({
    mutationFn: async (data: Partial<ClientAcceptanceFormData>) => {
      if (!acceptanceId) {
        throw new Error('Client acceptance must be saved before submission');
      }
      
      // Prepare submission data
      const submissionData = {
        reviewed_by: data.reviewed_by_1 ? parseInt(data.reviewed_by_1, 10) : undefined,
        decision_justification: data.conclusion || '',
      };
      
      // Call dedicated submit_for_review endpoint (POST)
      const response = await clientAcceptanceApi.submitForReview(
        acceptanceId,
        submissionData
      );
      
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['client-acceptances'] });
      
      // Clear localStorage on successful submission
      if (client?.id) {
        clearLocalStorage(client.id.toString());
      }
      
      toast('Client acceptance has been submitted for review', { type: 'success' });
      navigate('/admin/clients');
    },
    onError: (error: Error) => {
      toast(`Submission failed: ${error.message}`, { type: 'error' });
    },
  });

  // Auto-save with improved conditions
  useEffect(() => {
    // Only start auto-save after form is fully loaded
    if (isLoading) return;
    
    const autoSaveInterval = setInterval(() => {
      // Auto-save only when necessary conditions are met
      if (formData.client && 
          formData.prepared_date && 
          hasUnsavedChanges && 
          !isSaving && 
          document.visibilityState === 'visible') {
        
        console.log('Auto-saving form data...', {
          section: currentSection,
          hasChanges: hasUnsavedChanges,
          acceptanceId
        });
        
        saveDraftMutation.mutate(formData);
      }
    }, AUTO_SAVE_INTERVAL);

    return () => clearInterval(autoSaveInterval);
  }, [formData, hasUnsavedChanges, isSaving, isLoading, saveDraftMutation]);

  const handleFieldChange = useCallback((field: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSaveAndContinue = async () => {
    setIsSaving(true);
    try {
      await saveDraftMutation.mutateAsync(formData);
      setCompletedSections(prev => new Set([...prev, currentSection]));
      if (currentSection < SECTIONS.length - 1) {
        setCurrentSection(currentSection + 1);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSubmitForReview = async () => {
    const updatedData = { ...formData, status: 'Under Review' as const };
    await submitMutation.mutateAsync(updatedData);
  };

  const calculateProgress = () => {
    return Math.round((completedSections.size / SECTIONS.length) * 100);
  };

  const renderCurrentSection = () => {
    const isClientDataPreFilled = Boolean(client); // If client exists, data was pre-filled
    
    const sectionProps = {
      formData: formData as ClientAcceptanceFormData,
      onFieldChange: handleFieldChange,
      ownershipTypes: [],
      businessSectors: [],
      isClientDataPreFilled,
    };

    switch (currentSection) {
      case 0:
        return <GeneralInformationSection {...sectionProps} />;
      case 1:
        return <OwnershipSection {...sectionProps} />;
      case 2:
        return <AcceptanceEvaluationSection {...sectionProps} />;
      case 3:
        return <RelianceEvaluationSection {...sectionProps} />;
      case 4:
        return <FirmMattersEvaluationSection {...sectionProps} />;
      case 5:
        return <AdditionalContinuanceSection {...sectionProps} />;
      case 6:
        return <ConclusionSection {...sectionProps} />;
      default:
        return null;
    }
  };

  // Show loading screen while initializing
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Loading Client Evaluation</h2>
          <p className="text-gray-600">Checking for saved progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/admin/clients')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Client Evaluation</h1>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-medium">{client?.client_name}</span> • ISA 220 Compliance
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {/* Save Status Indicators */}
              {isSaving && (
                <span className="text-xs text-blue-600 flex items-center">
                  <div className="w-4 h-4 mr-1">
                    <div className="animate-spin rounded-full h-3 w-3 border-b border-blue-600"></div>
                  </div>
                  Saving...
                </span>
              )}
              {!isSaving && hasUnsavedChanges && (
                <span className="text-xs text-amber-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Unsaved changes
                </span>
              )}
              {lastSaved && !hasUnsavedChanges && !isSaving && (
                <span className="text-xs text-green-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Saved {lastSaved.toLocaleTimeString()}
                </span>
              )}
              <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Draft
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Banner - Show if user has existing progress */}
      {acceptanceId && lastSaved && (
        <div className="bg-green-50 border-l-4 border-green-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">
                  <span className="font-medium">Welcome back!</span> Your form has been restored from your last session.
                  {lastSaved && <span className="ml-1">Last saved: {lastSaved.toLocaleString()}</span>}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content - Vertical Stepper Layout */}
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Left Sidebar - Vertical Stepper */}
          <div className="w-72 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Overall Progress</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Complete all steps</span>
                  <span className="text-xs font-semibold text-blue-600">{calculateProgress()}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${calculateProgress()}%` }}
                  />
                </div>
              </div>

              {/* Vertical Steps */}
              <div className="space-y-1">
                {SECTIONS.map((section, index) => {
                  const isActive = index === currentSection;
                  const isCompleted = completedSections.has(index);
                  // const isAccessible = index <= currentSection || isCompleted;
                  // Allow navigation to all sections

                  return (
                    <div key={section.id} className="relative">
                      {/* Connector Line */}
                      {index < SECTIONS.length - 1 && (
                        <div
                          className={`absolute left-[18px] top-10 w-0.5 h-8 transition-colors duration-200 ${
                            isCompleted ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                        />
                      )}

                      <button
                        onClick={() => setCurrentSection(index)}
                        // disabled={!isAccessible}
                        className={`
                          w-full text-left px-3 py-3 rounded-lg transition-all duration-200
                          ${isActive 
                            ? 'bg-blue-50 border-2 border-blue-600' 
                            : 'border-2 border-transparent hover:bg-gray-50'
                          }
                        `}
                      >
                        <div className="flex items-start gap-3">
                          {/* Step Indicator */}
                          <div
                            className={`
                              flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200
                              ${isCompleted
                                ? 'bg-blue-600 text-white'
                                : isActive
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-200 text-gray-600'
                              }
                            `}
                          >
                            {isCompleted ? (
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <span className="text-sm font-semibold">{index + 1}</span>
                            )}
                          </div>

                          {/* Step Content */}
                          <div className="flex-1 min-w-0 pt-1">
                            <div className="text-xs font-medium text-gray-500 mb-0.5">
                              Step {index + 1}
                            </div>
                            <div className={`text-sm font-medium ${
                              isActive ? 'text-blue-700' : 'text-gray-700'
                            }`}>
                              {section.name}
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Section Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
                <div className="flex items-center space-x-3">
                  <span className="text-4xl">{SECTIONS[currentSection].icon}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{SECTIONS[currentSection].name}</h2>
                    <p className="text-white/90 text-sm mt-1">
                      Complete this section to continue with the client evaluation process
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="px-8 py-8">
                {renderCurrentSection()}
              </div>

              {/* Navigation Footer */}
              <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 flex items-center justify-between">
                <Button
                  onClick={handlePrevious}
                  disabled={currentSection === 0}
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Previous</span>
                </Button>

                <div className="flex items-center space-x-3">
                  <Button
                    onClick={() => saveDraftMutation.mutate(formData)}
                    variant="outline"
                    disabled={isSaving}
                    className="flex items-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <span>Save Draft</span>
                  </Button>

                  {currentSection === SECTIONS.length - 1 ? (
                    <Button
                      onClick={handleSubmitForReview}
                      disabled={submitMutation.isPending}
                      className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Submit for Review</span>
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSaveAndContinue}
                      disabled={isSaving}
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                    >
                      <span>Save & Continue</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientAcceptanceForm;
