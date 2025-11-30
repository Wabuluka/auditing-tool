import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const AcceptanceEvaluationPage = () => {
  const navigate = useNavigate();

  const [sections, setSections] = useState<Section[]>([
    {
      id: 'environment',
      title: 'Environment - Client Matters',
      questions: [
        {
          id: '1',
          question: 'Does the client operate in a specialist legal or regulatory environment? If yes, note the special requirements.',
          answer: '',
          details: ''
        },
        {
          id: '2',
          question: 'Does the client operate in an industry that is experiencing an economic downturn or any special problems or has it undergone a retrenchment or significant reduction in profitability?',
          answer: '',
          details: ''
        },
        {
          id: '3',
          question: 'Is the entity Public Interest Entity or a subsidiary of a Public Interest Entity or not',
          answer: '',
          details: ''
        },
        {
          id: '4',
          question: "Does the complexity of the entity's structure provide us with any cause for concern (e.g. is the structure unnecessarily complex, off-shore banking arrangements which seem unnecessary)?",
          answer: '',
          details: ''
        },
        {
          id: '5',
          question: 'Do the entity operations involve complex tax arrangements?',
          answer: '',
          details: ''
        },
        {
          id: '6',
          question: "Is there any media portrayal of the entity/management that causes concern with respect to the client's integrity?",
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'ownership',
      title: 'Ownership and Management',
      questions: [
        {
          id: '7',
          question: 'Do we have any concerns identifying ownership, key management or those charged with governance of the entity?',
          answer: '',
          details: ''
        },
        {
          id: '8',
          question: 'Are there any personality profiles within the management / or those charged with governance of the entity which cast doubt on integrity/pose an audit risk?',
          answer: '',
          details: ''
        },
        {
          id: '9',
          question: 'Do we have concerns regarding management\'s competence, in terms of;\n• Experience\n• Skill (e.g.: effective budget preparation and monitoring)\n• Background (e.g.: criminal convictions',
          answer: '',
          details: ''
        },
        {
          id: '10',
          question: 'Have there been, or are there about to be, changes in the ownership of the company,',
          answer: '',
          details: ''
        },
        {
          id: '11',
          question: 'Based on the information available, do we have any concerns with the integrity or the business reputation of the owners, key management, related parties and those charged with governance?',
          answer: '',
          details: ''
        },
        {
          id: '12',
          question: 'Is there a dominant individual in the management or board who has the ability to influence matters affecting audit risk?',
          answer: '',
          details: ''
        },
        {
          id: '13',
          question: 'Are there any concerns on the attitude of the principal owners, key management and those charged with governance towards such matters as aggressive interpretation of accounting standards (such as recognition)?',
          answer: '',
          details: ''
        },
        {
          id: '14',
          question: 'Is there a history of unreliable accounting estimates by management (possibly resulting in disputes with past auditors)?',
          answer: '',
          details: ''
        },
        {
          id: '15',
          question: 'Are there any concerns on the attitude of the principal owners, key management and those charged with governance towards such matters as the internal control environment?',
          answer: '',
          details: ''
        },
        {
          id: '16',
          question: 'Does the entity have an internal audit Unit?',
          answer: '',
          details: ''
        },
        {
          id: '17',
          question: 'Do we have any concerns about attitudes within the entity that internal controls may be circumvented?',
          answer: '',
          details: ''
        },
        {
          id: '18',
          question: 'Do we have any concerns that management turnover has had a negative impact on the internal control environment?',
          answer: '',
          details: ''
        },
        {
          id: '19',
          question: 'Are there indications of ineffectiveness of the internal control environment generally?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'overall',
      title: 'Overall Assessment',
      questions: [
        {
          id: '20',
          question: 'Does the integrity of the entity, its principal owners, key management, or those charged with its governance create an unacceptable risk?',
          answer: '',
          details: ''
        },
        {
          id: '21',
          question: 'Please rate the client risk?',
          answer: '',
          details: ''
        },
        {
          id: '22',
          question: "Where applicable, does the Firm's partner agree with plans to reduce risks to an acceptable level? (Ref document in the working file)",
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'reliance',
      title: 'Reliance',
      questions: [
        {
          id: '23',
          question: 'Will the financial statements be used by owners who do not take an active role in the business?',
          answer: '',
          details: ''
        },
        {
          id: '24',
          question: 'Will the financial statements be used to meet regulatory, credit or contractual obligations?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'legal',
      title: 'Legal and Regulatory',
      questions: [
        {
          id: '25',
          question: 'Has the client frequently changed auditors in the past?\n\nNote the reasons for the proposed change of auditors.',
          answer: '',
          details: ''
        },
        {
          id: '26',
          question: 'Are there any concerns as to why the previous auditors have not been re-appointed?',
          answer: '',
          details: ''
        },
        {
          id: '27',
          question: 'Is the client involved with significant litigation currently, or has this been the case in the past?',
          answer: '',
          details: ''
        },
        {
          id: '28',
          question: 'Is the firm involved in any litigation with the client, or is any threatened?',
          answer: '',
          details: ''
        },
        {
          id: '29',
          question: 'Is the entity operating in an industry or sector or geographical location which has an exposure to money laundering or criminal activities?',
          answer: '',
          details: ''
        },
        {
          id: '30',
          question: 'Are there indications that the client might be involved in money laundering or criminal activities?',
          answer: '',
          details: ''
        },
        {
          id: '31',
          question: "Is there concern on the mode of the client's operations or business practices which cast a doubt on its reputation and integrity?",
          answer: '',
          details: ''
        },
        {
          id: '32',
          question: 'Where applicable, are there any significant issues with the legal and regulatory authorities / unfavourable press reports?',
          answer: '',
          details: ''
        },
        {
          id: '33',
          question: 'Is there a management letter for the most recent past period?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'financial',
      title: 'Financial Condition',
      questions: [
        {
          id: '34',
          question: 'From a review of the financial statements, management accounts and forecasts, is there any indication that the going concern basis may not be appropriate?',
          answer: '',
          details: ''
        },
        {
          id: '35',
          question: "What is the entity's:\n• Annual Turnover\n• Gross Assets\n• Annual Expense\n• Total Number of staff/employees",
          answer: '',
          details: ''
        },
        {
          id: '36',
          question: 'Is the financial viability of the client dependent of future plans e.g., cost reductions through restructuring, takeover or merger, proposed listing or private placement?',
          answer: '',
          details: ''
        }
      ]
    },
    {
      id: 'accounting',
      title: 'Accounting and Audit',
      questions: [
        {
          id: '37',
          question: "What is the entity's Financial Reporting Framework?",
          answer: '',
          details: ''
        },
        {
          id: '38',
          question: 'Are there any special accounting policies that require the use of complex judgements and estimates? If yes, are such judgements and estimates common to the industry?',
          answer: '',
          details: ''
        },
        {
          id: '39',
          question: 'Has the client received any qualified audit reports or are there any unreasonable delays in the production of audited financial statements in the past 3 years?',
          answer: '',
          details: ''
        },
        {
          id: '40',
          question: 'Do the accounting polices or treatment of specific transactions cast a doubt on the integrity of the financial information?',
          answer: '',
          details: ''
        },
        {
          id: '41',
          question: 'Is the client part of a complex group structure?',
          answer: '',
          details: ''
        },
        {
          id: '42',
          question: 'Are there significant transactions with related parties and are these at arms length?',
          answer: '',
          details: ''
        },
        {
          id: '43',
          question: 'Do we have any concerns with related party transactions outside the ordinary course of business?',
          answer: '',
          details: ''
        },
        {
          id: '44',
          question: 'Does the complexity of related party transactions give concern with respect to integrity?',
          answer: '',
          details: ''
        },
        {
          id: '45',
          question: 'Does the client trade or have interests overseas?',
          answer: '',
          details: ''
        },
        {
          id: '46',
          question: 'Are there likely to be tax complexities arising from the accounting treatment of transactions? If Yes, describe them',
          answer: '',
          details: ''
        },
        {
          id: '47',
          question: 'Is there any indication of an inappropriate limitation in the scope of work?',
          answer: '',
          details: ''
        }
      ]
    }
  ]);

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Client Acceptance and Continuance Evaluation
          </h1>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
            <p className="text-sm text-blue-800 font-medium">
              Environment - Client Matters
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
              let questionCounter = 0;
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
                                {item.id === '3' ? (
                                  <div className="bg-gray-50 border border-gray-200 rounded p-3">
                                    <p className="text-sm text-gray-600">
                                      Create dropdown with the 3 options
                                    </p>
                                  </div>
                                ) : (
                                  <Textarea
                                    value={item.details}
                                    onChange={(e) => handleDetailsChange(section.id, item.id, e.target.value)}
                                    placeholder="Other Relevant Information. Full details should be attached in respect of Yes answers together with conclusion on the safeguards to be adopted to enable the acceptance of the appointment."
                                    className="min-h-[100px] border-gray-300 bg-white"
                                  />
                                )}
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

          {/* Submit Buttons */}
          <div className="flex justify-between items-center pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/admin/audit-planning')}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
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

export default AcceptanceEvaluationPage;
