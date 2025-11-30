import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { auditChecklistApi } from '../../lib/api';
import type { AuditChecklistAPIPayload } from '../../Types/auditChecklist';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';
import { YesNoSelect } from '../../components/ui/yes-no-select';

interface ChecklistItem {
  id: string;
  title: string;
  description?: string;
  reference: string;
  status: 'YES' | 'NO' | 'NA' | '';
  notes: string;
  files?: File[];
  link?: string;
}

interface ChecklistSection {
  id: string;
  title: string;
  items: ChecklistItem[];
}

interface FormData {
  client: string;
  engagement: string;
  firm: string;
  preparedBy: string;
  preparedDate: string;
  periodEnded: string;
  reviewedBy: string;
  reviewedDate: string;
  date: string;
  initials: string;
  preparerTitle: string;
  preparerSignature: string;
  preparerSignatureDate: string;
  reviewerTitle: string;
  reviewerSignature: string;
  reviewerSignatureDate: string;
  auditOpinionText: string;
}

const PlanningChecklist: React.FC = () => {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showDraftModal, setShowDraftModal] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    client: '',
    auditOpinionText: 'We are responsible for forming and expressing an opinion on whether the financial statements are prepared and presented fairly, in all material respects, in accordance with the [state framework] and national laws [state particular laws applicable to the organisation] and practice guidance as issued by ICPAU. Our audit does not relieve management or Those Charged With Governance, of their responsibilities.',
    engagement: '',
    firm: '',
    preparedBy: '',
    preparedDate: '',
    periodEnded: '',
    reviewedBy: '',
    reviewedDate: '',
    date: '',
    initials: '',
    preparerTitle: '',
    preparerSignature: '',
    preparerSignatureDate: '',
    reviewerTitle: '',
    reviewerSignature: '',
    reviewerSignatureDate: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const [sections, setSections] = useState<ChecklistSection[]>([
    {
      id: 'factors',
      title: '1. Factors affecting strategy',
      items: [
        {
          id: 'terms',
          title: 'Terms of engagement',
          description: 'Reference to the engagement letter',
          reference: '',
          status: '',
          notes: '',
        },
        {
          id: 'review-last-year',
          title: "Review of last year's file and points brought forward from last year",
          reference: 'Ref. 2.01',
          status: '',
          notes: '',
        },
        {
          id: 'correspondence',
          title: 'Review of correspondence and tax file',
          description: 'Provide for input of key issues from this review',
          reference: '',
          status: '',
          notes: '',
        },
        {
          id: 'business-environment',
          title: 'Review of business environment',
          reference: 'Ref. 2.02',
          status: '',
          notes: '',
        },
        {
          id: 'understanding-entity',
          title: 'Understanding the entity and its internal control',
          reference: 'Ref. 2.04',
          status: '',
          notes: '',
        },
        {
          id: 'internal-control-it',
          title: "Understanding the client's internal control and information technology system",
          reference: 'Ref 2.05',
          status: '',
          notes: '',
        },
        {
          id: 'analytical-review-1',
          title: 'Analytical review',
          reference: 'Ref 2.10',
          status: '',
          notes: '',
        },
        {
          id: 'risk-assessment',
          title: 'Risk assessment',
          reference: 'Ref 2.06',
          status: '',
          notes: '',
        },
        {
          id: 'audit-strategy-plan',
          title: 'Overall audit strategy and plan',
          reference: 'Ref 2.08',
          status: '',
          notes: '',
        },
        {
          id: 'audit-opinion',
          title: 'Audit Opinion',
          description: 'We are responsible for forming and expressing an opinion on whether the financial statements are prepared and presented fairly, in all material respects, in accordance with the [state framework] and national laws [state particular laws applicable to the organisation] and practice guidance as issued by ICPAU. Our audit does not relieve management or Those Charged With Governance, of their responsibilities.',
          reference: '',
          status: '',
          notes: '',
        },
      ],
    },
    {
      id: 'audit-strategy',
      title: '2. Audit strategy',
      items: [
        {
          id: 'materiality',
          title: 'Materiality',
          reference: 'Ref 2.09',
          status: '',
          notes: '',
        },
        {
          id: 'key-risks',
          title: 'Key audit risks and approach to assessing risk',
          reference: 'Ref 2.7',
          status: '',
          notes: '',
        },
        {
          id: 'sampling',
          title: 'Sampling techniques',
          reference: '2.10',
          status: '',
          notes: '',
        },
        {
          id: 'analytical-review-2',
          title: 'Analytical review',
          reference: '2.11 & 2.11.1',
          status: '',
          notes: '',
        },
        {
          id: 'tax',
          title: 'Tax',
          reference: '',
          status: '',
          notes: '',
        },
      ],
    },
    {
      id: 'administration',
      title: '3. Administration',
      items: [
        {
          id: 'allocation',
          title: 'Allocation of audit areas to the engagement team',
          description: 'Ref to client acceptance questionnaire',
          reference: '',
          status: '',
          notes: '',
        },
        {
          id: 'timetable',
          title: 'Timetable',
          reference: 'Ref 2.14',
          status: '',
          notes: '',
        },
        {
          id: 'other-matters',
          title: 'Other matters',
          description: 'Include a drop-down for documents such as planning minutes and engagement team discussions regarding fraud risk',
          reference: '',
          status: '',
          notes: '',
        },
      ],
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = (sectionId: string, itemId: string, status: 'YES' | 'NO' | 'NA') => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, status } : item
              ),
            }
          : section
      )
    );
  };

  const handleNotesChange = (sectionId: string, itemId: string, notes: string) => {
    // Count words (split by whitespace and filter empty strings)
    const wordCount = notes.trim().split(/\s+/).filter(word => word.length > 0).length;
    
    // Limit to 500 words
    if (wordCount > 500) {
      alert('Notes/Comments cannot exceed 500 words. Please shorten your text.');
      return;
    }
    
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, notes } : item
              ),
            }
          : section
      )
    );
  };

  const handleItemFileChange = (sectionId: string, itemId: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    // Validate file types - reject images and videos
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];
    
    const invalidFiles: string[] = [];
    const validFiles: File[] = [];
    
    Array.from(files).forEach(file => {
      // Check if file type starts with image/ or video/
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        invalidFiles.push(file.name);
      } else if (allowedTypes.includes(file.type) || file.name.match(/\.(pdf|doc|docx|xls|xlsx)$/i)) {
        validFiles.push(file);
      } else {
        invalidFiles.push(file.name);
      }
    });
    
    if (invalidFiles.length > 0) {
      alert(`The following files are not allowed (images and videos are not permitted):\n${invalidFiles.join(', ')}\n\nOnly PDF, Word, and Excel files are accepted.`);
      return;
    }
    
    if (validFiles.length > 0) {
      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                items: section.items.map((item) =>
                  item.id === itemId ? { ...item, files: validFiles } : item
                ),
              }
            : section
        )
      );
    }
  };

  const handleItemLinkChange = (sectionId: string, itemId: string, link: string) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, link } : item
              ),
            }
          : section
      )
    );
  };

  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  const calculateProgress = () => {
    const totalItems = sections.reduce((sum, section) => sum + section.items.length, 0);
    const completedItems = sections.reduce(
      (sum, section) => sum + section.items.filter((item) => item.status === 'YES').length,
      0
    );
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  };

  // Create mutation for submitting checklist
  const createChecklistMutation = useMutation({
    mutationFn: (data: AuditChecklistAPIPayload) => auditChecklistApi.createAuditChecklist(data),
    onSuccess: (response) => {
      setSubmitSuccess('Checklist submitted successfully!');
      setIsSubmitting(false);
      console.log('Checklist created:', response);
      // Optionally navigate or reset form
      setTimeout(() => {
        navigate('/admin/audit-planning');
      }, 2000);
    },
    onError: (error: Error) => {
      setSubmitError(error.message || 'Failed to submit checklist');
      setIsSubmitting(false);
    },
  });

  const handleSave = () => {
    // Validate minimum required fields for draft
    if (!formData.client || !formData.preparedDate || !formData.periodEnded) {
      setSubmitError('Please fill in at least Client, Prepared Date, and Period Ended to save as draft');
      return;
    }

    if (!formData.engagement) {
      setSubmitError('Please provide Engagement ID to save as draft');
      return;
    }

    if (!formData.firm) {
      setSubmitError('Please provide Firm ID to save as draft');
      return;
    }

    // Transform sections data to match API payload (same as handleSubmit)
    const checklistContent: { [key: string]: string } = {};
    
    sections.forEach((section) => {
      section.items.forEach((item) => {
        // Map item IDs to API field names
        const fieldMap: { [key: string]: string } = {
          'terms': 'terms_of_engagement',
          'review-last-year': 'review_last_year_file',
          'correspondence': 'review_correspondence_tax',
          'analytical-procedures': 'perform_analytical_procedures',
          'last-period': 'compare_figures_last_period',
          'budgets': 'compare_figures_budgets',
          'turnover-ratios': 'calculate_turnover_ratios',
          'working-papers': 'prepare_working_papers',
          'materiality-assessment': 'prepare_materiality_assessment',
          'related-parties': 'identify_related_parties',
          'laws-regulations': 'understand_laws_regulations',
          'minutes': 'obtain_read_minutes',
          'legal-letter': 'draft_legal_letter',
          'going-concern': 'assess_going_concern',
          'fraud-checklist': 'complete_fraud_checklist',
          'audit-opinion': 'identify_audit_opinion_type',
        };

        const apiFieldName = fieldMap[item.id];
        if (apiFieldName) {
          // Build content string with status, file references, and link
          const content = [
            `Status: ${item.status || 'Not Set'}`,
            item.files && item.files.length > 0 ? `Files: ${item.files.map(f => f.name).join(', ')}` : '',
            item.link ? `Link: ${item.link}` : ''
          ].filter(Boolean).join('\n');

          checklistContent[apiFieldName] = content;
        }
      });
    });

    // Build API payload with draft status
    const payload: AuditChecklistAPIPayload = {
      client: formData.client,
      prepared_date: formData.preparedDate,
      period_ended: formData.periodEnded,
      reviewed_date: formData.reviewedDate || formData.preparedDate, // Use prepared date if reviewed not set
      engagement: parseInt(formData.engagement),
      prepared_by: formData.preparedBy || '00000000-0000-0000-0000-000000000000', // Placeholder UUID if not set
      reviewed_by: formData.reviewedBy || '00000000-0000-0000-0000-000000000000', // Placeholder UUID if not set
      firm: formData.firm,
      planning_items: [],
      subject: 'Audit Planning Checklist (Draft)',
      objectives: 'To develop a suitable audit plan as required by International Standards on Auditing',
      conclusions: formData.preparerSignature || 'Draft - In Progress',
      ...checklistContent,
    };

    setIsSubmitting(true);
    setSubmitError(null);
    
    // Use the same create mutation for draft (backend can handle status)
    createChecklistMutation.mutate(payload);
  };

  const handleSubmit = () => {
    // Validate required fields
    if (!formData.client || !formData.preparedDate || !formData.periodEnded || !formData.reviewedDate) {
      setSubmitError('Please fill in all required fields: Client, Prepared Date, Period Ended, and Reviewed Date');
      return;
    }

    if (!formData.engagement) {
      setSubmitError('Please provide Engagement ID');
      return;
    }

    if (!formData.firm) {
      setSubmitError('Please provide Firm ID');
      return;
    }

    if (!formData.preparedBy || !formData.reviewedBy) {
      setSubmitError('Please provide Preparer and Reviewer information');
      return;
    }

    // Validate that all items have a status selected and either files or links uploaded
    const itemsWithoutStatus: string[] = [];
    const itemsWithoutReference: string[] = [];

    sections.forEach((section) => {
      section.items.forEach((item) => {
        if (!item.status) {
          itemsWithoutStatus.push(`${section.title} - ${item.title}`);
        }
        if ((!item.files || item.files.length === 0) && (!item.link || item.link.trim() === '')) {
          itemsWithoutReference.push(`${section.title} - ${item.title}`);
        }
      });
    });

    if (itemsWithoutStatus.length > 0) {
      setSubmitError(`Please select YES/NO/NA for the following items:\n\n${itemsWithoutStatus.join('\n')}`);
      return;
    }
    
    if (itemsWithoutReference.length > 0) {
      setSubmitError(`Please upload a file or provide a link for the following items:\n\n${itemsWithoutReference.join('\n')}`);
      return;
    }

    // Transform sections data to match API payload
    const checklistContent: { [key: string]: string } = {};
    
    sections.forEach((section) => {
      section.items.forEach((item) => {
        // Map item IDs to API field names
        const fieldMap: { [key: string]: string } = {
          'terms': 'terms_of_engagement',
          'review-last-year': 'review_last_year_file',
          'correspondence': 'review_correspondence_tax',
          'business-environment': 'review_business_environment',
          'understanding-entity': 'understanding_entity_internal_control',
          'internal-control-it': 'understanding_client_internal_control_it',
          'analytical-review-1': 'analytical_review_factors',
          'risk-assessment': 'risk_assessment',
          'audit-strategy-plan': 'overall_audit_strategy_plan',
          'audit-opinion': 'audit_opinion',
          'materiality': 'materiality',
          'key-risks': 'key_audit_risks_approach',
          'sampling': 'sampling_techniques',
          'analytical-review-2': 'analytical_review_strategy',
          'tax': 'tax',
          'allocation': 'allocation_audit_areas',
          'timetable': 'timetable',
          'other-matters': 'other_matters',
        };

        const apiFieldName = fieldMap[item.id];
        if (apiFieldName) {
          // Combine status, notes and reference information
          const content = [
            `Status: ${item.status}`,
            item.notes ? `Notes: ${item.notes}` : '',
            item.link ? `Reference: ${item.link}` : '',
            item.files && item.files.length > 0 ? `Files: ${item.files.map(f => f.name).join(', ')}` : ''
          ].filter(Boolean).join('\n');

          checklistContent[apiFieldName] = content;
        }
      });
    });

    // Build API payload
    // const payload: AuditChecklistAPIPayload = {
    //   client: formData.client,
    //   prepared_date: formData.preparedDate,
    //   period_ended: formData.periodEnded,
    //   reviewed_date: formData.reviewedDate,
    //   engagement: parseInt(formData.engagement),
    //   prepared_by: formData.preparedBy, // TODO: Should be UUID from user selection
    //   reviewed_by: formData.reviewedBy, // TODO: Should be UUID from user selection
    //   firm: formData.firm, // TODO: Get from user context
    //   planning_items: [], // TODO: Link to planning items if needed
    //   subject: 'Audit Planning Checklist',
    //   objectives: 'To develop a suitable audit plan as required by International Standards on Auditing',
    //   conclusions: formData.preparerSignature || formData.reviewerSignature || '',
    //   ...checklistContent,
    // };

    setIsSubmitting(true);
    setSubmitError(null);
    // createChecklistMutation.mutate(payload);
  };

  const progress = calculateProgress();

  return (
    <div className="bg-white">
      {/* Planning Phases Stepper - Seamless Integration */}
      <VisualScrollStepper />

      {/* Main Content - Full Width */}
      <div className="bg-white">
        <div className="px-8 py-8">
          {/* Back Button */}
          <button
            onClick={() => navigate('/admin/audit-planning')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors group"
          >
            <svg 
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium">Back to Audit Planning</span>
          </button>

          {/* Header */}
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Audit Planning Checklist</h1>
                <p className="text-sm text-gray-600 mt-2">Subject: Audit Planning Checklist</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Progress</div>
                <div className="text-2xl font-bold text-[#003057]">{progress}%</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-4">
              <div
                className="h-full bg-[#0066CC] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4 flex items-start">
              <svg className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex-1">
                <p className="text-green-800 text-sm font-medium">{submitSuccess}</p>
              </div>
              <button onClick={() => setSubmitSuccess(null)} className="text-green-600 hover:text-green-800 transition-colors">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {/* Error Message */}
          {submitError && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4 flex items-start">
              <svg className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex-1">
                <p className="text-red-800 text-sm font-medium whitespace-pre-line">{submitError}</p>
              </div>
              <button onClick={() => setSubmitError(null)} className="text-red-600 hover:text-red-800 transition-colors">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {/* Objectives */}
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">OBJECTIVES</h2>
            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
              <li>
                To develop a suitable audit plan as required by International Standards on Auditing in
                order to provide a method of gathering sufficient, relevant, reliable audit evidence to
                support the audit opinion.
              </li>
              <li>To provide a quality service and to minimise the audit risk.</li>
              <li>To conduct the audit in the most cost-effective manner.</li>
            </ul>
          </div>

          {/* Checklist Sections */}
          {sections.map((section) => {
            return (
            <div key={section.id} className="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h2>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div key={item.id} className="border-2 border-gray-300 rounded-lg p-4 bg-white shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <YesNoSelect
                          onValueChange={(value) => handleStatusChange(section.id, item.id, value as 'YES' | 'NO' | 'NA')}
                          placeholder="Select"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{item.title}</h3>
                            {item.id === 'audit-opinion' && (
                              <div className="border-2 border-gray-300 rounded-lg p-3 bg-white mt-2">
                                <textarea
                                  value={formData.auditOpinionText}
                                  onChange={(e) => setFormData({ ...formData, auditOpinionText: e.target.value })}
                                  className="w-full text-sm text-gray-700 leading-relaxed border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2 min-h-[100px] resize-y"
                                  placeholder="Enter audit opinion text..."
                                />
                              </div>
                            )}
                            {item.description && item.id !== 'audit-opinion' && (
                              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                            )}
                          </div>
                          {item.status && (
                            <span className={`ml-2 inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                              item.status === 'YES' ? 'bg-green-100 text-green-800' :
                              item.status === 'NO' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {item.status}
                            </span>
                          )}
                        </div>

                        {/* Reference Upload Section */}
                        <div className="mt-4 p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Reference
                          </label>
                          <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0">
                              <label className="relative cursor-pointer">
                                <input
                                  type="file"
                                  accept=".pdf,.doc,.docx,.xls,.xlsx"
                                  onChange={(e) => handleItemFileChange(section.id, item.id, e.target.files)}
                                  className="hidden"
                                />
                                <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0066CC] text-white text-sm font-medium rounded-lg hover:bg-[#0052A3] transition-colors shadow-sm">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                  </svg>
                                  Upload File
                                </div>
                              </label>
                              {item.files && item.files.length > 0 && (
                                <div className="mt-2 flex items-center gap-1.5 text-xs text-green-700 bg-green-50 px-2 py-1 rounded">
                                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                  {item.files.length} file(s)
                                </div>
                              )}
                            </div>

                            <div className="flex-1">
                              <input
                                type="text"
                                value={item.link || ''}
                                onChange={(e) => handleItemLinkChange(section.id, item.id, e.target.value)}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-transparent text-sm transition-all hover:border-gray-300"
                                placeholder="Paste link or file path..."
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Notes / Comments
                          </label>
                          <textarea
                            value={item.notes}
                            onChange={(e) =>
                              handleNotesChange(section.id, item.id, e.target.value)
                            }
                            rows={2}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="Add notes or comments..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            );
          })}

          {/* Conclusions */}
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">CONCLUSIONS</h2>
            <div className="space-y-6">
              {/* Preparer Signature */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Preparer</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title & Name
                    </label>
                    <input
                      type="text"
                      name="preparerTitle"
                      value={formData.preparerTitle}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter title and name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Signature
                    </label>
                    <input
                      type="text"
                      name="preparerSignature"
                      value={formData.preparerSignature}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Digital signature"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      name="preparerSignatureDate"
                      value={formData.preparerSignatureDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Reviewer Signature */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Reviewing Partner</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title & Name
                    </label>
                    <input
                      type="text"
                      name="reviewerTitle"
                      value={formData.reviewerTitle}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter title and name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Signature
                    </label>
                    <input
                      type="text"
                      name="reviewerSignature"
                      value={formData.reviewerSignature}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Digital signature"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      name="reviewerSignatureDate"
                      value={formData.reviewerSignatureDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* File Upload Component - Supporting Documents */}
          <div className="mb-6">
            <FileUpload
              title="Planning Documents & Evidence"
              description="Word (.doc, .docx), Excel (.xls, .xlsx), or PDF files"
              isOptional={true}
              maxFiles={15}
              onFilesChange={handleFilesChange}
            />
          </div>

          {/* Action Buttons - At Very Bottom */}
          <div className="bg-white border-t border-gray-200 py-6 mt-10">
            <div className="flex justify-between items-center gap-4">
              <button
                onClick={() => navigate('/admin/audit-planning')}
                className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Save Draft
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-8 py-3 text-sm font-semibold text-white bg-[#003057] rounded-md hover:bg-[#002040] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit for Review
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Draft Preview Modal */}
      {showDraftModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Draft Preview</h2>
                <button
                  onClick={() => setShowDraftModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Form Data */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Checklist Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div><strong>Client:</strong> {formData.client || 'Not specified'}</div>
                    <div><strong>Engagement ID:</strong> {formData.engagement || 'Not specified'}</div>
                    <div><strong>Firm ID:</strong> {formData.firm || 'Not specified'}</div>
                    <div><strong>Prepared Date:</strong> {formData.preparedDate || 'Not specified'}</div>
                    <div><strong>Period Ended:</strong> {formData.periodEnded || 'Not specified'}</div>
                    <div><strong>Reviewed Date:</strong> {formData.reviewedDate || 'Not specified'}</div>
                    <div><strong>Date:</strong> {formData.date || 'Not specified'}</div>
                    <div><strong>Initials:</strong> {formData.initials || 'Not specified'}</div>
                    <div><strong>Prepared By:</strong> {formData.preparedBy || 'Not specified'}</div>
                    <div><strong>Reviewed By:</strong> {formData.reviewedBy || 'Not specified'}</div>
                  </div>
                </div>

                {/* Checklist Items */}
                {sections.map((section) => (
                  <div key={section.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{section.title}</h3>
                    <div className="space-y-3">
                      {section.items.map((item) => (
                        <div key={item.id} className="border border-gray-100 rounded p-3 bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              item.status === 'YES' ? 'bg-green-100 text-green-800' :
                              item.status === 'NO' ? 'bg-red-100 text-red-800' :
                              item.status === 'NA' ? 'bg-gray-100 text-gray-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {item.status || 'Not selected'}
                            </span>
                          </div>
                          {item.description && (
                            <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                          )}
                          {item.notes && (
                            <p className="text-sm text-gray-700 mb-2"><strong>Notes:</strong> {item.notes}</p>
                          )}
                          {item.link && (
                            <p className="text-sm text-blue-600 mb-2"><strong>Reference Link:</strong> {item.link}</p>
                          )}
                          {item.files && item.files.length > 0 && (
                            <p className="text-sm text-green-600"><strong>Files:</strong> {item.files.map(f => f.name).join(', ')}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Uploaded Files */}
                {uploadedFiles.length > 0 && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Supporting Documents</h3>
                    <ul className="list-disc list-inside text-sm text-gray-700">
                      {uploadedFiles.map((file, index) => (
                        <li key={index}>{file.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowDraftModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    // TODO: Implement actual save draft functionality
                    console.log('Saving draft:', { formData, sections, uploadedFiles });
                    setShowDraftModal(false);
                    alert('Draft saved successfully!');
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Save Draft
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanningChecklist;