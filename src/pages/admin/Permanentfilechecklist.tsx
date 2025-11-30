import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';


interface ChecklistItem {
  id: string;
  itemNumber: number;
  description: string;
  currentYear: 'N/A' | 'U' | 'X' | '';
  priorYear: 'N/A' | 'U' | 'X' | '';
  comments: string;
}

interface ChecklistSection {
  id: string;
  title: string;
  items: ChecklistItem[];
}

interface FormData {
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  currentYearPeriod: string;
  priorYearPeriod: string;
}

const PermanentFileChecklist: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    preparedBy: '',
    preparedDate: '',
    reviewedBy: '',
    reviewedDate: '',
    currentYearPeriod: '',
    priorYearPeriod: '',
  });

  const [sections, setSections] = useState<ChecklistSection[]>([
    {
      id: 'general',
      title: 'Section 1: General Information',
      items: [
        {
          id: 'g1',
          itemNumber: 1,
          description: 'Update details of all client locations.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'g2',
          itemNumber: 2,
          description: 'Update organisation chart and details of principal contacts.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'g3',
          itemNumber: 3,
          description: 'Update the description of business, activities and relevant business and market information.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'g4',
          itemNumber: 4,
          description: 'Update the documentation of accounting and internal control review including the governance structure.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'g5',
          itemNumber: 5,
          description: 'Update changes in accounting policies including changes in estimates for depreciation, impairment provisions and obsolete stock.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'g6',
          itemNumber: 6,
          description: 'File copies of latest management letter with client comments.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
      ],
    },
    {
      id: 'statutory',
      title: 'Section 2 and 3: Statutory and Other Information',
      items: [
        {
          id: 's1',
          itemNumber: 7,
          description: 'File updated copies of the MemArts and other shareholders / partnership agreements amended / executed during the year.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 's2',
          itemNumber: 8,
          description: "Update extracts of directors' / shareholders' meetings' minutes of continuing audit significance and file copies of all special resolutions passed during the year.",
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 's3',
          itemNumber: 9,
          description: 'File copies of debentures / charges created / discharged during the year.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
      ],
    },
    {
      id: 'audit',
      title: 'Section 4: Audit Information',
      items: [
        {
          id: 'a1',
          itemNumber: 10,
          description: 'Verify the audit engagement letter and ensure that it is still relevant. If not, record significant issues on "Points to Partner". File amended copy of engagement letter.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'a2',
          itemNumber: 11,
          description: 'Update standing instructions and information on revised bank mandates and signatories.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
      ],
    },
    {
      id: 'legal',
      title: 'Section 5: Legal Agreements',
      items: [
        {
          id: 'l1',
          itemNumber: 12,
          description: 'File copies of all leases, property titles and other agreements and title documents of continuing audit importance and remove documents not required.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'l2',
          itemNumber: 13,
          description: "Update directors' service agreements, pension fund trust deeds and changes in statutes applicable to the client.",
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'l3',
          itemNumber: 14,
          description: 'Update information on guarantees, indemnities and other contingent liabilities.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
      ],
    },
    {
      id: 'group',
      title: 'Section 6: Group Information',
      items: [
        {
          id: 'gr1',
          itemNumber: 15,
          description: 'File or update the group structure details.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'gr2',
          itemNumber: 16,
          description: 'File or update the list of subsidiary and associated companies showing the percentage of shares held and their auditors.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'gr3',
          itemNumber: 17,
          description: 'Update details of nominee shareholding and declaration of trust.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'gr4',
          itemNumber: 18,
          description: 'Update standard consolidation journal entries and other historical consolidation information.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
        {
          id: 'gr5',
          itemNumber: 19,
          description: 'File and update group accounting instruction of continuing audit importance.',
          currentYear: '',
          priorYear: '',
          comments: '',
        },
      ],
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (
    sectionId: string,
    itemId: string,
    field: 'currentYear' | 'priorYear' | 'comments',
    value: string
  ) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item
              ),
            }
          : section
      )
    );
  };

  const calculateProgress = () => {
    const allItems = sections.flatMap((section) => section.items);
    const completedItems = allItems.filter((item) => item.currentYear !== '').length;
    return allItems.length > 0 ? Math.round((completedItems / allItems.length) * 100) : 0;
  };

  const getStatusCounts = () => {
    const allItems = sections.flatMap((section) => section.items);
    return {
      updated: allItems.filter((item) => item.currentYear === 'U').length,
      notUpdated: allItems.filter((item) => item.currentYear === 'X').length,
      notApplicable: allItems.filter((item) => item.currentYear === 'N/A').length,
      total: allItems.length,
    };
  };

  const handleSave = () => {
    console.log('Saving permanent file checklist:', { formData, sections });
    alert('Permanent File Checklist saved successfully!');
  };

  const handleSubmit = () => {
    console.log('Submitting permanent file checklist:', { formData, sections });
    alert('Permanent File Checklist submitted for review!');
  };

  const progress = calculateProgress();
  const statusCounts = getStatusCounts();

  return (
    <div className="min-h-screen bg-white">
        <VisualScrollStepper />
      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <button
                onClick={() => navigate('/admin/audit-planning')}
                className="text-[#003057] hover:text-[#002040] mb-2 flex items-center text-sm"
              >
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Planning Dashboard
              </button>
              <h1 className="text-3xl font-semibold text-[#003057]">
                Permanent Audit File Review Checklist
              </h1>
              <p className="text-sm text-gray-600 mt-2">
                Minimum documentation requirements for the client's permanent file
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

        {/* Objective */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-2">Objective</h2>
          <p className="text-sm text-gray-700 mb-3">
            The purpose of this Permanent File Checklist is to set out the minimum documentation that
            should be included in the client's permanent file.
          </p>
          <p className="text-sm text-gray-700">
            The original working papers in the permanent file must be updated at each audit.
            Superseded information should be transferred either to the current year's Audit File or to
            the Correspondence File (if relevant to the company's history).
          </p>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-[#003057] mb-4">Status Legend</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-gray-600">N/A</span>
              </div>
              <div>
                <div className="font-medium text-gray-900">Not Applicable</div>
                <div className="text-xs text-gray-600">Information not applicable</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-green-700">U</span>
              </div>
              <div>
                <div className="font-medium text-gray-900">Updated</div>
                <div className="text-xs text-gray-600">Information updated</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-red-700">X</span>
              </div>
              <div>
                <div className="font-medium text-gray-900">Not Updated</div>
                <div className="text-xs text-gray-600">Information not updated</div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-[#003057] mb-4">Status Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{statusCounts.updated}</div>
              <div className="text-sm text-gray-600">Updated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{statusCounts.notUpdated}</div>
              <div className="text-sm text-gray-600">Not Updated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-600">{statusCounts.notApplicable}</div>
              <div className="text-sm text-gray-600">Not Applicable</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#003057]">{statusCounts.total}</div>
              <div className="text-sm text-gray-600">Total Items</div>
            </div>
          </div>
        </div>

        {/* Review Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Review Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Year Period
              </label>
              <input
                type="text"
                name="currentYearPeriod"
                value={formData.currentYearPeriod}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 2024/2025"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prior Year Period
              </label>
              <input
                type="text"
                name="priorYearPeriod"
                value={formData.priorYearPeriod}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 2023/2024"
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

        {/* Checklist Sections */}
        {sections.map((section) => (
          <div
            key={section.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6"
          >
            <h2 className="text-xl font-semibold text-[#003057] mb-4">{section.title}</h2>
            <div className="space-y-4">
              {section.items.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="mb-3">
                    <div className="flex items-start">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#003057] text-white text-sm font-semibold mr-3 flex-shrink-0">
                        {item.itemNumber}
                      </span>
                      <p className="text-sm font-medium text-gray-900 flex-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Current Year ({formData.currentYearPeriod || 'Current'})
                      </label>
                      <select
                        value={item.currentYear}
                        onChange={(e) =>
                          handleItemChange(
                            section.id,
                            item.id,
                            'currentYear',
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      >
                        <option value="">Select Status</option>
                        <option value="N/A">N/A - Not Applicable</option>
                        <option value="U">U - Updated</option>
                        <option value="X">X - Not Updated</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Prior Year ({formData.priorYearPeriod || 'Prior'})
                      </label>
                      <select
                        value={item.priorYear}
                        onChange={(e) =>
                          handleItemChange(
                            section.id,
                            item.id,
                            'priorYear',
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      >
                        <option value="">Select Status</option>
                        <option value="N/A">N/A - Not Applicable</option>
                        <option value="U">U - Updated</option>
                        <option value="X">X - Not Updated</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      {item.currentYear && (
                        <div className="w-full">
                          <div className="text-xs font-medium text-gray-700 mb-1">Status</div>
                          <div
                            className={`px-3 py-2 rounded-md text-sm font-medium text-center ${
                              item.currentYear === 'U'
                                ? 'bg-green-100 text-green-800'
                                : item.currentYear === 'X'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {item.currentYear === 'U'
                              ? 'Updated'
                              : item.currentYear === 'X'
                              ? 'Not Updated'
                              : 'Not Applicable'}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Comments / Notes
                    </label>
                    <textarea
                      value={item.comments}
                      onChange={(e) =>
                        handleItemChange(section.id, item.id, 'comments', e.target.value)
                      }
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Add any comments, notes, or references..."
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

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

export default PermanentFileChecklist;
