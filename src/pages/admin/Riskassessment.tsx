// RISK ASSESSMENT 
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

// ALL TYPES INLINE
type RiskLevel = 'high' | 'medium' | 'low';

interface RiskAssertion {
  assertion: string;
  inherentRisk: RiskLevel;
  analyticalRisk: RiskLevel;
  controlRisk: RiskLevel;
  wpReference: string;
}

interface RiskAssessmentArea {
  auditArea: string;
  assertions: RiskAssertion[];
}

interface IdentifiedRisk {
  auditArea: string;
  assessedRisk: string;
  keyControl: string;
  relianceOnControls: string;
  auditApproach: string;
}

interface RiskAssessment {
  id: string;
  engagementId: string;
  clientName: string;
  periodEnded: string;
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  riskAreas: RiskAssessmentArea[];
  identifiedRisks: IdentifiedRisk[];
}

// DEFAULT DATA - ALL AUDIT AREAS FROM TEMPLATE
// ============================================

const defaultRiskAreas: RiskAssessmentArea[] = [
  {
    auditArea: 'Intangible Assets',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Rights and Obligations', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Property, Plant and Equipment',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Rights and Obligations', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Completeness', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
    ],
  },
  {
    auditArea: 'Inventories',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: 'F.04' },
      { assertion: 'Rights and Obligations', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: 'F.04' },
      { assertion: 'Completeness', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: 'F.04' },
      { assertion: 'Cut-off', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: 'F.04' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: 'F.04' },
    ],
  },
  {
    auditArea: 'Trade and Other Receivables',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Rights and Obligations', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Cut-off', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
    ],
  },
  {
    auditArea: 'Cash and Bank',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Rights and Obligations', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Related Party Disclosures',
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Existence', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Rights and Obligations', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
    ],
  },
  {
    auditArea: 'Trade and Other Payables',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Rights and Obligations', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Cut-off', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '5.09' },
    ],
  },
  {
    auditArea: 'Borrowings',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Rights and Obligations', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Provisions for Liabilities and Charges',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Rights and Obligations', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
    ],
  },
  {
    auditArea: 'Commitments and Contingencies',
    assertions: [
      { assertion: 'Existence', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Rights and Obligations', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'medium', wpReference: '' },
    ],
  },
  {
    auditArea: "Director's Emoluments and Transactions",
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Accuracy', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Income - Turnover',
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'high', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Accuracy', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Valuation and Allocation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Income - Other (e.g. interest, profit on disposal)',
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Accuracy', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Expenses - Purchases and Cost of Sales',
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'medium', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Accuracy', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Expenses - Salaries and Wages',
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Accuracy and Valuation', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
  {
    auditArea: 'Expenses - General Expenses',
    assertions: [
      { assertion: 'Occurrence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Existence', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Classification and Understandability', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Accuracy', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Completeness', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
      { assertion: 'Cut-off', inherentRisk: 'low', analyticalRisk: 'high', controlRisk: 'low', wpReference: '' },
    ],
  },
];

// COMPONENT
// ============================================

const RiskAssessmentComplete: React.FC = () => {
  const { engagementId } = useParams<{ engagementId: string }>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Partial<RiskAssessment>>({
    engagementId: engagementId || '',
    clientName: '',
    periodEnded: '',
    preparedBy: '',
    preparedDate: new Date().toISOString().split('T')[0],
    reviewedBy: '',
    reviewedDate: '',
    riskAreas: defaultRiskAreas,
    identifiedRisks: [],
  });

  const [selectedArea, setSelectedArea] = useState<number>(0);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDefinitions, setShowDefinitions] = useState(false);

  const getRiskColor = (risk: RiskLevel): string => {
    switch (risk) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const handleRiskChange = (
    areaIndex: number,
    assertionIndex: number,
    field: 'inherentRisk' | 'analyticalRisk' | 'controlRisk',
    value: RiskLevel
  ) => {
    const newRiskAreas = [...(formData.riskAreas || [])];
    newRiskAreas[areaIndex].assertions[assertionIndex][field] = value;
    setFormData({ ...formData, riskAreas: newRiskAreas });
  };

  const addIdentifiedRisk = () => {
    const newRisk: IdentifiedRisk = {
      auditArea: '',
      assessedRisk: '',
      keyControl: '',
      relianceOnControls: '',
      auditApproach: '',
    };
    setFormData({
      ...formData,
      identifiedRisks: [...(formData.identifiedRisks || []), newRisk],
    });
  };

  const updateIdentifiedRisk = (
    index: number,
    field: keyof IdentifiedRisk,
    value: string
  ) => {
    const newRisks = [...(formData.identifiedRisks || [])];
    newRisks[index][field] = value;
    setFormData({ ...formData, identifiedRisks: newRisks });
  };

  const removeIdentifiedRisk = (index: number) => {
    const newRisks = [...(formData.identifiedRisks || [])];
    newRisks.splice(index, 1);
    setFormData({ ...formData, identifiedRisks: newRisks });
  };

  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  const handleSave = () => {
    console.log('Saving risk assessment:', { ...formData, uploadedFiles });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const calculateProgress = () => {
    let completed = 0;
    const total = 4; // client, period, prepared, reviewed
    
    if (formData.clientName) completed++;
    if (formData.periodEnded) completed++;
    if (formData.preparedBy) completed++;
    if (formData.reviewedBy) completed++;
    
    const baseProgress = (completed / total) * 40;
    const riskProgress = Math.min((formData.identifiedRisks?.length || 0) * 10, 60);
    
    return Math.min(Math.round(baseProgress + riskProgress), 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <VisualScrollStepper />
      
      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <button
            onClick={() => navigate(-1)}
            className="text-[#0066CC] hover:text-[#003057] mb-4 flex items-center"
          >
            <span className="mr-2">←</span> Back to Planning
          </button>
          <h1 className="text-3xl font-semibold text-[#003057]">
            Risk Assessment and Approach to Assessed Risk
          </h1>
          <p className="text-gray-600 mt-2">
            ISA 315 para. 25(b) - Identifying and Assessing Risks of Material Misstatement
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-green-800 font-medium">Risk assessment saved successfully!</span>
          </div>
        )}

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Assessment Progress</span>
            <span className="text-base font-semibold text-[#003057]">{calculateProgress()}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0066CC] rounded-full transition-all duration-300"
              style={{ width: `${calculateProgress()}%` }}
            />
          </div>
        </div>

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
                value={formData.clientName || ''}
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
                value={formData.periodEnded || ''}
                onChange={(e) => setFormData({ ...formData, periodEnded: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>
        </div>

        {/* Objectives and Procedure */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">
              Objectives & Procedure
            </h2>
            <button
              onClick={() => setShowDefinitions(!showDefinitions)}
              className="text-[#0066CC] hover:text-[#003057] text-sm font-medium flex items-center"
            >
              {showDefinitions ? 'Hide' : 'Show'} Details
              <svg 
                className={`w-4 h-4 ml-2 transform transition-transform ${showDefinitions ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {showDefinitions && (
            <div className="space-y-4 text-sm text-gray-700">
              <div className="bg-blue-50 border-l-4 border-[#0066CC] p-4">
                <h3 className="font-semibold mb-2">OBJECTIVES</h3>
                <p>
                  To review the client's business in order to reach preliminary conclusions on the degree of risk 
                  associated with the respective audit areas and to determine the risk reduction factors and sampling 
                  intervals that can be applied when determining the sample sizes.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3">PROCEDURE</h3>
                <p className="mb-3">
                  For each audit area, assess and record the risk (high, medium or low), and determine the factor to 
                  be applied using statistical sampling:
                </p>
                
                <div className="space-y-3 ml-4">
                  <div>
                    <span className="font-medium text-[#003057]">Inherent Risk:</span>
                    <p className="text-gray-600 mt-1">
                      The susceptibility of an assertion to a misstatement, that could be material, individually or 
                      when aggregated with other misstatements assuming that there were no related internal controls.
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-medium text-[#003057]">Analytical Risk (component of detection risk):</span>
                    <p className="text-gray-600 mt-1">
                      That the analytical procedures adopted as substantive procedures will fail to detect a material 
                      misstatement.
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-medium text-[#003057]">Control Risk:</span>
                    <p className="text-gray-600 mt-1">
                      The risk that a material misstatement could occur in an assertion and that could be material, 
                      individually or when aggregated with other misstatements, will not be prevented or detected and 
                      corrected on a timely basis by the entity's internal controls (Refer to Section 7.4 of the 
                      documentation and the assessment of control risk and Form 5.09 on recording the assessment of 
                      control risk).
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-medium text-[#003057]">W/P Ref:</span>
                    <p className="text-gray-600 mt-1">
                      Reference to working paper, where used, to support the assessment of the risk.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Risk Level Legend */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Risk Levels:</span>
            <div className="flex space-x-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-red-100 border border-red-300 rounded mr-2"></div>
                <span className="text-sm">High (H)</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded mr-2"></div>
                <span className="text-sm">Medium (M)</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-2"></div>
                <span className="text-sm">Low (L)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Assessment Areas - Tabbed Interface */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {formData.riskAreas?.map((area, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedArea(index)}
                  className={`px-4 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
                    selectedArea === index
                      ? 'border-[#0066CC] text-[#0066CC] bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {area.auditArea}
                </button>
              ))}
            </div>
          </div>

          {formData.riskAreas && formData.riskAreas[selectedArea] && (
            <div className="p-6">
              <h3 className="text-lg font-semibold text-[#003057] mb-4">
                {formData.riskAreas[selectedArea].auditArea} - Assertions
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Assertion
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                        Inherent Risk<br/>
                        <span className="text-xs font-normal text-gray-600">(H/M/L)</span>
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                        Analytical Risk<br/>
                        <span className="text-xs font-normal text-gray-600">(H/M/L)</span>
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                        Control Risk<br/>
                        <span className="text-xs font-normal text-gray-600">(H/M/L)</span>
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        W/P Ref
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.riskAreas[selectedArea].assertions.map(
                      (assertion, assertionIndex) => (
                        <tr key={assertionIndex} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                            {assertion.assertion}
                          </td>
                          <td className="border border-gray-300 px-2 py-2">
                            <select
                              value={assertion.inherentRisk}
                              onChange={(e) =>
                                handleRiskChange(
                                  selectedArea,
                                  assertionIndex,
                                  'inherentRisk',
                                  e.target.value as RiskLevel
                                )
                              }
                              className={`w-full px-3 py-2 text-xs rounded border ${getRiskColor(
                                assertion.inherentRisk
                              )} font-medium focus:outline-none focus:ring-2 focus:ring-[#0066CC]`}
                            >
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>
                          </td>
                          <td className="border border-gray-300 px-2 py-2">
                            <select
                              value={assertion.analyticalRisk}
                              onChange={(e) =>
                                handleRiskChange(
                                  selectedArea,
                                  assertionIndex,
                                  'analyticalRisk',
                                  e.target.value as RiskLevel
                                )
                              }
                              className={`w-full px-3 py-2 text-xs rounded border ${getRiskColor(
                                assertion.analyticalRisk
                              )} font-medium focus:outline-none focus:ring-2 focus:ring-[#0066CC]`}
                            >
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>
                          </td>
                          <td className="border border-gray-300 px-2 py-2">
                            <select
                              value={assertion.controlRisk}
                              onChange={(e) =>
                                handleRiskChange(
                                  selectedArea,
                                  assertionIndex,
                                  'controlRisk',
                                  e.target.value as RiskLevel
                                )
                              }
                              className={`w-full px-3 py-2 text-xs rounded border ${getRiskColor(
                                assertion.controlRisk
                              )} font-medium focus:outline-none focus:ring-2 focus:ring-[#0066CC]`}
                            >
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>
                          </td>
                          <td className="border border-gray-300 px-2 py-2">
                            <input
                              type="text"
                              value={assertion.wpReference}
                              onChange={(e) => {
                                const newRiskAreas = [...(formData.riskAreas || [])];
                                newRiskAreas[selectedArea].assertions[assertionIndex].wpReference = e.target.value;
                                setFormData({ ...formData, riskAreas: newRiskAreas });
                              }}
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                              placeholder="e.g., 5.09"
                            />
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Audit Approach to Identified Risks */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-[#003057]">
                Audit Approach to Identified Risks
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Record identified risks of material misstatements at the financial statement and assertion level
              </p>
            </div>
            <button
              onClick={addIdentifiedRisk}
              className="px-4 py-2 bg-[#0066CC] text-white rounded-lg hover:bg-[#003057] transition-colors text-sm font-medium"
            >
              + Add Risk
            </button>
          </div>

          {formData.identifiedRisks && formData.identifiedRisks.length > 0 ? (
            <div className="space-y-4">
              {formData.identifiedRisks.map((risk, index) => (
                <div
                  key={index}
                  className="border border-gray-300 rounded-lg p-5 bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-md font-semibold text-gray-900">
                      Risk #{index + 1}
                    </h3>
                    <button
                      onClick={() => removeIdentifiedRisk(index)}
                      className="text-red-600 hover:text-red-800"
                      title="Remove risk"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Audit Area
                      </label>
                      <input
                        type="text"
                        value={risk.auditArea}
                        onChange={(e) =>
                          updateIdentifiedRisk(index, 'auditArea', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="e.g., Sales, Inventories"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Assessed Risk
                      </label>
                      <input
                        type="text"
                        value={risk.assessedRisk}
                        onChange={(e) =>
                          updateIdentifiedRisk(index, 'assessedRisk', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Describe the identified risk"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Key Control
                      </label>
                      <textarea
                        value={risk.keyControl}
                        onChange={(e) =>
                          updateIdentifiedRisk(index, 'keyControl', e.target.value)
                        }
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Describe key controls in place..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reliance on Controls
                      </label>
                      <textarea
                        value={risk.relianceOnControls}
                        onChange={(e) =>
                          updateIdentifiedRisk(index, 'relianceOnControls', e.target.value)
                        }
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Will you rely on these controls?"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Audit Approach to Assessed Risk
                      </label>
                      <textarea
                        value={risk.auditApproach}
                        onChange={(e) =>
                          updateIdentifiedRisk(index, 'auditApproach', e.target.value)
                        }
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Describe the planned audit procedures in detail..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-gray-600 mb-2">No identified risks recorded yet</p>
              <p className="text-sm text-gray-500">Click "Add Risk" to document significant risks requiring special audit attention</p>
            </div>
          )}
        </div>

        {/* Prepared and Reviewed By */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            Prepared and Reviewed By
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prepared By <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.preparedBy || ''}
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
                  value={formData.preparedDate || ''}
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
                  value={formData.reviewedBy || ''}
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
                  value={formData.reviewedDate || ''}
                  onChange={(e) => setFormData({ ...formData, reviewedDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* File Upload Component - Supporting Documents */}
        <div className="mb-6">
          <FileUpload
            title="Risk Assessment Supporting Documents"
            description="Word (.doc, .docx), Excel (.xls, .xlsx), or PDF files"
            isOptional={true}
            maxFiles={12}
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
            Save Risk Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessmentComplete;