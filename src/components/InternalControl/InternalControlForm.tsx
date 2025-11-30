
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Button } from "../../components/ui/button";
import { FileText, Save, X, Send } from "lucide-react";
import { useToast } from "../../hooks/use-toast";

const InternalControlForm = () => {
  const { show } = useToast()

  const handleSave = () => {
    show("Your audit form has been saved successfully.");
  };

  const handleSubmit = () => {
    show("Form has been submitted successfully.");
  };

  const handleCancel = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8" style={{ border: '1px solid #d1d5db' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8" style={{ borderBottom: '1px solid #d1d5db', paddingBottom: '1rem' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary rounded-lg" style={{ border: '1px solid #d1d5db' }}>
                <FileText className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Form 5.09</h1>
                <p className="text-muted-foreground">Understanding the Entity's Internal Control</p>
              </div>
            </div>
            {/* Removed Save and Print buttons from top */}
          </div>
        </div>

        <div className="mb-8 p-4 bg-white border-l-4 border-gray-300 rounded-r-lg">
          <p className="text-blue-800 leading-relaxed">
            Objectives: To identify areas where internal controls can be relied upon. The control risk in Form 5.10 should be assessed based on the preliminary understanding of the control environment and internal controls specific to the audit area. The key controls to be relied upon should be recorded below, tested for the effectiveness of their design and effectiveness of operation throughout the period (see the respective audit programmes). Where the actual results differ from the expected, the risk assessment and the nature, timing and extent of the audit procedures in the audit programmes should be re-defined to obtain sufficient and appropriate audit evidence to support the audit opinion.
          </p>
        </div>

        {/* Accordion Sections */}
        <Accordion type="multiple" className="w-full space-y-4">
          {/* Section 1: Internal Control Components */}
          <AccordionItem value="section1" className="rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold" 
                      style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                  1
                </span>
                <div className="text-left">
                  <div className="font-semibold">Internal Control Components</div>
                  <div className="text-sm text-muted-foreground font-normal">Control environment and material weakness identification</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Objective: To understand the control environment of the entity and identify any material weakness
                  (Refer to ISA 315- Para. 14; A69-70)
                </p>
                <ControlComponentTable />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Section 2: Risk Assessment Process */}
          <AccordionItem value="section2" className="rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold" 
                      style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                  2
                </span>
                <div className="text-left">
                  <div className="font-semibold">The Entity's Risk Assessment Process</div>
                  <div className="text-sm text-muted-foreground font-normal">Understanding risk assessment procedures</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Objective: To obtain and understand the entity's risk assessment process (Refer to ISA 315- Para. 22)
                </p>
                <RiskAssessmentTable />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Section 3: Monitoring Process */}
          <AccordionItem value="section3" className="rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold" 
                      style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                  3
                </span>
                <div className="text-left">
                  <div className="font-semibold">The Entity's Process to Monitor Internal Control</div>
                  <div className="text-sm text-muted-foreground font-normal">Monitoring system and ongoing evaluations</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Objective: To obtain an understanding of the entity's process for monitoring (Refer to ISA 315- Para. 24, A114-A115)
                </p>
                <MonitoringProcessSection />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Section 4: Information System */}
          <AccordionItem value="section4" className="rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold" 
                      style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                  4
                </span>
                <div className="text-left">
                  <div className="font-semibold">The Information System and Communication</div>
                  <div className="text-sm text-muted-foreground font-normal">Information processing and communication flows</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Objective: To obtain an understanding of the entity's information system (Refer to ISA 315- Para. 25, A131)
                </p>
                <InformationSystemSection />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Section 5: IT Systems Assessment */}
          <AccordionItem value="section5" className="rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold" 
                      style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                  5
                </span>
                <div className="text-left">
                  <div className="font-semibold">IT Environment Assessment</div>
                  <div className="text-sm text-muted-foreground font-normal">Technology systems and complexity evaluation</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Assessment of the entity's information technology systems and controls
                </p>
                <ITAssessmentSection />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Section 6: Cybersecurity & Governance */}
          <AccordionItem value="section6" className="rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold" 
                      style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                  6
                </span>
                <div className="text-left">
                  <div className="font-semibold">Cybersecurity & IT Governance</div>
                  <div className="text-sm text-muted-foreground font-normal">Security measures and governance structure</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Assessment of cybersecurity measures and IT governance structure
                </p>
                <CybersecuritySection />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Bottom Action Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6" style={{ borderTop: '1px solid #d1d5db' }}>
          <Button onClick={handleCancel} variant="outline" className="gap-2" style={{ border: '1px solid #d1d5db' }}>
            <X className="h-4 w-4" />
            Cancel
          </Button>
          <div className="flex gap-3">
            <Button onClick={handleSave} variant="outline" className="gap-2" style={{ border: '1px solid #d1d5db' }}>
              <Save className="h-4 w-4" />
              Save Form
            </Button>
            <Button onClick={handleSubmit} className="gap-2" style={{ border: '1px solid #d1d5db' }}>
              <Send className="h-4 w-4" />
              Submit Form
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Control Component Table Component
const ControlComponentTable = () => {
  const considerations = [
    "Participation by those charged with governance",
    "Communication and enforcement of integrity and ethical values",
    "Commitment to Competence",
    "Management's philosophy and operating style",
    "Organisational structure",
    "Assignment of authority and responsibility",
    "Human resource policies and practices",
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Consideration</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Responses/Observation</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Identified Risk</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Are controls adequate?</th>
          </tr>
        </thead>
        <tbody>
          {considerations.map((consideration, index) => (
            <tr key={index} className="hover:bg-muted/50">
              <td className="border border-gray-300 p-3 bg-white">{consideration}</td>
              <td className="border border-gray-300 p-2 bg-white">
                <Textarea 
                  className="min-h-[60px]" 
                  placeholder="Enter observations..." 
                  style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
                />
              </td>
              <td className="border border-gray-300 p-2 bg-white">
                <Select>
                  <SelectTrigger className="w-full bg-gray-100 border-gray-300">
                    <SelectValue placeholder="Select risk level" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300">
                    <SelectItem value="low">Low Risk</SelectItem>
                    <SelectItem value="medium">Medium Risk</SelectItem>
                    <SelectItem value="high">High Risk</SelectItem>
                    <SelectItem value="none">No Risk Identified</SelectItem>
                  </SelectContent>
                </Select>
              </td>
              <td className="border border-gray-300 p-2 bg-white">
                <Select>
                  <SelectTrigger className="w-full bg-gray-100 border-gray-300">
                    <SelectValue placeholder="Select adequacy" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300">
                    <SelectItem value="adequate">Adequate</SelectItem>
                    <SelectItem value="needs-improvement">Needs Improvement</SelectItem>
                    <SelectItem value="inadequate">Inadequate</SelectItem>
                    <SelectItem value="na">N/A</SelectItem>
                  </SelectContent>
                </Select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Risk Assessment Table Component
const RiskAssessmentTable = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Requirements</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Response</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Is the process adequate?</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">If not, explain</th>
            <th className="border border-gray-300 p-3 text-left font-semibold bg-gray-100">Procedures to mitigate</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((row) => (
            <tr key={row} className="hover:bg-muted/50">
              <td className="border border-gray-300 p-2 bg-white">
                <Textarea 
                  className="min-h-[60px]" 
                  placeholder="Enter requirement..." 
                  style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
                />
              </td>
              <td className="border border-gray-300 p-2 bg-white">
                <Textarea 
                  className="min-h-[60px]" 
                  placeholder="Enter response..." 
                  style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
                />
              </td>
              <td className="border border-gray-300 p-2 bg-white">
                <Select>
                  <SelectTrigger className="w-full bg-gray-100 border-gray-300">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                  </SelectContent>
                </Select>
              </td>
              <td className="border border-gray-300 p-2 bg-white">
                <Textarea 
                  className="min-h-[60px]" 
                  placeholder="Explain..." 
                  style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
                />
              </td>
              <td className="border border-gray-300 p-2 bg-white">
                <Textarea 
                  className="min-h-[60px]" 
                  placeholder="Mitigation procedures..." 
                  style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Monitoring Process Section
const MonitoringProcessSection = () => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="monitoring-process">Describe the entity's monitoring process</Label>
        <Textarea 
          id="monitoring-process"
          className="min-h-[150px]" 
          placeholder="Enter details about monitoring processes..." 
          style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="ongoing-monitoring">Ongoing monitoring activities</Label>
        <Textarea 
          id="ongoing-monitoring"
          className="min-h-[100px]" 
          placeholder="Describe ongoing monitoring..." 
          style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="separate-evaluations">Separate evaluations</Label>
        <Textarea 
          id="separate-evaluations"
          className="min-h-[100px]" 
          placeholder="Describe separate evaluations..." 
          style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
        />
      </div>
    </div>
  );
};

// Information System Section
const InformationSystemSection = () => {
  const questions = [
    "Understanding the entity's information processing activities, including data and information, resources used, and relevant policies",
    "How information flows through the entity's information system",
    "How transactions are initiated, recorded, processed, corrected, incorporated in the general ledger, and reported",
    "Information about events and conditions other than transactions",
    "The accounting records and specific accounts in the financial statements",
    "The financial reporting process used to prepare financial statements",
    "The entity's IT environment relevant to information processing",
    "How the entity communicates significant matters among parties",
    "Whether the information system appropriately supports financial statement preparation",
  ];

  return (
    <div className="space-y-4">
      {questions.map((question, index) => (
        <div key={index} className="space-y-2 p-4 rounded-lg" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
          <Label htmlFor={`info-system-${index}`} className="text-sm font-medium">{question}</Label>
          <Textarea 
            id={`info-system-${index}`}
            className="min-h-[80px]" 
            placeholder="Enter response..." 
            style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
          />
        </div>
      ))}
    </div>
  );
};

// IT Assessment Section
const ITAssessmentSection = () => {
  const sections = [
    {
      title: "A. Significant use of IT",
      questions: ["Does the entity use IT systems and any application programme for any of its processes?"],
    },
    {
      title: "B. Non-complex IT system",
      questions: [
        "Does the entity use a spreadsheet package or a standard, non-modified, off the shelf accounting package?",
        "Does the entity use mid-range accounting packages such as Navision, etc?",
        "Have there been minimal or no changes to financial systems since last audit?",
      ],
    },
    {
      title: "C. Complex IT environment",
      questions: [
        "Does the entity's IS systems use local or wide area networks (LAN or WAN) or both?",
      ],
    },
    {
      title: "D. High risk IS environment",
      questions: [
        "Does the entity use or plan to introduce an enterprise resource planning (ERP) package?",
        "Does the entity's IT Budget amount to approx. 5-10% of entire entity budget?",
        "Is there a significant risk from the entity's use of IT?",
      ],
    },
    {
      title: "E. Assessing Cyber Security Risk",
      questions: [
        "Are senior management and governing body aware of key cybersecurity risks?",
        "Has management performed a risk assessment to identify assets susceptible to cyber threats?",
        "Are cybersecurity policies and procedures in place?",
        "Are IT processes designed to detect cyber threats?",
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
          <div className="space-y-3">
            {section.questions.map((question, qIndex) => (
              <QuestionItem key={qIndex} question={question} id={`${sectionIndex}-${qIndex}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// Cybersecurity Section
const CybersecuritySection = () => {
  const cybersecurityQuestions = [
    "Does management have sufficient monitoring controls in place?",
    "Are feedback mechanisms operating to give senior management and board insight into cybersecurity programs?",
    "Does management have an effective hotline or emergency procedure for cyberattacks?",
    "Does the entity maintain a list of third-party service providers with system access?",
    "Has an independent cybersecurity examination been conducted?",
    "Has internal audit identified common cyber threats and incorporated them into planning?",
  ];

  const governanceQuestions = [
    "Are IT and operational structures clearly defined?",
    "Are communication channels between IT leaders and organization leaders clearly defined?",
    "Are executives actively involved in IT decision making?",
    "Does the Accounting Officer have a clear understanding of IT?",
    "Does the entity strategy address IT? Is there an IT strategy?",
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Cybersecurity Considerations</h3>
        <div className="space-y-3">
          {cybersecurityQuestions.map((question, index) => (
            <QuestionItem key={index} question={question} id={`cyber-${index}`} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">F. IT Governance Audit</h3>
        <div className="space-y-3">
          {governanceQuestions.map((question, index) => (
            <QuestionItem key={index} question={question} id={`gov-${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Question Item Component
interface QuestionItemProps {
  question: string;
  id: string;
}

const QuestionItem = ({ question, id }: QuestionItemProps) => {
  return (
    <div className="p-4 rounded-lg space-y-3" style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}>
      <p className="text-sm font-medium text-foreground">{question}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${id}-response`}>Response</Label>
          <Select>
            <SelectTrigger id={`${id}-response`} className="w-full bg-gray-100 border-gray-300">
              <SelectValue placeholder="Select response" />
            </SelectTrigger>
            <SelectContent className="bg-white border-gray-300">
              <SelectItem value="yes">YES</SelectItem>
              <SelectItem value="no">NO</SelectItem>
              <SelectItem value="na">N/A</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${id}-wip`}>WIP Reference</Label>
          <Input 
            id={`${id}-wip`} 
            placeholder="Enter WIP ref" 
            style={{ border: '1px solid #d1d5db', backgroundColor: 'white' }}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-comments`}>Comments</Label>
        <Textarea 
          id={`${id}-comments`} 
          className="min-h-[60px]" 
          placeholder="Enter comments..." 
          style={{ border: '1px solid #d1d5db', backgroundColor: '#f3f4f6' }}
        />
      </div>
    </div>
  );
};

export default InternalControlForm;