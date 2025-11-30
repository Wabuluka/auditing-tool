import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';

interface SystemNote {
  id: string;
  ref: string;
  subject: string;
  description: string;
  keyControls: string;
  risks: string;
  auditApproach: string;
  completed: boolean;
}

interface FormData {
  scheduleRef: string;
  period: string;
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  clientName: string;
}

const SystemNotes: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    scheduleRef: '5.12',
    period: '',
    preparedBy: '',
    preparedDate: '',
    reviewedBy: '',
    reviewedDate: '',
    clientName: '',
  });

  const [systemNotes, setSystemNotes] = useState<SystemNote[]>([
    {
      id: '1',
      ref: '5.12/1',
      subject: 'Purchase System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '2',
      ref: '5.12/2',
      subject: 'Sales System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '3',
      ref: '5.12/2M',
      subject: 'Overseas Sales System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '4',
      ref: '5.12/3',
      subject: 'Property, Plant and Equipment System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '5',
      ref: '5.12/4',
      subject: 'Cash and Bank System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '6',
      ref: '5.12/5',
      subject: 'Payroll System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '7',
      ref: '5.12/6',
      subject: 'Inventory System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '8',
      ref: '5.12/7',
      subject: 'Receivables and Credit Control System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '9',
      ref: '5.12/8',
      subject: 'Payables and Payments System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
    {
      id: '10',
      ref: '5.12/9',
      subject: 'General Ledger and Financial Reporting System Notes',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSystemNoteChange = (
    id: string,
    field: keyof SystemNote,
    value: string | boolean
  ) => {
    setSystemNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, [field]: value } : note))
    );
  };

  const addSystemNote = () => {
    const newId = (systemNotes.length + 1).toString();
    const newNote: SystemNote = {
      id: newId,
      ref: `5.12/${systemNotes.length + 1}`,
      subject: '',
      description: '',
      keyControls: '',
      risks: '',
      auditApproach: '',
      completed: false,
    };
    setSystemNotes((prev) => [...prev, newNote]);
  };

  const removeSystemNote = (id: string) => {
    if (systemNotes.length > 1) {
      setSystemNotes((prev) => prev.filter((note) => note.id !== id));
    }
  };

  const calculateProgress = () => {
    const completed = systemNotes.filter((note) => note.completed).length;
    return systemNotes.length > 0 ? Math.round((completed / systemNotes.length) * 100) : 0;
  };

  const handleSave = () => {
    console.log('Saving system notes:', { formData, systemNotes });
    alert('System Notes saved successfully!');
  };

  const handleSubmit = () => {
    console.log('Submitting system notes:', { formData, systemNotes });
    alert('System Notes submitted for review!');
  };

  const progress = calculateProgress();

  return (
    <div className="min-h-screen bg-white">
        <VisualScrollStepper />
      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-semibold text-[#003057]">System Notes</h1>
              <p className="text-sm text-gray-600 mt-2">
                Documentation of accounting systems, processes and controls
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-1">Progress</div>
              <div className="text-2xl font-bold text-[#003057]">{progress}%</div>
            </div>
          </div>

          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-4">
            <div
              className="h-full bg-[#0066CC] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Key Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-2">KEY</h2>
          <p className="text-sm text-gray-700">
            <strong>KC</strong> - Key Controls: Controls that are critical to the operation of the
            system and upon which the auditor may wish to place reliance.
          </p>
        </div>

        {/* Header Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Document Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Schedule Reference
              </label>
              <input
                type="text"
                name="scheduleRef"
                value={formData.scheduleRef}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 5.12"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Period Ended
              </label>
              <input
                type="text"
                name="period"
                value={formData.period}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 31st December 2024"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client Name
              </label>
              <input
                type="text"
                name="clientName"
                value={formData.clientName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Client name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prepared By</label>
              <input
                type="text"
                name="preparedBy"
                value={formData.preparedBy}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Prepared</label>
              <input
                type="date"
                name="preparedDate"
                value={formData.preparedDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reviewed By</label>
              <input
                type="text"
                name="reviewedBy"
                value={formData.reviewedBy}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Reviewer name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Reviewed</label>
              <input
                type="date"
                name="reviewedDate"
                value={formData.reviewedDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* System Notes */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">System Notes</h2>
            <button
              onClick={addSystemNote}
              className="px-4 py-2 bg-[#003057] text-white rounded-md hover:bg-[#002040] transition-colors text-sm"
            >
              + Add System Note
            </button>
          </div>

          <div className="space-y-6">
            {systemNotes.map((note, index) => (
              <div
                key={note.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={note.completed}
                      onChange={(e) =>
                        handleSystemNoteChange(note.id, 'completed', e.target.checked)
                      }
                      className="w-5 h-5 text-[#0066CC] border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {note.subject || `System Note ${index + 1}`}
                      </h3>
                      <p className="text-sm text-gray-600">Reference: {note.ref}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {note.completed && (
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                        Completed
                      </span>
                    )}
                    {index >= 10 && (
                      <button
                        onClick={() => removeSystemNote(note.id)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reference
                    </label>
                    <input
                      type="text"
                      value={note.ref}
                      onChange={(e) => handleSystemNoteChange(note.id, 'ref', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="e.g., 5.12/1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={note.subject}
                      onChange={(e) => handleSystemNoteChange(note.id, 'subject', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="e.g., Purchase System Notes"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      System Description
                    </label>
                    <textarea
                      value={note.description}
                      onChange={(e) =>
                        handleSystemNoteChange(note.id, 'description', e.target.value)
                      }
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Describe the system, including the process flow, key personnel involved, authorization procedures, and how transactions are recorded..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Key Controls (KC)
                    </label>
                    <textarea
                      value={note.keyControls}
                      onChange={(e) =>
                        handleSystemNoteChange(note.id, 'keyControls', e.target.value)
                      }
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Document the key controls within the system. Include authorization controls, segregation of duties, reconciliations, access controls, etc..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Risks Identified
                    </label>
                    <textarea
                      value={note.risks}
                      onChange={(e) => handleSystemNoteChange(note.id, 'risks', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Identify risks associated with the system, including potential for errors, fraud, or control weaknesses..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Audit Approach
                    </label>
                    <textarea
                      value={note.auditApproach}
                      onChange={(e) =>
                        handleSystemNoteChange(note.id, 'auditApproach', e.target.value)
                      }
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Document the planned audit approach, including whether to test controls, substantive testing procedures, sample sizes, etc..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mb-6">
          <button
            onClick={() => navigate('/admin/audit-planning')}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 border border-[#003057] text-[#003057] rounded-md hover:bg-gray-50 transition-colors"
          >
            Save Draft
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-[#003057] text-white rounded-md hover:bg-[#002040] transition-colors"
          >
            Submit for Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemNotes;
