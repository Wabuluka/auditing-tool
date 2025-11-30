import { FormSection } from "../form/FormSection";
import { SubSection } from "../form/SubSection";
import { NestedSection } from "../form/NestedSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface OtherConsiderationsSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchBoolean: (fieldName: string) => boolean;
  getWatchString: (fieldName: string) => string;
}

export const OtherConsiderationsSection = ({
  register,
  setValue,
  getWatchBoolean: _getWatchBoolean,
  getWatchString
}: OtherConsiderationsSectionProps) => {
  const internalAuditSections = [
    {
      key: "internalAuditUtilisation",
      number: "5.2.1",
      title: "Utilisation of Internal Audit Work",
      content: "Where possible we will seek to utilize the work performed by internal audit to modify the nature, extent and timing of our audit procedures. We will meet with internal audit to discuss the progress and findings of their work prior to the commencement of our controls evaluation procedures."
    },
    {
      key: "internalAuditReliance",
      number: "5.2.2",
      title: "Reliance on Internal Audit Work",
      content: "Where we intend to rely on the work on internal audit, we will evaluate the work performed by your internal audit team and perform our own audit procedures to determine its adequacy for our audit."
    },
    {
      key: "internalAuditAssessment",
      number: "5.2.3",
      title: "Assessment of Internal Audit Function",
      content: "We assess the extent to which the internal audit function's organisational status and relevant policies and procedures support the objectivity of the internal auditors, the level of competence of the internal audit function, and whether the internal audit function applies a systematic and disciplined approach, including quality control."
    },
    {
      key: "planningStageReliance",
      number: "5.2.4",
      title: "Planning Stage Reliance",
      content: "At the planning stage we do not expect to specifically rely on the work of the internal audit function for the purpose of our audit."
    },
    {
      key: "internalAuditReports",
      number: "5.2.5",
      title: "Review of Internal Audit Reports",
      content: "Nonetheless, we will obtain a copy of the reports issued by internal audit relating to the financial period under audit to determine whether any findings will have an impact on our risk assessment and planned audit procedures."
    }
  ];

  return (
    <FormSection number="5" title="Other considerations">
      <SubSection number="5.1" title="Significant difficulties encountered during the course of audit">
        <div className="mb-4 flex justify-between items-center">
          <label className="text-sm font-medium text-gray-700">
            Include Significant difficulties encountered during the course of audit section
          </label>
          <Select onValueChange={(value) => setValue("significantDifficulties", value)}>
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
          <ContentBlock>
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-1">
                <p className="font-medium mb-2">
                  In accordance with ISA 260 (Revised) Communication with those Charged with Governance we are required to communicate certain matters to the organisation which include but not limited to significant difficulties encountered during the audit and these matters may include:
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>Significant delays by management, the unavailability of entity personnel, or an unwillingness by management to provide information necessary for the auditor to perform the auditor's procedures.</li>
                  <li>An unreasonably brief time within which to complete our audit.</li>
                  <li>Extensive unexpected effort required to obtain sufficient appropriate audit evidence.</li>
                  <li>The unavailability of expected information.</li>
                  <li>Restrictions imposed on us by management.</li>
                  <li>Management's unwillingness to make or extend its assessment of the entity's ability to continue as a going concern when requested.</li>
                </ul>
                <p className="mt-3">
                  We will highlight to you on a timely basis should we encounter any such difficulties (if our audit process is unduly impeded, this could require us to issue a modified auditor's report)
                </p>
              </div>
            </div>
          </ContentBlock>

          {getWatchString("significantDifficulties") === "NO" && (
            <ContentBlock>
              <TextArea
                label="Please explain why you do not anticipate significant difficulties"
                name="significantDifficultiesExplanation"
                placeholder="Explain why you do not anticipate significant difficulties during the audit..."
                rows={4}
                register={register}
              />
            </ContentBlock>
          )}
        </div>
      </SubSection>

      <SubSection number="5.2" title="Internal audit function">
        {internalAuditSections.map((section) => (
          <NestedSection key={section.key} number={section.number} title={section.title}>
            <div className="mb-4 flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">
                Include {section.title} section
              </label>
              <Select onValueChange={(value) => setValue(section.key, value)}>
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
              <ContentBlock>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-1">
                      <p>{section.content}</p>
                      {getWatchString(section.key) === "YES" && section.key === "internalAuditUtilisation" && (
                        <div className="mt-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Cross Reference
                          </label>
                          <input
                            type="text"
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            placeholder="Enter cross reference..."
                            {...register(`${section.key}Ref`)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </ContentBlock>
            </div>
          </NestedSection>
        ))}
      </SubSection>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("otherConsiderationsDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("otherConsiderationsInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};