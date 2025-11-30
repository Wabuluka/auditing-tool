import React, { useState, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from '../../components/ui/use-toast';
import { clientApi } from '../../lib/api';
import type { Client } from '../../Types/client';

// Import our refactored architecture
import type { 
  ClientAcceptanceFormData,
  PrincipalShareholder,
  Director,
  KeyManagement,
  RelatedParty,
  SavedClient
} from './client-setup/ClientFormTypes';
import { 
  useClientForm, 
  useFormValidation, 
  useFormPersistence,
  useAPIIntegration
} from './client-setup/ClientFormHooks';
import {
  GeneralInformationSection,
  OwnershipSection,
  AcceptanceEvaluationSection,
  RelianceEvaluationSection,
  FirmMattersEvaluationSection,
  AdditionalContinuanceSection,
  ConclusionSection
} from './client-setup/FormSections';

const ClientSetup: React.FC = () => {
  const location = useLocation();
  
  const { formManager, getDefaultFormData } = useClientForm();
  
  // Add CSS for modal animation
  React.useEffect(() => {
    if (!document.querySelector('#modal-styles')) {
      const style = document.createElement('style');
      style.id = 'modal-styles';
      style.textContent = `
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(-10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);
  
  const {
    ownershipTypes,
    businessSectors,
    initializeAPI
  } = useAPIIntegration(formManager);

  useEffect(() => {
    initializeAPI();
  }, [initializeAPI]);

  // Load available clients for selection
  useEffect(() => {
    const loadAvailableClients = async () => {
      try {
        // Try to load from API first
        try {
          const clientsResponse = await clientApi.getClients();
          setAvailableClients(clientsResponse.results || []);
        } catch {
          console.log('API unavailable, loading from localStorage');
        }
        
        // Also load from localStorage
        try {
          const files = localStorage.getItem('client_files');
          if (files) {
            const parsedFiles = JSON.parse(files);
            setClientFilesData(Array.isArray(parsedFiles) ? parsedFiles : []);
          }
        } catch {
          setClientFilesData([]);
        }
      } catch (error) {
        console.error('Error loading clients:', error);
      }
    };

    loadAvailableClients();
  }, []);

  // Client selection state
  const [availableClients, setAvailableClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [clientFilesData, setClientFilesData] = useState<SavedClient[]>([]);

  const [formData, setFormData] = useState<ClientAcceptanceFormData>(() => {
    const initial = getDefaultFormData();
    
    if (location.state?.client || location.state?.draft) {
      return {
        ...initial,
        ...(location.state.client || {}),
        ...(location.state.draft || {})
      };
    }
    
    return initial;
  });

  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const handleFieldChange = useCallback((field: keyof ClientAcceptanceFormData, value: string | boolean | string[] | PrincipalShareholder[] | Director[] | KeyManagement[] | RelatedParty[] | File | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const [currentSection, setCurrentSection] = useState(0);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set());

  // Form validation hook (unused in current implementation)
  useFormValidation(formData, currentSection, formManager);

  const { saveFormData } = useFormPersistence(formData, currentSection, formManager);

  const previousSection = () => {
    if (currentSection > 0) {
      saveFormData();
      setCurrentSection(currentSection - 1);
    }
  };

  const saveAndContinue = async () => {
    console.log('Save and Continue clicked, current section:', currentSection);
    
    // Save the form data first
    await saveFormData();
    setLastSaved(new Date());
    
    // Continue to next section if not on the last section
    if (currentSection < 6) {
      console.log('Moving to section:', currentSection + 1);
      setCurrentSection(currentSection + 1);
    } else {
      console.log('Already on the last section');
    }
  };

  const saveDraft = async () => {
    try {
      // Validate that essential fields are filled
      if (!formData.name_of_company?.trim()) {
        alert('Please enter the company name before saving draft.');
        return;
      }

      // Save current form data as draft using the formManager's public method
      await formManager.saveDraft(formData, currentSection);
      
      console.log('Draft saved successfully');
      
      // Show success message with beautiful toast
      toast(`Draft saved successfully for "${formData.name_of_company}"! You can continue this form later from the Clients page under the client folder.`, { 
        type: 'success', 
        duration: 6000 
      });
      
    } catch (error) {
      console.error('Failed to save draft:', error);
      toast('Failed to save draft. Please try again.', { 
        type: 'error', 
        duration: 4000 
      });
    }
  };

  const handlePreview = async () => {
    await saveFormData();
    setLastSaved(new Date());
    setIsPreviewMode(true);
  };

  const saveAsWord = async () => {
    try {
      if (!formData.name_of_company?.trim()) {
        toast("Please enter company name before saving as Word document");
        return;
      }

      // Save current form data first
      await saveFormData();
      setLastSaved(new Date());

      // Create Word document content
      const docContent = generateWordDocumentContent();
      
      // Create and download the Word document
      const blob = new Blob([docContent], { 
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${formData.name_of_company}_Client_Acceptance_Form_${new Date().toISOString().split('T')[0]}.docx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast(`Word document saved successfully for ${formData.name_of_company}`);

    } catch (error) {
      console.error('Error saving Word document:', error);
      toast('Failed to save Word document. Please try again.');
    }
  };

  const generateWordDocumentContent = () => {
    // Create HTML content that can be converted to Word
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Client Acceptance Form - ${formData.name_of_company}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
        .header { text-align: center; margin-bottom: 30px; }
        .section { margin-bottom: 25px; page-break-inside: avoid; }
        .section-title { font-weight: bold; font-size: 16px; margin-bottom: 15px; color: #333; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
        .field-row { margin-bottom: 10px; }
        .field-label { font-weight: bold; color: #555; }
        .field-value { margin-left: 10px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f5f5f5; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Client Acceptance Form</h1>
        <h2>${formData.name_of_company}</h2>
        <p>Generated on: ${new Date().toLocaleDateString()}</p>
    </div>

    <div class="section">
        <div class="section-title">1. General Information</div>
        <div class="field-row"><span class="field-label">Company Name:</span><span class="field-value">${formData.name_of_company || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Legal Form:</span><span class="field-value">${formData.nature_of_ownership || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Date of Incorporation:</span><span class="field-value">${formData.date_of_incorporation || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Address:</span><span class="field-value">${formData.registered_office || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Registration Number:</span><span class="field-value">${formData.certificate_of_incorporation || 'N/A'}</span></div>
    </div>

    <div class="section">
        <div class="section-title">2. Ownership Information</div>
        <div class="field-row"><span class="field-label">Nature of Ownership:</span><span class="field-value">${formData.nature_of_ownership || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Business Sector:</span><span class="field-value">${formData.business_sector || 'N/A'}</span></div>
    </div>

    <div class="section">
        <div class="section-title">3. Acceptance Evaluation</div>
        <div class="field-row"><span class="field-label">Specialist Legal Environment:</span><span class="field-value">${formData.client_specialist_legal_environment || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Economic Downturn Operations:</span><span class="field-value">${formData.client_economic_downturn_operations || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Public Interest Entity:</span><span class="field-value">${formData.client_public_interest_entity || 'N/A'}</span></div>
    </div>

    <div class="section">
        <div class="section-title">4. Reliance Evaluation</div>
        <div class="field-row"><span class="field-label">Management Concerns:</span><span class="field-value">${formData.ownership_management_concerns_q7 || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Entity Integrity Risk:</span><span class="field-value">${formData.entity_integrity_risk_q20 || 'N/A'}</span></div>
    </div>

    <div class="section">
        <div class="section-title">5. Firm Matters Evaluation</div>
        <div class="field-row"><span class="field-label">Client 15% of Firm Income:</span><span class="field-value">${formData.client_firm_income_15_percent || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Audit Fee 10% of Firm Income:</span><span class="field-value">${formData.audit_fee_10_percent || 'N/A'}</span></div>
    </div>

    <div class="section">
        <div class="section-title">6. Additional Continuance</div>
        <div class="field-row"><span class="field-label">Independence Impairment:</span><span class="field-value">${formData.new_circumstances_impair_independence_q83 || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Management Team Changes:</span><span class="field-value">${formData.management_team_changes_last_year || 'N/A'}</span></div>
    </div>

    <div class="section">
        <div class="section-title">7. Conclusion</div>
        <div class="field-row"><span class="field-label">Conclusion:</span><span class="field-value">${formData.conclusion || 'N/A'}</span></div>
        <div class="field-row"><span class="field-label">Prepared By:</span><span class="field-value">${formData.prepared_by || 'N/A'}</span></div>
    </div>

    <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #666;">
        <p>This document was generated automatically from the Client Acceptance Form system.</p>
        <p>Document generated on ${new Date().toLocaleString()}</p>
    </div>
</body>
</html>`;
  };

  const handleSubmit = () => {
    setShowSubmitModal(true);
  };

  // Handle client selection
  const handleClientSelection = (clientId: string) => {
    setSelectedClientId(clientId);
    
    if (!clientId) return;

    // Find client data from API clients
    const apiClient = availableClients.find(c => c.id?.toString() === clientId);
    if (apiClient) {
      setFormData(prev => ({
        ...prev,
        name_of_company: apiClient.client_name || apiClient.name || '',
        business_sector: apiClient.business_sector || '',
        date_of_incorporation: apiClient.date_of_incorporation || '',
        registered_office: apiClient.address || '',
        primary_activity: apiClient.line_of_service || '',
        nature_of_ownership: apiClient.entity_type || '',
      }));
      toast(`Client information loaded for ${apiClient.client_name || apiClient.name}`);
      return;
    }

    // Find client data from localStorage files
    const fileClient = clientFilesData.find(f => f.name_of_company === clientId);
    if (fileClient) {
      setFormData(prev => ({
        ...prev,
        name_of_company: fileClient.name_of_company || '',
        business_sector: fileClient.business_sector || '',
        date_of_incorporation: fileClient.date_of_incorporation || '',
        registered_office: fileClient.registered_office || '',
        location_of_principal_office: fileClient.location_of_principal_office || '',
        nature_of_ownership: fileClient.nature_of_ownership || '',
        nature_of_ownership_other: fileClient.nature_of_ownership_other || '',
        primary_activity: fileClient.primary_activity || '',
        secondary_activity: fileClient.secondary_activity || '',
        key_products_services: fileClient.key_products_services || '',
        position_in_industry: fileClient.position_in_industry || '',
        major_competitors_details: fileClient.major_competitors_details || '',
        company_secretaries: fileClient.company_secretaries || '',
        accounting_period: fileClient.accounting_period || '',
      }));
      toast(`Client information loaded for ${fileClient.name_of_company}`);
    }
  };

  const handleSubmitTo = async (role: 'reviewer' | 'engagement-partner') => {
    try {
      // Save the completed form to client files and submit for review
      await formManager.submitCompleteForm(formData, currentSection);
      setLastSaved(new Date());
      
      const roleTitle = role === 'reviewer' ? 'Reviewer' : 'Engagement Partner';
      
      // Show success toast notification
      toast(`Form successfully saved to client folder and submitted to ${roleTitle} for review!`, {
        type: 'success',
        duration: 5000
      });
      
      setShowSubmitModal(false);
      
      // Stay on the same page - do not redirect or navigate away
      // The form remains accessible for further edits or reference
      
    } catch (error) {
      console.error('Form submission failed:', error);
      toast('Failed to submit form. Please try again.', {
        type: 'error',
        duration: 4000
      });
      setShowSubmitModal(false);
    }
  };



  const sections = [
    { id: 0, name: 'General Information', shortName: 'General\nInformation' },
    { id: 1, name: 'Ownership', shortName: 'Ownership' },
    { id: 2, name: 'Client Matters Evaluation', shortName: 'Client Matters\nEvaluation' },
    { id: 3, name: 'Reliance Evaluation', shortName: 'Reliance\nEvaluation' },
    { id: 4, name: 'Firm Matters Evaluation', shortName: 'Firm Matters\nEvaluation' },
    { id: 5, name: 'Additional Continuance', shortName: 'Additional\nContinuance' },
    { id: 6, name: 'Conclusion & Signature', shortName: 'Conclusion &\nSignature' }
  ];

  const renderCurrentSection = () => {
    console.log('Rendering section:', currentSection);
    const sectionProps = {
      formData,
      onFieldChange: handleFieldChange,
      ownershipTypes,
      businessSectors
    };

    console.log('Section props:', { 
      hasFormData: !!formData, 
      hasOnFieldChange: !!handleFieldChange,
      ownershipTypesCount: ownershipTypes?.length,
      businessSectorsCount: businessSectors?.length
    });

    try {
      switch (currentSection) {
        case 0: 
          console.log('Rendering GeneralInformationSection');
          return <GeneralInformationSection {...sectionProps} />;
        case 1: 
          console.log('Rendering OwnershipSection');
          return <OwnershipSection {...sectionProps} />;
        case 2: 
          console.log('Rendering AcceptanceEvaluationSection');
          return <AcceptanceEvaluationSection {...sectionProps} />;
        case 3: 
          console.log('Rendering RelianceEvaluationSection');
          return <RelianceEvaluationSection {...sectionProps} />;
        case 4: 
          console.log('Rendering FirmMattersEvaluationSection');
          return <FirmMattersEvaluationSection {...sectionProps} />;
        case 5: 
          console.log('Rendering AdditionalContinuanceSection');
          return <AdditionalContinuanceSection {...sectionProps} />;
        case 6: 
          console.log('Rendering ConclusionSection');
          return <ConclusionSection {...sectionProps} />;
        default: 
          console.log('Rendering default GeneralInformationSection');
          return <GeneralInformationSection {...sectionProps} />;
      }
    } catch (error) {
      console.error('Error rendering section:', currentSection, error);
      return (
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
          <h3 className="text-red-800 font-medium mb-2">Section Error</h3>
          <p className="text-red-600">There was an error loading this section. Please check the console for details.</p>
          <p className="text-sm text-red-500 mt-2">Section: {currentSection}</p>
        </div>
      );
    }
  };

  const toggleSection = (idx: number) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(idx)) {
      newExpanded.delete(idx);
    } else {
      newExpanded.add(idx);
    }
    setExpandedSections(newExpanded);
  };

  const renderSectionSummary = (sectionIdx: number) => {
    const getFieldValue = (field: keyof ClientAcceptanceFormData) => {
      const value = formData[field];
      if (value === null || value === undefined || value === '') return 'Not answered';
      if (typeof value === 'boolean') return value ? 'Yes' : 'No';
      return String(value);
    };

    switch (sectionIdx) {
      case 0: // General Information
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div><span className="font-medium">Company Name:</span> {getFieldValue('name_of_company')}</div>
              <div><span className="font-medium">Primary Activity:</span> {getFieldValue('primary_activity')}</div>
              <div><span className="font-medium">Accounting Period:</span> {getFieldValue('accounting_period')}</div>
              <div><span className="font-medium">Date of Incorporation:</span> {getFieldValue('date_of_incorporation')}</div>
            </div>
          </div>
        );
      case 1: // Ownership
        return (
          <div className="space-y-3">
            <div><span className="font-medium">Nature of Ownership:</span> {getFieldValue('nature_of_ownership')}</div>
            <div><span className="font-medium">Business Sector:</span> {getFieldValue('business_sector')}</div>
          </div>
        );
      case 2: // Acceptance Evaluation
        return (
          <div className="space-y-2">
            <div><span className="font-medium">Specialist Legal Environment:</span> {getFieldValue('client_specialist_legal_environment')}</div>
            <div><span className="font-medium">Economic Downturn Operations:</span> {getFieldValue('client_economic_downturn_operations')}</div>
            <div><span className="font-medium">Public Interest Entity:</span> {getFieldValue('client_public_interest_entity')}</div>
          </div>
        );
      case 3: // Reliance Evaluation
        return (
          <div className="space-y-2">
            <div><span className="font-medium">Management Concerns:</span> {getFieldValue('ownership_management_concerns_q7')}</div>
            <div><span className="font-medium">Entity Integrity Risk:</span> {getFieldValue('entity_integrity_risk_q20')}</div>
          </div>
        );
      case 4: // Firm Matters Evaluation
        return (
          <div className="space-y-2">
            <div><span className="font-medium">Q47. Client 15% of Firm Income:</span> {getFieldValue('client_firm_income_15_percent')}</div>
            <div><span className="font-medium">Q48. Audit Fee 10% of Firm Income:</span> {getFieldValue('audit_fee_10_percent')}</div>
          </div>
        );
      case 5: // Additional Continuance
        return (
          <div className="space-y-2">
            <div><span className="font-medium">Independence Impairment:</span> {getFieldValue('new_circumstances_impair_independence_q83')}</div>
            <div><span className="font-medium">Management Team Changes:</span> {getFieldValue('management_team_changes_last_year')}</div>
          </div>
        );
      case 6: // Conclusion
        return (
          <div className="space-y-2">
            <div><span className="font-medium">Conclusion:</span> {getFieldValue('conclusion')}</div>
            <div><span className="font-medium">Prepared By:</span> {getFieldValue('prepared_by')}</div>
          </div>
        );
      default:
        return <div>No data available</div>;
    }
  };

  const renderPreview = () => {
    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Form Preview</h2>
            <button
              onClick={() => setIsPreviewMode(false)}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Back to Edit
            </button>
          </div>
          
          {sections.map((section, idx) => (
            <div key={section.id} className="border border-gray-200 rounded-lg mb-4">
              <div 
                className="bg-gray-50 p-4 cursor-pointer hover:bg-gray-100 transition-colors flex items-center justify-between"
                onClick={() => toggleSection(idx)}
              >
                <div className="flex items-center">
                  <h3 className="font-semibold text-gray-900">{section.name}</h3>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPreviewMode(false);
                    setCurrentSection(idx);
                  }}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
              </div>
              
              {expandedSections.has(idx) && (
                <div className="p-4 bg-gray-50 border-t">
                  {renderSectionSummary(idx)}
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Submit Button */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ready to Submit?</h3>
            <p className="text-gray-600 mb-6">Once submitted, this form will be sent for review and approval.</p>
            <button
              onClick={handleSubmit}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Submit Form
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (isPreviewMode) {
    return (
      <div className="min-h-screen bg-blue-50">
        <div className="p-6">
          <h1 className="text-3xl font-bold text-blue-600">Client Acceptance and Engagement Continuance Form</h1>
          <p className="text-gray-600 mt-2">
            Complete this form to assess client acceptance and engagement continuance.
          </p>
          
          {/* Save Status Bar */}
          <div className="flex items-center gap-2 mt-4 pt-4">
            {lastSaved && (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">
                  Saved at {lastSaved.toLocaleTimeString()}
                </span>
              </>
            )}
          </div>
        </div>
        
        <div className="p-6">
          {renderPreview()}
        </div>
        
        {/* Submit Modal - Overlay on current page */}
        {showSubmitModal && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999] backdrop-blur-sm"
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowSubmitModal(false);
              }
            }}
          >
            <div 
              className="bg-white p-8 rounded-xl shadow-2xl max-w-lg w-full mx-4 transform transition-all duration-300 scale-100"
              style={{ 
                animation: 'modalSlideIn 0.3s ease-out',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-center mb-6">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                  <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Submit Form</h3>
                <p className="text-gray-600">Choose who should review this form:</p>
              </div>
              
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSubmitTo('reviewer');
                  }}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-left"
                >
                  <div className="font-medium">Submit to Reviewer</div>
                  <div className="text-sm text-blue-100">Send for initial review and feedback</div>
                </button>
                
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSubmitTo('engagement-partner');
                  }}
                  className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-left"
                >
                  <div className="font-medium">Submit to Engagement Partner</div>
                  <div className="text-sm text-green-100">Send for final approval</div>
                </button>
              </div>
              
              <div className="flex justify-center mt-8">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowSubmitModal(false);
                  }}
                  className="px-6 py-2 text-gray-500 hover:text-gray-700 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Header */}
      <div className="p-6">
        <h1 className="text-3xl font-bold text-blue-600">Client Acceptance and Engagement Continuance Form</h1>
        <p className="text-gray-600 mt-2">
          Complete this form to assess client acceptance and engagement continuance.
        </p>
        



      </div>

      {/* Progress Stepper */}
      <div className="py-8">
        <div className="p-6">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
            {sections.map((section, idx) => (
              <React.Fragment key={section.id}>
                <div 
                  className="flex flex-col items-center cursor-pointer min-w-[100px] group hover:scale-105 transition-all duration-200"
                  onClick={() => {
                    console.log('Section clicked:', idx, 'Current section:', currentSection);
                    console.log('Navigating to section:', idx);
                    setCurrentSection(idx);
                  }}
                  title={`Click to go to ${section.name}`}
                >
                  <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-200 group-hover:shadow-md ${
                    idx === currentSection 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg group-hover:bg-blue-700' 
                      : idx < currentSection
                      ? 'bg-white border-blue-600 text-blue-600 group-hover:border-blue-700 group-hover:bg-blue-50'
                      : 'bg-white border-blue-500 text-blue-500 group-hover:border-blue-600'
                  }`}>
                    {idx < currentSection ? (
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    ) : (
                      <div className={`w-3 h-3 rounded-full ${
                        idx === currentSection ? 'bg-white' : 'bg-blue-500'
                      }`}></div>
                    )}
                  </div>
                  <p className={`text-xs font-medium mt-3 text-center whitespace-pre-line leading-tight transition-colors duration-200 ${
                    idx === currentSection 
                      ? 'text-blue-600 group-hover:text-blue-700' 
                      : idx < currentSection 
                      ? 'text-gray-700 group-hover:text-blue-600' 
                      : 'text-blue-500 group-hover:text-blue-600'
                  }`}>
                    {section.shortName}
                  </p>
                </div>
                {idx < sections.length - 1 && (
                  <div className="flex-1 mx-3 mb-8">
                    <div className={`h-0.5 ${idx < currentSection ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                  </div>
                )}
              </React.Fragment>
            ))}
            </div>
          </div>
        </div>
      </div>

      {/* Save Status Bar */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2">
          {lastSaved && (
            <>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Saved at {lastSaved.toLocaleTimeString()}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="p-6">
        {/* Client Selection */}
        <div className="bg-white p-4 rounded-lg mb-6 shadow-sm border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Existing Client (Optional)
          </label>
          <div className="flex items-center gap-3">
            <select
              value={selectedClientId}
              onChange={(e) => handleClientSelection(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Create new client or select existing...</option>
              
              {/* API Clients */}
              {availableClients.length > 0 && (
                <optgroup label="Existing Clients">
                  {availableClients.map(client => (
                    <option key={client.id} value={client.id?.toString()}>
                      {client.client_name || client.name} - {client.business_sector || 'No sector'}
                    </option>
                  ))}
                </optgroup>
              )}
              
              {/* localStorage Clients */}
              {clientFilesData.length > 0 && (
                <optgroup label="Saved Client Profiles">
                  {clientFilesData.map((file, index) => (
                    <option key={`file-${index}`} value={file.name_of_company}>
                      {file.name_of_company} - {file.business_sector || 'No sector'}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            
            {selectedClientId && (
              <button
                onClick={() => handleClientSelection('')}
                className="px-3 py-2 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                title="Clear selection"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            {renderCurrentSection()}
          </div>
          
          <div className="border-t bg-gray-50 px-6 py-4 rounded-b-lg">
            <div className="flex items-center justify-between">
              <button
                onClick={previousSection}
                disabled={currentSection === 0}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                 Previous
              </button>
              
              <div className="flex gap-3">
                {currentSection === 0 && (
                  <button
                    onClick={saveDraft}
                    disabled={!formData.name_of_company?.trim()}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    title="Save your progress as draft to continue later"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    Save Draft
                  </button>
                )}
                
                {currentSection === 6 ? (
                  <div className="flex gap-3">
                    <button
                      onClick={saveAsWord}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                      title="Save form as Word document to client folders"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Save as Word
                    </button>
                    <button
                      onClick={handlePreview}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Preview
                    </button>
                    <button
                      onClick={() => {
                        // Dynamically import the PDF utility to avoid circular deps
                        import('../../utils/generateClientProfilePDF').then(({ generateClientProfilePDF }) => {
                          generateClientProfilePDF(formData);
                        });
                      }}
                      className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
                      title="Save form as PDF to client folders"
                    >
                      Save as PDF
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={saveAndContinue}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Save & Continue 
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientSetup;
