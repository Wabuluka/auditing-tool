import { useState } from "react";
import { RiskAssessmentTable } from "./admin/components/RiskAssessmentTable";
import { TimelineTable } from "./admin/components/TimeLineTable";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { YesNoSelect } from "../components/ui/yes-no-select";
import { CheckboxList } from "../components/ui/checkbox-list";
import { Card, CardContent } from "../components/ui/card";
import { auditStrategyApi } from "../lib/api";
import { type CreateAuditStrategyData } from "../Types/audit-strategy";

const Index = () => {
  const [auditOpinion, setAuditOpinion] = useState("YES");
  const [fraud, setFraud] = useState("YES");
  const [materialMisstatementRisks, setMaterialMisstatementRisks] = useState("YES");
  const [internalControls, setInternalControls] = useState("YES");
  const [accountingPolicies, setAccountingPolicies] = useState("YES");
  const [fairPresentation, setFairPresentation] = useState("YES");
  const [valueForMoney, setValueForMoney] = useState("YES");
  const [groupAudits, setGroupAudits] = useState("YES");
  const [otherScope, setOtherScope] = useState("YES");
  const [auditTeam, setAuditTeam] = useState("YES");
  const [auditScope, setAuditScope] = useState("YES");
  const [expertsServiceOrgs, setExpertsServiceOrgs] = useState("YES");
  const [managementExperts, setManagementExperts] = useState("YES");
  const [auditorExperts, setAuditorExperts] = useState("YES");
  const [serviceOrganizations, setServiceOrganizations] = useState("YES");
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [customRisk, setCustomRisk] = useState("");

  const [commitmentStatement, setCommitmentStatement] = useState("YES");
  const [include521, setInclude521] = useState("YES");
  const [include522, setInclude522] = useState("YES");
  const [include523, setInclude523] = useState("YES");
  const [include524, setInclude524] = useState("YES");
  const [include525, setInclude525] = useState("YES");
  const [include71, setInclude71] = useState("YES");
  const [include72, setInclude72] = useState("YES");
  const [include73, setInclude73] = useState("YES");
  const [include74, setInclude74] = useState("YES");
  const [include75, setInclude75] = useState("YES");
  const [include81, setInclude81] = useState("YES");
  const [checkedPolicies, setCheckedPolicies] = useState<string[]>([]);
  const [checkedAssumptions, setCheckedAssumptions] = useState<string[]>([]);
  const [customAssumption, setCustomAssumption] = useState("");
  const [includeMaterialityConsiderations, setIncludeMaterialityConsiderations] = useState("YES");
  const [materialityExplanation, setMaterialityExplanation] = useState("");
  const [selectedBenchmark, setSelectedBenchmark] = useState("");
  const [materialityThreshold, setMaterialityThreshold] = useState("2%");
  const [checkedReasons, setCheckedReasons] = useState<string[]>([]);
  const [customReason, setCustomReason] = useState("");
  const [checkedReports, setCheckedReports] = useState<string[]>([]);
  const [customReport, setCustomReport] = useState("");
  const [discussionHeld, setDiscussionHeld] = useState("YES");
  const [discussionExplanation, setDiscussionExplanation] = useState("");
  const [checkedPlanningPoints, setCheckedPlanningPoints] = useState<string[]>([]);
  const [customPlanningPoint, setCustomPlanningPoint] = useState("");
  const [checkedCompletionPoints, setCheckedCompletionPoints] = useState<string[]>([]);
  const [customCompletionPoint, setCustomCompletionPoint] = useState("");
  const [newStandards, setNewStandards] = useState("YES");
  const [accountingSystems, setAccountingSystems] = useState("YES");
  const [businessEnvironment, setBusinessEnvironment] = useState("YES");

  const policies = [
    "All partners and staff are required to complete an annual independence declaration.",
    "All new partners and staff are required to complete an independence confirmation and complete annual ethical training.",
    "Rotation policies covering audit engagement partners and other key members of the audit team.",
    "Use by managers and partners of our client and engagement acceptance system, which requires all non-audit services to be approved in advance by the audit engagement partner."
  ];

  const assumptions = [
    "Have a reasonable knowledge of business, economic activities, and accounts",
    "Have a willingness to study the information in the financial statements with reasonable diligence",
    "Understand that financial statements are prepared, presented, and audited to levels of materiality",
    "Recognise the uncertainties inherent in the measurement of amounts based on the use of estimates, judgement, and consideration of future events",
    "Will make reasonable economic decisions based on the information in the financial statements"
  ];

  const reasons = [
    "the nature of the entity and the industry in which it operates",
    "users focus on the particular item in the financial statements",
    "the relative volatility of the benchmark",
    "Any other (please explain)"
  ];

  const reports = [
    "Our Audit Strategy Memorandum",
    "Our Audit Completion Report",
    "Management letter",
    "Auditor's Annual Report"
  ];

  const planningPoints = [
    "Our responsibilities in relation to the audit of the financial statements",
    "The planned scope and timing of the audit",
    "Significant audit risks and areas of management judgement",
    "Our commitment to independence",
    "Responsibilities for preventing and detecting errors",
    "Materiality and misstatements",
    "Fees for audit and other services"
  ];

  const completionPoints = [
    "Significant deficiencies in internal control",
    "Significant findings from the audit",
    "Significant matters discussed with management",
    "Significant difficulties, if any, encountered during the audit",
    "Qualitative aspects of the entity's accounting practices, including accounting policies, accounting estimates and financial statement disclosures",
    "Our conclusions on the significant audit risks and areas of management judgement",
    "Summary of misstatements",
    "Management representation letter",
    "Our proposed draft audit report",
    "Independence"
  ];

  const riskOptions = [
    "Management override of controls",
    "Valuation of the financial instruments",
    "Valuation of property, plant and equipment",
    "Any other (please identify)"
  ];

  const handleRiskChange = (risk: string) => {
    setSelectedRisks(prev =>
      prev.includes(risk)
        ? prev.filter(r => r !== risk)
        : [...prev, risk]
    );
  };

  const handleSubmit = async () => {
    // Collect data from state
    const data: CreateAuditStrategyData = {
      engagement: 1, // TODO: Get from context or props
      status: 'draft',
      introduction: "Introduction to the audit strategy",
      engagement_terms_reference: "Reference to engagement letter and terms",
      audit_opinion_scope: auditOpinion === "YES" ? "We are responsible for forming and expressing an opinion..." : "",
      fraud_responsibilities: fraud === "YES" ? "The responsibility for safeguarding assets..." : "",
      risk_assessment_approach: materialMisstatementRisks === "YES" ? "We are responsible for Identifying and assessing..." : "",
      internal_controls_approach: internalControls === "YES" ? "Management is responsible for such internal control..." : "",
      accounting_policies_evaluation: accountingPolicies === "YES" ? "While it's the management mandate..." : "",
      fair_presentation_approach: fairPresentation === "YES" ? "We are responsible for evaluating the overall presentation..." : "",
      value_for_money_scope: valueForMoney === "YES" ? "We are also responsible for forming a view..." : "",
      group_audit_scope: groupAudits === "YES" ? "Obtain sufficient appropriate audit evidence..." : "",
      other_scope_responsibilities: otherScope === "YES" ? "Any other scope responsibilities..." : "",
      going_concern_assessment: "Going concern assessment approach",
      management_responsibilities: "Management responsibilities section",
      auditor_responsibilities: "Auditor responsibilities section",
      audit_team_details: auditTeam === "YES" ? "Team members, titles, roles and contact details" : "",
      audit_scope_description: auditScope === "YES" ? "Our audit approach is designed to provide..." : "",
      audit_approach_description: "Audit approach description",
      risk_based_approach_details: "Details of risk-based audit approach",
      substantive_vs_controls_strategy: "Strategy for substantive vs controls testing",
      management_experts_used: managementExperts === "YES" ? "Management experts details" : "",
      audit_experts_used: auditorExperts === "YES" ? "Audit experts details" : "",
      service_organizations: serviceOrganizations === "YES" ? "Service organizations details" : "",
      expert_competence_assessment: "Assessment of expert competence and objectivity",
      service_org_controls_evaluation: "Evaluation of service organization controls",
      materiality_benchmark: selectedBenchmark,
      materiality_percentage: materialityThreshold === "1%" ? "1" : materialityThreshold === "2%" ? "2" : materialityThreshold === "5%" ? "5" : "10",
      overall_materiality: "100000", // TODO
      performance_materiality: "50000", // TODO
      clearly_trivial_threshold: "3000", // TODO
      materiality_benchmark_justification: "Justification for materiality benchmark choice",
      materiality_revision_circumstances: "Circumstances that would require materiality revision",
      significant_difficulties: commitmentStatement === "YES" ? "Any significant difficulties encountered" : "",
      internal_audit_reliance: include521 === "YES" ? "Extent of reliance on internal audit work" : "",
      internal_audit_organizational_status: include523 === "YES" ? "Assessment of internal audit organizational status" : "",
      internal_audit_competence: include523 === "YES" ? "Assessment of internal audit competence" : "",
      internal_audit_systematic_approach: include523 === "YES" ? "Assessment of systematic approach" : "",
      internal_audit_reports_review: include525 === "YES" ? "Review of internal audit reports" : "",
      audit_fees: "50000", // TODO
      other_services_fees: "10000", // TODO
      fee_breakdown: "Detailed breakdown of fees",
      independence_confirmation: include71 === "YES" ? "We are committed to independence..." : "",
      independence_policies_procedures: include73 === "YES" ? "Independence policies and procedures in place" : "",
      rotation_policies: include73 === "YES" ? "Rotation policies for engagement partners" : "",
      new_standards_amendments: newStandards === "YES" ? "Mention/add the new standards and amendments..." : "",
      accounting_system_changes: accountingSystems === "YES" ? "Changes in accounting systems" : "",
      business_regulatory_changes: businessEnvironment === "YES" ? "Changes in business and regulatory environment" : "",
      key_communication_points: "Communication strategy and key points",
      team_attestation_completed: false,
      prepared_date: new Date().toISOString().split('T')[0],
      comments: "Comments",
    };

    try {
      const response = await auditStrategyApi.createAuditStrategy(data);
      if (response.success) {
        alert("Audit strategy submitted successfully");
      } else {
        alert("Failed to submit audit strategy");
      }
    } catch (error) {
      console.error("Error submitting audit strategy:", error);
      alert("Error submitting audit strategy");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 print:p-4">

      <h1 className="text-3xl font-bold text-left mb-8 text-primary">Overall Audit Plan and Strategy</h1>

      <div className="mb-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
        <p className="text-blue-800 leading-relaxed text-lg">
          The audit strategy sets the scope, timing and direction of the audit. The document varies according to the size of the entity and the complexity of the audit. For example, for a small audit a brief memorandum prepared at the completion of the previous audit, based on a review of the working papers and highlighting issues identified, updated and changed in the current period can serve as the basis for planning the current audit. If matters have already been covered elsewhere in the audit file there is no need to duplicate the work but a cross reference to the location of the work should be provided.
        </p>
      </div>

      <Accordion type="multiple" defaultValue={["section-1", "section-2", "section-3", "section-4"]} className="space-y-4">
          {/* Introduction */}
          <AccordionItem value="section-1" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-2xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">1</span> Introduction</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="prose max-w-none">
                <Textarea
                  placeholder="Add notes or comments about the introduction..."
                  className="min-h-[100px]"
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Scope of Audit Engagement */}
          <AccordionItem value="section-2" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">2</span> Scope of Audit Engagement</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-6">
              <p className="text-foreground mb-4">
                Cover under the following headings the terms of the audit engagement and any specific legal and regulatory requirements and their impact on the engagement.
              </p>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">2.1 Terms of Engagement and Scope of Services</h3>
                <Textarea placeholder="Reference to engagement letter..." className="mb-4" />
                
                <h4 className="text-base font-semibold text-foreground mt-4 mb-2">2.1.1 Audit Opinion</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-sm font-medium text-gray-700">
                        Include Audit Opinion section
                      </label>
                      <YesNoSelect onValueChange={setAuditOpinion} />
                    </div>
                    {auditOpinion === "YES" && (
                      <div className="bg-accent/50 p-4 rounded-md text-sm space-y-3">
                        <p>We are responsible for forming and expressing an opinion on whether the financial statements are prepared and presented fairly, in all material respects, in accordance with the{' '}
                          <Input
                            className="inline w-32 h-6 text-xs px-1 border border-gray-300 rounded"
                            placeholder="state framework"
                            defaultValue=""
                          />
                          {' '}and national laws{' '}
                          <Input
                            className="inline w-48 h-6 text-xs px-1 border border-gray-300 rounded"
                            placeholder="state particular laws applicable to the organisation"
                            defaultValue=""
                          />
                          {' '}and practice guidance as issued by ICPAU. Our audit does not relieve management or Those Charged With Governance, of their responsibilities.</p>
                        <p>The Management (or appropriate body in charge of governance) is responsible for the preparation and fair presentation of financial statements in accordance to{' '}
                          <Input
                            className="inline w-32 h-6 text-xs px-1 border border-gray-300 rounded"
                            placeholder="state framework"
                            defaultValue=""
                          />
                          {' '}issued by{' '}
                          <Input
                            className="inline w-40 h-6 text-xs px-1 border border-gray-300 rounded"
                            placeholder="state standard issuing body"
                            defaultValue=""
                          />
                          {' '}and in accordance with national laws{' '}
                          <Input
                            className="inline w-40 h-6 text-xs px-1 border border-gray-300 rounded"
                            placeholder="state national laws applicable"
                            defaultValue=""
                          />
                          {' '}and for such internal controls as the management may determine necessary to enable the preparation of financial statements that are free from material misstatement, whether due to fraud or error.</p>
                        <p>The management are also responsible for assessing whether it is appropriate for the organisation to prepare its financial statements on a going concern basis disclosing as applicable, matters related to going concern.</p>
                        <p>As auditors, we are required to obtain sufficient appropriate audit evidence regarding, and conclude on : a) whether a material uncertainty related to going concern exists; and b) consider the appropriateness of the management's use of the going concern basis of accounting in the preparation of the financial statements.</p>
                      </div>
                    )}
                    {auditOpinion === "NO" && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Clarification on standards to follow
                        </label>
                        <Textarea
                          placeholder="Please clarify which standards to follow..."
                          className="min-h-[100px]"
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.2 Fraud</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-sm font-medium text-gray-700">
                        Include Fraud section
                      </label>
                      <YesNoSelect onValueChange={setFraud} />
                    </div>
                    {fraud === "YES" && (
                      <div className="space-y-4">
                        <Textarea
                          placeholder="The responsibility for safeguarding assets and for the prevention and detection of fraud, error and non-compliance with law or regulations rests with both Those Charged With Governance and management. This includes establishing and maintaining internal controls over compliance with relevant laws and regulations, and the reliability of financial reporting.

As part of our audit procedures in relation to fraud we are required to enquire of those charged with governance, including key management and Internal Audit, as to their knowledge of instances of fraud, the risk of fraud and their views on internal controls that mitigate the fraud risks. In accordance with International Standards on Auditing, we plan and perform our audit so as to obtain reasonable assurance that the financial statements taken as a whole are free from material misstatement, whether caused by fraud or error. However, our audit should not be relied upon to identify all such misstatements."
                          className="min-h-[120px]"
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.3 Risks of Material Misstatement</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Risks of Material Misstatement section
                      </label>
                      <Select onValueChange={setMaterialMisstatementRisks}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {materialMisstatementRisks === "YES" && (
                      <div className="space-y-4">
                        <p>We are responsible for Identifying and assessing the risks of material misstatement of the financial statements, whether due to fraud or error, design and perform audit procedures responsive to those risks, and obtain audit evidence that is sufficient and appropriate to provide a basis for our opinion. The risk of not detecting a material misstatement resulting from fraud is higher than for one resulting from error, as fraud may involve collusion, forgery, intentional omissions, misrepresentations, or the override of internal control.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.4 Internal Controls</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Internal Controls section
                      </label>
                      <Select onValueChange={setInternalControls}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {internalControls === "YES" && (
                      <div className="space-y-4">
                        <p>Management is responsible for such internal control as management determines is necessary to enable the preparation of financial statements that are free from material misstatement, whether due to fraud or error.</p>
                        <p>We are responsible for obtaining an understanding of internal control relevant to our audit and the preparation of the financial statements to design audit procedures that are appropriate in the circumstances, but not for the purpose of expressing an opinion on the effectiveness of the Organisation's internal control.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.5 Accounting policies</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Accounting Policies section
                      </label>
                      <Select onValueChange={setAccountingPolicies}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {accountingPolicies === "YES" && (
                      <div className="space-y-4">
                        <p>While it's the management mandate to choose appropriate accounting policies, we are responsible for evaluating the appropriateness of accounting policies used and the reasonableness of accounting estimates and related disclosures made by the Management.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.6 Fair Presentation</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Fair Presentation section
                      </label>
                      <Select onValueChange={setFairPresentation}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {fairPresentation === "YES" && (
                      <div className="space-y-4">
                        <p>We are responsible for evaluating the overall presentation, structure and content of the financial statements, including the disclosures, and whether the financial statements represent the underlying transactions and events in a manner that achieves fair presentation.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.7 Value for Money (where relevant)</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-blue-600">
                        Include Value for Money section
                      </label>
                      <Select onValueChange={setValueForMoney}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {valueForMoney === "YES" && (
                      <div className="space-y-4">
                        <p>We are also responsible for forming a view on the arrangements that the organisation has in place to secure economy, efficiency and effectiveness in its use of resources. We discuss our approach to Value for Money work further in our report.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1.8 Group Audits (where relevant)</h4>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Group Audits section
                      </label>
                      <Select onValueChange={setGroupAudits}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {groupAudits === "YES" && (
                      <div className="space-y-4">
                        <p>Obtain sufficient appropriate audit evidence regarding the financial information of the entities or business activities within the Group to express an opinion on the Group's financial statements. We are responsible for the direction, supervision and performance of the Group audit. We remain solely responsible for our audit opinion.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1 Other scope (if any)</h4>
                <div className="mb-4">
                  <div className="mb-4 flex justify-between items-center">
                    <label className="text-sm font-medium text-gray-700">
                      Include Other Scope section
                    </label>
                    <Select onValueChange={setOtherScope}>
                      <SelectTrigger className="w-32 border-gray-300">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {otherScope === "YES" && (
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Any other scope responsibilities..."
                        className="min-h-[100px]"
                      />
                    </div>
                  )}
                </div>

                <h4 className="text-base font-semibold text-foreground mt-6 mb-2">2.1 The Audit team</h4>
                <div className="mb-4">
                  <div className="mb-4 flex justify-between items-center">
                    <label className="text-sm font-medium text-gray-700">
                      Include The Audit team section
                    </label>
                    <Select onValueChange={setAuditTeam}>
                      <SelectTrigger className="w-32 border-gray-300">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {auditTeam === "YES" && (
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Mention team members, their titles, roles and contact. Ref to team members."
                        className="min-h-[100px]"
                      />
                    </div>
                  )}
                </div>

              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Audit Scope, Approach and Timelines */}
          <AccordionItem value="section-3" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">3</span> Audit Scope, Approach and Timelines</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">3.1 Audit Scope</h3>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Audit Scope section
                      </label>
                      <Select onValueChange={setAuditScope}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {auditScope === "YES" && (
                      <div className="bg-accent/50 p-4 rounded-md text-sm">
                        <p>Our audit approach is designed to provide an audit that complies with all professional requirements.</p>
                        <p>Our audit of the financial statements will be conducted in accordance with International Standards on Auditing as issued by the International Auditing and Assurance Standards Board (IAASB), relevant ethical and professional standards, local/national guidance (where applicable), our own audit approach and in accordance with the terms of our engagement. Our work is focused on those aspects of the organisation's activities which we consider to have a higher risk of material misstatement, such as those impacted by management judgement and estimation, application of new accounting standards, changes of accounting policy, changes to operations or areas which have been found to contain material errors in the past.</p>
                      </div>
                    )}
                    {auditScope === "NO" && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Clarification on standards to follow
                        </label>
                        <Textarea
                          placeholder="Please clarify which standards to follow..."
                          className="min-h-[100px]"
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>

                <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">3.2 Audit Approach</h3>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="bg-accent/50 p-4 rounded-md text-sm space-y-3 mb-6">
                      <p>Our audit approach is risk-based, and the nature, extent, and timing of our audit procedures are primarily driven by the areas of the financial statements we consider to be more susceptible to material misstatement. Following our risk assessment where we assess the inherent risk factors (subjectivity, complexity, uncertainty, change and susceptibility to misstatement due to management bias or fraud) to aid in our risk assessment, we develop our audit strategy and design audit procedures to respond to the risks we have identified.</p>
                      <p>If we conclude that appropriately-designed controls are in place, we may plan to test and rely on those controls. If we decide controls are not appropriately designed, or we decide that it would be more efficient to do so, we may take a wholly substantive approach to our audit testing where, in our professional judgement, substantive procedures alone will provide sufficient appropriate audit evidence. Substantive procedures are audit procedures designed to detect material misstatements at the assertion level and comprise tests of detail (of classes of transaction, account balances, and disclosures), and substantive analytical procedures.</p>
                      <p>Irrespective of our assessed risks of material misstatement, which takes account of our evaluation of the operating effectiveness of controls, we are required to design and perform substantive procedures for each material class of transaction, account balance, and disclosure.</p>
                      <p>Our audit will be planned and performed so as to provide reasonable assurance that the financial statements are free from material misstatement and give a true and fair view. The concept of materiality and how we define a misstatement is explained in more detail in our materiality assessment section.</p>
                      <p>The diagram on the next page outlines the procedures we perform at the different stages of the audit.</p>
                    </div>
                  </CardContent>
                </Card>
                
                <h3 className="text-lg font-semibold text-foreground mb-4">3.3 Audit Timeline</h3>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <TimelineTable />
                  </CardContent>
                </Card>

                <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">3.4 Use of Experts and Service Organisations</h3>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include Use of Experts and Service Organisations section
                      </label>
                      <Select onValueChange={setExpertsServiceOrgs}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {expertsServiceOrgs === "YES" && (
                      <div className="bg-accent/50 p-4 rounded-md text-sm space-y-3">
                        <Card className="mb-4 border border-gray-300">
                          <CardContent className="pt-4">
                            <div className="mb-4 flex justify-between items-center">
                              <label className="text-sm font-medium text-gray-700">
                                Does management make use of experts in specific areas?
                              </label>
                              <Select onValueChange={setManagementExperts}>
                                <SelectTrigger className="w-32 border-gray-300">
                                  <SelectValue placeholder="Select option" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="YES">YES</SelectItem>
                                  <SelectItem value="NO">NO</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            {managementExperts === "YES" && (
                              <div className="space-y-3 ml-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    (a) Item of account
                                  </label>
                                  <Input
                                    className="w-full border border-gray-300 rounded"
                                    placeholder="Enter item of account..."
                                    defaultValue=""
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    (b) Management experts name, qualification and contact
                                  </label>
                                  <Textarea
                                    placeholder="Enter expert details: name, qualification, and contact information..."
                                    className="min-h-[80px]"
                                  />
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                        <Card className="mb-4 border border-gray-300">
                          <CardContent className="pt-4">
                            <div className="mb-4 flex justify-between items-center">
                              <label className="text-sm font-medium text-gray-700">
                                Do we use experts to assist us to obtain audit evidence?
                              </label>
                              <Select onValueChange={setAuditorExperts}>
                                <SelectTrigger className="w-32 border-gray-300">
                                  <SelectValue placeholder="Select option" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="YES">YES</SelectItem>
                                  <SelectItem value="NO">NO</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            {auditorExperts === "YES" && (
                              <div className="space-y-3 ml-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    (a) Item of account
                                  </label>
                                  <Input
                                    className="w-full border border-gray-300 rounded"
                                    placeholder="Enter item of account..."
                                    defaultValue=""
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    (b) Auditor's experts name, qualification and contact
                                  </label>
                                  <Textarea
                                    placeholder="Enter auditor expert details: name, qualification, and contact information..."
                                    className="min-h-[80px]"
                                  />
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                        <Card className="mb-4 border border-gray-300">
                          <CardContent className="pt-4">
                            <p><strong>Service organisations</strong></p>
                            <p>International Standards on Auditing define service organisations as third party organisations that provide services to the Organisation that are part of its information systems relevant to financial reporting. We are required to obtain an understanding of the services provided by service organisations as well as evaluating the design and implementation of controls over those services.</p>
                            <div className="mb-4 flex justify-between items-center">
                              <label className="text-sm font-medium text-gray-700">
                                Are there any identified service organisations relevant to the audit?
                              </label>
                              <Select onValueChange={setServiceOrganizations}>
                                <SelectTrigger className="w-32 border-gray-300">
                                  <SelectValue placeholder="Select option" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="YES">YES</SelectItem>
                                  <SelectItem value="NO">NO</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            {serviceOrganizations === "YES" && (
                              <div className="space-y-3 ml-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    (a) Service organisation and the nature of their service
                                  </label>
                                  <Textarea
                                    placeholder="Enter service organisation name and describe the nature of their service..."
                                    className="min-h-[80px]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    (b) Service organisation contact
                                  </label>
                                  <Input
                                    className="w-full border border-gray-300 rounded"
                                    placeholder="Enter service organisation contact information..."
                                    defaultValue=""
                                  />
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Risk Assessment */}
          <AccordionItem value="section-4" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">4</span> Identification of Key Risks</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-6">
              <div className="bg-accent/50 p-4 rounded-md text-sm space-y-3 mb-6">
                <p>Following the risk assessment approach discussed in the audit strategy document, we have identified risks relevant to the audit of financial statements. The risks that we identify are categorised as significant, enhanced or standard. The definitions of the level of risk rating are given below:</p>

                <p><strong>Significant risk</strong></p>
                <p>A risk that is assessed as being at or close to the upper end of the spectrum of inherent risk, based on a combination of the likelihood of a misstatement occurring and the magnitude of any potential misstatement. A fraud risk is always assessed as a significant risk (as required by auditing standards), including management override of controls and revenue recognition.</p>

                <p><strong>Enhanced risk</strong></p>
                <p>An area with an elevated risk of material misstatement at the assertion level, other than a significant risk, based on factors/ information inherent to that area. Enhanced risks require additional consideration but do not rise to the level of a significant risk. These include but are not limited to:</p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Key areas of management judgement and estimation uncertainty, including accounting estimates related to material classes of transaction, account balances, and disclosures but which are not considered to give rise to a significant risk of material misstatement; and</li>
                  <li>Risks relating to other assertions and arising from significant events or transactions that occurred during the period.</li>
                </ul>

                <p><strong>Standard risk</strong></p>
                <p>A risk related to assertions over classes of transaction, account balances, and disclosures that are relatively routine, non-complex, tend to be subject to systematic processing, and require little or no management judgement/ estimation. Although it is considered that there is a risk of material misstatement, there are no elevated or special factors related to the nature of the financial statement area, the likely magnitude of potential misstatements, or the likelihood of a risk occurring.</p>
              </div>

              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">4.1 Summary risk assessment</h3>
                  <div className="bg-accent/50 p-4 rounded-md text-sm space-y-3">
                    <p>The following highlights those risks which we deem to be significant and other enhanced risks in respect of the organisation.</p>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Risks:</label>
                        <Select onValueChange={handleRiskChange}>
                          <SelectTrigger className="w-full border-gray-300">
                            <SelectValue placeholder="Choose a risk to add..." />
                          </SelectTrigger>
                          <SelectContent>
                            {riskOptions.map((risk) => (
                              <SelectItem key={risk} value={risk}>
                                {risk}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {selectedRisks.includes("Any other (please identify)") && (
                        <div className="mt-3">
                          <Input
                            placeholder="Please identify any other risks..."
                            value={customRisk}
                            onChange={(e) => setCustomRisk(e.target.value)}
                            className="w-full border border-gray-300 rounded"
                          />
                        </div>
                      )}

                      {selectedRisks.length > 0 && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Selected Risks:</label>
                          <ul className="list-disc list-inside space-y-2 ml-4">
                            {selectedRisks.map((risk, index) => (
                              <li key={index}>{risk}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">4.2 Identified Audit Risks and Planned Testing Strategy</h3>
                  <RiskAssessmentTable />
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>

          {/* Other Considerations */}
          <AccordionItem value="section-5" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">5</span> Other Considerations</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-4">
              <Card className="mt-6 mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">5.1 Significant difficulties encountered during the course of audit</h3>
                  <div className="bg-accent/50 p-4 rounded-md text-sm space-y-3">
                    <p>In accordance with ISA 260 (Revised) Communication with those Charged with Governance we are required to communicate certain matters to the organisation which include but not limited to significant difficulties encountered during the audit and these matters may include:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Significant delays by management, the unavailability of entity personnel, or an unwillingness by management to provide information necessary for the auditor to perform the auditor's procedures.</li>
                      <li>An unreasonably brief time within which to complete our audit.</li>
                      <li>Extensive unexpected effort required to obtain sufficient appropriate audit evidence.</li>
                      <li>The unavailability of expected information.</li>
                      <li>Restrictions imposed on us by management.</li>
                      <li>Management's unwillingness to make or extend its assessment of the entity's ability to continue as a going concern when requested.</li>
                    </ul>
                    <div className="mt-4">
                      <div className="mb-4 flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-700">
                          We will highlight to you on a timely basis should we encounter any such difficulties (if our audit process is unduly impeded, this could require us to issue a modified auditor's report)
                        </label>
                        <Select onValueChange={setCommitmentStatement}>
                          <SelectTrigger className="w-32 border-gray-300">
                            <SelectValue placeholder="Select option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="YES">YES</SelectItem>
                            <SelectItem value="NO">NO</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {commitmentStatement === "NO" && (
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Explanation for not committing to timely communication
                          </label>
                          <Textarea
                            placeholder="Please explain why you cannot commit to timely communication of difficulties..."
                            className="min-h-[100px]"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* <Card className="mt-6 mb-4 border border-gray-300"> */}
                <CardContent className="pt-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">5.2 Internal audit function</h3>
                  <div className="bg-accent/50 p-4 rounded-md text-lg space-y-3">
                    <Card className="mb-4 border border-gray-300">
                      <CardContent className="pt-4">
                        <div className="mb-4 flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">
                            Include 5.2.1
                          </label>
                          <Select onValueChange={setInclude521}>
                            <SelectTrigger className="w-32 border-gray-300">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="YES">YES</SelectItem>
                              <SelectItem value="NO">NO</SelectItem>
                              <SelectItem value="NA">NA</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {include521 === "YES" && (
                          <div>
                            <p>5.2.1 Where possible we will seek to utilise the work performed by internal audit to modify the nature, extent and timing of our audit procedures. We will meet with internal audit to discuss the progress and findings of their work prior to the commencement of our controls evaluation procedures.</p>
                            <div className="mt-2">
                              <label className="block text-sm font-medium text-gray-700 mb-1">Cross reference to:</label>
                              <Input className="w-full border border-gray-300 rounded" placeholder="Enter cross reference..." defaultValue="" />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                    <Card className="mb-4 border border-gray-300">
                      <CardContent className="pt-4">
                        <div className="mb-4 flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">
                            Include 5.2.2
                          </label>
                          <Select onValueChange={setInclude522}>
                            <SelectTrigger className="w-32 border-gray-300">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="YES">YES</SelectItem>
                              <SelectItem value="NO">NO</SelectItem>
                              <SelectItem value="NA">NA</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {include522 === "YES" && (
                          <p>5.2.2 Where we intend to rely on the work on internal audit, we will evaluate the work performed by your internal audit team and perform our own audit procedures to determine its adequacy for our audit.</p>
                        )}
                      </CardContent>
                    </Card>
                    <Card className="mb-4 border border-gray-300">
                      <CardContent className="pt-4">
                        <div className="mb-4 flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">
                            Include 5.2.3
                          </label>
                          <Select onValueChange={setInclude523}>
                            <SelectTrigger className="w-32 border-gray-300">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="YES">YES</SelectItem>
                              <SelectItem value="NO">NO</SelectItem>
                              <SelectItem value="NA">NA</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {include523 === "YES" && (
                          <p>5.2.3 We assess the extent to which the internal audit function's organisational status and relevant policies and procedures support the objectivity of the internal auditors, the level of competence of the internal audit function, and whether the internal audit function applies a systematic and disciplined approach, including quality control.</p>
                        )}
                      </CardContent>
                    </Card>
                    <Card className="mb-4 border border-gray-300">
                      <CardContent className="pt-4">
                        <div className="mb-4 flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">
                            Include 5.2.4
                          </label>
                          <Select onValueChange={setInclude524}>
                            <SelectTrigger className="w-32 border-gray-300">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="YES">YES</SelectItem>
                              <SelectItem value="NO">NO</SelectItem>
                              <SelectItem value="NA">NA</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {include524 === "YES" && (
                          <p>5.2.4 At the planning stage we do not expect to specifically rely on the work of the internal audit function for the purpose of our audit.</p>
                        )}
                      </CardContent>
                    </Card>
                    <Card className="mb-4 border border-gray-300">
                      <CardContent className="pt-4">
                        <div className="mb-4 flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">
                            Include 5.2.5
                          </label>
                          <Select onValueChange={setInclude525}>
                            <SelectTrigger className="w-32 border-gray-300">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="YES">YES</SelectItem>
                              <SelectItem value="NO">NO</SelectItem>
                              <SelectItem value="NA">NA</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {include525 === "YES" && (
                          <p>5.2.5 Nonetheless, we will obtain a copy of the reports issued by internal audit relating to the financial period under audit to determine whether any findings will have an impact on our risk assessment and planned audit procedures.</p>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              {/* </Card> */}
            </AccordionContent>
          </AccordionItem>

          {/* Audit Fees and Other Services */}
          <AccordionItem value="section-6" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">6</span> Audit fees and other services</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div className="bg-accent/50 p-4 rounded-md text-lg">
                    <p>The audit fees (exclusive of VAT) for the audit of <Input className="inline w-48 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="include the organization" defaultValue="" /> for the year ended <Input className="inline w-32 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="include period" defaultValue="" /> are set out below.</p>
                    <div className="mt-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cross reference to:</label>
                      <Input className="w-full border border-gray-300 rounded" placeholder="Enter cross reference..." defaultValue="" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>

          {/* Confirmation of our Independence */}
          <AccordionItem value="section-7" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">7</span> Confirmation of our independence</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="bg-accent/50 p-4 rounded-md text-lg space-y-4">
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include 7.1
                      </label>
                      <Select onValueChange={setInclude71}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {include71 === "YES" && (
                      <p>7.1 We are committed to independence and confirm that we comply with the International Code of Ethics for Professional Accountants (including International Independence Standards) as issued by the International Foundation for Ethics and Audit and the national ethics code and legislations on ethics. In addition, we have set out in this section any matters or relationships we believe may have a bearing on our independence or the objectivity of our audit team.</p>
                    )}
                  </CardContent>
                </Card>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include 7.2
                      </label>
                      <Select onValueChange={setInclude72}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {include72 === "YES" && (
                      <p>Based on the information provided by you and our own internal procedures to safeguard our independence as auditors, we confirm that in our professional judgement there are no relationships between us and any of our related or subsidiary entities, and you and your related entities, that create any unacceptable threats to our independence within the regulatory or professional requirements governing us as your auditors.</p>
                    )}
                  </CardContent>
                </Card>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include 7.3
                      </label>
                      <Select onValueChange={setInclude73}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {include73 === "YES" && (
                      <div>
                        <p>We have policies and procedures in place that are designed to ensure that we carry out our work with integrity, objectivity, and independence. These policies include:</p>
                        <div className="space-y-2 ml-4">
                          {policies.map((policy, index) => (
                            <div key={index}>
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  checked={checkedPolicies.includes(policy)}
                                  onCheckedChange={(checked) => {
                                    if (checked) {
                                      setCheckedPolicies(prev => [...prev, policy]);
                                    } else {
                                      setCheckedPolicies(prev => prev.filter(p => p !== policy));
                                    }
                                  }}
                                />
                                <label className="text-sm">{policy}</label>
                              </div>
                              {index === 0 && checkedPolicies.includes(policy) && (
                                <div className="mt-2 ml-6">
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Cross reference to the annual independence declaration:</label>
                                  <Input className="w-full border border-gray-300 rounded" placeholder="Enter cross reference..." defaultValue="" />
                                </div>
                              )}
                              {index === 3 && checkedPolicies.includes(policy) && (
                                <div className="mt-2 ml-6">
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Cross reference to client acceptance questionnaire:</label>
                                  <Input className="w-full border border-gray-300 rounded" placeholder="Enter cross reference..." defaultValue="" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include 7.4
                      </label>
                      <Select onValueChange={setInclude74}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {include74 === "YES" && (
                      <p>We confirm, as at the date of this report, that the engagement team and others in the firm as appropriate, we <Input className="inline w-32 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="mention the firm" defaultValue="" /> and, when applicable, our member firms, are independent and comply with relevant ethical requirements. However, if at any time you have concerns or questions about our integrity, objectivity or independence, please discuss these with the engagement partner.</p>
                    )}
                  </CardContent>
                </Card>
                <Card className="mb-4 border border-gray-300">
                  <CardContent className="pt-4">
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Include 7.5
                      </label>
                      <Select onValueChange={setInclude75}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {include75 === "YES" && (
                      <p>Prior to the provision of any non-audit services, we will undertake appropriate procedures to consider and fully assess the impact that providing the service may have on our independence as auditor.</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Materiality */}
          <AccordionItem value="section-8" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">8</span> Materiality and Misstatements</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-4">
              <div className="bg-accent/50 p-4 rounded-md text-lg">
                <p>Materiality is an expression of the relative significance or importance of a particular matter in the context of the financial statements as a whole.</p>
                <p>Misstatements in the financial statements are considered to be material if they could, individually or in aggregate, reasonably be expected to influence the economic decisions of users based on the financial statements</p>
              </div>

              <div className="mt-6">
                <div className="mb-4 flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">
                    Include 8.1 Materiality
                  </label>
                  <Select onValueChange={setInclude81}>
                    <SelectTrigger className="w-32 border-gray-300">
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="YES">YES</SelectItem>
                      <SelectItem value="NO">NO</SelectItem>
                      <SelectItem value="NA">NA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {include81 === "YES" && (
                  <div>
                    <Card className="mb-4 border border-gray-300">
                    <CardContent className="pt-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">8.1 Materiality</h3>
                        <div className="bg-accent/50 p-4 rounded-md text-lg space-y-3">
                          <p>We determine materiality for the financial statements as a whole (overall materiality) using a benchmark that, in our professional judgement, is most appropriate to entity.</p>
                          <p>We also determine an amount less than materiality (performance materiality), which is applied when we carry out our audit procedures and is designed to reduce to an appropriately low level the probability that the aggregate of uncorrected and undetected misstatements exceeds overall materiality.</p>
                          <p>Further, we set a threshold above which all misstatements we identify during our audit (adjusted and unadjusted) will be reported to the Authority.</p>
                          <p>Judgements on materiality are made in light of surrounding circumstances and are affected by the size and nature of a misstatement, or a combination of both. Judgements about materiality are based on a consideration of the common financial information needs of users as a group and not on specific individual users.</p>
                          <p>An assessment of what is material is a matter of professional judgement and is affected by our perception of the financial information needs of the users of the financial statements.</p>
                        </div>
                        <div className="mt-6">
                          <p>In making our assessment we assume that users:</p>
                          <div className="ml-4">
                            <CheckboxList
                              items={assumptions}
                              checked={checkedAssumptions}
                              onCheckedChange={(item, checked) => {
                                if (checked) {
                                  setCheckedAssumptions(prev => [...prev, item]);
                                } else {
                                  setCheckedAssumptions(prev => prev.filter(a => a !== item));
                                }
                              }}
                            />
                          </div>
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Add custom assumption:</label>
                            <div className="flex space-x-2">
                              <Input
                                placeholder="Enter custom assumption..."
                                value={customAssumption}
                                onChange={(e) => setCustomAssumption(e.target.value)}
                                className="flex-1 border border-gray-300 rounded"
                              />
                              <Button onClick={() => {
                                if (customAssumption.trim()) {
                                  setCheckedAssumptions(prev => [...prev, customAssumption.trim()]);
                                  setCustomAssumption("");
                                }
                              }}>Add</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="mb-4 border border-gray-300">
                    <CardContent className="pt-4">
                      <div className="mb-4 flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-700">
                          Include Materiality Considerations
                        </label>
                        <Select onValueChange={setIncludeMaterialityConsiderations}>
                          <SelectTrigger className="w-32 border-gray-300">
                            <SelectValue placeholder="Select option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="YES">YES</SelectItem>
                            <SelectItem value="NO">NO</SelectItem>
                            <SelectItem value="NA">NA</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {includeMaterialityConsiderations === "YES" && (
                        <div className="bg-accent/50 p-4 rounded-md text-lg space-y-3">
                          <p>We consider overall materiality and performance materiality while planning and performing our audit based on quantitative and qualitative factors</p>
                          <p>When planning our audit, we make judgements about the size of misstatements we consider to be material. This provides a basis for our risk assessment procedures, including identifying and assessing the risks of material misstatement, and determining the nature, timing and extent of our responses to those risks.</p>
                          <p>The overall materiality and performance materiality that we determine does not necessarily mean that uncorrected misstatements that are below materiality, individually or in aggregate, will be considered immaterial.</p>
                          <p>We revise materiality as our audit progresses should we become aware of information that would have caused us to determine a different amount had we been aware of that information at the planning stage.</p>
                        </div>
                      )}
                      {includeMaterialityConsiderations === "NO" && (
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Explanation for not including materiality considerations
                          </label>
                          <Textarea
                            placeholder="Please explain why you are not including materiality considerations..."
                            value={materialityExplanation}
                            onChange={(e) => setMaterialityExplanation(e.target.value)}
                            className="min-h-[100px]"
                          />
                        </div>
                      )}
                      <div className="mt-6">
                        <p>We consider that gross expenditure at the surplus/ deficit on the provision of services level is the key focus of users of the financial statements and, as such, we base our materiality levels around this benchmark</p>
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Select the most applicable benchmark:</label>
                          <Select value={selectedBenchmark} onValueChange={setSelectedBenchmark}>
                            <SelectTrigger className="w-full border-gray-300">
                              <SelectValue placeholder="Choose a benchmark..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="(a) profit before tax or normalised (or adjusted) profit before tax">(a) profit before tax or normalised (or adjusted) profit before tax</SelectItem>
                              <SelectItem value="(b) total income or total expenses">(b) total income or total expenses</SelectItem>
                              <SelectItem value="(c) gross profit">(c) gross profit</SelectItem>
                              <SelectItem value="(d) total equity">(d) total equity</SelectItem>
                              <SelectItem value="(e) net assets">(e) net assets</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="mt-6">
                          <p>We expect to set a materiality threshold of <Select value={materialityThreshold} onValueChange={setMaterialityThreshold}>
                            <SelectTrigger className="w-24 border-gray-300 inline">
                              <SelectValue placeholder="%" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1%">1%</SelectItem>
                              <SelectItem value="2%">2%</SelectItem>
                              <SelectItem value="5%">5%</SelectItem>
                              <SelectItem value="10%">10%</SelectItem>
                            </SelectContent>
                          </Select> of gross expenditure at the surplus/ deficit on the provision of services level.</p>
                        </div>
                        <div className="mt-6">
                          <p>We consider the above benchmark as the best option for materiality setting because of:</p>
                          <div className="ml-4">
                            <CheckboxList
                              items={reasons}
                              checked={checkedReasons}
                              onCheckedChange={(item, checked) => {
                                if (checked) {
                                  setCheckedReasons(prev => [...prev, item]);
                                } else {
                                  setCheckedReasons(prev => prev.filter(r => r !== item));
                                }
                              }}
                              specialItem="Any other (please explain)"
                              customValue={customReason}
                              onCustomChange={setCustomReason}
                              customPlaceholder="Please explain..."
                            />
                          </div>
                        </div>
                        <div className="mt-6 text-base">
                          <p>As set out in the table below, based on the draft financial statements we anticipate overall materiality for the year ended <Input className="inline w-32 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="mention year" defaultValue="" /> to be in the region of <Input className="inline w-48 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="include amounts" defaultValue="" />, and performance materiality to be in the region of <Input className="inline w-48 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="include amounts" defaultValue="" />.</p>
                          <p>We will accumulate misstatements identified during our audit that are above our determined clearly trivial threshold.</p>
                          <p>We have set a clearly trivial threshold for individual misstatements we identify (a reporting threshold) for reporting to the organisation and management that is consistent with a threshold where misstatements below that amount would not need to be accumulated because we expect that the accumulation of such amounts would not have a material effect on the financial statements.</p>
                          <p>Based on our preliminary assessment of overall materiality, our proposed clearly trivial threshold is <Input className="inline w-48 h-6 text-xs px-1 border border-gray-300 rounded" placeholder="mention amounts" defaultValue="" />, based on 3% of overall materiality.</p>
                          <p>Each misstatement above the reporting threshold that we identify will be classified as:</p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>Adjusted: Those misstatements that we identify and are corrected by management.</li>
                            <li>Unadjusted: Those misstatements that we identify that are not corrected by management.</li>
                          </ul>
                          <p>We will report all misstatements above the reporting threshold to management and request that they are corrected. If they are not corrected, we will report each misstatement to the organisation as unadjusted misstatements and, if they remain uncorrected, we will communicate the effect that they may have individually, or in aggregate, on our audit opinion.</p>
                          <p>Misstatements also cover qualitative misstatements, including those relating to the notes of the financial statements.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Communication Points */}
          <AccordionItem value="section-9" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">9</span> Key Communication Points</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-4">
              <div className="bg-accent/50 p-4 rounded-md text-lg mb-6">
                <p>Communication with the Organization is a two-way feedback process at the heart of our client service commitment. ISA260 (Revised) Communication with Those Charged with Governance and ISA 265 Communicating Deficiencies in Internal Control to Those Charged With Governance and Management specifically require us to communicate a number of points with you.</p>
              </div>
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">9.1 Form, timing and content of our communications</h3>
                    <div className="bg-accent/50 p-4 rounded-md text-lg space-y-3">
                      <p>We will present the following reports:</p>
                      <div className="ml-4">
                        <CheckboxList
                          items={reports}
                          checked={checkedReports}
                          onCheckedChange={(item, checked) => {
                            if (checked) {
                              setCheckedReports(prev => [...prev, item]);
                            } else {
                              setCheckedReports(prev => prev.filter(r => r !== item));
                            }
                          }}
                          hasOther={true}
                          otherLabel="Other"
                          customValue={customReport}
                          onCustomChange={setCustomReport}
                          customPlaceholder="Mention the other report..."
                        />
                      </div>
                      <p>These documents will be discussed with management prior to being presented to yourselves and their comments will be incorporated as appropriate.</p>
                      <div className="mt-4">
                        <div className="mb-4 flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">
                            Will these documents be discussed with management?
                          </label>
                          <Select onValueChange={setDiscussionHeld}>
                            <SelectTrigger className="w-32 border-gray-300">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="YES">YES</SelectItem>
                              <SelectItem value="NO">NO</SelectItem>
                              <SelectItem value="NA">NA</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {discussionHeld === "NO" && (
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Why would the discussion not be held?
                            </label>
                            <Textarea
                              placeholder="Please explain why the discussion would not be held..."
                              value={discussionExplanation}
                              onChange={(e) => setDiscussionExplanation(e.target.value)}
                              className="min-h-[100px]"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">9.2 Key communication points at the planning stage as included in this Audit strategy memorandum</h3>
                    <div className="bg-accent/50 p-4 rounded-md text-lg space-y-3">
                      <div className="ml-4">
                        <CheckboxList
                          items={planningPoints}
                          checked={checkedPlanningPoints}
                          onCheckedChange={(item, checked) => {
                            if (checked) {
                              setCheckedPlanningPoints(prev => [...prev, item]);
                            } else {
                              setCheckedPlanningPoints(prev => prev.filter(p => p !== item));
                            }
                          }}
                          hasOther={true}
                          otherLabel="Other"
                          customValue={customPlanningPoint}
                          onCustomChange={setCustomPlanningPoint}
                          customPlaceholder="Mention the other communication point..."
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">9.3 Key communication points at the completion stage to be included in our Audit Completion Report</h3>
                    <div className="bg-accent/50 p-4 rounded-md text-base space-y-3">
                      <div className="ml-4">
                        <CheckboxList
                          items={completionPoints}
                          checked={checkedCompletionPoints}
                          onCheckedChange={(item, checked) => {
                            if (checked) {
                              setCheckedCompletionPoints(prev => [...prev, item]);
                            } else {
                              setCheckedCompletionPoints(prev => prev.filter(p => p !== item));
                            }
                          }}
                          hasOther={true}
                          otherLabel="Other"
                          customValue={customCompletionPoint}
                          onCustomChange={setCustomCompletionPoint}
                          customPlaceholder="Mention the other communication point..."
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>

          {/* Current Year Updates */}
          <AccordionItem value="section-10" className="border border-gray-300 rounded-lg bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <h2 className="text-xl font-bold text-primary"><span className="inline-flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-full font-bold mr-2">10</span> Current Year Updates</h2>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 space-y-4">
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">10.1 Are there any New standards and amendments</h3>
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Are there any new standards and amendments?
                      </label>
                      <Select onValueChange={setNewStandards}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {newStandards === "YES" && (
                      <Textarea placeholder="Mention/add the new standards and amendments..." className="min-h-[100px]" />
                    )}
                  </div>
                </CardContent>
              </Card>
              
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">10.2 Are there Changes in the accounting systems?</h3>
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Are there changes in the accounting systems?
                      </label>
                      <Select onValueChange={setAccountingSystems}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {accountingSystems === "YES" && (
                      <p>Cross reference: Understanding the Entity's Business and Environment.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
              
              <Card className="mb-4 border border-gray-300">
                <CardContent className="pt-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">10.3 Are there Changes in the business and regulatory Environment?</h3>
                    <div className="mb-4 flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">
                        Are there changes in the business and regulatory environment?
                      </label>
                      <Select onValueChange={setBusinessEnvironment}>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="YES">YES</SelectItem>
                          <SelectItem value="NO">NO</SelectItem>
                          <SelectItem value="NA">NA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {businessEnvironment === "YES" && (
                      <p>Cross reference: Understanding the Entity's Business and Environment.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="mt-8 flex justify-between">
          <Button variant="outline" onClick={() => alert("Cancel action")}>Cancel</Button>
          <div className="space-x-2">
            <Button variant="outline" onClick={() => alert("View Draft")}>View Draft</Button>
            <Button onClick={handleSubmit}>Submit For Review</Button>
          </div>
        </div>

        <div className="mt-8 p-6 bg-accent/30 rounded-lg border border-gray-300">
          <p className="text-sm text-blue-600 italic">
            <strong>Note:</strong> Each member of the engagement team is required to sign off the Engagement Team attestation. In signing off, each member confirms that the Audit Strategy and Plan has been fully read before commencement of the engagement, and confirms independence from the engagement and compliance with the International Code of Ethics and all applicable ethical standards.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;

