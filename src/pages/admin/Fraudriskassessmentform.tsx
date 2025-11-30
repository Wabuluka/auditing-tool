// FRAUD RISK ASSESSMENT 
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

// TYPES
type YesNoNA = 'YES' | 'NO' | 'N/A' | '';

interface AuditPlanningDiscussion {
  topic: string;
  wpRef: string;
  comments: string;
}

interface RiskAssessmentProcedure {
  procedure: string;
  response: YesNoNA;
  wpRef: string;
  comments: string;
  requiresExplanation?: boolean;
}

interface IdentifiedFraudRisk {
  id: string;
  area: string;
  customArea?: string;
  identifiedRisk: string;
  overallResponse: string;
}

interface FraudAssessmentData {
  clientName: string;
  periodEnded: string;
  
  // Audit Planning Discussions
  planningDiscussions: AuditPlanningDiscussion[];
  
  // Risk Assessment Procedures
  riskProcedures: RiskAssessmentProcedure[];
  
  // Identified Fraud Risks
  identifiedRisks: IdentifiedFraudRisk[];
  
  // Conclusions
  planningConclusion: string;
  planningPartnerName: string;
  planningPartnerDate: string;
  
  completionConclusion: string;
  completionPartnerName: string;
  completionPartnerDate: string;
  
  // Sign-off
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  reviewedBy2: string;
  reviewedDate2: string;
}

// DEFAULT AUDIT PLANNING DISCUSSION TOPICS
const defaultPlanningDiscussions: AuditPlanningDiscussion[] = [
  {
    topic: 'Identification of areas that may be susceptible to fraud',
    wpRef: '',
    comments: ''
  },
  {
    topic: 'Practices followed by management to manage earnings',
    wpRef: '',
    comments: ''
  },
  {
    topic: 'External and internal factors that may create pressures on management to commit fraud',
    wpRef: '',
    comments: ''
  },
  {
    topic: 'Consideration of risk of management override of controls',
    wpRef: '',
    comments: ''
  },
  {
    topic: 'Unusual or unexplained changes in behaviour or lifestyle of management or employees',
    wpRef: '',
    comments: ''
  },
  {
    topic: 'Consideration of any allegations of fraud and approach to deal with these',
    wpRef: '',
    comments: ''
  }
];

// DEFAULT RISK ASSESSMENT PROCEDURES
const defaultRiskProcedures: RiskAssessmentProcedure[] = [
  {
    procedure: "Governance oversight of the management's process for identifying and responding to the risks of fraud and the internal controls that management has established to prevent and detect risks",
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: true
  },
  {
    procedure: "Management's communications to governance regarding the processes for identifying and responding to the risks of fraud",
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: true
  },
  {
    procedure: 'Has management identified the types of potential fraud risks including specific risk or account balances, classes of transactions or disclosures for which a risk of fraud is likely to exist',
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: true
  },
  {
    procedure: "Management's communication to employees regarding its view on business practices and ethical behaviour",
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: true
  },
  {
    procedure: 'Are periodic fraud awareness and training programs provided to all employees?',
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: true
  },
  {
    procedure: 'Attitude of internal audit towards the risk of fraud, and the process adopted by management in response to findings in relation to frauds',
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: false
  },
  {
    procedure: 'Inquiries within the entity and internal audit to determine instances of fraud within the entity, and how these have been dealt with',
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: false
  },
  {
    procedure: 'Unusual or unexpected relationships identified during the preliminary analytical review',
    response: '',
    wpRef: '',
    comments: '',
    requiresExplanation: false
  }
];

// FRAUD RISK AREA OPTIONS
const fraudRiskAreas = [
  'Related party transactions',
  'Cash sales',
  'Revenue recognition',
  'Inventory valuation',
  'Management estimates',
  'Other (please specify)'
];

// COMPONENT
const FraudRiskAssessmentComplete: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FraudAssessmentData>({
    clientName: '',
    periodEnded: '',
    planningDiscussions: defaultPlanningDiscussions,
    riskProcedures: defaultRiskProcedures,
    identifiedRisks: [],
    planningConclusion: 'We have considered the assessment of fraud at the planning stage and any specific issues arising have been covered in the Audit Plan.',
    planningPartnerName: '',
    planningPartnerDate: '',
    completionConclusion: 'Based on the audit procedures performed and the audit evidence obtained, the preliminary assessment of the risks of material misstatements from fraud at the assertion level remains appropriate and further audit procedures have been undertaken to reduce the audit risk.',
    completionPartnerName: '',
    completionPartnerDate: '',
    preparedBy: '',
    preparedDate: new Date().toISOString().split('T')[0],
    reviewedBy: '',
    reviewedDate: '',
    reviewedBy2: '',
    reviewedDate2: ''
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showObjectives, setShowObjectives] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Update planning discussion
  const updatePlanningDiscussion = (index: number, field: keyof AuditPlanningDiscussion, value: string) => {
    const updated = [...formData.planningDiscussions];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, planningDiscussions: updated });
  };

  // Update risk procedure
  const updateRiskProcedure = (index: number, field: keyof RiskAssessmentProcedure, value: string) => {
    const updated = [...formData.riskProcedures];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, riskProcedures: updated });
  };

  // Add identified risk
  const addIdentifiedRisk = () => {
    const newRisk: IdentifiedFraudRisk = {
      id: Date.now().toString(),
      area: '',
      customArea: '',
      identifiedRisk: '',
      overallResponse: ''
    };
    setFormData({
      ...formData,
      identifiedRisks: [...formData.identifiedRisks, newRisk]
    });
  };

  // Update identified risk
  const updateIdentifiedRisk = (id: string, field: keyof IdentifiedFraudRisk, value: string) => {
    const updated = formData.identifiedRisks.map(risk =>
      risk.id === id ? { ...risk, [field]: value } : risk
    );
    setFormData({ ...formData, identifiedRisks: updated });
  };

  // Remove identified risk
  const removeIdentifiedRisk = (id: string) => {
    setFormData({
      ...formData,
      identifiedRisks: formData.identifiedRisks.filter(risk => risk.id !== id)
    });
  };

  // Handle files change
  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  // Handle save
  const handleSave = () => {
    console.log('Saving fraud risk assessment:', { ...formData, uploadedFiles });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Get Yes/No/NA button class
  const getYesNoNAClass = (currentValue: YesNoNA, buttonValue: YesNoNA): string => {
    const baseClass = "px-4 py-2 border text-sm font-medium rounded transition-colors";
    if (currentValue === buttonValue) {
      switch (buttonValue) {
        case 'YES':
          return `${baseClass} bg-green-600 text-white border-green-600`;
        case 'NO':
          return `${baseClass} bg-red-600 text-white border-red-600`;
        case 'N/A':
          return `${baseClass} bg-gray-600 text-white border-gray-600`;
        default:
          return baseClass;
      }
    }
    return `${baseClass} bg-white text-gray-700 border-gray-300 hover:bg-gray-50`;
  };

  return (
    <div className="bg-white">
      <VisualScrollStepper />

      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <button
            onClick={() => navigate(-1)}
            className="text-[#0066CC] hover:text-[#003057] mb-4 flex items-center text-sm"
          >
            <span className="mr-2">←</span> Back to Planning
          </button>
          <h1 className="text-3xl font-semibold text-[#003057]">
            Assessment of Fraud Risk
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            ISA 240 - The Auditor's Responsibilities Relating to Fraud in an Audit of Financial Statements
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-green-800 font-medium">Fraud risk assessment saved successfully!</span>
          </div>
        )}

        {/* Client Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            Client Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                placeholder="Enter client name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Period Ended <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.periodEnded}
                onChange={(e) => setFormData({ ...formData, periodEnded: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>
        </div>

        {/* Objectives and Procedures */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">
              Objectives & Procedures
            </h2>
            <button
              onClick={() => setShowObjectives(!showObjectives)}
              className="text-[#0066CC] hover:text-[#003057] text-sm font-medium flex items-center"
            >
              {showObjectives ? 'Hide' : 'Show'} Details
              <svg 
                className={`w-4 h-4 ml-2 transform transition-transform ${showObjectives ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {showObjectives && (
            <div className="space-y-4 text-sm text-gray-700">
              <div className="bg-blue-50 border-l-4 border-[#0066CC] p-4">
                <h3 className="font-semibold mb-2">OBJECTIVES</h3>
                <p>
                  To obtain an understanding of the entity sufficient to identify and assess the risk of material 
                  misstatements of the financial statements due to fraud.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3">PROCEDURES</h3>
                <p>
                  Consider each factor and document results of discussions in the comments column. Where any response 
                  indicates susceptibility of misstatement due to fraud, consider additional test and record these as 
                  part of the Audit Strategy and Plan. Cross reference to the respective working papers where additional 
                  discussions / tests recorded.
                </p>
                <p className="mt-3">
                  The engagement team is required to maintain an attitude of professional scepticism during the audit. 
                  Each member of the team should maintain a proper state of mind throughout the audit regarding the 
                  potential material misstatement due to fraud and consideration of types of circumstances that, if 
                  encountered, might indicate the possibility of fraud. Circumstances identified should be documented 
                  and the approach to address the risk recorded as part of the amendments to the Audit Strategy and Plan.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 1. Audit Planning: Team Discussions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            1. Audit Planning: Discussions amongst the engagement team
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Discussion on areas susceptible to misstatements arising from fraud, considering the following factors:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-2/5">
                    Procedures
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-1/6">
                    W/P Ref
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-5/12">
                    Comments
                  </th>
                </tr>
              </thead>
              <tbody>
                {formData.planningDiscussions.map((discussion, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                      {discussion.topic}
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="text"
                        value={discussion.wpRef}
                        onChange={(e) => updatePlanningDiscussion(index, 'wpRef', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Ref"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <textarea
                        value={discussion.comments}
                        onChange={(e) => updatePlanningDiscussion(index, 'comments', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                        placeholder="Document findings and discussions..."
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Risk Assessment Procedures */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            2. Risk Assessment Procedures Specific to Risk Assessment
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-2/5">
                    Procedures
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900 w-1/6">
                    Response<br/>
                    <span className="text-xs font-normal text-gray-600">(YES/NO/N/A)</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-1/12">
                    W/P Ref
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-5/12">
                    Comments
                  </th>
                </tr>
              </thead>
              <tbody>
                {formData.riskProcedures.map((procedure, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                      {procedure.procedure}
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <div className="flex gap-1 justify-center">
                        <button
                          type="button"
                          onClick={() => updateRiskProcedure(index, 'response', 'YES')}
                          className={getYesNoNAClass(procedure.response, 'YES')}
                        >
                          YES
                        </button>
                        <button
                          type="button"
                          onClick={() => updateRiskProcedure(index, 'response', 'NO')}
                          className={getYesNoNAClass(procedure.response, 'NO')}
                        >
                          NO
                        </button>
                        <button
                          type="button"
                          onClick={() => updateRiskProcedure(index, 'response', 'N/A')}
                          className={getYesNoNAClass(procedure.response, 'N/A')}
                        >
                          N/A
                        </button>
                      </div>
                      {procedure.requiresExplanation && procedure.response === 'NO' && (
                        <p className="text-xs text-red-600 mt-2 text-center">
                          * Explanation required in Comments
                        </p>
                      )}
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="text"
                        value={procedure.wpRef}
                        onChange={(e) => updateRiskProcedure(index, 'wpRef', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Ref"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <textarea
                        value={procedure.comments}
                        onChange={(e) => updateRiskProcedure(index, 'comments', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                        placeholder={procedure.requiresExplanation && procedure.response === 'NO' ? 'Provide explanation for NO response...' : 'Document findings...'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Identified Fraud Risks */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b">
            <div>
              <h2 className="text-xl font-semibold text-[#003057]">
                3. Identification of Classes of Transactions, Account Balances and Disclosures
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Areas in the financial statements that may be susceptible to fraud
              </p>
            </div>
            <button
              onClick={addIdentifiedRisk}
              className="px-4 py-2 bg-[#0066CC] text-white rounded-lg hover:bg-[#003057] transition-colors text-sm font-medium whitespace-nowrap"
            >
              + Add Risk
            </button>
          </div>

          {formData.identifiedRisks.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-gray-600 mb-2">No fraud risks identified yet</p>
              <p className="text-sm text-gray-500">Click "Add Risk" to document identified fraud risks</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-1/5">
                      Identification of areas susceptible to fraud
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-2/5">
                      Identified risk of fraud at the assertion level and the possible misstatements
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-2/5">
                      Overall response and substantive procedures identified to reduce the audit risk
                    </th>
                    <th className="border border-gray-300 px-2 py-3 text-center text-sm font-semibold text-gray-900 w-16">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {formData.identifiedRisks.map((risk) => (
                    <tr key={risk.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-2 py-2">
                        <select
                          value={risk.area}
                          onChange={(e) => updateIdentifiedRisk(risk.id, 'area', e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] mb-2"
                        >
                          <option value="">Select area...</option>
                          {fraudRiskAreas.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                        {risk.area === 'Other (please specify)' && (
                          <input
                            type="text"
                            value={risk.customArea || ''}
                            onChange={(e) => updateIdentifiedRisk(risk.id, 'customArea', e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                            placeholder="Specify area..."
                          />
                        )}
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <textarea
                          value={risk.identifiedRisk}
                          onChange={(e) => updateIdentifiedRisk(risk.id, 'identifiedRisk', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                          placeholder="E.g., Possibility of fictitious sales or purchases, Theft of cash, Non-disclosure of cash sales..."
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <textarea
                          value={risk.overallResponse}
                          onChange={(e) => updateIdentifiedRisk(risk.id, 'overallResponse', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                          placeholder="E.g., Trace invoice to bin cards and delivery notes, Trace cash sales to banking, Verification of the serial sequence..."
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => removeIdentifiedRisk(risk.id)}
                          className="text-red-600 hover:text-red-800 hover:scale-110 transition-transform"
                          title="Remove risk"
                        >
                          <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Example risks from template */}
          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-[#0066CC] text-sm">
            <p className="font-semibold text-gray-900 mb-2">Examples from template:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li><strong>Related party transactions:</strong> Possibility of fictitious sales or purchases → Trace invoice to bin cards and delivery notes</li>
              <li><strong>Cash sales:</strong> Theft of cash, Non-disclosure of cash sales → Trace cash sales to banking, Verification of the serial sequence</li>
            </ul>
          </div>
        </div>

        {/* 4. Conclusions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            4. Conclusion
          </h2>

          {/* Planning Stage */}
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-3">Planning Stage</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Conclusion <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.planningConclusion}
                onChange={(e) => setFormData({ ...formData, planningConclusion: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Engagement Partner <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.planningPartnerName}
                  onChange={(e) => setFormData({ ...formData, planningPartnerName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  placeholder="Partner name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.planningPartnerDate}
                  onChange={(e) => setFormData({ ...formData, planningPartnerDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                />
              </div>
            </div>
          </div>

          {/* Completion Stage */}
          <div className="pt-6 border-t">
            <h3 className="text-base font-semibold text-gray-900 mb-3">Completion</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Conclusion
              </label>
              <textarea
                value={formData.completionConclusion}
                onChange={(e) => setFormData({ ...formData, completionConclusion: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Engagement Partner
                </label>
                <input
                  type="text"
                  value={formData.completionPartnerName}
                  onChange={(e) => setFormData({ ...formData, completionPartnerName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  placeholder="Partner name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.completionPartnerDate}
                  onChange={(e) => setFormData({ ...formData, completionPartnerDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sign-off */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            Prepared and Reviewed By
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prepared By <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.preparedBy}
                  onChange={(e) => setFormData({ ...formData, preparedBy: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  placeholder="Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.preparedDate}
                  onChange={(e) => setFormData({ ...formData, preparedDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reviewed By <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.reviewedBy}
                  onChange={(e) => setFormData({ ...formData, reviewedBy: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  placeholder="Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.reviewedDate}
                  onChange={(e) => setFormData({ ...formData, reviewedDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reviewed By (2)
                  </label>
                  <input
                    type="text"
                    value={formData.reviewedBy2}
                    onChange={(e) => setFormData({ ...formData, reviewedBy2: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                    placeholder="Name"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.reviewedDate2}
                    onChange={(e) => setFormData({ ...formData, reviewedDate2: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* File Upload Component - Supporting Documents */}
        <div className="mb-6">
          <FileUpload
            title="Fraud Assessment Supporting Documents"
            description="Word (.doc, .docx), Excel (.xls, .xlsx), or PDF files"
            isOptional={true}
            maxFiles={10}
            onFilesChange={handleFilesChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-[#003057] text-white rounded-lg hover:bg-[#002040] font-medium transition-colors shadow-sm"
          >
            Save Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default FraudRiskAssessmentComplete;