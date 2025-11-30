import { useState} from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { FileUpload } from "./FileUpload";
import { BusinessDetailsTable } from "./entity/BusinessDetailsTable";
import { ShareholdersTable } from "./entity/ShareholdersTable";
import { DirectorsTable } from "./entity/DirectorsTable";
import { KeyManagementTable } from "./entity/KeyManagementTable";
import { SuppliersTable } from "./entity/SuppliersTable";
import { CustomersTable } from "./entity/CustomersTable";

const formSchema = z.object({
  client: z.string().min(1, "Client name is required"),
  periodEnded: z.string().min(1, "Period ended is required"),
  preparedBy: z.string().min(1, "Prepared by is required"),
  reviewedBy: z.string().optional(),
  
  // Regulatory questions
  isRegulated: z.enum(['YES', 'NO', 'NA']).optional(),
  isRegulatedDetails: z.string().optional(),
  legalFramework: z.string().optional(),
  complianceAttitude: z.string().optional(),
  centralLaws: z.enum(['YES', 'NO', 'NA']).optional(),
  centralLawsDetails: z.string().optional(),
  complianceMonitoring: z.string().optional(),
  financialFramework: z.string().optional(),
  newAccountingStandards: z.enum(['YES', 'NO', 'NA']).optional(),
  newAccountingStandardsDetails: z.string().optional(),
  restrictiveCovenants: z.enum(['YES', 'NO', 'NA']).optional(),
  restrictiveCovenantsDetails: z.string().optional(),
  
  // Accounting policies
  accountingPoliciesResponsible: z.string().optional(),
  complexJudgements: z.enum(['YES', 'NO', 'NA']).optional(),
  complexJudgementsDetails: z.string().optional(),
  appropriatePolicies: z.enum(['YES', 'NO', 'NA']).optional(),
  appropriatePoliciesDetails: z.string().optional(),
  
  // Governance
  hasAuditCommittee: z.enum(['YES', 'NO', 'NA']).optional(),
  hasAuditCommitteeDetails: z.string().optional(),
  internalAuditIndependent: z.enum(['YES', 'NO', 'NA']).optional(),
  internalAuditIndependentDetails: z.string().optional(),
  boardCommittees: z.string().optional(),
  
  // Operations
  principalBusiness: z.string().optional(),
  keyProducts: z.string().optional(),
  pricingPolicy: z.string().optional(),
  majorSuppliers: z.string().optional(),
  relatedPartySuppliers: z.enum(['YES', 'NO', 'NA']).optional(),
  relatedPartySuppliersDetails: z.string().optional(),
  purchasingPolicy: z.string().optional(),
  productionProcess: z.string().optional(),
  
  // Objectives and strategies
  hasStrategicPlan: z.enum(['YES', 'NO', 'NA']).optional(),
  hasStrategicPlanDetails: z.string().optional(),
  currentObjectives: z.string().optional(),
  strategicDocumentation: z.string().optional(),
  materialMisstatementRisk: z.enum(['YES', 'NO', 'NA']).optional(),
  materialMisstatementRiskDetails: z.string().optional(),
  
  // Performance measurement
  performanceAffectsRemuneration: z.enum(['YES', 'NO', 'NA']).optional(),
  remunerationDetails: z.string().optional(),
  performanceMonitoring: z.string().optional(),
  keyPerformanceIndicators: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export const BusinessUnderstandingForm = () => {
  const navigate = useNavigate();
  const [organizationChart, setOrganizationChart] = useState<File | null>(null);
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      client: "",
      periodEnded: "",
      preparedBy: "",
      reviewedBy: "",
    },
  });


  const onSubmit = (data: FormData) => {
    console.log("Form data:", data);
    console.log("Organization chart:", organizationChart);
    // Add form submission logic here
  };

  // Watch values for conditional rendering
  const watchedIsRegulated = form.watch("isRegulated");
  const watchedCentralLaws = form.watch("centralLaws");
  const watchedNewAccountingStandards = form.watch("newAccountingStandards");
  const watchedRestrictiveCovenants = form.watch("restrictiveCovenants");
  const watchedComplexJudgements = form.watch("complexJudgements");
  const watchedAppropriatePolicies = form.watch("appropriatePolicies");
  const watchedHasAuditCommittee = form.watch("hasAuditCommittee");
  const watchedInternalAuditIndependent = form.watch("internalAuditIndependent");
  const watchedRelatedPartySuppliers = form.watch("relatedPartySuppliers");
  const watchedHasStrategicPlan = form.watch("hasStrategicPlan");
  const watchedMaterialMisstatementRisk = form.watch("materialMisstatementRisk");
  const watchedPerformanceAffectsRemuneration = form.watch("performanceAffectsRemuneration");

  // Collapsible sections state
  const [collapsedSections, setCollapsedSections] = useState<Record<number, boolean>>({});
  
  const toggleSection = (sectionNumber: number) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionNumber]: !prev[sectionNumber]
    }));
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

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Understanding the Entity's Business and Environment
            </h1>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

            <div className="mb-8 p-4 bg-white border-l-4 border-gray-300 rounded-r-lg">
              <p className="text-blue-800 leading-relaxed">
                Objective: To obtain an understanding of the entity and its business environment.
              </p>
            </div>


            {/* Form Sections */}
            <div className="space-y-4">
              {/* Section 1: Business Details */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(1)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        1
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Business Details</div>
                        <div className="text-xs text-muted-foreground font-normal">Company information and structure</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[1] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[1] && (
                  <div className="px-4 pb-4">
                    <BusinessDetailsTable />
                  </div>
                )}
              </div>

              {/* Section 2: Regulatory Factors */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(2)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        2
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Relevant Industry, Regulatory, and Other External Factors</div>
                        <div className="text-xs text-muted-foreground font-normal">Industry regulations and compliance requirements</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[2] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[2] && (
                  <div className="px-4 pb-4 space-y-3">
                  <div>
                    <Label htmlFor="isRegulated" className="text-gray-700 font-semibold">
                      Is the company regulated by any government body or industry self-regulatory?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("isRegulated", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedIsRegulated === "YES" && (
                      <Textarea
                        id="isRegulatedDetails"
                        {...form.register("isRegulatedDetails")}
                        className="mt-2 border-gray-300"
                        rows={3}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="legalFramework" className="text-gray-700 font-semibold">
                      Describe the general legal and regulatory framework within which the client operates
                    </Label>
                    <Textarea
                      id="legalFramework"
                      {...form.register("legalFramework")}
                      className="mt-2 border-gray-300"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="complianceAttitude" className="text-gray-700 font-semibold">
                      Consider the client's attitude to compliance and describe procedures and systems
                    </Label>
                    <Textarea
                      id="complianceAttitude"
                      {...form.register("complianceAttitude")}
                      className="mt-2 border-gray-300"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="centralLaws" className="text-gray-700 font-semibold">
                      Are there specific laws and regulations which are central to the client's ability to conduct its business?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("centralLaws", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedCentralLaws === "YES" && (
                      <Textarea
                        id="centralLawsDetails"
                        {...form.register("centralLawsDetails")}
                        className="mt-2 border-gray-300"
                        rows={3}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="financialFramework" className="text-gray-700 font-semibold">
                      Which financial reporting framework does the company use?
                    </Label>
                    <Input
                      id="financialFramework"
                      {...form.register("financialFramework")}
                      className="mt-2 border-gray-300"
                      placeholder="e.g., IFRS, GAAP"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="newAccountingStandards" className="text-gray-700 font-semibold">
                      Will the company be affected significantly by any new accounting standards?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("newAccountingStandards", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedNewAccountingStandards === "YES" && (
                      <Textarea
                        id="newAccountingStandardsDetails"
                        {...form.register("newAccountingStandardsDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="restrictiveCovenants" className="text-gray-700 font-semibold">
                      Does the client have significant borrowings or liabilities that have restrictive covenants?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("restrictiveCovenants", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedRestrictiveCovenants === "YES" && (
                      <Textarea
                        id="restrictiveCovenantsDetails"
                        {...form.register("restrictiveCovenantsDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                </div>
                )}\n              </div>

              {/* Section 3: Accounting Policies */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(3)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        3
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Application and Selection of Accounting Policies</div>
                        <div className="text-xs text-muted-foreground font-normal">Accounting framework and policy selection</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[3] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[3] && (
                  <div className="px-4 pb-4 space-y-3">
                  <div>
                    <Label htmlFor="accountingPoliciesResponsible" className="text-gray-700 font-semibold">
                      Who is responsible for the selection and application of accounting policies?
                    </Label>
                    <Input
                      id="accountingPoliciesResponsible"
                      {...form.register("accountingPoliciesResponsible")}
                      className="mt-2 border-gray-300"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="complexJudgements" className="text-gray-700 font-semibold">
                      Are there any special accounting policies that require the use of complex judgements and estimates?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("complexJudgements", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedComplexJudgements === "YES" && (
                      <Textarea
                        id="complexJudgementsDetails"
                        {...form.register("complexJudgementsDetails")}
                        className="mt-2 border-gray-300"
                        rows={3}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="appropriatePolicies" className="text-gray-700 font-semibold">
                      Are the accounting policies selected by the company appropriate for the fair presentation of the financial statements?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("appropriatePolicies", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedAppropriatePolicies === "YES" && (
                      <Textarea
                        id="appropriatePoliciesDetails"
                        {...form.register("appropriatePoliciesDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                </div>
                )}
              </div>

              {/* Section 4: Shareholders, Officers, and Directors */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(4)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        4
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Shareholders, Officers, and Directors</div>
                        <div className="text-xs text-muted-foreground font-normal">Key stakeholders and leadership structure</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[4] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[4] && (
                  <div className="px-4 pb-4 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Principal Shareholders</h3>
                    <ShareholdersTable />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Directors</h3>
                    <DirectorsTable />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Management</h3>
                    <KeyManagementTable />
                  </div>
                </div>
                )}
              </div>

              {/* Section 5: Governance */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(5)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        5
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Governance</div>
                        <div className="text-xs text-muted-foreground font-normal">Board structure and internal controls</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[5] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[5] && (
                  <div className="px-4 pb-4 space-y-3">
                  <div>
                    <Label htmlFor="hasAuditCommittee" className="text-gray-700 font-semibold">
                      Does the company have an independent Board Audit Committee and an Internal Audit Function?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("hasAuditCommittee", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedHasAuditCommittee === "YES" && (
                      <Textarea
                        id="hasAuditCommitteeDetails"
                        {...form.register("hasAuditCommitteeDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="internalAuditIndependent" className="text-gray-700 font-semibold">
                      Does the Internal Audit Function operate independently of management?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("internalAuditIndependent", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedInternalAuditIndependent === "YES" && (
                      <Textarea
                        id="internalAuditIndependentDetails"
                        {...form.register("internalAuditIndependentDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="boardCommittees" className="text-gray-700 font-semibold">
                      Give a breakdown by function of any Board Committees
                    </Label>
                    <Textarea
                      id="boardCommittees"
                      {...form.register("boardCommittees")}
                      className="mt-2 border-gray-300"
                      rows={3}
                    />
                  </div>
                </div>
                )}
              </div>

              {/* Section 6: Organisation Chart */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(6)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        6
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Organisation Chart</div>
                        <div className="text-xs text-muted-foreground font-normal">Company structure and reporting lines</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[6] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[6] && (
                  <div className="px-4 pb-4">
                  <FileUpload
                    label="Upload Organisation Chart"
                    accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                    onChange={setOrganizationChart}
                  />
                </div>
                )}
              </div>

              {/* Section 7: General Operations */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(7)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        7
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">General Operations</div>
                        <div className="text-xs text-muted-foreground font-normal">Sales, purchase, and production processes</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[7] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[7] && (
                  <div className="px-4 pb-4 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="principalBusiness" className="text-gray-700 font-semibold">
                          What is the company's principal business?
                        </Label>
                        <Textarea
                          id="principalBusiness"
                          {...form.register("principalBusiness")}
                          className="mt-2 border-gray-300"
                          rows={2}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="keyProducts" className="text-gray-700 font-semibold">
                          What are the company's key products/services?
                        </Label>
                        <Textarea
                          id="keyProducts"
                          {...form.register("keyProducts")}
                          className="mt-2 border-gray-300"
                          rows={2}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="pricingPolicy" className="text-gray-700 font-semibold">
                          What is the company's pricing policy?
                        </Label>
                        <Textarea
                          id="pricingPolicy"
                          {...form.register("pricingPolicy")}
                          className="mt-2 border-gray-300"
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Purchase</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="majorSuppliers" className="text-gray-700 font-semibold">
                          Who are the company's major suppliers, and what do they supply?
                        </Label>
                        <Textarea
                          id="majorSuppliers"
                          {...form.register("majorSuppliers")}
                          className="mt-2 border-gray-300"
                          rows={2}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="relatedPartySuppliers" className="text-gray-700 font-semibold">
                          Are any of the suppliers mentioned above related parties?
                        </Label>
                        <Select onValueChange={(value) => form.setValue("relatedPartySuppliers", value as "YES" | "NO" | "NA")}>
                          <SelectTrigger className="mt-2 border-gray-300">
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="YES">YES</SelectItem>
                            <SelectItem value="NO">NO</SelectItem>
                            <SelectItem value="NA">NA</SelectItem>
                          </SelectContent>
                        </Select>
                        {watchedRelatedPartySuppliers === "YES" && (
                          <Textarea
                            id="relatedPartySuppliersDetails"
                            {...form.register("relatedPartySuppliersDetails")}
                            className="mt-2 border-gray-300"
                            rows={2}
                            placeholder="Please explain"
                          />
                        )}
                      </div>
                      
                      <div>
                        <Label htmlFor="purchasingPolicy" className="text-gray-700 font-semibold">
                          What is the company's policy regarding purchases?
                        </Label>
                        <Textarea
                          id="purchasingPolicy"
                          {...form.register("purchasingPolicy")}
                          className="mt-2 border-gray-300"
                          rows={2}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="productionProcess" className="text-gray-700 font-semibold">
                          What are the key features of the company's production process?
                        </Label>
                        <Textarea
                          id="productionProcess"
                          {...form.register("productionProcess")}
                          className="mt-2 border-gray-300"
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Suppliers Details</h3>
                    <SuppliersTable />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Customer Details</h3>
                    <CustomersTable />
                  </div>
                </div>
                )}\n              </div>

              {/* Section 8: Objectives and Strategies */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(8)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        8
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">The Entity's Objectives and Strategies</div>
                        <div className="text-xs text-muted-foreground font-normal">Strategic planning and business objectives</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[8] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[8] && (
                  <div className="px-4 pb-4 space-y-3">
                  <div>
                    <Label htmlFor="hasStrategicPlan" className="text-gray-700 font-semibold">
                      Does the company have a strategic plan?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("hasStrategicPlan", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedHasStrategicPlan === "YES" && (
                      <Textarea
                        id="hasStrategicPlanDetails"
                        {...form.register("hasStrategicPlanDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="currentObjectives" className="text-gray-700 font-semibold">
                      What are the company's current objectives – immediate/medium/long term?
                    </Label>
                    <Textarea
                      id="currentObjectives"
                      {...form.register("currentObjectives")}
                      className="mt-2 border-gray-300"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="strategicDocumentation" className="text-gray-700 font-semibold">
                      If no strategic plan, what formal documentation does the company have?
                    </Label>
                    <Textarea
                      id="strategicDocumentation"
                      {...form.register("strategicDocumentation")}
                      className="mt-2 border-gray-300"
                      rows={2}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="materialMisstatementRisk" className="text-gray-700 font-semibold">
                      Is the company's objective and strategy likely to expose the company to risks of material misstatement?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("materialMisstatementRisk", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    {watchedMaterialMisstatementRisk === "YES" && (
                      <Textarea
                        id="materialMisstatementRiskDetails"
                        {...form.register("materialMisstatementRiskDetails")}
                        className="mt-2 border-gray-300"
                        rows={3}
                        placeholder="Please explain"
                      />
                    )}
                  </div>
                </div>
                )}
              </div>

              {/* Section 9: Performance Measurement */}
              <div className="border border-gray-200 rounded-lg bg-white">
                <div 
                  className="px-4 py-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(9)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#1e3a8a', color: 'white', border: '1px solid #d1d5db' }}>
                        9
                      </span>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Measurement and Review of Financials</div>
                        <div className="text-xs text-muted-foreground font-normal">Performance monitoring and KPIs</div>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-gray-500 transition-transform ${collapsedSections[9] ? '' : 'rotate-180'}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {!collapsedSections[9] && (
                  <div className="px-4 pb-4 space-y-3">
                    <div>
                    <Label htmlFor="performanceAffectsRemuneration" className="text-gray-700 font-semibold">
                      Does the financial performance of the company affect the remuneration of the key management?
                    </Label>
                    <Select onValueChange={(value) => form.setValue("performanceAffectsRemuneration", value as "YES" | "NO" | "NA")}>
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YES">YES</SelectItem>
                        <SelectItem value="NO">NO</SelectItem>
                        <SelectItem value="NA">NA</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="mt-2">
                      <Label htmlFor="remunerationDetails" className="text-gray-700 font-semibold">
                        If yes, how?
                      </Label>
                      <Textarea
                        id="remunerationDetails"
                        {...form.register("remunerationDetails")}
                        className="mt-2 border-gray-300"
                        rows={2}
                        disabled={watchedPerformanceAffectsRemuneration !== "YES"}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="performanceMonitoring" className="text-gray-700 font-semibold">
                      How does the company monitor its performance?
                    </Label>
                    <Textarea
                      id="performanceMonitoring"
                      {...form.register("performanceMonitoring")}
                      className="mt-2 border-gray-300"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="keyPerformanceIndicators" className="text-gray-700 font-semibold">
                      What are the key performance indicators of the company?
                    </Label>
                    <Textarea
                      id="keyPerformanceIndicators"
                      {...form.register("keyPerformanceIndicators")}
                      className="mt-2 border-gray-300"
                      rows={3}
                      placeholder="Consider: financial KPIs, operational KPIs, compliance metrics"
                    />
                  </div>
                </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-between items-center pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => window.history.back()}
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