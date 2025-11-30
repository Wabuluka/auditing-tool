import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Plus, Trash2 } from 'lucide-react';
import VisualScrollStepper from './Planningphasesstepper';

// Types
interface Procedure {
  id: string;
  description: string;
  considerationGuidance?: string;
  consideration: string;
  response: string;
  identifiedRisk: string;
  isControlAdequate: string;
}

interface InternalControlComponent {
  id: string;
  name: string;
  objective?: string;
  detailedDescription?: string;
  smallerEntityGuidance?: string;
  procedures: Procedure[];
}

interface FormData {
  selectedComponent: string;
  procedures: Procedure[];
  otherComponentName: string;

  // Key Concerns - Significant use of IT
  significantUseOfIT: 'YES' | 'NO' | 'NA' | '';
  significantUseOfITWipRef: string;
  significantUseOfITComments: string;

  // B. Non-complex IT system
  nonComplexIT1: 'YES' | 'NO' | 'NA' | '';
  nonComplexIT2: 'YES' | 'NO' | 'NA' | '';
  nonComplexIT3: 'YES' | 'NO' | 'NA' | '';

  // C. Complex IT environment
  complexIT1: 'YES' | 'NO' | 'NA' | '';
  complexIT2: 'YES' | 'NO' | 'NA' | '';
  complexIT3: 'YES' | 'NO' | 'NA' | '';

  // D. High risk IS environment
  highRiskIT1: 'YES' | 'NO' | 'NA' | '';
  highRiskIT2: 'YES' | 'NO' | 'NA' | '';
  highRiskIT3: 'YES' | 'NO' | 'NA' | '';

  // E. Assessing Cyber Security Risk
  cyberSecurity1: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity2: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity3: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity4: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity5: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity6: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity7: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity8: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity9: 'YES' | 'NO' | 'NA' | '';
  cyberSecurity10: 'YES' | 'NO' | 'NA' | '';

  // F. IT Governance Audit
  itGovernance1: 'YES' | 'NO' | 'NA' | '';
  itGovernance2: 'YES' | 'NO' | 'NA' | '';
  itGovernance3: 'YES' | 'NO' | 'NA' | '';
  itGovernance4: 'YES' | 'NO' | 'NA' | '';
  itGovernance5: 'YES' | 'NO' | 'NA' | '';
  itGovernance6: 'YES' | 'NO' | 'NA' | '';
  itGovernance7: 'YES' | 'NO' | 'NA' | '';

  // Conclusion
  conclusion: string;
  auditorAssessment: 'HIGH' | 'MEDIUM' | 'LOW' | '';
}

// Internal Control Components Data - Based on Template Self-Populate Sections
const INTERNAL_CONTROL_COMPONENTS: InternalControlComponent[] = [
  {
    id: 'control-environment',
    name: 'Control Environment',
    objective: 'Objective is to understand the control environment of the entity and identify any material weakness that would lead to a material misstatement of the financial statements (Refer to ISA 315- Para. 14; A69-70 for Specific Guidelines)',
    procedures: [
      {
        id: 'ce-1',
        description: 'Participation by those charged with governance',
        considerationGuidance: 'Understanding the set of controls, processes and structures that address: The independence of, and oversight over the entity\'s system of internal control by, those charged with governance',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ce-2',
        description: 'Communication and enforcement of integrity and ethical values',
        considerationGuidance: 'Understanding the set of controls, processes and structures that address: Management\'s culture and commitment to integrity & ethical values',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ce-3',
        description: 'Commitment to Competence',
        considerationGuidance: 'Understanding the set of controls, processes and structures that address: How the entity attracts, develops, and retains competent individuals',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ce-4',
        description: 'Management\'s philosophy and operating style',
        considerationGuidance: 'Evaluating whether: Management, and those charged with governance, have created & maintained a culture of honesty & ethical behavior',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ce-5',
        description: 'Organisational structure',
        considerationGuidance: 'Understanding the set of controls, processes and structures that address: The entity\'s assignment of authority and responsibility',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ce-6',
        description: 'Assignment of authority and responsibility',
        considerationGuidance: 'Understanding the set of controls, processes and structures that address: How the entity holds individuals accountable for their responsibilities in the pursuit of the objectives of the system of internal control',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ce-7',
        description: 'Human resource policies and practices',
        considerationGuidance: 'Evaluating whether: The control environment provides an appropriate foundation for the other components of the entity\'s system of internal control, and control deficiencies identified do not undermine the other components',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      }
    ]
  },
  {
    id: 'risk-assessment',
    name: 'The Entity\'s Risk Assessment Process',
    objective: 'Objective: To obtain and understand the entity\'s risk assessment process to assist in identifying risks of material misstatement (Refer to ISA 315- Para. 22)',
    procedures: [
      {
        id: 'ra-1',
        description: 'Identifying business risks relevant to financial reporting objectives',
        considerationGuidance: 'Understanding the entity\'s process for: Identifying business risks relevant to financial reporting objectives',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ra-2',
        description: 'Assessing the significance of those risks',
        considerationGuidance: 'Understanding the entity\'s process for: Assessing the significance of those risks, including the likelihood of their occurrence',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ra-3',
        description: 'Addressing those risks',
        considerationGuidance: 'Understanding the entity\'s process for: Addressing those risks',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ra-4',
        description: 'Evaluating the risk assessment process',
        considerationGuidance: 'Evaluating whether the entity\'s risk assessment process is appropriate to the entity\'s circumstances considering the nature & complexity of the entity',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      }
    ]
  },
  {
    id: 'monitoring-system',
    name: 'The Entity\'s Process to Monitor the System of Internal Control',
    objective: 'Objective: To obtain an understanding of the entity\'s process for monitoring the system of internal control relevant to the preparation of the financial statements, through performing risk assessment procedures (Refer to ISA 315- Para. 24 (A114 - A115))',
    procedures: [
      {
        id: 'ms-1',
        description: 'Understanding those aspects of the entity\'s process that address: Ongoing and separate evaluations & internal audit function',
        considerationGuidance: '(a) Understanding those aspects of the entity\'s process that address:\n• Ongoing and separate evaluations for monitoring the effectiveness of controls, & the identification and remediation of control deficiencies identified; and\n• The entity\'s internal audit function, if any, including its nature, responsibilities and activities',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ms-2',
        description: 'Understanding the sources of information and its reliability',
        considerationGuidance: '(b) Understanding the sources of the information used in the entity\'s process to monitor the system of internal control, and its reliability',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      }
    ]
  },
  {
    id: 'information-communication',
    name: 'The Information System and Communication',
    objective: 'Objective: To obtain an understanding of the entity\'s information system and communication relevant to the preparation of the financial statements, through performing risk assessment procedures (Refer to ISA 315- Para. 25 (A131))',
    procedures: [
      {
        id: 'ic-1',
        description: 'Understanding the entity\'s information processing activities',
        considerationGuidance: '(a) Understanding the entity\'s information processing activities, including its data and information, the resources to be used in such activities and the policies that define, for significant classes of transactions, account balances and disclosures:\n• How information flows through the entity\'s information system, including how: Transactions are initiated, and information on them is recorded, processed, corrected as necessary, incorporated in the general ledger and reported in the financial statements; AND Information about events and conditions, other than transactions, is captured, processed and disclosed in the financial statements;\n• The accounting records, specific accounts in the financial statements\n• The financial reporting process used to prepare the entity\'s financial statements, including disclosures; and\n• The entity\'s resources, including the IT environment, relevant to the above',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ic-2',
        description: 'Understanding how the entity communicates significant matters',
        considerationGuidance: '(b) Understanding how the entity communicates significant matters that support the preparation of the financial statements among parties',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ic-3',
        description: 'Evaluating whether the information system appropriately supports financial statements',
        considerationGuidance: '(c) Evaluating whether the entity\'s information system and communication appropriately support the preparation of the entity\'s financial statements',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      }
    ]
  },
  {
    id: 'control-activities',
    name: 'Control Activities',
    objective: 'Objective: To obtain an understanding of the control activities component, through performing risk assessment procedures (Refer to ISA 315- Para. 26 (A147 - 157))',
    smallerEntityGuidance: 'Smaller entities may use less structured means and simpler processes and procedures to achieve their objectives. Smaller entities often have fewer employees which may limit the extent to which segregation of duties is practicable. However, in a small owner-managed entity the owner manager may be able to exercise more effective oversight than in a larger entity. This oversight may compensate for the generally more limited opportunities for segregation of duties. On the other hand, the owner manager may be more able to override controls because the system of internal control is less structured. This should be considered when identifying the risks of material misstatement due to fraud.',
    procedures: [
      {
        id: 'ca-1',
        description: 'Identifying controls that address risks of material misstatement',
        considerationGuidance: '(a) Identifying controls that address risks of material misstatement at the assertion level in the control activities component',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ca-2',
        description: 'Identifying IT applications subject to risks from IT use',
        considerationGuidance: '(b) Based on controls identified in (a), identifying the IT applications and the other aspects of the entity\'s IT environment that are subject to risks arising from the use of IT',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ca-3',
        description: 'Identifying related risks from IT use and general IT controls',
        considerationGuidance: '(c) For such IT applications and other aspects of the IT environment identified in (b), identifying: the related risks arising from the use of IT; and the entity\'s general IT controls that address such risks',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      },
      {
        id: 'ca-4',
        description: 'Evaluating control design effectiveness and determining implementation',
        considerationGuidance: '(d) Evaluate whether the control is designed effectively to address the risk of material misstatement at the assertion level, or effectively designed to support the operation of other controls; and determining whether the control has been implemented by performing procedures in addition to inquiry of the entity\'s personnel',
        consideration: '',
        response: '',
        identifiedRisk: '',
        isControlAdequate: ''
      }
    ]
  }
];

const InternalControlForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>(() => {
    // Load saved data from localStorage on initial mount
    const savedData = localStorage.getItem('internalControlFormData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        console.log('✅ Loaded saved form data from localStorage:', parsedData);
        return parsedData;
      } catch (error) {
        console.error('❌ Error loading saved form data:', error);
      }
    }
    
    console.log('ℹ️ No saved data found, starting with empty form');
    
    // Default initial state
    return {
      selectedComponent: '',
      procedures: [],
      otherComponentName: '',

      // Key Concerns - Significant use of IT
    significantUseOfIT: '',
    significantUseOfITWipRef: '',
    significantUseOfITComments: '',

    // B. Non-complex IT system
    nonComplexIT1: '',
    nonComplexIT2: '',
    nonComplexIT3: '',

    // C. Complex IT environment
    complexIT1: '',
    complexIT2: '',
    complexIT3: '',

    // D. High risk IS environment
    highRiskIT1: '',
    highRiskIT2: '',
    highRiskIT3: '',

    // E. Assessing Cyber Security Risk
    cyberSecurity1: '',
    cyberSecurity2: '',
    cyberSecurity3: '',
    cyberSecurity4: '',
    cyberSecurity5: '',
    cyberSecurity6: '',
    cyberSecurity7: '',
    cyberSecurity8: '',
    cyberSecurity9: '',
    cyberSecurity10: '',

    // F. IT Governance Audit
    itGovernance1: '',
    itGovernance2: '',
    itGovernance3: '',
    itGovernance4: '',
    itGovernance5: '',
    itGovernance6: '',
    itGovernance7: '',

    // Conclusion
    conclusion: '',
    auditorAssessment: '',
    };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [autoSaveStatus, setAutoSaveStatus] = useState<'saving' | 'saved' | ''>('');
  const isInitialMountRef = useRef(true);

  // Check if we loaded data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('internalControlFormData');
    if (savedData && formData.procedures.length > 0) {
      console.log('🔄 Detected saved data with procedures, skipping component auto-load');
    }
  }, []);

  // Check if we loaded data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('internalControlFormData');
    if (savedData && formData.procedures.length > 0) {
      console.log('🔄 Detected saved data with procedures, skipping component auto-load');
    }
  }, []);

  // Track the previous component value to detect actual changes
  const prevComponentRef = useRef<string>('');

  useEffect(() => {
    // Skip on initial mount
    if (prevComponentRef.current === '' && formData.selectedComponent !== '') {
      // This is the first time a component is set (could be from loaded data)
      // Check if we have procedures already (meaning data was loaded)
      if (formData.procedures.length > 0) {
        console.log('📥 Using loaded procedures, not overwriting');
        prevComponentRef.current = formData.selectedComponent;
        return;
      }
    }

    // Only update procedures if the component actually changed
    if (prevComponentRef.current !== formData.selectedComponent) {
      prevComponentRef.current = formData.selectedComponent;

      if (formData.selectedComponent && formData.selectedComponent !== 'other') {
        const component = INTERNAL_CONTROL_COMPONENTS.find(
          c => c.id === formData.selectedComponent
        );
        if (component) {
          console.log('🔄 Component changed to:', formData.selectedComponent, '- Loading default procedures');
          setFormData(prev => ({
            ...prev,
            procedures: JSON.parse(JSON.stringify(component.procedures))
          }));
        }
      } else if (formData.selectedComponent === 'other') {
        console.log('🔄 Component changed to "other" - Clearing procedures');
        setFormData(prev => ({
          ...prev,
          procedures: []
        }));
      }
    }
  }, [formData.selectedComponent]);

  // Auto-save functionality - Save form data to localStorage whenever it changes
  useEffect(() => {
    // Skip auto-save on initial mount (when data is just loaded)
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }

    setAutoSaveStatus('saving');
    
    const saveTimeout = setTimeout(() => {
      try {
        localStorage.setItem('internalControlFormData', JSON.stringify(formData));
        setAutoSaveStatus('saved');
        console.log('💾 Form data auto-saved at', new Date().toLocaleTimeString());
        
        // Hide the "saved" indicator after 2 seconds
        setTimeout(() => setAutoSaveStatus(''), 2000);
      } catch (error) {
        console.error('❌ Error auto-saving form data:', error);
        setAutoSaveStatus('');
      }
    }, 1000); // Debounce by 1 second

    return () => clearTimeout(saveTimeout);
  }, [formData]);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'selectedComponent':
        return value === '' ? 'Please select a component' : '';
      case 'otherComponentName':
        return formData.selectedComponent === 'other' && value.trim() === ''
          ? 'Component name is required'
          : '';
      default:
        return '';
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof FormData] as string);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleProcedureChange = (
    index: number,
    field: keyof Procedure,
    value: string
  ) => {
    const updatedProcedures = [...formData.procedures];
    updatedProcedures[index] = {
      ...updatedProcedures[index],
      [field]: value
    };
    setFormData(prev => ({ ...prev, procedures: updatedProcedures }));
  };

  const addCustomProcedure = () => {
    const newProcedure: Procedure = {
      id: `custom-${Date.now()}`,
      description: '',
      considerationGuidance: '',
      consideration: '',
      response: '',
      identifiedRisk: '',
      isControlAdequate: ''
    };
    setFormData(prev => ({
      ...prev,
      procedures: [...prev.procedures, newProcedure]
    }));
  };

  const removeProcedure = (index: number) => {
    const updatedProcedures = formData.procedures.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, procedures: updatedProcedures }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    newErrors.selectedComponent = validateField('selectedComponent', formData.selectedComponent);

    if (formData.selectedComponent === 'other') {
      newErrors.otherComponentName = validateField('otherComponentName', formData.otherComponentName);
    }

    formData.procedures.forEach((proc, index) => {
      if (!proc.description.trim()) {
        newErrors[`proc-desc-${index}`] = 'Procedure description is required';
      }
    });

    setErrors(newErrors);
    setTouched({
      selectedComponent: true,
      otherComponentName: true
    });

    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        // Save final data to localStorage
        localStorage.setItem('internalControlFormData', JSON.stringify(formData));
        
        // TODO: In the future, send data to API endpoint here
        // await fetch('/api/internal-control', {
        //   method: 'POST',
        //   body: JSON.stringify(formData),
        // });
        
        console.log('✅ Form saved successfully and redirecting to risk assessment');
        console.log('📊 Saved data:', formData);
        
        // Redirect to risk assessment page
        navigate('/admin/audit-planning/risk-assessment');
      } catch (error) {
        console.error('❌ Error saving form data:', error);
        alert('Error saving form data. Please try again.');
      }
    } else {
      alert('Please fix all validation errors before saving.');
    }
  };

  const handleCancel = () => {
    if (window.confirm("Are you sure you want to cancel? Any unsaved changes will be lost.")) {
      navigate(-1);
    }
  };


  return (
    <div className="min-h-screen bg-white">
      <VisualScrollStepper/>
      <div className="bg-white">
        <div className="px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">
                Understanding the Entity's Internal Control
              </h1>
              <p className="text-slate-600 mt-2 text-sm">
                ISA 315 Paragraph 14-24, A69-A104 and Appendix 1
              </p>
            </div>
            {/* Auto-save indicator */}
            {autoSaveStatus === 'saving' && (
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Saving...</span>
              </div>
            )}
            {autoSaveStatus === 'saved' && (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Auto-saved</span>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">

          <div className="mb-8 p-4 bg-white border-l-4 border-gray-300 rounded-r-lg">
            <p className="text-gray-700 leading-relaxed">
              <strong>Objectives:</strong> To obtain an entity's internal controls environment and risk assessment process to assist in identifying any material weakness that would lead to misstatement of financial statements
              (Refer for detailed guidance ISA 315 Paragraph 14-24, A69-A104 and Appendix 1)
            </p>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Internal Control Component <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.selectedComponent}
              onChange={(e) => handleChange('selectedComponent', e.target.value)}
              onBlur={() => handleBlur('selectedComponent')}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                errors.selectedComponent && touched.selectedComponent
                  ? 'border-red-500 bg-red-50'
                  : 'border-slate-300'
              }`}
            >
              <option value="">-- Select Component --</option>
              {INTERNAL_CONTROL_COMPONENTS.map((component) => (
                <option key={component.id} value={component.id}>
                  {component.name}
                </option>
              ))}
              <option value="other">Others; Specify</option>
            </select>
            {errors.selectedComponent && touched.selectedComponent && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.selectedComponent}
              </p>
            )}
          </div>

          {/* Component-specific objective and detailed description */}
          {formData.selectedComponent && formData.selectedComponent !== 'other' && (
            <div className="mb-6">
              <div className="mb-4 p-4 bg-white border-l-4 border-blue-400 rounded-r-lg">
                <p className="text-gray-700 leading-relaxed">
                  {INTERNAL_CONTROL_COMPONENTS.find(c => c.id === formData.selectedComponent)?.objective}
                </p>
              </div>
              {INTERNAL_CONTROL_COMPONENTS.find(c => c.id === formData.selectedComponent)?.detailedDescription && (
                <div className="mb-4 p-4 bg-white border-l-4 border-gray-300 rounded-r-lg">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {INTERNAL_CONTROL_COMPONENTS.find(c => c.id === formData.selectedComponent)?.detailedDescription}
                  </p>
                </div>
              )}
              {/* Smaller Entity Guidance - Only for Control Activities */}
              {INTERNAL_CONTROL_COMPONENTS.find(c => c.id === formData.selectedComponent)?.smallerEntityGuidance && (
                <div className="mb-4 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
                  <h4 className="text-sm font-semibold text-blue-900 mb-2">
                    Smaller entity guidance:
                  </h4>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    {INTERNAL_CONTROL_COMPONENTS.find(c => c.id === formData.selectedComponent)?.smallerEntityGuidance}
                  </p>
                </div>
              )}
            </div>
          )}

          {formData.selectedComponent === 'other' && (
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Specify Component Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.otherComponentName}
                onChange={(e) => handleChange('otherComponentName', e.target.value)}
                onBlur={() => handleBlur('otherComponentName')}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                  errors.otherComponentName && touched.otherComponentName
                    ? 'border-red-500 bg-red-50'
                    : 'border-slate-300'
                }`}
                placeholder="Enter component name"
              />
              {errors.otherComponentName && touched.otherComponentName && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.otherComponentName}
                </p>
              )}
            </div>
          )}

          {/* Procedures Section */}
          {formData.selectedComponent && formData.procedures.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">
                  Procedures
                </h2>
                {formData.selectedComponent === 'other' && (
                  <button
                    type="button"
                    onClick={addCustomProcedure}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Procedure
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {formData.procedures.map((procedure, index) => (
                  <div
                    key={procedure.id}
                    className="p-6 border border-slate-200 rounded-lg bg-slate-50"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-slate-800 mb-1">
                          {index + 1}. {procedure.description || `Procedure ${index + 1}`}
                        </h3>
                      </div>
                      {formData.selectedComponent === 'other' && (
                        <button
                          type="button"
                          onClick={() => removeProcedure(index)}
                          className="text-red-600 hover:text-red-700 transition-colors ml-4 flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Consideration
                        </label>
                        <textarea
                          value={procedure.consideration}
                          onChange={(e) =>
                            handleProcedureChange(index, 'consideration', e.target.value)
                          }
                          rows={3}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                          placeholder={procedure.considerationGuidance || "Enter what was considered during this procedure"}
                        />
                      </div>

                      {formData.selectedComponent === 'other' && (
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Procedure Description <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            value={procedure.description}
                            onChange={(e) =>
                              handleProcedureChange(index, 'description', e.target.value)
                            }
                            rows={3}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                            placeholder="Enter procedure description"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Responses / Observation
                        </label>
                        <textarea
                          value={procedure.response}
                          onChange={(e) =>
                            handleProcedureChange(index, 'response', e.target.value)
                          }
                          rows={3}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                          placeholder="Enter response or observation"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Identified Risk
                        </label>
                        <textarea
                          value={procedure.identifiedRisk}
                          onChange={(e) =>
                            handleProcedureChange(index, 'identifiedRisk', e.target.value)
                          }
                          rows={3}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                          placeholder="Describe identified risks"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Are Control/Procedures Mitigating the Risk Adequate
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name={`control-adequate-${index}`}
                              value="yes"
                              checked={procedure.isControlAdequate === 'yes'}
                              onChange={(e) =>
                                handleProcedureChange(
                                  index,
                                  'isControlAdequate',
                                  e.target.value
                                )
                              }
                              className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700">Yes</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name={`control-adequate-${index}`}
                              value="no"
                              checked={procedure.isControlAdequate === 'no'}
                              onChange={(e) =>
                                handleProcedureChange(
                                  index,
                                  'isControlAdequate',
                                  e.target.value
                                )
                              }
                              className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700">No</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Concerns Section - Only visible when Information System and Communication is selected */}
          {formData.selectedComponent === 'information-communication' && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-slate-800 mb-6">Key Concerns</h2>

              {/* A. Significant use of IT */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-700 mb-4">A. Significant use of IT</h3>
                <p className="text-sm text-slate-600 mb-4">
                  If the answer to the following question is negative, there is no need to evaluate entity's IT controls.
                </p>

                <div className="space-y-4">
                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity use IT systems and any application programme for any of its processes?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="significantUseOfIT"
                          value="YES"
                          checked={formData.significantUseOfIT === 'YES'}
                          onChange={(e) => handleChange('significantUseOfIT', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="significantUseOfIT"
                          value="NO"
                          checked={formData.significantUseOfIT === 'NO'}
                          onChange={(e) => handleChange('significantUseOfIT', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="significantUseOfIT"
                          value="NA"
                          checked={formData.significantUseOfIT === 'NA'}
                          onChange={(e) => handleChange('significantUseOfIT', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  {formData.significantUseOfIT === 'YES' && (
                    <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          WIP Ref
                        </label>
                        <input
                          type="text"
                          value={formData.significantUseOfITWipRef}
                          onChange={(e) => handleChange('significantUseOfITWipRef', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          placeholder="Enter WIP reference"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Comments
                        </label>
                        <textarea
                          value={formData.significantUseOfITComments}
                          onChange={(e) => handleChange('significantUseOfITComments', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          placeholder="Enter comments"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* B. Non-complex IT system */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-700 mb-4">B. Non-complex IT system</h3>
                <p className="text-sm text-slate-600 mb-4">
                  If on the basis of the following questions it is determined that the entity is small or possesses a non-complicated IT environment, auditors may attempt review the general and application controls without seeking the assistance of specialist IT auditor
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity use a spreadsheet package or a standard, non-modified, off the shelf accounting package to process its financial information?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT1"
                          value="YES"
                          checked={formData.nonComplexIT1 === 'YES'}
                          onChange={(e) => handleChange('nonComplexIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT1"
                          value="NO"
                          checked={formData.nonComplexIT1 === 'NO'}
                          onChange={(e) => handleChange('nonComplexIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT1"
                          value="NA"
                          checked={formData.nonComplexIT1 === 'NA'}
                          onChange={(e) => handleChange('nonComplexIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity use mid-range accounting packages such as Navision, etc to process its financial information?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT2"
                          value="YES"
                          checked={formData.nonComplexIT2 === 'YES'}
                          onChange={(e) => handleChange('nonComplexIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT2"
                          value="NO"
                          checked={formData.nonComplexIT2 === 'NO'}
                          onChange={(e) => handleChange('nonComplexIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT2"
                          value="NA"
                          checked={formData.nonComplexIT2 === 'NA'}
                          onChange={(e) => handleChange('nonComplexIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Is it true that there have been minimal, or no changes made to the financial systems since the last audit?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT3"
                          value="YES"
                          checked={formData.nonComplexIT3 === 'YES'}
                          onChange={(e) => handleChange('nonComplexIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT3"
                          value="NO"
                          checked={formData.nonComplexIT3 === 'NO'}
                          onChange={(e) => handleChange('nonComplexIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="nonComplexIT3"
                          value="NA"
                          checked={formData.nonComplexIT3 === 'NA'}
                          onChange={(e) => handleChange('nonComplexIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* C. Complex IT environment */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-700 mb-4">C. Complex IT environment</h3>
                <p className="text-sm text-slate-600 mb-4">
                  If the answer to the following questions are in the affirmative, the auditor will seek the assistance of the Specialist IT auditors
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity's IS systems use local or wide area networks (LAN or WAN) or both?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT1"
                          value="YES"
                          checked={formData.complexIT1 === 'YES'}
                          onChange={(e) => handleChange('complexIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT1"
                          value="NO"
                          checked={formData.complexIT1 === 'NO'}
                          onChange={(e) => handleChange('complexIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT1"
                          value="NA"
                          checked={formData.complexIT1 === 'NA'}
                          onChange={(e) => handleChange('complexIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity use financial systems which may be characterized as online transaction processing systems?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT2"
                          value="YES"
                          checked={formData.complexIT2 === 'YES'}
                          onChange={(e) => handleChange('complexIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT2"
                          value="NO"
                          checked={formData.complexIT2 === 'NO'}
                          onChange={(e) => handleChange('complexIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT2"
                          value="NA"
                          checked={formData.complexIT2 === 'NA'}
                          onChange={(e) => handleChange('complexIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are the financial applications supported by complex RDBMS (relational Database Management Systems) systems?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT3"
                          value="YES"
                          checked={formData.complexIT3 === 'YES'}
                          onChange={(e) => handleChange('complexIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT3"
                          value="NO"
                          checked={formData.complexIT3 === 'NO'}
                          onChange={(e) => handleChange('complexIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="complexIT3"
                          value="NA"
                          checked={formData.complexIT3 === 'NA'}
                          onChange={(e) => handleChange('complexIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* D. High risk IS environment */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-700 mb-4">D. High risk IS environment</h3>
                <p className="text-sm text-slate-600 mb-4">
                  If the answers to the following questions are in the affirmative, the inherent risk relating to entity's usage of IT may be assessed as maximum
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity use or plan to introduce an enterprise resource planning (ERP) package?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT1"
                          value="YES"
                          checked={formData.highRiskIT1 === 'YES'}
                          onChange={(e) => handleChange('highRiskIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT1"
                          value="NO"
                          checked={formData.highRiskIT1 === 'NO'}
                          onChange={(e) => handleChange('highRiskIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT1"
                          value="NA"
                          checked={formData.highRiskIT1 === 'NA'}
                          onChange={(e) => handleChange('highRiskIT1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity's IT Budget amount to approx. 5-10% of entire entity budget?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT2"
                          value="YES"
                          checked={formData.highRiskIT2 === 'YES'}
                          onChange={(e) => handleChange('highRiskIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT2"
                          value="NO"
                          checked={formData.highRiskIT2 === 'NO'}
                          onChange={(e) => handleChange('highRiskIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT2"
                          value="NA"
                          checked={formData.highRiskIT2 === 'NA'}
                          onChange={(e) => handleChange('highRiskIT2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Is there a significant risk from the entity's use of IT. This can be determined from reviewing any past history of IT related frauds, system failures, the entity's attitude to IT and computer controls?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT3"
                          value="YES"
                          checked={formData.highRiskIT3 === 'YES'}
                          onChange={(e) => handleChange('highRiskIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT3"
                          value="NO"
                          checked={formData.highRiskIT3 === 'NO'}
                          onChange={(e) => handleChange('highRiskIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="highRiskIT3"
                          value="NA"
                          checked={formData.highRiskIT3 === 'NA'}
                          onChange={(e) => handleChange('highRiskIT3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* E. Assessing Cyber Security Risk */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-700 mb-4">E. Assessing Cyber Security Risk</h3>

                <div className="space-y-6">
                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are senior management and the governing body (audit committee, board of directors, etc.) aware of key risks related to cybersecurity?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity1"
                          value="YES"
                          checked={formData.cyberSecurity1 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity1"
                          value="NO"
                          checked={formData.cyberSecurity1 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity1"
                          value="NA"
                          checked={formData.cyberSecurity1 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Has management performed a risk assessment to identify assets susceptible to cyber threats or security breaches, and has the potential impact (financial and nonfinancial) been assessed?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity2"
                          value="YES"
                          checked={formData.cyberSecurity2 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity2"
                          value="NO"
                          checked={formData.cyberSecurity2 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity2"
                          value="NA"
                          checked={formData.cyberSecurity2 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are cybersecurity policies and procedures in place, and do employees and contractors receive cybersecurity awareness training on a periodic basis?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity3"
                          value="YES"
                          checked={formData.cyberSecurity3 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity3"
                          value="NO"
                          checked={formData.cyberSecurity3 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity3"
                          value="NA"
                          checked={formData.cyberSecurity3 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are IT processes designed and operating to detect cyber threats?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity4"
                          value="YES"
                          checked={formData.cyberSecurity4 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity4', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity4"
                          value="NO"
                          checked={formData.cyberSecurity4 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity4', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity4"
                          value="NA"
                          checked={formData.cyberSecurity4 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity4', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does management have sufficient monitoring controls in place?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity5"
                          value="YES"
                          checked={formData.cyberSecurity5 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity5', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity5"
                          value="NO"
                          checked={formData.cyberSecurity5 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity5', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity5"
                          value="NA"
                          checked={formData.cyberSecurity5 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity5', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are feedback mechanisms operating to give senior management and the board insight into the status of the entity's cybersecurity programs?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity6"
                          value="YES"
                          checked={formData.cyberSecurity6 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity6', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity6"
                          value="NO"
                          checked={formData.cyberSecurity6 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity6', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity6"
                          value="NA"
                          checked={formData.cyberSecurity6 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity6', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does management have an effective hotline or emergency procedure in place in the event of a cyberattack or threat?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity7"
                          value="YES"
                          checked={formData.cyberSecurity7 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity7', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity7"
                          value="NO"
                          checked={formData.cyberSecurity7 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity7', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity7"
                          value="NA"
                          checked={formData.cyberSecurity7 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity7', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity maintain a list of third-party service providers that have system access, including those that store data externally (e.g., IT providers, cloud storage providers, payment processors)?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity8"
                          value="YES"
                          checked={formData.cyberSecurity8 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity8', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity8"
                          value="NO"
                          checked={formData.cyberSecurity8 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity8', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity8"
                          value="NA"
                          checked={formData.cyberSecurity8 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity8', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Has an independent cybersecurity examination engagement been conducted to assess the effectiveness of the service entity's controls as a part of their cybersecurity risk management program?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity9"
                          value="YES"
                          checked={formData.cyberSecurity9 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity9', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity9"
                          value="NO"
                          checked={formData.cyberSecurity9 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity9', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity9"
                          value="NA"
                          checked={formData.cyberSecurity9 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity9', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Has internal audit adequately identified common cyber threats facing the entity (e.g., nation-states, cybercriminals, hacktivists, networked systems, cloud providers, suppliers, social media systems, malware), and incorporated these into the internal audit risk assessment and planning processes?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity10"
                          value="YES"
                          checked={formData.cyberSecurity10 === 'YES'}
                          onChange={(e) => handleChange('cyberSecurity10', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity10"
                          value="NO"
                          checked={formData.cyberSecurity10 === 'NO'}
                          onChange={(e) => handleChange('cyberSecurity10', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cyberSecurity10"
                          value="NA"
                          checked={formData.cyberSecurity10 === 'NA'}
                          onChange={(e) => handleChange('cyberSecurity10', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* F. IT Governance Audit */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-700 mb-4">F. IT Governance Audit</h3>

                <div className="space-y-6">
                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are IT and operational structures clearly defined?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance1"
                          value="YES"
                          checked={formData.itGovernance1 === 'YES'}
                          onChange={(e) => handleChange('itGovernance1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance1"
                          value="NO"
                          checked={formData.itGovernance1 === 'NO'}
                          onChange={(e) => handleChange('itGovernance1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance1"
                          value="NA"
                          checked={formData.itGovernance1 === 'NA'}
                          onChange={(e) => handleChange('itGovernance1', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are communication channels between IT leaders and organization leaders clearly defined?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance2"
                          value="YES"
                          checked={formData.itGovernance2 === 'YES'}
                          onChange={(e) => handleChange('itGovernance2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance2"
                          value="NO"
                          checked={formData.itGovernance2 === 'NO'}
                          onChange={(e) => handleChange('itGovernance2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance2"
                          value="NA"
                          checked={formData.itGovernance2 === 'NA'}
                          onChange={(e) => handleChange('itGovernance2', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are executives actively involved in the decision making processes related to IT?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance3"
                          value="YES"
                          checked={formData.itGovernance3 === 'YES'}
                          onChange={(e) => handleChange('itGovernance3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance3"
                          value="NO"
                          checked={formData.itGovernance3 === 'NO'}
                          onChange={(e) => handleChange('itGovernance3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance3"
                          value="NA"
                          checked={formData.itGovernance3 === 'NA'}
                          onChange={(e) => handleChange('itGovernance3', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the Accounting Officer (and Heads of Department) have a clear understanding of IT?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance4"
                          value="YES"
                          checked={formData.itGovernance4 === 'YES'}
                          onChange={(e) => handleChange('itGovernance4', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance4"
                          value="NO"
                          checked={formData.itGovernance4 === 'NO'}
                          onChange={(e) => handleChange('itGovernance4', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance4"
                          value="NA"
                          checked={formData.itGovernance4 === 'NA'}
                          onChange={(e) => handleChange('itGovernance4', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Does the entity strategy address IT? Is there an IT strategy?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance5"
                          value="YES"
                          checked={formData.itGovernance5 === 'YES'}
                          onChange={(e) => handleChange('itGovernance5', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance5"
                          value="NO"
                          checked={formData.itGovernance5 === 'NO'}
                          onChange={(e) => handleChange('itGovernance5', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance5"
                          value="NA"
                          checked={formData.itGovernance5 === 'NA'}
                          onChange={(e) => handleChange('itGovernance5', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Are organizational improvements through IT resources evaluated?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance6"
                          value="YES"
                          checked={formData.itGovernance6 === 'YES'}
                          onChange={(e) => handleChange('itGovernance6', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance6"
                          value="NO"
                          checked={formData.itGovernance6 === 'NO'}
                          onChange={(e) => handleChange('itGovernance6', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance6"
                          value="NA"
                          checked={formData.itGovernance6 === 'NA'}
                          onChange={(e) => handleChange('itGovernance6', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-base text-slate-800 mb-3">
                      Is it possible to track the organizational value delivered by IT initiatives?
                    </p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance7"
                          value="YES"
                          checked={formData.itGovernance7 === 'YES'}
                          onChange={(e) => handleChange('itGovernance7', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">YES</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance7"
                          value="NO"
                          checked={formData.itGovernance7 === 'NO'}
                          onChange={(e) => handleChange('itGovernance7', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NO</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="itGovernance7"
                          value="NA"
                          checked={formData.itGovernance7 === 'NA'}
                          onChange={(e) => handleChange('itGovernance7', e.target.value)}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">NA</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Conclusion Section - Only visible after component selection */}
          {formData.selectedComponent && (
            <div className="mb-8 p-6 bg-slate-50 border border-slate-200 rounded-lg">
              <h2 className="text-xl font-semibold text-slate-800 mb-6">Conclusion</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Conclusion
                </label>
                <textarea
                  value={formData.conclusion}
                  onChange={(e) => handleChange('conclusion', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                  placeholder="Enter your conclusion"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Auditor's Assessment of IT
                </label>
                <div className="flex gap-8">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="auditorAssessment"
                      value="HIGH"
                      checked={formData.auditorAssessment === 'HIGH'}
                      onChange={(e) => handleChange('auditorAssessment', e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700 font-medium">High</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="auditorAssessment"
                      value="MEDIUM"
                      checked={formData.auditorAssessment === 'MEDIUM'}
                      onChange={(e) => handleChange('auditorAssessment', e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700 font-medium">Medium</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="auditorAssessment"
                      value="LOW"
                      checked={formData.auditorAssessment === 'LOW'}
                      onChange={(e) => handleChange('auditorAssessment', e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700 font-medium">Low</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Footer Actions */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-200">
            <div>
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>

            <div>
              <button
                type="submit"
                className="px-8 py-3 bg-blue-950 text-white rounded-lg font-medium hover:bg-blue-800 transition-all shadow-md"
              >
                Save and Continue
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InternalControlForm;
