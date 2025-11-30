 import { FormSection } from "../form/FormSection";
import { SubSection } from "../form/SubSection";
import { NestedSection } from "../form/NestedSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { TextField } from "../form/TextField";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface ScopeOfAuditSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchBoolean: (fieldName: string) => boolean;
  getWatchString: (fieldName: string) => string;
  watch: (name: string) => string;
}

export const ScopeOfAuditSection = ({ register, setValue, getWatchString, watch }: ScopeOfAuditSectionProps) => {
  const auditOpinion = watch("auditOpinion");
  const internalControls = watch("internalControls");
  const otherScope = watch("otherScopeCheckbox");

  return (
    <FormSection
      number="2"
      title="Scope of Audit Engagement"
      description="Cover under the following headings the terms of the audit engagement and any specific legal and regulatory requirements and their impact on the engagement."
    >
      
        <div className="flex items-start gap-3 mb-4">
          <div className="flex-1">
            <p className="font-medium mb-2">
              Do you agree with the scope of audit engagement?
            </p>
            {getWatchString("scopeOfAuditAgreement") === "YES" && (
              <div className="mt-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cross Reference
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Enter cross reference..."
                  {...register("scopeOfAuditAgreementRef")}
                />
              </div>
            )}
          </div>
        </div>
      <SubSection number="2.1" title="Terms of engagement and scope of services">
        <NestedSection number="2.1.1" title="Audit opinion">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Audit Opinion section
                </label>
                <Select onValueChange={(value) => setValue("auditOpinion", value)}>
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
              <div className={`space-y-4 ${auditOpinion === "YES" ? "" : "opacity-50"}`}>
                <p>
                  We are responsible for forming and expressing an opinion on whether the financial
                  statements are prepared and presented fairly, in all material respects, in accordance
                  with the{' '}
                  <input
                    {...register("stateFramework1")}
                    className="inline w-40"
                    placeholder="state framework"
                  />
                  {' '}and national laws{' '}
                  <input
                    {...register("particularLaws")}
                    className="inline w-64"
                    placeholder="state particular laws applicable to the organisation"
                  />
                  {' '}and practice guidance as issued by ICPAU. Our audit does not relieve
                  management or Those Charged With Governance, of their responsibilities.
                </p>

                <p>
                  The Management (or appropriate body in charge of governance) is responsible for the preparation and fair presentation of financial statements in accordance to{' '}
                  <input
                    {...register("stateFramework2")}
                    className="inline w-40"
                    placeholder="state framework"
                  />
                  {' '}issued by{' '}
                  <input
                    {...register("standardIssuingBody")}
                    className="inline w-48"
                    placeholder="state standard issuing body"
                  />
                  {' '}and in accordance with national laws{' '}
                  <input
                    {...register("nationalLaws")}
                    className="inline w-48"
                    placeholder="state national laws applicable"
                  />
                  {' '}and for such internal controls as the management may determine necessary to enable the preparation of financial statements that are free from material misstatement, whether due to fraud or error.
                </p>

                <p>
                  The management are also responsible for assessing whether it is appropriate for the organisation to prepare its financial statements on a going concern basis disclosing as applicable, matters related to going concern.
                </p>

                <p>
                  As auditors, we are required to obtain sufficient appropriate audit evidence regarding, and conclude on :
                  a) whether a material uncertainty related to going concern exists; and
                  b) consider the appropriateness of the management's use of the going concern basis of accounting in the preparation of the financial statements.
                </p>

                <p>
                  Our audit will be conducted in accordance with International Standards on Auditing (ISAs).
                  Those standards require that we comply with ethical requirements and plan and perform the
                  audit to obtain reasonable assurance about whether the financial statements are free from
                  material misstatement.
                </p>

                <p>
                  An audit involves performing procedures to obtain audit evidence about the amounts and
                  disclosures in the financial statements. The procedures selected depend on the auditor's
                  judgment, including the assessment of the risks of material misstatement of the financial
                  statements, whether due to fraud or error.
                </p>

                <p>
                  An audit also includes evaluating the appropriateness of accounting policies used and the
                  reasonableness of accounting estimates made by management, as well as evaluating the overall
                  presentation of the financial statements.
                </p>

                <p>
                  We believe that the audit evidence we have obtained is sufficient and appropriate to provide
                  a basis for our audit opinion. In forming our opinion, we also evaluated the overall adequacy
                  of the presentation of information in the financial statements.
                </p>
              </div>
              {auditOpinion === "NO" && (
                <TextArea
                  label="Clarification on standards to follow"
                  name="auditOpinionClarification"
                  placeholder="Please clarify which standards to follow..."
                  rows={4}
                  register={register}
                />
              )}
            </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.2" title="Fraud">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Fraud section
                </label>
                <Select onValueChange={(value) => setValue("fraud", value)}>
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
              <div>
                <TextArea
                  label="Fraud Section Text"
                  name="fraudText"
                  placeholder="The responsibility for safeguarding assets and for the prevention and detection of fraud, error and non-compliance with law or regulations rests with both Those Charged With Governance and management. This includes establishing and maintaining internal controls over compliance with relevant laws and regulations, and the reliability of financial reporting.

As part of our audit procedures in relation to fraud we are required to enquire of those charged with governance, including key management and Internal Audit, as to their knowledge of instances of fraud, the risk of fraud and their views on internal controls that mitigate the fraud risks. In accordance with International Standards on Auditing, we plan and perform our audit so as to obtain reasonable assurance that the financial statements taken as a whole are free from material misstatement, whether caused by fraud or error. However, our audit should not be relied upon to identify all such misstatements."
                  rows={12}
                  register={register}
                />
              </div>
            </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.3" title="Risks of material misstatement">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Risks of Material Misstatement section
                </label>
                <Select onValueChange={(value) => setValue("materialMisstatementRisks", value)}>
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
              <div className="space-y-4">
                <p>
                   We are responsible for Identifying and assessing the risks of material misstatement of the
                   financial statements, whether due to fraud or error, design and perform audit procedures
                   responsive to those risks, and obtain audit evidence that is sufficient and appropriate to
                   provide a basis for our opinion. The risk of not detecting a material misstatement resulting
                   from fraud is higher than for one resulting from error, as fraud may involve collusion,
                   forgery, intentional omissions, misrepresentations, or the override of internal control.
                 </p>
               </div>
             </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.4" title="Internal Controls">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Internal Controls section
                </label>
                <Select onValueChange={(value) => setValue("internalControls", value)}>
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
              <div className="space-y-4">
                <p>
                  Management is responsible for such internal control as management determines is necessary
                  to enable the preparation of financial statements that are free from material misstatement,
                  whether due to fraud or error.
                </p>

                <p>
                    We are responsible for obtaining an understanding of internal control relevant to our audit
                    and the preparation of the financial statements to design audit procedures that are appropriate
                    in the circumstances, but not for the purpose of expressing an opinion on the effectiveness
                    of the Organisation's internal control.
                  </p>
                </div>
              {internalControls === "NO" && (
                <TextArea
                  label="Explanation for not including Internal Controls section"
                  name="internalControlsExplanation"
                  placeholder="Please explain why the Internal Controls section is not included..."
                  rows={4}
                  register={register}
                />
              )}
             </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.5" title="Accounting policies">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Accounting Policies section
                </label>
                <Select onValueChange={(value) => setValue("accountingPolicies", value)}>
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
              <div className="space-y-4">
                <p>
                   While it's the management mandate to choose appropriate accounting policies, we are responsible
                   for evaluating the appropriateness of accounting policies used and the reasonableness of
                   accounting estimates and related disclosures made by the Management.
                 </p>
               </div>
             </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.6" title="Fair Presentation">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Fair Presentation section
                </label>
                <Select onValueChange={(value) => setValue("fairPresentation", value)}>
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
              <div className="space-y-4">
                <p>
                   We are responsible for evaluating the overall presentation, structure and content
                   of the financial statements, including the disclosures, and whether the financial
                   statements represent the underlying transactions and events in a manner that achieves
                   fair presentation.
                 </p>
               </div>
             </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.7" title="Value for Money (where relevant)">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-blue-600">
                  Include Value for Money section
                </label>
                <Select onValueChange={(value) => setValue("valueForMoney", value)}>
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
              <div className="space-y-4">
                <p>
                   We are also responsible for forming a view on the arrangements that the organisation
                   has in place to secure economy, efficiency and effectiveness in its use of resources.
                   We discuss our approach to Value for Money work further in our report.
                 </p>
               </div>
             </div>
          </ContentBlock>
        </NestedSection>

        <NestedSection number="2.1.8" title="Group Audits (where relevant)">
          <ContentBlock>
            <div className="mb-6">
              <div className="mb-4 flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Include Group Audits section
                </label>
                <Select onValueChange={(value) => setValue("groupAudits", value)}>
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
              <div className="space-y-4">
                <p>
                   Obtain sufficient appropriate audit evidence regarding the financial information of
                   the entities or business activities within the Group to express an opinion on the
                   Group's financial statements. We are responsible for the direction, supervision and
                   performance of the Group audit. We remain solely responsible for our audit opinion.
                 </p>
               </div>
             </div>
          </ContentBlock>
        </NestedSection>

      </SubSection>

      <SubSection number="2.2" title="Other scope (if any)">
        <ContentBlock>
          <div className="mb-4">
            <div className="mb-4 flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">
                Include Other Scope section
              </label>
              <Select onValueChange={(value) => setValue("otherScopeCheckbox", value)}>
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
              <div className="mt-4">
                <TextArea
                  label="Explanation for Other Scope"
                  name="otherScopeExplanation"
                  placeholder="Please explain the other scope..."
                  rows={4}
                  register={register}
                />
              </div>
            )}
          </div>
        </ContentBlock>
      </SubSection>

      <SubSection number="2.3" title="The Audit team">
        <ContentBlock>
          <TextArea
            label="Audit Team Details"
            name="auditTeam"
            placeholder="Mention team members, their titles, roles and contact. Ref to team members"
            rows={6}
            register={register}
          />
          <TextField
            label="Reference to Team Members"
            name="teamMembersReference"
            register={register}
          />
        </ContentBlock>
      </SubSection>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("scopeOfAuditDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("scopeOfAuditInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};