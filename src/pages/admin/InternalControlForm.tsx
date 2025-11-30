import { Plus, Trash2 } from 'lucide-react';
// import VisualScrollStepper from './Planningphasesstepper';

// Types
export interface AuditForm {
  id?: string;
  client_name: string;
  period_ended: string;
  prepared_by: string;
  prepared_date: string;
  reviewed_by: string;
  reviewed_date: string;
  second_reviewer: string;
  second_review_date: string;
  created_at?: string;
  updated_at?: string;
}

export interface InternalControl {
  id?: string;
  audit_form_id?: string;
  audit_area: string;
  wp_ref: string;
  key_controls: string;
  assertions: string[];
  design: string;
  implementation: string;
  can_rely: 'Yes' | 'No' | 'NA';
  created_at?: string;
}

export interface RiskAssessmentProcedure {
  id?: string;
  audit_form_id?: string;
  procedure_category: string;
  procedure_description: string;
  response: 'YES' | 'NO' | 'NA';
  wp_ref: string;
  comments: string;
  created_at?: string;
}

// Default form values
export const defaultAuditForm: AuditForm = {
  client_name: '',
  period_ended: '',
  prepared_by: '',
  prepared_date: '',
  reviewed_by: '',
  reviewed_date: '',
  second_reviewer: '',
  second_review_date: ''
};

export const defaultInternalControl: InternalControl = {
  audit_area: '',
  wp_ref: '',
  key_controls: '',
  assertions: [],
  design: '',
  implementation: '',
  can_rely: 'No'
};

export const defaultRiskAssessmentProcedure: RiskAssessmentProcedure = {
  procedure_category: '',
  procedure_description: '',
  response: 'NA',
  wp_ref: '',
  comments: ''
};


interface InternalControlsSectionProps {
  controls?: Partial<InternalControl>[];
  onChange: (index: number, field: keyof InternalControl, value: string | string[]) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

interface RiskAssessmentSectionProps {
  procedures?: Partial<RiskAssessmentProcedure>[];
  onChange: (index: number, field: keyof RiskAssessmentProcedure, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

// Constants
const AUDIT_AREAS = [
  'Sales',
  'Purchases',
  'Inventory',
  'Revenue',
  'Property Plant & Equipment',
  'Other (Specify)'
];

const ASSERTIONS = [
  'Existence or Occurrence',
  'Rights and Obligations',
  'Completeness',
  'Accuracy or Valuation',
  'Cut-off',
  'Classification',
  'Presentation and Disclosure'
];

const PROCEDURE_CATEGORIES = [
  'Prior Years',
  'General Issues',
  'Control Environment',
  'Entity\'s Risk Assessment Process',
  'Information Systems',
  'Control Activities',
  'Monitoring of Controls',
  'Internal Audit Function'
];

// Internal Controls Component
export function InternalControlsSection({
  controls = [],
  onChange,
  onAdd,
  onRemove
}: InternalControlsSectionProps) {
  const safeControls = Array.isArray(controls) ? controls : [];

  const handleAssertionChange = (index: number, assertion: string) => {
    const currentAssertions = safeControls[index]?.assertions || [];
    const newAssertions = Array.isArray(currentAssertions) && currentAssertions.includes(assertion)
      ? currentAssertions.filter((a: string) => a !== assertion)
      : [...(Array.isArray(currentAssertions) ? currentAssertions : []), assertion];
    onChange(index, 'assertions', newAssertions);
  };

  const getControlValue = (control: Partial<InternalControl> | undefined, field: keyof InternalControl): string => {
    if (!control) return '';
    return (control[field] as string) || '';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Internal Controls Assessment
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Identify and assess internal controls that will be relied upon during the audit
          </p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Control
        </button>
      </div>

      {safeControls.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No internal controls added yet. Click "Add Control" to begin.
        </div>
      ) : (
        <div className="space-y-6">
          {safeControls.map((control, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 relative">
              <button
                onClick={() => onRemove(index)}
                className="absolute top-4 right-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Remove control"
              >
                <Trash2 size={18} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Audit Area
                  </label>
                  <select
                    value={getControlValue(control, 'audit_area')}
                    onChange={(e) => onChange(index, 'audit_area', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select audit area</option>
                    {AUDIT_AREAS.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    W/P Reference
                  </label>
                  <input
                    type="text"
                    value={getControlValue(control, 'wp_ref')}
                    onChange={(e) => onChange(index, 'wp_ref', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 5.12"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Key Controls
                  </label>
                  <textarea
                    value={getControlValue(control, 'key_controls')}
                    onChange={(e) => onChange(index, 'key_controls', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the key controls..."
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Financial Statement Assertions
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {ASSERTIONS.map(assertion => (
                      <label key={assertion} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Array.isArray(control?.assertions) && control.assertions.includes(assertion)}
                          onChange={() => handleAssertionChange(index, assertion)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{assertion}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Design
                  </label>
                  <textarea
                    value={getControlValue(control, 'design')}
                    onChange={(e) => onChange(index, 'design', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Evaluate control design..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Implementation
                  </label>
                  <textarea
                    value={getControlValue(control, 'implementation')}
                    onChange={(e) => onChange(index, 'implementation', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Assess implementation status..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Can the Control be Relied Upon?
                  </label>
                  <select
                    value={control?.can_rely || 'No'}
                    onChange={(e) => onChange(index, 'can_rely', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="NA">N/A</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Risk Assessment Component
export function RiskAssessmentSection({
  procedures = [],
  onChange,
  onAdd,
  onRemove
}: RiskAssessmentSectionProps) {
  const safeProcedures = Array.isArray(procedures) ? procedures : [];

  const getProcedureValue = (procedure: Partial<RiskAssessmentProcedure> | undefined, field: keyof RiskAssessmentProcedure): string => {
    if (!procedure) return '';
    return (procedure[field] as string) || '';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Risk Assessment Procedures
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Document procedures to assess risk of material misstatement
          </p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Procedure
        </button>
      </div>

      {safeProcedures.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No risk assessment procedures added yet. Click "Add Procedure" to begin.
        </div>
      ) : (
        <div className="space-y-4">
          {safeProcedures.map((procedure, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 relative">
              <button
                onClick={() => onRemove(index)}
                className="absolute top-4 right-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Remove procedure"
              >
                <Trash2 size={18} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Procedure Category
                  </label>
                  <select
                    value={getProcedureValue(procedure, 'procedure_category')}
                    onChange={(e) => onChange(index, 'procedure_category', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select category</option>
                    {PROCEDURE_CATEGORIES.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Response
                  </label>
                  <select
                    value={procedure?.response || 'NA'}
                    onChange={(e) => onChange(index, 'response', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="YES">YES</option>
                    <option value="NO">NO</option>
                    <option value="NA">N/A</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    W/P Reference
                  </label>
                  <input
                    type="text"
                    value={getProcedureValue(procedure, 'wp_ref')}
                    onChange={(e) => onChange(index, 'wp_ref', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 3.12"
                  />
                </div>

                <div className="lg:col-span-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Procedure Description
                  </label>
                  <textarea
                    value={getProcedureValue(procedure, 'procedure_description')}
                    onChange={(e) => onChange(index, 'procedure_description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the risk assessment procedure..."
                  />
                </div>

                <div className="lg:col-span-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Comments / Reasons
                  </label>
                  <textarea
                    value={getProcedureValue(procedure, 'comments')}
                    onChange={(e) => onChange(index, 'comments', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Additional comments or reasons for non-performance..."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Main Combined Component
interface AuditFormCombinedProps {
  form?: Partial<AuditForm>;
  controls?: Partial<InternalControl>[];
  procedures?: Partial<RiskAssessmentProcedure>[];
  onFormChange: (field: keyof AuditForm, value: string) => void;
  onControlChange: (index: number, field: keyof InternalControl, value: string | string[]) => void;
  onProcedureChange: (index: number, field: keyof RiskAssessmentProcedure, value: string) => void;
  onAddControl: () => void;
  onRemoveControl: (index: number) => void;
  onAddProcedure: () => void;
  onRemoveProcedure: (index: number) => void;
  onSubmit?: () => void;
  onSaveDraft?: () => void;
  onCancel?: () => void;
}

export function AuditFormCombined({
  controls,
  procedures,
  onControlChange,
  onProcedureChange,
  onAddControl,
  onRemoveControl,
  onAddProcedure,
  onRemoveProcedure,
  onSubmit,
  onSaveDraft,
  onCancel
}: AuditFormCombinedProps) {
  // Ensure all props have safe defaults
  const safeControls = Array.isArray(controls) ? controls : [];
  const safeProcedures = Array.isArray(procedures) ? procedures : [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Form 5.09</h1>
          <p className="text-lg text-gray-600">
            Understanding the Entity and its Internal Control
          </p>
        </div>

        
        <InternalControlsSection
          controls={safeControls}
          onChange={onControlChange}
          onAdd={onAddControl}
          onRemove={onRemoveControl}
        />
        
        <RiskAssessmentSection
          procedures={safeProcedures}
          onChange={onProcedureChange}
          onAdd={onAddProcedure}
          onRemove={onRemoveProcedure}
        />

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <button
                type="button"
                onClick={onSaveDraft}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
              >
                Cancel
              </button>
            </div>
            
            <button
              type="button"
              onClick={onSubmit}
              className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuditFormCombined;
