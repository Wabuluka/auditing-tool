// SAMPLING TABLE - COMPLETE VERSION MATCHING CLIENT TEMPLATE
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

interface SampleCalculation {
  id: string;
  accountArea: string;
  populationSize: number;
  materialityMultiple: number;
  riskLevel: 'low' | 'medium' | 'high';
  sampleSize: number;
  methodology: string;
  notes: string;
}

const SamplingPlanComplete: React.FC = () => {
  const navigate = useNavigate();

  // COMPLETE Sampling table from Excel template (up to >25x)
  const samplingTable: Record<number, { low: number; medium: number; high: number }> = {
    1: { low: 2, medium: 3, high: 4 },
    2: { low: 3, medium: 4, high: 6 },
    3: { low: 4, medium: 6, high: 9 },
    4: { low: 4, medium: 7, high: 11 },
    5: { low: 5, medium: 8, high: 13 },
    6: { low: 6, medium: 10, high: 16 },
    7: { low: 6, medium: 11, high: 18 },
    8: { low: 7, medium: 13, high: 21 },
    9: { low: 8, medium: 14, high: 23 },
    10: { low: 8, medium: 15, high: 25 },
    11: { low: 9, medium: 17, high: 28 },
    12: { low: 10, medium: 18, high: 30 },
    13: { low: 11, medium: 20, high: 32 },
    14: { low: 11, medium: 21, high: 34 },
    15: { low: 12, medium: 22, high: 36 },
    16: { low: 13, medium: 24, high: 39 },
    17: { low: 13, medium: 25, high: 41 },
    18: { low: 14, medium: 27, high: 44 },
    19: { low: 15, medium: 28, high: 46 },
    20: { low: 15, medium: 29, high: 48 },
    21: { low: 16, medium: 31, high: 51 },
    22: { low: 17, medium: 32, high: 53 },
    23: { low: 18, medium: 34, high: 56 },
    24: { low: 18, medium: 35, high: 58 },
    25: { low: 19, medium: 36, high: 60 }, // >25x uses this
  };

  const [clientName, setClientName] = useState('');
  const [performanceMateriality, setPerformanceMateriality] = useState(200000);
  const [showReferenceTable, setShowReferenceTable] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [samples, setSamples] = useState<SampleCalculation[]>([
    {
      id: '1',
      accountArea: 'Revenue',
      populationSize: 5000000,
      materialityMultiple: 0,
      riskLevel: 'high',
      sampleSize: 0,
      methodology: 'Monetary Unit Sampling',
      notes: '',
    },
    {
      id: '2',
      accountArea: 'Trade Receivables',
      populationSize: 1500000,
      materialityMultiple: 0,
      riskLevel: 'medium',
      sampleSize: 0,
      methodology: 'Statistical Sampling',
      notes: '',
    },
  ]);

  const calculateSampleSize = (populationSize: number, performanceMateriality: number, riskLevel: 'low' | 'medium' | 'high'): number => {
    if (performanceMateriality === 0) return 0;
    
    const multiple = Math.floor(populationSize / performanceMateriality);
    // Cap at 25 (>25x uses 25x values)
    const cappedMultiple = Math.min(25, Math.max(1, multiple));
    
    const sizes = samplingTable[cappedMultiple];
    return sizes[riskLevel];
  };

  useEffect(() => {
    setSamples(prev => prev.map(sample => {
      const multiple = performanceMateriality > 0 ? sample.populationSize / performanceMateriality : 0;
      const sampleSize = calculateSampleSize(sample.populationSize, performanceMateriality, sample.riskLevel);
      return {
        ...sample,
        materialityMultiple: multiple,
        sampleSize,
      };
    }));
  }, [performanceMateriality]);

  const updateSample = <K extends keyof SampleCalculation>(id: string, field: K, value: SampleCalculation[K]) => {
    setSamples(prev => prev.map(sample => {
      if (sample.id !== id) return sample;
      
      const updated = { ...sample, [field]: value } as SampleCalculation;
      
      // Recalculate sample size if relevant fields change
      if (field === 'populationSize' || field === 'riskLevel') {
        updated.materialityMultiple = performanceMateriality > 0 ? updated.populationSize / performanceMateriality : 0;
        updated.sampleSize = calculateSampleSize(updated.populationSize, performanceMateriality, updated.riskLevel);
      }
      
      return updated;
    }));
  };

  const addSample = () => {
    const newSample: SampleCalculation = {
      id: `${Date.now()}`,
      accountArea: '',
      populationSize: 0,
      materialityMultiple: 0,
      riskLevel: 'medium',
      sampleSize: 0,
      methodology: 'Statistical Sampling',
      notes: '',
    };
    setSamples(prev => [...prev, newSample]);
  };

  const deleteSample = (id: string) => {
    setSamples(prev => prev.filter(s => s.id !== id));
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  // Handle files change
  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  // Handle save
  const handleSave = () => {
    console.log('Saving sampling plan:', { clientName, performanceMateriality, samples, uploadedFiles });
    alert('Sampling plan saved successfully!');
  };

  return (
    <div className="min-h-screen bg-white">
      <VisualScrollStepper />
      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <button 
            onClick={() => navigate(-1)}
            className="text-[#0066CC] hover:text-[#003057] mb-2 flex items-center text-sm"
          >
            ← Back to Planning Dashboard
          </button>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-semibold text-[#003057]">Sampling Table</h1>
              <p className="text-gray-600 mt-2">For substantive tests of detail</p>
            </div>
            <button
              onClick={addSample}
              className="bg-[#003057] text-white px-4 py-2 rounded hover:bg-[#002040] transition-colors"
            >
              + Add Sample
            </button>
          </div>

          {/* Client Name */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              placeholder="Enter client name"
            />
          </div>
        </div>

        {/* Performance Materiality Input */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-[#003057] mb-4">Performance Materiality</h2>
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">Performance Materiality (MP):</label>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">$</span>
              <input
                type="number"
                value={performanceMateriality}
                onChange={(e) => setPerformanceMateriality(Number(e.target.value))}
                className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            Sample sizes are calculated based on <strong>population size as a multiple of performance materiality</strong> and the <strong>assessed risk level</strong>.
          </p>
        </div>

        {/* Risk Level Definitions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#003057]">Risk Level Definitions</h2>
            <button
              onClick={() => setShowReferenceTable(!showReferenceTable)}
              className="text-[#0066CC] hover:text-[#003057] text-sm font-medium"
            >
              {showReferenceTable ? 'Hide' : 'Show'} Reference Table
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
              <h3 className="font-semibold text-green-800 mb-2 flex items-center">
                <span className="mr-2">🟢</span> LOW RISK
              </h3>
              <p className="text-sm text-gray-700">
                Material areas that are <strong>not</strong> significant audit risk areas where controls have been tested and found to be effective OR where substantive analytical review has partially mitigated risk.
              </p>
            </div>

            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
              <h3 className="font-semibold text-yellow-800 mb-2 flex items-center">
                <span className="mr-2">🟡</span> MEDIUM RISK
              </h3>
              <p className="text-sm text-gray-700">
                Material areas that are <strong>not</strong> significant audit risk areas but controls have either not been tested or failed OR material areas of significant audit risk where controls have been tested and found to be effective or where risk is partially mitigated by substantive analytical review.
              </p>
            </div>

            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <h3 className="font-semibold text-red-800 mb-2 flex items-center">
                <span className="mr-2">🔴</span> HIGH RISK
              </h3>
              <p className="text-sm text-gray-700">
                Material areas of significant audit risk where controls were either not tested or were tested and failed or where no alternative analytical procedures were performed.
              </p>
            </div>
          </div>

          {/* Reference Table */}
          {showReferenceTable && (
            <div className="mt-6 overflow-x-auto">
              <h3 className="text-base font-semibold text-[#003057] mb-3">Complete Sampling Reference Table</h3>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold">
                      Population - multiples of MP
                    </th>
                    <th className="border border-gray-300 px-3 py-2 text-center font-semibold bg-green-50">
                      LOW RISK
                    </th>
                    <th className="border border-gray-300 px-3 py-2 text-center font-semibold bg-yellow-50">
                      MEDIUM RISK
                    </th>
                    <th className="border border-gray-300 px-3 py-2 text-center font-semibold bg-red-50">
                      HIGH RISK
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(samplingTable).map(([multiple, sizes]) => (
                    <tr key={multiple} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-3 py-2 font-medium">
                        {multiple === '25' ? '>25x' : `${multiple}x`}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-center">{sizes.low}</td>
                      <td className="border border-gray-300 px-3 py-2 text-center">{sizes.medium}</td>
                      <td className="border border-gray-300 px-3 py-2 text-center">{sizes.high}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Sample Calculations */}
        <div className="space-y-4">
          {samples.map((sample) => (
            <div key={sample.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">
                  {sample.accountArea || 'New Sample Area'}
                </h3>
                <button
                  onClick={() => deleteSample(sample.id)}
                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  Remove
                </button>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account/Area</label>
                    <input
                      type="text"
                      value={sample.accountArea}
                      onChange={(e) => updateSample(sample.id, 'accountArea', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                      placeholder="e.g., Trade Receivables"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Population Size</label>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600 text-sm">$</span>
                      <input
                        type="number"
                        value={sample.populationSize || ''}
                        onChange={(e) => updateSample(sample.id, 'populationSize', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                    <select
                      value={sample.riskLevel}
                      onChange={(e) => updateSample(sample.id, 'riskLevel', e.target.value as SampleCalculation['riskLevel'])}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                    >
                      <option value="low">Low Risk</option>
                      <option value="medium">Medium Risk</option>
                      <option value="high">High Risk</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sampling Methodology</label>
                    <select
                      value={sample.methodology}
                      onChange={(e) => updateSample(sample.id, 'methodology', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                    >
                      <option value="Statistical Sampling">Statistical Sampling</option>
                      <option value="Monetary Unit Sampling">Monetary Unit Sampling (MUS)</option>
                      <option value="Judgmental Sampling">Judgmental Sampling</option>
                      <option value="Systematic Sampling">Systematic Sampling</option>
                      <option value="Random Sampling">Random Sampling</option>
                      <option value="Haphazard Sampling">Haphazard Sampling</option>
                      <option value="Block Sampling">Block Sampling</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                    <input
                      type="text"
                      value={sample.notes}
                      onChange={(e) => updateSample(sample.id, 'notes', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                      placeholder="Additional sampling notes..."
                    />
                  </div>
                </div>

                {/* Calculation Results */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-5 border border-blue-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-xs text-gray-600 mb-2 uppercase font-medium">Materiality Multiple</div>
                      <div className="text-3xl font-bold text-[#003057]">
                        {sample.materialityMultiple > 25 ? '>25' : sample.materialityMultiple.toFixed(1)}x
                      </div>
                      <div className="text-xs text-gray-500 mt-2">
                        ${sample.populationSize.toLocaleString()} ÷ ${performanceMateriality.toLocaleString()}
                      </div>
                      {sample.materialityMultiple > 25 && (
                        <div className="text-xs text-orange-600 mt-1 font-medium">
                          Using {'>25x'} rates
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <div className="text-xs text-gray-600 mb-2 uppercase font-medium">Risk Assessment</div>
                      <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold uppercase border-2 ${getRiskColor(sample.riskLevel)}`}>
                        {sample.riskLevel}
                      </span>
                    </div>
                    
                    <div>
                      <div className="text-xs text-gray-600 mb-2 uppercase font-medium">Required Sample Size</div>
                      <div className="text-4xl font-bold text-green-600">
                        {sample.sampleSize}
                      </div>
                      <div className="text-xs text-gray-500 mt-2">items to test</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {samples.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-gray-600 mb-4">No sampling areas defined yet</p>
              <button
                onClick={addSample}
                className="px-6 py-2 bg-[#0066CC] text-white rounded-lg hover:bg-[#003057] transition-colors"
              >
                Add Your First Sample
              </button>
            </div>
          )}
        </div>

        {/* Summary */}
        {samples.length > 0 && (
          <div className="bg-gradient-to-br from-[#003057] to-[#0066CC] rounded-lg shadow-lg p-6 text-white mt-6">
            <h2 className="text-2xl font-semibold mb-6">Sampling Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-sm opacity-90 mb-1">Total Sample Areas</div>
                <div className="text-3xl font-bold">{samples.length}</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-sm opacity-90 mb-1">Total Sample Size</div>
                <div className="text-3xl font-bold">
                  {samples.reduce((sum, s) => sum + s.sampleSize, 0)}
                </div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-sm opacity-90 mb-1">High Risk Areas</div>
                <div className="text-3xl font-bold">
                  {samples.filter(s => s.riskLevel === 'high').length}
                </div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-sm opacity-90 mb-1">Avg Sample Size</div>
                <div className="text-3xl font-bold">
                  {samples.length > 0 ? Math.round(samples.reduce((sum, s) => sum + s.sampleSize, 0) / samples.length) : 0}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* File Upload Component - Supporting Documents */}
        <div className="mt-6 mb-6">
          <FileUpload
            title="Sampling Plan Supporting Documents"
            description="Population data, sample selection records, or other supporting documentation"
            isOptional={true}
            maxFiles={10}
            onFilesChange={handleFilesChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-[#003057] text-white rounded hover:bg-[#002040]"
          >
            Save Sampling Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default SamplingPlanComplete;