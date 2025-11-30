// MATERIALITY ASSESSMENT - COMPLETE VERSION MATCHING CLIENT TEMPLATE
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

// TYPES
interface MaterialityData {
  clientName: string;
  periodEnded: string;
  
  // A. Basis of Computation
  basisSource: 'PREVIOUS_YEAR' | 'INTERIM' | 'ANNUALIZED' | 'OTHER' | '';
  basisPeriod: string;
  basisOtherDescription: string;
  
  // B. Overall Planning Materiality
  benchmark: string;
  benchmarkAmount: number;
  benchmarkReasons: string[];
  otherBenchmarkReason: string;
  selectedPercentage: number;
  percentageType: 'LOWER' | 'HIGHER' | '';
  percentageReasons: string;
  calculatedPlanningMateriality: number;
  
  // C. Overall Performance Materiality
  previousYearMisstatement: number;
  currentYearPlanningMateriality: number;
  extentOfMisstatement: number;
  performancePercentage: number;
  calculatedPerformanceMateriality: number;
  
  // D. Specific Planning and Performance Materiality
  requiresSpecificMateriality: boolean;
  specificMaterialityClass: string;
  specificMaterialityReasons: string[];
  otherSpecificReason: string;
  specificPercentage: number;
  specificBenchmarkAmount: number;
  calculatedSpecificPlanning: number;
  specificPerformancePercentage: number;
  calculatedSpecificPerformance: number;
  
  // E. Threshold for Clearly Trivial Matters
  trivialPercentage: number;
  calculatedTrivialThreshold: number;
  
  // Sign-off
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  reviewedBy2: string;
  reviewedDate2: string;
}

// BENCHMARK DEFINITIONS
const BENCHMARKS = {
  'Total Assets': { lower: 0.5, higher: 1 },
  'Total Expenditure': { lower: 0.5, higher: 2 },
  'Total Revenue': { lower: 0.5, higher: 2 },
  'Equity': { lower: 1, higher: 2 },
  'Total Liabilities': { lower: 1, higher: 2 },
  'Retained Earnings': { lower: 1, higher: 5 },
  'Profit Before Tax': { lower: 1, higher: 5 },
  'Other': { lower: 0, higher: 0 }
};

// SPECIFIC MATERIALITY PERCENTAGES
const SPECIFIC_PERCENTAGES: Record<string, number> = {
  'Total Assets': 0.125,
  'Total Expenditure': 0.125,
  'Total Revenue': 0.125,
  'Equity': 0.25,
  'Total Liabilities': 0.25,
  'Retained Earnings': 0.25,
  'Profit Before Tax': 0.25
};

// BENCHMARK SELECTION REASONS
const BENCHMARK_REASONS = [
  'The elements of the financial statements by which users will be interested in and will focus on',
  'The nature of the entity, its ownership structure and the way it is financed',
  'The relative volatility of the benchmark',
  'Any other (please specify)'
];

// SPECIFIC MATERIALITY REASONS
const SPECIFIC_MATERIALITY_REASONS = [
  'Laws, regulations or the requirement of the applicable financial reporting framework affects users expectations',
  'Key disclosures in relation to the industry in which the entity operates',
  'Disclosures of significant events and important changes in operations',
  'Any other (please specify)'
];

const MaterialityAssessmentComplete: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<MaterialityData>({
    clientName: '',
    periodEnded: '',
    basisSource: '',
    basisPeriod: '',
    basisOtherDescription: '',
    benchmark: '',
    benchmarkAmount: 0,
    benchmarkReasons: [],
    otherBenchmarkReason: '',
    selectedPercentage: 0,
    percentageType: '',
    percentageReasons: '',
    calculatedPlanningMateriality: 0,
    previousYearMisstatement: 0,
    currentYearPlanningMateriality: 0,
    extentOfMisstatement: 0,
    performancePercentage: 75,
    calculatedPerformanceMateriality: 0,
    requiresSpecificMateriality: false,
    specificMaterialityClass: '',
    specificMaterialityReasons: [],
    otherSpecificReason: '',
    specificPercentage: 0,
    specificBenchmarkAmount: 0,
    calculatedSpecificPlanning: 0,
    specificPerformancePercentage: 75,
    calculatedSpecificPerformance: 0,
    trivialPercentage: 0.5,
    calculatedTrivialThreshold: 0,
    preparedBy: '',
    preparedDate: new Date().toISOString().split('T')[0],
    reviewedBy: '',
    reviewedDate: '',
    reviewedBy2: '',
    reviewedDate2: ''
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showBenchmarkTable, setShowBenchmarkTable] = useState(false);

  // Auto-calculate when benchmark or percentage changes
  useEffect(() => {
    if (formData.benchmarkAmount && formData.selectedPercentage) {
      const calculated = Math.round((formData.benchmarkAmount * formData.selectedPercentage) / 100);
      setFormData(prev => ({
        ...prev,
        calculatedPlanningMateriality: calculated,
        currentYearPlanningMateriality: calculated
      }));
    }
  }, [formData.benchmarkAmount, formData.selectedPercentage]);

  // Auto-calculate performance materiality percentage based on misstatement extent
  useEffect(() => {
    if (formData.extentOfMisstatement >= 0) {
      let perfPercentage = 75;
      if (formData.extentOfMisstatement <= 40) {
        perfPercentage = 75;
      } else if (formData.extentOfMisstatement <= 100) {
        perfPercentage = 60;
      } else {
        perfPercentage = 50;
      }
      setFormData(prev => ({
        ...prev,
        performancePercentage: perfPercentage
      }));
    }
  }, [formData.extentOfMisstatement]);

  // Auto-calculate extent of misstatement
  useEffect(() => {
    if (formData.previousYearMisstatement && formData.currentYearPlanningMateriality) {
      const extent = (formData.previousYearMisstatement / formData.currentYearPlanningMateriality) * 100;
      setFormData(prev => ({
        ...prev,
        extentOfMisstatement: parseFloat(extent.toFixed(2))
      }));
    }
  }, [formData.previousYearMisstatement, formData.currentYearPlanningMateriality]);

  // Auto-calculate performance materiality
  useEffect(() => {
    if (formData.currentYearPlanningMateriality && formData.performancePercentage) {
      const calculated = Math.round((formData.currentYearPlanningMateriality * formData.performancePercentage) / 100);
      setFormData(prev => ({
        ...prev,
        calculatedPerformanceMateriality: calculated
      }));
    }
  }, [formData.currentYearPlanningMateriality, formData.performancePercentage]);

  // Auto-calculate trivial threshold
  useEffect(() => {
    if (formData.calculatedPlanningMateriality && formData.trivialPercentage) {
      const calculated = Math.round((formData.calculatedPlanningMateriality * formData.trivialPercentage) / 100);
      setFormData(prev => ({
        ...prev,
        calculatedTrivialThreshold: calculated
      }));
    }
  }, [formData.calculatedPlanningMateriality, formData.trivialPercentage]);

  // Auto-calculate specific planning materiality
  useEffect(() => {
    if (formData.specificBenchmarkAmount && formData.specificPercentage) {
      const calculated = Math.round((formData.specificBenchmarkAmount * formData.specificPercentage) / 100);
      setFormData(prev => ({
        ...prev,
        calculatedSpecificPlanning: calculated
      }));
    }
  }, [formData.specificBenchmarkAmount, formData.specificPercentage]);

  // Auto-calculate specific performance materiality
  useEffect(() => {
    if (formData.calculatedSpecificPlanning && formData.specificPerformancePercentage) {
      const calculated = Math.round((formData.calculatedSpecificPlanning * formData.specificPerformancePercentage) / 100);
      setFormData(prev => ({
        ...prev,
        calculatedSpecificPerformance: calculated
      }));
    }
  }, [formData.calculatedSpecificPlanning, formData.specificPerformancePercentage]);

  // Handle benchmark selection
  const handleBenchmarkChange = (benchmark: string) => {
    const benchmarkData = BENCHMARKS[benchmark as keyof typeof BENCHMARKS];
    setFormData(prev => ({
      ...prev,
      benchmark,
      selectedPercentage: benchmarkData?.lower || 0,
      percentageType: 'LOWER'
    }));
  };

  // Handle percentage type change
  const handlePercentageTypeChange = (type: 'LOWER' | 'HIGHER') => {
    const benchmarkData = BENCHMARKS[formData.benchmark as keyof typeof BENCHMARKS];
    if (benchmarkData) {
      setFormData(prev => ({
        ...prev,
        percentageType: type,
        selectedPercentage: type === 'LOWER' ? benchmarkData.lower : benchmarkData.higher
      }));
    }
  };

  // Handle specific materiality class change
  const handleSpecificClassChange = (classType: string) => {
    const percentage = SPECIFIC_PERCENTAGES[classType] || 0;
    setFormData(prev => ({
      ...prev,
      specificMaterialityClass: classType,
      specificPercentage: percentage
    }));
  };

  // Toggle checkbox in array
  const toggleArrayValue = (array: string[], value: string, setArray: (arr: string[]) => void) => {
    if (array.includes(value)) {
      setArray(array.filter(item => item !== value));
    } else {
      setArray([...array, value]);
    }
  };

  // Handle files change
  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  // Handle save
  const handleSave = () => {
    console.log('Saving materiality assessment:', { ...formData, uploadedFiles });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-UG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-white">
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
            Materiality
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            ISA 320 Paragraph 10 and 11 - Materiality in Planning and Performing an Audit
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-green-800 font-medium">Materiality assessment saved successfully!</span>
          </div>
        )}

        {/* Procedure Note */}
        <div className="bg-blue-50 border-l-4 border-[#0066CC] p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">PROCEDURE</h3>
          <p className="text-sm text-gray-700">
            Materiality levels should be estimated at the planning stage by reference to the latest available 
            information and updated once the current year's financial statements are available. Materiality is a 
            judgemental process. Documentation of the thought or judgemental process is more important than the 
            simple recording of figures.
          </p>
        </div>

        {/* Client Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            Client Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client <span className="text-red-500">*</span>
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

        {/* A. Basis of Computation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            A. Basis of Computation
          </h2>

          <div className="space-y-3 mb-4">
            <label className="flex items-start gap-3 p-3 rounded hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="basisSource"
                value="PREVIOUS_YEAR"
                checked={formData.basisSource === 'PREVIOUS_YEAR'}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, basisSource: e.target.value as MaterialityData['basisSource'] })}
                className="w-5 h-5 mt-0.5 cursor-pointer"
              />
              <span className="text-sm text-gray-900">
                The auditor used previous year's financial statements as (s)he sees that the current year's financial results are likely to be the same
              </span>
            </label>

            <label className="flex items-start gap-3 p-3 rounded hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="basisSource"
                value="INTERIM"
                checked={formData.basisSource === 'INTERIM'}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, basisSource: e.target.value as MaterialityData['basisSource'] })}
                className="w-5 h-5 mt-0.5 cursor-pointer"
              />
              <span className="text-sm text-gray-900">
                The audit used interim financial statements for the period
              </span>
            </label>

            <label className="flex items-start gap-3 p-3 rounded hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="basisSource"
                value="ANNUALIZED"
                checked={formData.basisSource === 'ANNUALIZED'}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, basisSource: e.target.value as MaterialityData['basisSource'] })}
                className="w-5 h-5 mt-0.5 cursor-pointer"
              />
              <span className="text-sm text-gray-900">
                The auditor used the annualised balances
              </span>
            </label>

            <label className="flex items-start gap-3 p-3 rounded hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="basisSource"
                value="OTHER"
                checked={formData.basisSource === 'OTHER'}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, basisSource: e.target.value as MaterialityData['basisSource'] })}
                className="w-5 h-5 mt-0.5 cursor-pointer"
              />
              <span className="text-sm text-gray-900">
                Any other (please specify)
              </span>
            </label>
          </div>

          {formData.basisSource && formData.basisSource !== 'OTHER' && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Period <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.basisPeriod}
                onChange={(e) => setFormData({ ...formData, basisPeriod: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                placeholder="E.g., Year ended 31 December 2024"
              />
            </div>
          )}

          {formData.basisSource === 'OTHER' && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Please Specify <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.basisOtherDescription}
                onChange={(e) => setFormData({ ...formData, basisOtherDescription: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                placeholder="Describe the basis used..."
              />
            </div>
          )}
        </div>

        {/* B. Overall Planning Materiality */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            B. Overall Planning Materiality
          </h2>

          {/* Benchmark Table */}
          <div className="mb-6 p-4 bg-gray-50 rounded">
            <button
              type="button"
              className="text-white bg-[#003057] px-4 py-2 rounded text-sm hover:bg-[#002040] transition-colors mb-4"
              onClick={() => setShowBenchmarkTable(!showBenchmarkTable)}
            >
              {showBenchmarkTable ? '▼' : '▶'} Benchmark Percentage Guidelines
            </button>

            {showBenchmarkTable && (
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded shadow-sm">
                  <thead className="bg-[#003057] text-white">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold">Benchmark</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">Lower %</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">Higher %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(BENCHMARKS).filter(([key]) => key !== 'Other').map(([key, value]) => (
                      <tr key={key} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm">{key}</td>
                        <td className="px-4 py-3 text-sm text-center">{value.lower}%</td>
                        <td className="px-4 py-3 text-sm text-center">{value.higher}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Step 1: Choose Benchmark */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">1. Choose an appropriate benchmark</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Benchmark Used <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.benchmark}
              onChange={(e) => handleBenchmarkChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
            >
              <option value="">Select benchmark...</option>
              {Object.keys(BENCHMARKS).map((key) => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason(s) for Benchmark Selection <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2 mb-3">
              {BENCHMARK_REASONS.map((reason) => (
                <label key={reason} className="flex items-start gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.benchmarkReasons.includes(reason)}
                    onChange={() => toggleArrayValue(
                      formData.benchmarkReasons,
                      reason,
                      (arr) => setFormData({ ...formData, benchmarkReasons: arr })
                    )}
                    className="w-4 h-4 mt-0.5 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{reason}</span>
                </label>
              ))}
            </div>
            {formData.benchmarkReasons.includes('Any other (please specify)') && (
              <textarea
                value={formData.otherBenchmarkReason}
                onChange={(e) => setFormData({ ...formData, otherBenchmarkReason: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                placeholder="Please specify other reason..."
              />
            )}
          </div>

          <hr className="my-6" />

          {/* Step 2: Choose Percentage */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">2. Choose which percentage to use</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Percentage of Benchmark Selected <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4 mb-4">
              <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer flex-1">
                <input
                  type="radio"
                  name="percentageType"
                  value="LOWER"
                  checked={formData.percentageType === 'LOWER'}
                  onChange={() => handlePercentageTypeChange('LOWER')}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm text-gray-900">
                  Lower ({formData.benchmark && BENCHMARKS[formData.benchmark as keyof typeof BENCHMARKS]?.lower}%)
                </span>
              </label>
              <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer flex-1">
                <input
                  type="radio"
                  name="percentageType"
                  value="HIGHER"
                  checked={formData.percentageType === 'HIGHER'}
                  onChange={() => handlePercentageTypeChange('HIGHER')}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm text-gray-900">
                  Higher ({formData.benchmark && BENCHMARKS[formData.benchmark as keyof typeof BENCHMARKS]?.higher}%)
                </span>
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason(s) for Percentage Selection <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.percentageReasons}
              onChange={(e) => setFormData({ ...formData, percentageReasons: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
              placeholder="Explain why this percentage was selected..."
            />
          </div>

          <hr className="my-6" />

          {/* Step 3: Compute Planning Materiality */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">3. Compute the overall planning materiality</h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse mb-4">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Benchmark (a)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Percentage (b)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Overall Planning Materiality (a×b)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-2 py-2">
                    <input
                      type="number"
                      value={formData.benchmarkAmount || ''}
                      onChange={(e) => setFormData({ ...formData, benchmarkAmount: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                      placeholder="Enter amount"
                    />
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <input
                      type="text"
                      value={formData.selectedPercentage + '%'}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded bg-gray-50 text-center"
                      disabled
                    />
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-center">
                      {formatCurrency(formData.calculatedPlanningMateriality)}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* C. Overall Performance Materiality */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            C. Overall Performance Materiality
          </h2>

          {/* Step 1: Compute Extent of Misstatement */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">1. Compute the extent of misstatement in the previous year</h3>

          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Total misstatement in the previous year (a)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Overall planning materiality of current year (b)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Extent of misstatement in previous year % ((a/b) × 100)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-2 py-2">
                    <input
                      type="number"
                      value={formData.previousYearMisstatement || ''}
                      onChange={(e) => setFormData({ ...formData, previousYearMisstatement: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                      placeholder="0"
                    />
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-gray-50 rounded text-center">
                      {formatCurrency(formData.currentYearPlanningMateriality)}
                    </div>
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-center">
                      {formData.extentOfMisstatement.toFixed(2)}%
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Step 2: Select Percentage */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">2. Select percentage to be used</h3>

          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Extent of Misstatement in previous year
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Performance materiality (% of Planning Materiality)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={formData.extentOfMisstatement <= 40 ? 'bg-green-50' : ''}>
                  <td className="border border-gray-300 px-4 py-3 text-center text-sm">0 - 40%</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold">75%</td>
                </tr>
                <tr className={formData.extentOfMisstatement > 40 && formData.extentOfMisstatement <= 100 ? 'bg-green-50' : ''}>
                  <td className="border border-gray-300 px-4 py-3 text-center text-sm">40.1 - 100%</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold">60%</td>
                </tr>
                <tr className={formData.extentOfMisstatement > 100 ? 'bg-green-50' : ''}>
                  <td className="border border-gray-300 px-4 py-3 text-center text-sm">Above 100%</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold">50%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Step 3: Compute Performance Materiality */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">3. Compute the overall performance materiality</h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Overall Planning Materiality (a)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Percentage (b)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Overall Performance Materiality (a×b)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-gray-50 rounded text-center">
                      {formatCurrency(formData.currentYearPlanningMateriality)}
                    </div>
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-gray-50 rounded text-center">
                      {formData.performancePercentage}%
                    </div>
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-center">
                      {formatCurrency(formData.calculatedPerformanceMateriality)}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* D. Specific Planning and Performance Materiality */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            D. Specific Planning and Performance Materiality
          </h2>

          {/* Step 1: Determine if Necessary */}
          <h3 className="text-base font-semibold text-gray-900 mb-3">1. Determine whether it is necessary to apply specific planning materiality</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Is specific planning materiality required?
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  name="requiresSpecificMateriality"
                  checked={formData.requiresSpecificMateriality === true}
                  onChange={() => setFormData({ ...formData, requiresSpecificMateriality: true })}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm text-gray-900">Yes</span>
              </label>
              <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  name="requiresSpecificMateriality"
                  checked={formData.requiresSpecificMateriality === false}
                  onChange={() => setFormData({ ...formData, requiresSpecificMateriality: false })}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm text-gray-900">No</span>
              </label>
            </div>
          </div>

          {formData.requiresSpecificMateriality && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Particular class of transaction / account balance / disclosure <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.specificMaterialityClass}
                  onChange={(e) => handleSpecificClassChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                >
                  <option value="">Select class...</option>
                  {Object.keys(BENCHMARKS).filter(key => key !== 'Other').map((key) => (
                    <option key={key} value={key}>{key}</option>
                  ))}
                  <option value="Other">Any other (please specify)</option>
                </select>
              </div>

              {formData.specificMaterialityClass === 'Other' && (
                <div className="mb-4">
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                    placeholder="Please specify..."
                  />
                </div>
              )}

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reasons for setting specific planning materiality (select at least one) <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2 mb-3">
                  {SPECIFIC_MATERIALITY_REASONS.map((reason) => (
                    <label key={reason} className="flex items-start gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.specificMaterialityReasons.includes(reason)}
                        onChange={() => toggleArrayValue(
                          formData.specificMaterialityReasons,
                          reason,
                          (arr) => setFormData({ ...formData, specificMaterialityReasons: arr })
                        )}
                        className="w-4 h-4 mt-0.5 cursor-pointer"
                      />
                      <span className="text-sm text-gray-700">{reason}</span>
                    </label>
                  ))}
                </div>
                {formData.specificMaterialityReasons.includes('Any other (please specify)') && (
                  <textarea
                    value={formData.otherSpecificReason}
                    onChange={(e) => setFormData({ ...formData, otherSpecificReason: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] resize-y"
                    placeholder="Please specify other reason..."
                  />
                )}
              </div>

              <hr className="my-6" />

              {/* Step 2: Determine Percentage */}
              <h3 className="text-base font-semibold text-gray-900 mb-3">2. Determine percentage to use</h3>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Class of transaction, account balances or disclosures
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                        Percentage
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(SPECIFIC_PERCENTAGES).map(([key, value]) => (
                      <tr key={key} className={formData.specificMaterialityClass === key ? 'bg-green-50' : ''}>
                        <td className="border border-gray-300 px-4 py-3 text-sm">{key}</td>
                        <td className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold">{value}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Step 3: Compute Specific Planning Materiality */}
              <h3 className="text-base font-semibold text-gray-900 mb-3">3. Compute the specific planning materiality</h3>

              <div className="overflow-x-auto mb-4">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Class of Transaction, account balance or disclosure (a)
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Percentage (b)
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Specific Planning Materiality (a×b)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={formData.specificBenchmarkAmount || ''}
                          onChange={(e) => setFormData({ ...formData, specificBenchmarkAmount: parseFloat(e.target.value) || 0 })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                          placeholder="Enter amount"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <div className="px-3 py-2 text-sm bg-gray-50 rounded text-center">
                          {formData.specificPercentage}%
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-center">
                          {formatCurrency(formData.calculatedSpecificPlanning)}
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-yellow-800 mb-6">
                <strong>Note:</strong> The value of specific planning materiality shall be lower than the overall planning materiality, 
                otherwise, specific planning materiality shall not be set.
                {formData.calculatedSpecificPlanning >= formData.calculatedPlanningMateriality && formData.calculatedSpecificPlanning > 0 && (
                  <div className="mt-2 text-red-600 font-semibold">
                    ⚠️ Warning: Specific planning materiality ({formatCurrency(formData.calculatedSpecificPlanning)}) is not lower than 
                    overall planning materiality ({formatCurrency(formData.calculatedPlanningMateriality)})
                  </div>
                )}
              </div>

              {/* Step 4: Determine Specific Performance Materiality */}
              <h3 className="text-base font-semibold text-gray-900 mb-3">4. If a specific planning materiality is set, determine specific performance materiality</h3>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Specific Planning Materiality (a)
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Percentage (b)
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Specific Performance Materiality (a×b)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-2 py-2">
                        <div className="px-3 py-2 text-sm bg-gray-50 rounded text-center">
                          {formatCurrency(formData.calculatedSpecificPlanning)}
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={formData.specificPerformancePercentage}
                          onChange={(e) => setFormData({ ...formData, specificPerformancePercentage: parseFloat(e.target.value) || 0 })}
                          min="0"
                          max="100"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-center">
                          {formatCurrency(formData.calculatedSpecificPerformance)}
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* E. Threshold for Clearly Trivial Matters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">
            E. Threshold for Clearly Trivial Matters
          </h2>

          <h3 className="text-base font-semibold text-gray-900 mb-3">
            Select a percentage of the overall planning materiality to use as the threshold for clearly trivial matters (0.25% - 0.5%)
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Overall Planning Materiality (a)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Percentage (b) - (0.25% - 0.5%)
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Threshold for clearly trivial matters (a×b)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-gray-50 rounded text-center">
                      {formatCurrency(formData.calculatedPlanningMateriality)}
                    </div>
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <input
                      type="number"
                      value={formData.trivialPercentage}
                      onChange={(e) => setFormData({ ...formData, trivialPercentage: parseFloat(e.target.value) || 0 })}
                      min="0.25"
                      max="0.5"
                      step="0.05"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                    />
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-center">
                      {formatCurrency(formData.calculatedTrivialThreshold)}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-br from-[#003057] to-[#0066CC] rounded-lg shadow-sm p-6 mb-6 text-white">
          <h2 className="text-xl font-semibold mb-6 pb-3 border-b border-white/30">
            Summary
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="block text-xs text-white/90 mb-2">Planning Materiality</span>
              <span className="block text-2xl font-bold">{formatCurrency(formData.calculatedPlanningMateriality)}</span>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="block text-xs text-white/90 mb-2">Performance Materiality</span>
              <span className="block text-2xl font-bold">{formatCurrency(formData.calculatedPerformanceMateriality)}</span>
            </div>
            {formData.requiresSpecificMateriality && formData.calculatedSpecificPlanning > 0 && (
              <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                <span className="block text-xs text-white/90 mb-2">Specific Planning</span>
                <span className="block text-2xl font-bold">{formatCurrency(formData.calculatedSpecificPlanning)}</span>
              </div>
            )}
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="block text-xs text-white/90 mb-2">Trivial Threshold</span>
              <span className="block text-2xl font-bold">{formatCurrency(formData.calculatedTrivialThreshold)}</span>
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
            title="Materiality Supporting Documents"
            description="Word (.doc, .docx), Excel (.xls, .xlsx), or PDF files"
            isOptional={true}
            maxFiles={8}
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

export default MaterialityAssessmentComplete;