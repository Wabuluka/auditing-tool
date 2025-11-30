import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';


interface Question {
  id: string;
  question: string;
  answer: 'yes' | 'no' | 'N/A' | '';
  comments: string;
  workCompleted: string;
  wpRef: string;
}


interface FormData {
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  overallConclusion: string;
  managementAssessmentPerformed: 'yes' | 'no' | '';
  managementAssessmentComments: string;
  riskIdentified: 'no-risk' | 'significant-risk' | '';
  riskComments: string;
}

const GoingConcernReview: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    preparedBy: '',
    preparedDate: '',
    reviewedBy: '',
    reviewedDate: '',
    overallConclusion: '',
    managementAssessmentPerformed: '',
    managementAssessmentComments: '',
    riskIdentified: '',
    riskComments: '',
  });

  const [financialQuestions, setFinancialQuestions] = useState<Question[]>([
    { id: 'f1', question: 'Are there significant loan repayments falling due within the next year?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f2', question: 'Are there sufficient surplus funds available to repay the loan?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f3', question: 'Are additional loan facilities available?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f4', question: 'Are additional loan facilities being negotiated?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f5', question: 'Are there negotiations to sell and lease back property, plant and equipment?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f6', question: 'Can the company postpone asset replacement to generate cash?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f7', question: 'Is the replacement of property, plant and equipment being delayed?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f8', question: 'Has, or is the company about to breach any borrowing covenants?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f9', question: 'Is the company negotiating amending the covenant?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f10', question: 'Is an alternative source of borrowing available?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f11', question: 'Is the company near to its present borrowing limits, with no sign of a reduction in requirements?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f12', question: 'Are long-term assets being financed by short or medium-term borrowings?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f13', question: 'Does the company have a net asset deficiency?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f14', question: 'Is the company supported by a group company, director or other third party and has it received a reliable letter of support or subordination?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f15', question: 'Is the company expected to continue trading and make profits sufficient to allow the company to continue as a going concern?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f16', question: 'Could the company eliminate the deficiency by a revaluation of assets (taking into account any tax effects of revaluation)?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f17', question: 'Are there high or increasing debt-to-equity ratios?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f18', question: 'Have there been major reductions or cancellations of capital projects?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f19', question: 'Does the company have net current liabilities or is its current ratio declining?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f20', question: 'Is there evidence that the company can continue to trade until it has sufficient assets to satisfy its current liabilities?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f21', question: 'Is the timing of the repayment of the current liabilities sufficient to allow finance to be raised?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f22', question: 'Is there heavy or increasing dependence upon short-term finance, particularly from trade payables, taxation creditors and overdrafts?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f23', question: 'Are receivable days increasing?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f24', question: 'Is there a rapid development of business leading to over-trading?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f25', question: 'Does the company foresee trading losses?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f26', question: 'Is there evidence that the company will be capable of continuing until it is able to report a profit?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f27', question: 'Does the company have sufficient reserves to absorb the expected future losses?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f28', question: 'Is there evidence of a significant loss of business to competitors and/or from existing products or services?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'f29', question: 'Are normal purchases being deferred, thereby reducing inventories to dangerously low levels?', answer: '', comments: '', workCompleted: '', wpRef: '' },
  ]);

  const [operationalQuestions, setOperationalQuestions] = useState<Question[]>([
    { id: 'o1', question: 'Is the company dependent on one major supplier?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o2', question: 'Is there evidence that the company can obtain supplies from another source?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o3', question: 'Can the company adapt to a substitute source and type of supply?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o4', question: 'Is a major supplier becoming insolvent?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o5', question: 'Are there irreconcilable disagreements with a major supplier leading to loss of supply?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o6', question: 'Is the company dependent on one major customer?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o7', question: 'Is there evidence that the company can find alternative customers?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o8', question: 'Is a major customer becoming insolvent?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o9', question: 'Are there irreconcilable disagreements with a major customer leading to loss of business?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o10', question: 'Have there been fundamental market or technological changes?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o11', question: 'Is there evidence that the entity or its suppliers cannot adapt to these changes?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o12', question: 'Has there been a cessation or significant curtailment of business since the balance sheet date?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o13', question: 'Are there developments by competitors not being mirrored by the client?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o14', question: 'Is there evidence of substantial investment in new products, ventures or research, none of which is so far successful?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o15', question: 'Is the entity dependent on key management and staff?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o16', question: 'Is there evidence that the entity cannot survive with the loss of key personnel?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o17', question: 'What will be the impact of any industrial/labor disputes?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o18', question: 'Is the entity dependent on a few product lines?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o19', question: 'Is there evidence that the entity cannot survive with the loss of a product line?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'o20', question: 'Is a major product likely to become obsolete?', answer: '', comments: '', workCompleted: '', wpRef: '' },
  ]);

  const [otherQuestions, setOtherQuestions] = useState<Question[]>([
    { id: 'ot1', question: 'Is the entity affected by any litigation or changes in laws and regulations?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ot2', question: 'Is there government legislation restricting trade?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ot3', question: 'Is the entity involved in any major litigation in which an adverse judgement would imperil its continued existence?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ot4', question: 'Are there issues which involve a range of possible outcomes so wide that an unfavourable result could affect the appropriateness of the going concern basis?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ot5', question: 'Are there any major insurance claims in progress?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ot6', question: 'Is there inadequate insurance to cover significant loss during the year or after the year end?', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ot7', question: 'Are there any other matters arising which may affect the entity\'s continued existence?', answer: '', comments: '', workCompleted: '', wpRef: '' },
  ]);

  const [additionalProcedures, setAdditionalProcedures] = useState<Question[]>([
    { id: 'ap1', question: 'Evaluate management\'s plans for future actions based on its going concern assessment, whether the outcome of these plans is likely to improve the situation and whether management\'s plans are feasible in the circumstances', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ap2', question: 'When the entity has prepared a cash flow forecast: Evaluate the reliability of the underlying data generated to prepare the forecast', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ap3', question: 'When the entity has prepared a cash flow forecast: Determine whether there is adequate support for the assumptions underlying the forecast', answer: '', comments: '', workCompleted: '', wpRef: '' },
    { id: 'ap4', question: 'Consider whether any additional facts or information have become available since management made its assessments', answer: '', comments: '', workCompleted: '', wpRef: '' },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuestionChange = (
    setter: React.Dispatch<React.SetStateAction<Question[]>>,
    id: string,
    field: keyof Question,
    value: string
  ) => {
    setter((prev) =>
      prev.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const calculateProgress = () => {
    const allQuestions = [
      ...financialQuestions,
      ...operationalQuestions,
      ...otherQuestions,
      ...additionalProcedures,
    ];
    const answered = allQuestions.filter((q) => q.answer !== '').length;
    const total = allQuestions.length;
    return total > 0 ? Math.round((answered / total) * 100) : 0;
  };

  const handleSave = () => {
    console.log('Saving going concern review:', { 
      formData, 
      financialQuestions, 
      operationalQuestions, 
      otherQuestions,
      additionalProcedures 
    });
    alert('Going Concern Review saved successfully!');
  };

  const handleSubmit = () => {
    console.log('Submitting going concern review:', { 
      formData, 
      financialQuestions, 
      operationalQuestions, 
      otherQuestions,
      additionalProcedures 
    });
    alert('Going Concern Review submitted for review!');
  };

  const progress = calculateProgress();

  const renderQuestionSection = (
    questions: Question[],
    setter: React.Dispatch<React.SetStateAction<Question[]>>,
    title: string
  ) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold text-[#003057] mb-4">{title}</h3>
      <div className="space-y-4">
        {questions.map((question) => (
          <div key={question.id} className="border border-gray-200 rounded-lg p-4">
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-900">{question.question}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Answer</label>
                <select
                  value={question.answer}
                  onChange={(e) =>
                    handleQuestionChange(setter, question.id, 'answer', e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="n/a">N/A</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">W/P Ref</label>
                <input
                  type="text"
                  value={question.wpRef}
                  onChange={(e) =>
                    handleQuestionChange(setter, question.id, 'wpRef', e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Reference"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Work Completed (Initials & Date)
                </label>
                <input
                  type="text"
                  value={question.workCompleted}
                  onChange={(e) =>
                    handleQuestionChange(setter, question.id, 'workCompleted', e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="e.g., JD 10/11/2025"
                />
              </div>
            </div>
            <div className="mt-3">
              <label className="block text-xs font-medium text-gray-700 mb-1">Comments</label>
              <textarea
                value={question.comments}
                onChange={(e) =>
                  handleQuestionChange(setter, question.id, 'comments', e.target.value)
                }
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Add any comments or observations..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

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
                Going Concern Review Programme - Planning
              </h1>
              <p className="text-sm text-gray-600 mt-2">ISA 570 - Going Concern</p>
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

        {/* Objectives */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-2">Objectives</h2>
          <p className="text-sm text-gray-700">
            To obtain sufficient appropriate evidence regarding the appropriate use of the going
            concern assumption in the preparation of financial statements.
          </p>
          <p className="text-xs text-blue-600 mt-2 font-medium">Reference: ISA 570</p>
        </div>

        {/* Review Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Review Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        {/* Section 1: Risk Assessment */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-2">
            1. Risk Assessment and Related Activities
          </h2>
          <p className="text-sm text-gray-600 mb-4">ISA 570 Paragraph 10</p>
          <p className="text-sm font-medium text-gray-900 mb-4">
            Are there events and conditions which may cast significant doubt on the entity's ability
            to continue as a going concern?
          </p>
        </div>

        {/* Financial Planning Questions */}
        {renderQuestionSection(
          financialQuestions,
          setFinancialQuestions,
          'Financial Planning'
        )}

        {/* Operational Questions */}
        {renderQuestionSection(
          operationalQuestions,
          setOperationalQuestions,
          'Operational'
        )}

        {/* Other Questions */}
        {renderQuestionSection(
          otherQuestions,
          setOtherQuestions,
          'Other'
        )}

        {/* Management Assessment */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Management Assessment</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Has management already made a preliminary assessment as to the entity's ability to
                continue as a going concern?
              </label>
              <select
                name="managementAssessmentPerformed"
                value={formData.managementAssessmentPerformed}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Comments</label>
              <textarea
                name="managementAssessmentComments"
                value={formData.managementAssessmentComments}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="If no, request management to make its assessment. Document discussions with management regarding the basis for the intended use of the going concern assumption..."
              />
            </div>
          </div>
        </div>

        {/* Risk Identification */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Risk Identification</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Assessment
              </label>
              <select
                name="riskIdentified"
                value={formData.riskIdentified}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select</option>
                <option value="no-risk">No Risk Identified</option>
                <option value="significant-risk">Significant Risk Identified</option>
              </select>
            </div>

            {formData.riskIdentified === 'no-risk' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  Confirm that all material risks of misstatement arising from the above are recorded
                  and have been considered at the team discussion and recorded as significant risks.
                </p>
              </div>
            )}

            {formData.riskIdentified === 'significant-risk' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-3">
                  Discuss the assessment and determine if events or conditions have been identified
                  that individually or collectively may cast significant doubt on the entity's ability
                  to continue as a going concern and if so management's plans to address them.
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Risk Comments / Discussion Notes
              </label>
              <textarea
                name="riskComments"
                value={formData.riskComments}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Document risk assessment, team discussions, and any identified risks..."
              />
            </div>
          </div>
        </div>

        {/* Section 2: Additional Procedures */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-2">
            2. Additional Audit Procedures
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            When there may be significant doubt over the entity's ability to continue as a going concern
          </p>
          <p className="text-xs text-blue-600 mb-4">ISA 570 Paragraph 16</p>
        </div>

        {renderQuestionSection(
          additionalProcedures,
          setAdditionalProcedures,
          'Additional Procedures'
        )}

        {/* Conclusion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">Conclusion</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Overall Conclusion on Going Concern
            </label>
            <textarea
              name="overallConclusion"
              value={formData.overallConclusion}
              onChange={handleInputChange}
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Provide your overall conclusion on the appropriateness of the going concern assumption, including any qualifications or areas of concern..."
            />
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

export default GoingConcernReview;
