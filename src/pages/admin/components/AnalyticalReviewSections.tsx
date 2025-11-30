import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus } from 'lucide-react';
import type { AuditArea, SubstantiveProcedure } from '../hooks/useAnalyticalReviewForm';

// Available audit areas for dropdown
export const AVAILABLE_AUDIT_AREAS = [
  '(d) Other administration expenses',
  '(e) Other income',
  '(f) Intangible assets',
  '(g) Any other (please specify)',
  'Revenue Recognition',
  'Accounts Receivable',
  'Inventory Valuation',
  'Fixed Assets',
  'Accounts Payable',
  'Accrued Liabilities',
  'Cash and Bank',
  'Investments',
  'Provisions',
  'Contingent Liabilities',
  'Related Party Transactions',
  'Subsequent Events',
  'Going Concern',
  'Property, Plant & Equipment',
  'Depreciation',
  'Prepaid Expenses',
  'Accrued Income',
  'Bank Loans',
  'Trade Creditors',
  'Taxation',
  'Reserves',
  'Share Capital',
  'Retained Earnings'
];

// ==================== OBJECTIVES SECTION ====================
interface ObjectivesSectionProps {
  objectives: string[];
  onObjectiveChange: (index: number, value: string) => void;
  onAddObjective: () => void;
  onRemoveObjective: (index: number) => void;
}

export const ObjectivesSection: React.FC<ObjectivesSectionProps> = ({
  objectives,
  onObjectiveChange,
  onAddObjective,
  onRemoveObjective
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Objectives:
      </h2>

      <div className="space-y-4">
        {objectives.map((objective, index) => (
          <div key={index} className="flex items-start gap-3">
            <span className="text-gray-600 font-medium mt-2">
              {index + 1}.
            </span>
            <div className="flex-1">
              <textarea
                value={objective}
                onChange={(e) => onObjectiveChange(index, e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={3}
                placeholder="Enter objective..."
              />
            </div>
            {objectives.length > 1 && (
              <button
                onClick={() => onRemoveObjective(index)}
                className="mt-2 text-red-600 hover:text-red-700"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={onAddObjective}
        className="mt-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
      >
        <Plus className="w-4 h-4" />
        Add Objective
      </button>
    </div>
  );
};

// ==================== AUDIT AREAS SECTION ====================
interface AuditAreasSectionProps {
  selectedAreas: AuditArea[];
  unselectedAreas: AuditArea[];
  existingAreas: AuditArea[];
  onToggleArea: (areaId: string) => void;
  onUpdateComments: (areaId: string, comments: string) => void;
  onAddPredefinedArea: (areaName: string) => void;
  onAddCustomArea: (areaName: string) => boolean;
  onRemoveArea: (areaId: string) => void;
}

export const AuditAreasSection: React.FC<AuditAreasSectionProps> = ({
  selectedAreas,
  unselectedAreas,
  existingAreas,
  onToggleArea,
  onUpdateComments,
  onAddPredefinedArea,
  onAddCustomArea,
  onRemoveArea
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [customAreaName, setCustomAreaName] = useState('');
  const [showAddCustomArea, setShowAddCustomArea] = useState(false);

  const handleAddCustomArea = () => {
    if (onAddCustomArea(customAreaName)) {
      setCustomAreaName('');
      setShowAddCustomArea(false);
      setIsDropdownOpen(false);
    }
  };

  const handleAddPredefinedArea = (areaName: string) => {
    onAddPredefinedArea(areaName);
    setIsDropdownOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Commentary and Conclusions:
        </h2>

        {/* Add Audit Area Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Audit Area
            {isDropdownOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              <div className="p-3 border-b border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2">Available Audit Areas</h3>
                <div className="max-h-48 overflow-y-auto space-y-1">
                  {AVAILABLE_AUDIT_AREAS
                    .filter(area => !existingAreas.some(existing => existing.name === area))
                    .map(area => (
                      <button
                        key={area}
                        onClick={() => handleAddPredefinedArea(area)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-sm"
                      >
                        {area}
                      </button>
                    ))}
                </div>
              </div>

              <div className="p-3">
                <h4 className="font-medium text-gray-900 mb-2">Add Custom Area</h4>
                {showAddCustomArea ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customAreaName}
                      onChange={(e) => setCustomAreaName(e.target.value)}
                      placeholder="Enter custom area name..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddCustomArea()}
                    />
                    <button
                      onClick={handleAddCustomArea}
                      className="px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowAddCustomArea(false);
                        setCustomAreaName('');
                      }}
                      className="px-3 py-2 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowAddCustomArea(true)}
                    className="w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600"
                  >
                    + Add Custom Area
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selected Areas Table */}
      {selectedAreas.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            1. Planning and Risk Assessment Stage:
          </h3>

          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-medium">Area</th>
                  <th className="px-6 py-4 text-left font-medium">Comments / Conclusions</th>
                  <th className="px-6 py-4 text-center font-medium w-20">Actions</th>
                </tr>
              </thead>
              <tbody>
                {selectedAreas.map((area, index) => (
                  <tr key={area.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-medium text-gray-900 align-top">
                      {area.name}
                    </td>
                    <td className="px-6 py-4">
                      <textarea
                        value={area.comments}
                        onChange={(e) => onUpdateComments(area.id, e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        rows={4}
                        placeholder="Enter your comments and conclusions for this audit area..."
                      />
                    </td>
                    <td className="px-6 py-4 text-center align-top">
                      <button
                        onClick={() => onToggleArea(area.id)}
                        className="text-orange-600 hover:text-orange-700 mb-2 block mx-auto"
                        title="Remove from selected areas"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onRemoveArea(area.id)}
                        className="text-red-600 hover:text-red-700 block mx-auto"
                        title="Delete area completely"
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Unselected Areas */}
      {unselectedAreas.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Available Areas (Click to add to assessment):
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {unselectedAreas.map(area => (
              <button
                key={area.id}
                onClick={() => onToggleArea(area.id)}
                className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors text-left"
              >
                <Plus className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">{area.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== CONCLUSION SECTION ====================
interface ConclusionSectionProps {
  conclusionSenior: string;
  conclusionDate: string;
  onUpdateConclusion: (field: 'conclusionSenior' | 'conclusionDate', value: string) => void;
}

export const ConclusionSection: React.FC<ConclusionSectionProps> = ({
  conclusionSenior,
  conclusionDate,
  onUpdateConclusion
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Conclusion
      </h2>
      <textarea
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none mb-4"
        rows={6}
        placeholder="Enter your conclusion regarding the analytical review..."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Senior:
          </label>
          <input
            type="text"
            value={conclusionSenior}
            onChange={(e) => onUpdateConclusion('conclusionSenior', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter senior name..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date:
          </label>
          <input
            type="date"
            value={conclusionDate}
            onChange={(e) => onUpdateConclusion('conclusionDate', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

// ==================== SUBSTANTIVE PROCEDURES SECTION ====================
interface SubstantiveProceduresSectionProps {
  procedures: SubstantiveProcedure[];
  onAddProcedure: () => void;
  onUpdateProcedure: (procedureId: string, field: keyof SubstantiveProcedure, value: string) => void;
  onRemoveProcedure: (procedureId: string) => void;
}

export const SubstantiveProceduresSection: React.FC<SubstantiveProceduresSectionProps> = ({
  procedures,
  onAddProcedure,
  onUpdateProcedure,
  onRemoveProcedure
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        2. Substantive Procedures:
      </h2>

      <textarea
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none mb-6"
        rows={6}
        placeholder="Enter your substantive procedures description..."
      />

      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-medium">Area</th>
              <th className="px-6 py-4 text-left font-medium">
                Can Analytical Procedures be Relied Upon Based on the Result of the Tests
                Carried Out in the Respective Sections? Yes/No
              </th>
            </tr>
          </thead>
          <tbody>
            {procedures.map((procedure, index) => (
              <tr key={procedure.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="px-6 py-4">
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={procedure.area}
                      onChange={(e) => onUpdateProcedure(procedure.id, 'area', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter audit area..."
                    />
                    <select
                      value={procedure.canRelyOnAnalytical}
                      onChange={(e) => onUpdateProcedure(procedure.id, 'canRelyOnAnalytical', e.target.value as 'YES' | 'NO' | 'N/A')}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                    >
                      <option value="">Select...</option>
                      <option value="YES" className="font-bold">YES</option>
                      <option value="NO" className="font-bold">NO</option>
                      <option value="N/A" className="font-bold">N/A</option>
                    </select>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-2">
                    <textarea
                      value={procedure.comments}
                      onChange={(e) => onUpdateProcedure(procedure.id, 'comments', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                      rows={3}
                      placeholder="Enter comments about whether analytical procedures can be relied upon..."
                    />
                    {procedure.canRelyOnAnalytical === 'YES' && (
                      <input
                        type="text"
                        value={procedure.auditAreaRef || ''}
                        onChange={(e) => onUpdateProcedure(procedure.id, 'auditAreaRef', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Reference to substantive procedures on the area..."
                      />
                    )}
                    {procedures.length > 1 && (
                      <button
                        onClick={() => onRemoveProcedure(procedure.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Remove this area
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={onAddProcedure}
        className="mt-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
      >
        <Plus className="w-4 h-4" />
        Add Substantive Procedure Area
      </button>
    </div>
  );
};
