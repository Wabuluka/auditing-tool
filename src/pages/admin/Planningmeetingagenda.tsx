import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

interface Attendee {
  id: string;
  name: string;
  title: string;
  organization: string;
  type: 'client' | 'auditor';
}

interface AgendaItem {
  id: string;
  title: string;
  description?: string;
  subItems?: string[];
  notes: string;
  completed: boolean;
}

interface FormData {
  meetingDate: string;
  venue: string;
  preparedBy: string;
  preparedDate: string;
}

const PlanningMeetingAgenda: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    meetingDate: '',
    venue: '',
    preparedBy: '',
    preparedDate: '',
  });

  const [attendees, setAttendees] = useState<Attendee[]>([
    { id: '1', name: '', title: '', organization: '', type: 'client' },
    { id: '2', name: '', title: '', organization: '', type: 'auditor' },
  ]);

  const [agendaItems, setAgendaItems] = useState<AgendaItem[]>([
    {
      id: '1',
      title: '1. Introductions',
      notes: '',
      completed: false,
    },
    {
      id: '2',
      title: '2. Business Performance',
      description: 'Discussion on business developments and performance',
      subItems: [
        'Developments during the year',
        'Changes to accounting and finance systems and personnel',
        'Results for the year',
        'Outlook for the next year',
        'Other critical business factors',
      ],
      notes: '',
      completed: false,
    },
    {
      id: '3',
      title: '3. Critical Audit Areas',
      description: 'Key areas requiring focus during the audit',
      subItems: [
        'Revenue',
        'Management override of controls - journal entries and bank reconciliations',
        'Recoverability of receivables',
        'Existence and valuation of inventory',
        'Completeness of trade payables',
        'Going concern',
      ],
      notes: '',
      completed: false,
    },
    {
      id: '4',
      title: '4. Prior Year Internal Controls Observations Status',
      description: 'Update on implementation of prior year recommendations',
      notes: '',
      completed: false,
    },
    {
      id: '5',
      title: '5. Update on Compliance with Regulatory Requirements',
      description: 'Discussion on compliance matters',
      notes: '',
      completed: false,
    },
    {
      id: '6',
      title: '6. Other Audit Areas for Confirmation',
      description: 'Additional areas requiring management input',
      subItems: [
        'Banking and financing arrangements',
        'Going concern',
        'Related party transactions and balances',
        'Fraud',
      ],
      notes: '',
      completed: false,
    },
    {
      id: '7',
      title: '7. New Regulations and Standards',
      description: 'Discussion on new accounting standards and regulatory changes',
      notes: '',
      completed: false,
    },
    {
      id: '8',
      title: '8. Audit Timetable',
      description: 'Key dates and milestones for the audit',
      notes: '',
      completed: false,
    },
    {
      id: '9',
      title: '9. Any Other Business (AOB)',
      notes: '',
      completed: false,
    },
  ]);

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addAttendee = (type: 'client' | 'auditor') => {
    setAttendees((prev) => [
      ...prev,
      { id: Date.now().toString(), name: '', title: '', organization: '', type },
    ]);
  };

  const removeAttendee = (id: string) => {
    setAttendees((prev) => prev.filter((attendee) => attendee.id !== id));
  };

  const handleAttendeeChange = (id: string, field: keyof Attendee, value: string) => {
    setAttendees((prev) =>
      prev.map((attendee) =>
        attendee.id === id ? { ...attendee, [field]: value } : attendee
      )
    );
  };

  const handleAgendaItemToggle = (id: string) => {
    setAgendaItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAgendaItemNotes = (id: string, notes: string) => {
    setAgendaItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, notes } : item
      )
    );
  };

  // Handle files change
  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  const calculateProgress = () => {
    const total = agendaItems.length;
    const completed = agendaItems.filter((item) => item.completed).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const handleSave = () => {
    console.log('Saving planning meeting agenda:', { formData, attendees, agendaItems, uploadedFiles });
    alert('Planning Meeting Agenda saved successfully!');
  };

  const handleSubmit = () => {
    console.log('Submitting planning meeting agenda:', { formData, attendees, agendaItems, uploadedFiles });
    alert('Planning Meeting Agenda submitted for review!');
  };

  const handleGenerateMinutes = () => {
    console.log('Generating meeting minutes from agenda');
    alert('Meeting minutes template generated!');
  };

  const progress = calculateProgress();
  const clientAttendees = attendees.filter((a) => a.type === 'client');
  const auditorAttendees = attendees.filter((a) => a.type === 'auditor');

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
              <h1 className="text-3xl font-semibold text-[#003057]">Planning Meeting Agenda</h1>
              <p className="text-sm text-gray-600 mt-2">
                Communication with Those Charged with Governance - ISA 260 (Revised) Paragraph 15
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

        {/* ISA 260 Reference */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-700">
            <strong>ISA 260 (Revised) - Communication with Those Charged with Governance:</strong> This
            agenda template ensures proper communication of audit matters as required by International
            Standards on Auditing.
          </p>
        </div>

        {/* Meeting Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Meeting Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Date</label>
              <input
                type="date"
                name="meetingDate"
                value={formData.meetingDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Meeting location"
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
          </div>
        </div>

        {/* Client Attendees */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">Client Attendees</h2>
            <button
              onClick={() => addAttendee('client')}
              className="px-4 py-2 bg-[#003057] text-white rounded-md hover:bg-[#002040] transition-colors text-sm"
            >
              + Add Client Attendee
            </button>
          </div>
          <div className="space-y-3">
            {clientAttendees.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No client attendees added yet</p>
            ) : (
              clientAttendees.map((attendee, index) => (
                <div key={attendee.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-medium text-gray-900">Client Attendee {index + 1}</h3>
                    <button
                      onClick={() => removeAttendee(attendee.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        value={attendee.name}
                        onChange={(e) => handleAttendeeChange(attendee.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={attendee.title}
                        onChange={(e) => handleAttendeeChange(attendee.id, 'title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="e.g., CFO, Finance Manager"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Organization
                      </label>
                      <input
                        type="text"
                        value={attendee.organization}
                        onChange={(e) =>
                          handleAttendeeChange(attendee.id, 'organization', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Client organization"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Auditor Attendees */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">Auditor Attendees</h2>
            <button
              onClick={() => addAttendee('auditor')}
              className="px-4 py-2 bg-[#003057] text-white rounded-md hover:bg-[#002040] transition-colors text-sm"
            >
              + Add Auditor Attendee
            </button>
          </div>
          <div className="space-y-3">
            {auditorAttendees.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No auditor attendees added yet</p>
            ) : (
              auditorAttendees.map((attendee, index) => (
                <div key={attendee.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-medium text-gray-900">Auditor Attendee {index + 1}</h3>
                    <button
                      onClick={() => removeAttendee(attendee.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        value={attendee.name}
                        onChange={(e) => handleAttendeeChange(attendee.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={attendee.title}
                        onChange={(e) => handleAttendeeChange(attendee.id, 'title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="e.g., Audit Partner, Senior Auditor"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Organization
                      </label>
                      <input
                        type="text"
                        value={attendee.organization}
                        onChange={(e) =>
                          handleAttendeeChange(attendee.id, 'organization', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Audit firm"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Agenda Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">
            Matters for Discussion
          </h2>
          <div className="space-y-4">
            {agendaItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => handleAgendaItemToggle(item.id)}
                    className="mt-1 w-5 h-5 text-[#0066CC] border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-base">{item.title}</h3>
                        {item.description && (
                          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        )}
                        {item.subItems && item.subItems.length > 0 && (
                          <ul className="mt-2 space-y-1">
                            {item.subItems.map((subItem, idx) => (
                              <li key={idx} className="text-sm text-gray-700 flex items-start">
                                <span className="text-[#0066CC] mr-2">•</span>
                                <span>{subItem}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {item.completed && (
                        <span className="ml-3 inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                          Discussed
                        </span>
                      )}
                    </div>
                    <div className="mt-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Clearance Notes / Comments
                      </label>
                      <textarea
                        value={item.notes}
                        onChange={(e) => handleAgendaItemNotes(item.id, e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Add discussion notes, comments, or action items..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* File Upload Component - Meeting Supporting Documents */}
        <div className="mb-6">
          <FileUpload
            title="Meeting Supporting Documents"
            description="Presentations, handouts, financial reports, or other materials for the planning meeting"
            isOptional={true}
            maxFiles={15}
            onFilesChange={handleFilesChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={handleGenerateMinutes}
            className="px-6 py-2 border border-[#003057] text-[#003057] rounded-md hover:bg-gray-50 transition-colors"
          >
            Generate Meeting Minutes
          </button>
          <div className="flex gap-3">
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
              Finalize Agenda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanningMeetingAgenda;