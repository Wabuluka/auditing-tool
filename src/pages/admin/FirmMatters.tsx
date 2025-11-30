import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/checkbox';

interface QuestionItem {
  id: string;
  question: string;
  answer: 'YES' | 'NO' | 'NA' | '';
  details: string;
}

interface Section {
  id: string;
  title: string;
  questions: QuestionItem[];
}

const FirmMatters = () => {
  const [sections, setSections] = useState<Section[]>([
    {
      id: 'ethical',
      title: 'Compliance with Ethical Requirements',
      questions: [
        {
          id: '47',
          question: "Will the client account for 15% or more of the firm's income?",
          answer: '',
          details: ''
        },
        {
          id: '48',
          question: "Will the audit fee from this client account for 10% or more of the firm's income?",
          answer: '',
          details: ''
        },
        {
          id: '49',
          question: 'Is there an indication that the client is aggressively concerned with maintaining the fees as low as possible or has a history of slow payments?',
          answer: '',
          details: ''
        },
        {
          id: '50',
          question: 'Are there likely to be any significant time or fee constraints on the work to be carried out?',
          answer: '',
          details: ''
        },
        {
          id: '51',
          question: 'Does the Firm have deferred credit terms with the entity or unpaid fees which extend beyond one year?',
          answer: '',
          details: ''
        },
        {
          id: '52',
          question: 'Does the Firm deliver non-audit services to the entity in a manner that non-audit fees may exceed audit fees or be seen to impair auditor independence?',
          answer: '',
          details: ''
        },
        {
          id: '53',
          question: 'Does any partner of the firm have family or personal relationships with the client or any direct financial interest or indirect material financial interest in the client?',
          answer: '',
          details: ''
        },
        {
          id: '54',
          question: 'Does any staff that will be part of the engagement team have family or personal relationships with the client or any financial interest in the client?',
          answer: '',
          details: ''
        },
        {
          id: '55',
          question: 'Does the Firm have any former Partner or staff member(s) who are in a director/executive role or employee of the entity?',
          answer: '',
          details: ''
        },
        {
          id: '56',
          question: 'Does the Firm have a commission contingent fee arrangement with the entity on any audit, assurance and related services?',
          answer: '',
          details: ''
        },
        {
          id: '57',
          question: 'Does any partner (or closely connected person) hold shares of the client on trust?',
          answer: '',
          details: ''
        },
        {
          id: '58',
          question: 'Are we aware of any conflicts of interest that the engagement may create with an existing client? If yes, list them.',
          answer: '',
          details: ''
        },
        {
          id: '59',
          question: 'Are we aware of any conflicts of interest with the client or does the extent of provision of other services potentially affect our independence? List other significant services regularly provided and assess the impact of each individually and in total.',
          answer: '',
          details: ''
        },
        {
          id: '60',
          question: 'Do any of the partners or any staff who will form part of the engagement team have any potential employment with the client, or have they been employed by the client in the last two years?',
          answer: '',
          details: ''
        },
        {
          id: '61',
          question: 'Is any former partner of the firm an employee of the client or its director or officer?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'overall-assessment',
      title: 'Overall Assessment',
      questions: [
        {
          id: '62',
          question: 'Will acceptance/continuance of this engagement create any independence violation?',
          answer: '',
          details: ''
        },
        {
          id: '63',
          question: 'Will acceptance of this engagement create a conflict of interest?',
          answer: '',
          details: ''
        },
        {
          id: '64',
          question: 'Please rate the independence risk? (Where there is rating of risk create a dropdown of, high moderate and Low)',
          answer: '',
          details: ''
        },
        {
          id: '65',
          question: 'Please rate the potential conflict of interest risk? (document in the working file)',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'competence',
      title: 'Competence',
      questions: [
        {
          id: '66',
          question: 'Indicate the number of years of experience the engagement partner has in the entity\'s industry.',
          answer: '',
          details: ''
        },
        {
          id: '67',
          question: 'Is this engagement subject to partner rotation requirements?',
          answer: '',
          details: ''
        },
        {
          id: '68',
          question: 'Does the entity have significant activities related to any of the following areas: Acquisition accounting, Reorganization, Restructuring, Use of derivatives, Debt covenants, Other (specify)',
          answer: '',
          details: ''
        },
        {
          id: '69',
          question: 'Are there any concerns regarding the availability of professional staff to enable completion of the engagement in accordance with quality management standards and in a timely manner?',
          answer: '',
          details: ''
        },
        {
          id: '70',
          question: 'Is there a risk that the engagement partner and staff allocated to this assignment do not have sufficient knowledge and experience to be able to service the client properly?',
          answer: '',
          details: ''
        },
        {
          id: '71',
          question: 'Will the engagement require the use of work of experts or an engagement quality reviewer? If yes, ensure that sufficient expertise is available.',
          answer: '',
          details: ''
        },
        {
          id: '72',
          question: 'Are any special licenses or permits or approvals required for our staff to carry-out the engagement in the jurisdiction where the work will be performed?',
          answer: '',
          details: ''
        },
        {
          id: '73',
          question: 'Are there any matters related to staffing the engagement which would indicate that the engagement should not be accepted?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'consultations',
      title: 'Consultations',
      questions: [
        {
          id: '74',
          question: 'If the answer to any question is yes, is any consultation required? If yes, record all the issues on which consultations were sought, the conclusions and how these were implemented.',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'overall-assessment-2',
      title: 'Overall Assessment',
      questions: [
        {
          id: '75',
          question: 'Does the engagement team, including appropriate industry and specialty experts who will be part of the team, have the relevant experience and competence and sufficient available time; to handle the engagement? To reduce any competency risks associated with the engagement to an acceptable level? (Where there is rating of risk create a dropdown of, high moderate and Low)',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'communication-previous-auditors',
      title: 'Communication with Previous Auditors',
      questions: [
        {
          id: '76',
          question: 'Have we communicated with the previous auditor?',
          answer: '',
          details: ''
        },
        {
          id: '77',
          question: 'Have our dealings with the predecessor auditor raised any concerns?',
          answer: '',
          details: ''
        },
        {
          id: '78',
          question: 'Is there any reason(s) why the previous auditors have not been re-appointed?',
          answer: '',
          details: ''
        },
        {
          id: '79',
          question: 'Has there been a high frequency of changing auditors?',
          answer: '',
          details: ''
        },
        {
          id: '80',
          question: 'Are we aware of any Firms that have refused to provide audit and or assurance and related services to this entity?',
          answer: '',
          details: ''
        },
        {
          id: '81',
          question: 'Are there issues arising from communication with the previous auditors, professional or otherwise, which suggest that the firm should decline the appointment?',
          answer: '',
          details: ''
        },
        {
          id: '82',
          question: 'Have there been any concerns over management\'s ability and willingness to pay for professional services rendered in the previous years?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'additional-client-continuance',
      title: 'Additional Client Continuance Considerations',
      questions: [
        {
          id: '83',
          question: 'Compared to the previous year, and based on your enquiries, are there any new circumstances that might impair our independence as auditors of this entity under the Firm\'s policies or the applicable professional or regulatory independence requirements? Consider in particular any changes in the client\'s structure, circumstances, ownership or management.',
          answer: '',
          details: ''
        },
        {
          id: '84',
          question: 'Has the entity recently had significant acquisitions?',
          answer: '',
          details: ''
        },
        {
          id: '85',
          question: 'Is there any indication that in the past three years, the entity requested a change in Engagement Leader or staff?',
          answer: '',
          details: ''
        },
        {
          id: '86',
          question: 'Have we had any disagreement with the entity or communicated a significant matter to the entity\'s regulator?',
          answer: '',
          details: ''
        },
        {
          id: '87',
          question: 'Has there been any change in management team of the of the entity within the last year?',
          answer: '',
          details: ''
        },
        {
          id: '88',
          question: 'Are there any issues related to payment of audit fees?',
          answer: '',
          details: ''
        },
        {
          id: '89',
          question: 'Are there any issues in relation to being able to adequately staff the audit?',
          answer: '',
          details: ''
        }
      ]
    }
  ]);

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({
    'ethical': true,
    'overall-assessment': true,
    'competence': true,
    'consultations': true,
    'overall-assessment-2': true,
    'communication-previous-auditors': true,
    'additional-client-continuance': true
  });

  const toggleSection = (sectionId: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleAnswerChange = (sectionId: string, questionId: string, value: 'YES' | 'NO' | 'NA') => {
    setSections(prev => prev.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          questions: section.questions.map(q => {
            if (q.id === questionId) {
              // If clicking the same answer, deselect it
              return { ...q, answer: q.answer === value ? '' : value };
            }
            return q;
          })
        };
      }
      return section;
    }));
  };

  const handleDetailsChange = (sectionId: string, questionId: string, value: string) => {
    setSections(prev => prev.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          questions: section.questions.map(q =>
            q.id === questionId ? { ...q, details: value } : q
          )
        };
      }
      return section;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', sections);
    // Add submission logic here
  };

  return (
    <div className="w-full">
      <Card className="p-4 border-0 shadow-none bg-transparent">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Firm Matters
          </h1>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
            <p className="text-sm text-blue-800 font-medium">
              Independence: Compliance with Ethical Requirements
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Other Relevant Information. Full details should be attached in respect of Yes answers together with conclusion on the safeguards to be adopted to enable the acceptance of the appointment.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section) => {
              let questionCounter = parseInt(section.questions[0].id) - 1;
              return (
                <div key={section.id} className="border border-gray-200 rounded-lg bg-white">
                  {/* Section Header - Collapsible */}
                  <div
                    className="px-6 py-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => toggleSection(section.id)}
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
                      <svg
                        className={`w-5 h-5 text-gray-500 transition-transform ${
                          collapsedSections[section.id] ? '' : 'rotate-180'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Section Content */}
                  {!collapsedSections[section.id] && (
                    <div className="p-6 space-y-6">
                      {section.questions.map((item) => {
                        questionCounter++;
                        return (
                          <div key={item.id} className="border border-gray-200 rounded-lg bg-gray-50 p-6">
                            <div className="flex items-start gap-4">
                              <span className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-blue-900 text-white text-sm font-semibold">
                                {questionCounter}
                              </span>
                              <div className="flex-1">
                                <Label className="text-base font-semibold text-gray-900 mb-4 block">
                                  {item.question}
                                </Label>

                                {/* Yes/No/NA Checkboxes */}
                                <div className="flex items-center gap-6 mb-4">
                                  <div className="flex items-center space-x-2">
                                    <Checkbox
                                      id={`${section.id}-${item.id}-yes`}
                                      checked={item.answer === 'YES'}
                                      onCheckedChange={() => handleAnswerChange(section.id, item.id, 'YES')}
                                      className="h-5 w-5"
                                    />
                                    <label
                                      htmlFor={`${section.id}-${item.id}-yes`}
                                      className="text-sm font-medium text-gray-700 cursor-pointer"
                                    >
                                      Yes
                                    </label>
                                  </div>

                                  <div className="flex items-center space-x-2">
                                    <Checkbox
                                      id={`${section.id}-${item.id}-no`}
                                      checked={item.answer === 'NO'}
                                      onCheckedChange={() => handleAnswerChange(section.id, item.id, 'NO')}
                                      className="h-5 w-5"
                                    />
                                    <label
                                      htmlFor={`${section.id}-${item.id}-no`}
                                      className="text-sm font-medium text-gray-700 cursor-pointer"
                                    >
                                      No
                                    </label>
                                  </div>

                                  <div className="flex items-center space-x-2">
                                    <Checkbox
                                      id={`${section.id}-${item.id}-na`}
                                      checked={item.answer === 'NA'}
                                      onCheckedChange={() => handleAnswerChange(section.id, item.id, 'NA')}
                                      className="h-5 w-5"
                                    />
                                    <label
                                      htmlFor={`${section.id}-${item.id}-na`}
                                      className="text-sm font-medium text-gray-700 cursor-pointer"
                                    >
                                      N/A
                                    </label>
                                  </div>
                                </div>

                                {/* Details Textarea */}
                                <Textarea
                                  value={item.details}
                                  onChange={(e) => handleDetailsChange(section.id, item.id, e.target.value)}
                                  placeholder=""
                                  className="min-h-[100px] border-gray-300 bg-white"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end items-center pt-6">
            <Button
              type="submit"
              className="min-w-[150px] bg-blue-900 hover:bg-blue-800 text-white"
            >
              Submit
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default FirmMatters;
