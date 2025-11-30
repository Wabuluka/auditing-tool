import { FormSection } from "../form/FormSection";
import { SubSection } from "../form/SubSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { AuditTimeline } from "../form/AuditTimeline";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface AuditScopeApproachSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchBoolean: (fieldName: string) => boolean;
  getWatchString: (fieldName: string) => string;
}

export const AuditScopeApproachSection = ({
  register,
  setValue,
  getWatchString
}: AuditScopeApproachSectionProps) => {
  return (
    <FormSection number="3" title="Audit Scope, Approach and Timelines">
      <SubSection number="3.1" title="Audit Scope">
        <ContentBlock>
          <div className="mb-4 flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Include Audit Scope section
            </label>
            <Select onValueChange={(value) => setValue("auditStandards", value)}>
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
            <p>
              Our audit approach is designed to provide an audit that complies with all professional requirements.

              Our audit of the financial statements will be conducted in accordance with International Standards on Auditing as issued by the International Auditing and Assurance Standards Board (IAASB), relevant ethical and professional standards, local/national guidance (where applicable), our own audit approach and in accordance with the terms of our engagement. Our work is focused on those aspects of the organisation's  activities which we consider to have a higher risk of material misstatement, such as those impacted by management judgement and estimation, application of new accounting standards, changes of accounting policy, changes to operations or areas which have been found to contain material errors in the past.

            </p>
          </div>
          {getWatchString("auditStandards") === "NO" && (
            <div className="mt-4">
              <TextArea
                label="Please specify which standards you will follow"
                name="alternativeStandards"
                placeholder="Enter the specific auditing standards and frameworks you will follow..."
                rows={4}
                register={register}
              />
            </div>
          )}
        </ContentBlock>
      </SubSection>

      <SubSection number="3.2" title="Audit approach">
        <ContentBlock>
          <div className="mb-4 flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Include Audit Approach section
            </label>
            <Select onValueChange={(value) => setValue("auditApproach", value)}>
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
              Our audit approach is risk-based, and the nature, extent, and timing of our audit procedures are primarily driven by the areas of the financial statements we consider to be more susceptible to material misstatement. Following our risk assessment where we assess the inherent risk factors (subjectivity, complexity, uncertainty, change and susceptibility to misstatement due to management bias or fraud) to aid in our risk assessment, we develop our audit strategy and design audit procedures to respond to the risks we have identified.
            </p>

            <p>
              If we conclude that appropriately-designed controls are in place, we may plan to test and rely on those controls. If we decide controls are not appropriately designed, or we decide that it would be more efficient to do so, we may take a wholly substantive approach to our audit testing where, in our professional judgement, substantive procedures alone will provide sufficient appropriate audit evidence. Substantive procedures are audit procedures designed to detect material misstatements at the assertion level and comprise tests of detail (of classes of transaction, account balances, and disclosures), and substantive analytical procedures.
            </p>

            <p>
              Irrespective of our assessed risks of material misstatement, which takes account of our evaluation of the operating effectiveness of controls, we are required to design and perform substantive procedures for each material class of transaction, account balance, and disclosure.
            </p>

            <p>
              Our audit will be planned and performed so as to provide reasonable assurance that the financial statements are free from material misstatement and give a true and fair view. The concept of materiality and how we define a misstatement is explained in more detail in our materiality assessment section.
            </p>

            <p>
              The diagram on the next page outlines the procedures we perform at the different stages of the audit.
            </p>
          </div>
          {getWatchString("auditApproach") === "NO" && (
            <TextArea
              label="Alternative Audit Approach"
              name="alternativeApproach"
              placeholder="Describe the alternative audit approach..."
              rows={4}
              register={register}
            />
          )}
        </ContentBlock>
      </SubSection>

      <AuditTimeline
        register={register}
        setValue={setValue}
        getWatchString={getWatchString}
      />

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("auditScopeApproachDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("auditScopeApproachInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};