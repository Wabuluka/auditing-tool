import React, { useState } from 'react';
import {useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';


interface TeamMember {
  id: string;
  name: string;
  role: string;
  present: boolean;
  independenceConfirmed: boolean;
}

interface AgendaItem {
  id: string;
  title: string;
  description?: string;
  subItems?: string[];
  isaReference?: string;
  notes: string;
  completed: boolean;
}

interface FormData {
  reference: string;
  meetingDate: string;
  venue: string;
  preparedBy: string;
  preparedDate: string;
}

const TeamBriefingAgenda: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    reference: '',
    meetingDate: '',
    venue: '',
    preparedBy: '',
    preparedDate: '',
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: '1', name: '', role: 'Audit Partner', present: false, independenceConfirmed: false },
    { id: '2', name: '', role: 'EQCR Partner/Safeguard Reviewer', present: false, independenceConfirmed: false },
    { id: '3', name: '', role: 'Manager', present: false, independenceConfirmed: false },
    { id: '4', name: '', role: 'Senior', present: false, independenceConfirmed: false },
    { id: '5', name: '', role: 'IT Specialist', present: false, independenceConfirmed: false },
    { id: '6', name: '', role: 'Team Member', present: false, independenceConfirmed: false },
  ]);

  const [agendaItems, setAgendaItems] = useState<AgendaItem[]>([
    {
      id: '1',
      title: '1. Introductions',
      description: 'The meeting was kicked off with introduction of the current year audit team as documented above.',
      notes: '',
      completed: false,
    },
    {
      id: '2',
      title: '2. Background to the Client Operations',
      subItems: [
        'Products and services offered',
        'Location',
        'Key management and personnel',
        'Changes/developments from the previous year',
        'Control environment including IT',
      ],
      notes: '',
      completed: false,
    },
    {
      id: '3',
      title: '3. Feedback from Prior Year Audit',
      description: 'Including matters brought forward, brought forward errors and significant management letter issues',
      isaReference: 'ISA 510 Initial Engagements - Opening Balance, Paragraphs 5 and 6',
      notes: '',
      completed: false,
    },
    {
      id: '4',
      title: '4. Preliminary Analytical Review',
      notes: '',
      completed: false,
    },
    {
      id: '5',
      title: '5. Materiality',
      notes: '',
      completed: false,
    },
    {
      id: '6',
      title: '6. Critical Audit Risk Areas',
      subItems: [
        'Audit of opening balance',
        'Presumed risk of fraud in relation to revenue recognition - [Understatement of income]',
        'Management override of controls - journal entries and bank reconciliations',
        'Accounting Estimates',
        'Recoverability of receivables',
        'Existence and valuation of inventory',
        'Completeness of trade payables',
        'Going concern',
      ],
      notes: '',
      completed: false,
    },
    {
      id: '7',
      title: '7. Fraud Risk Assessment and Engagement Team Fraud Brainstorming',
      description: 'Including related party transactions and rationale for significant unusual transactions',
      notes: '',
      completed: false,
    },
    {
      id: '8',
      title: '8. IT Systems Conclusions',
      notes: '',
      completed: false,
    },
    {
      id: '9',
      title: '9. Planning for Use of Experts',
      description: 'Including valuation experts and other third party confirmations',
      notes: '',
      completed: false,
    },
    {
      id: '10',
      title: '10. Tax and Secretarial File Review',
      description: 'And other specific regulatory matters',
      subItems: ['Corporation tax status', 'Secretarial status'],
      notes: '',
      completed: false,
    },
    {
      id: '11',
      title: '11. New Regulations and Standards',
      notes: '',
      completed: false,
    },
    {
      id: '12',
      title: '12. Audit Timetable',
      description: 'Including booking of reviews (partner and EQCR/Safeguard Reviewer)',
      notes: '',
      completed: false,
    },
    {
      id: '13',
      title: '13. Staff Independence Confirmations',
      isaReference: 'ISA 220 (Revised) Quality Management for an Audit of Financial Statements - Paragraph 21',
      notes: '',
      completed: false,
    },
    {
      id: '14',
      title: '14. Experience',
      isaReference: 'ISA 220 (Revised) Quality Management for an Audit of Financial Statements',
      notes: '',
      completed: false,
    },
    {
      id: '15',
      title: '15. Plan for Communicating Team Discussion to Missing Team Members',
      notes: '',
      completed: false,
    },
    {
      id: '16',
      title: '16. Any Other Business (AOB)',
      notes: '',
      completed: false,
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addTeamMember = () => {
    setTeamMembers((prev) => [
      ...prev,
      { id: Date.now().toString(), name: '', role: '', present: false, independenceConfirmed: false },
    ]);
  };

  const removeTeamMember = (id: string) => {
    setTeamMembers((prev) => prev.filter((member) => member.id !== id));
  };

  const handleTeamMemberChange = (
    id: string,
    field: keyof TeamMember,
    value: string | boolean
  ) => {
    setTeamMembers((prev) =>
      prev.map((member) => (member.id === id ? { ...member, [field]: value } : member))
    );
  };

  const handleAgendaItemToggle = (id: string) => {
    setAgendaItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAgendaItemNotes = (id: string, notes: string) => {
    setAgendaItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, notes } : item))
    );
  };

  const calculateProgress = () => {
    const total = agendaItems.length;
    const completed = agendaItems.filter((item) => item.completed).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const handleSave = () => {
    console.log('Saving team briefing agenda:', { formData, teamMembers, agendaItems });
    alert('Team Briefing Agenda saved successfully!');
  };

  const handleSubmit = () => {
    console.log('Submitting team briefing agenda:', { formData, teamMembers, agendaItems });
    alert('Team Briefing Agenda submitted for review!');
  };

  const handleGenerateMinutes = () => {
    console.log('Generating meeting minutes from agenda');
    alert('Team briefing minutes template generated!');
  };

  const progress = calculateProgress();
  const presentMembers = teamMembers.filter((m) => m.present).length;
  const independenceConfirmed = teamMembers.filter((m) => m.independenceConfirmed).length;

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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Planning Dashboard
              </button>
              <h1 className="text-3xl font-semibold text-[#003057]">
                Team Briefing & Internal Planning Agenda
              </h1>
              <p className="text-sm text-gray-600 mt-2">
                Internal audit team planning and briefing session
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

        {/* ISA References Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-700">
            <strong>Key ISA References:</strong>
          </p>
          <ul className="text-sm text-gray-700 mt-2 space-y-1">
            <li>
              • ISA 220 (Revised) - Quality Management: Audit partner is responsible for overall
              quality (Paragraph 9)
            </li>
            <li>• ISA 510 - Initial Engagements: Opening balance considerations</li>
            <li>• ISA 240 - Fraud: Revenue recognition, management override, accounting estimates</li>
          </ul>
        </div>

        {/* Meeting Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Meeting Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
              <input
                type="text"
                name="reference"
                value={formData.reference}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Meeting reference"
              />
            </div>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Prepared
              </label>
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

        {/* Team Members */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-semibold text-[#003057]">Audit Team Attendees</h2>
              <p className="text-sm text-gray-600 mt-1">
                Present: {presentMembers}/{teamMembers.length} | Independence Confirmed:{' '}
                {independenceConfirmed}/{teamMembers.length}
              </p>
            </div>
            <button
              onClick={addTeamMember}
              className="px-4 py-2 bg-[#003057] text-white rounded-md hover:bg-[#002040] transition-colors text-sm"
            >
              + Add Team Member
            </button>
          </div>

          <div className="space-y-3">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-medium text-gray-900">
                    {member.role || `Team Member ${index + 1}`}
                  </h3>
                  {index >= 6 && (
                    <button
                      onClick={() => removeTeamMember(member.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={member.name}
                      onChange={(e) => handleTeamMemberChange(member.id, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <input
                      type="text"
                      value={member.role}
                      onChange={(e) => handleTeamMemberChange(member.id, 'role', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="e.g., Senior Auditor"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={member.present}
                        onChange={(e) =>
                          handleTeamMemberChange(member.id, 'present', e.target.checked)
                        }
                        className="w-4 h-4 text-[#0066CC] border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Present at meeting</span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={member.independenceConfirmed}
                    onChange={(e) =>
                      handleTeamMemberChange(member.id, 'independenceConfirmed', e.target.checked)
                    }
                    className="w-4 h-4 text-[#0066CC] border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="text-sm text-gray-700">
                    Independence confirmed (ISA 220 Revised - Paragraph 21)
                  </label>
                </div>

                {member.role === 'Audit Partner' && (
                  <p className="text-xs text-blue-600 mt-2">
                    ISA 220 (Revised) Paragraph 9: Responsible for overall quality
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Agenda Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Matters for Discussion</h2>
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
                        {item.isaReference && (
                          <p className="text-xs text-blue-600 mt-1 font-medium">
                            Reference: {item.isaReference}
                          </p>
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
                        placeholder="Add discussion notes, decisions made, or action items..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Audit Areas Detail */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">
            Critical Audit Risk Areas - ISA References
          </h2>
          <div className="space-y-3 text-sm">
            <div className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50">
              <h3 className="font-semibold text-gray-900">Audit of Opening Balance</h3>
              <p className="text-xs text-blue-600 mt-1">
                ISA 510 Initial Engagements - Opening Balance, Paragraph 6(c)(ii)
              </p>
            </div>

            <div className="border-l-4 border-red-500 pl-4 py-2 bg-red-50">
              <h3 className="font-semibold text-gray-900">
                Presumed Risk of Fraud - Revenue Recognition
              </h3>
              <p className="text-gray-700 mt-1">[Understatement of income]</p>
              <p className="text-xs text-red-600 mt-1">
                ISA 240 Paragraph 26 - Test basis of revenue recognition
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4 py-2 bg-yellow-50">
              <h3 className="font-semibold text-gray-900">Management Override of Controls</h3>
              <p className="text-gray-700 mt-1">
                Journal entries and bank reconciliations tested for approval
              </p>
              <p className="text-xs text-yellow-600 mt-1">
                ISA 240 Paragraphs 32 and 33(c)
              </p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4 py-2 bg-purple-50">
              <h3 className="font-semibold text-gray-900">Accounting Estimates</h3>
              <p className="text-xs text-purple-600 mt-1">ISA 240 Paragraph 33(b)</p>
            </div>
          </div>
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
              Finalize Briefing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamBriefingAgenda;
