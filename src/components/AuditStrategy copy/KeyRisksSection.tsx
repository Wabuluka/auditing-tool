import React from "react";
import { type FieldValues, type UseFormRegister, type UseFormSetValue, type UseFormWatch } from "react-hook-form";

import { FormSection } from "../form/FormSection";
import { SubSection } from "../form/SubSection";
import { ContentBlock } from "../form/ContentBlock";
import { RiskTable } from "../form/RiskTable";
import { RiskSelection } from "./RiskSelection";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface KeyRisksSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  getWatchString: (fieldName: string) => string;
}

export const KeyRisksSection: React.FC<KeyRisksSectionProps> = ({ register, setValue, getWatchString: _getWatchString }) => {
  return (
    <FormSection
      number="4"
      title="Identification of key risks including risk of material misstatements and fraud and their impact on the direction, supervision and review of the engagement"
    >
      <div className="mb-4 flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">
          Include Risk Assessment Definitions section
        </label>
        <Select onValueChange={(value) => setValue("includeRiskDefinitions", value)}>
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
        <p>
          Following the risk assessment approach discussed in the audit strategy document, we have identified risks relevant to the audit of financial statements. The risks that we identify are categorised as significant, enhanced or standard. The definitions of the level of risk rating are given below:
        </p>

        <h4 className="font-semibold mt-4 mb-2">Significant risk</h4>
        <p>
          A risk that is assessed as being at or close to the upper end of the spectrum of inherent risk, based on a combination of the likelihood of a misstatement occurring and the magnitude of any potential misstatement. A fraud risk is always assessed as a significant risk (as required by auditing standards), including management override of controls and revenue recognition.
        </p>

        <h4 className="font-semibold mt-4 mb-2">Enhanced risk</h4>
        <p>
          An area with an elevated risk of material misstatement at the assertion level, other than a significant risk, based on factors/ information inherent to that area. Enhanced risks require additional consideration but do not rise to the level of a significant risk. These include but are not limited to:
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Key areas of management judgement and estimation uncertainty, including accounting estimates related to material classes of transaction, account balances, and disclosures but which are not considered to give rise to a significant risk of material misstatement; and</li>
          <li>Risks relating to other assertions and arising from significant events or transactions that occurred during the period.</li>
        </ul>

        <h4 className="font-semibold mt-4 mb-2">Standard risk</h4>
        <p>
          A risk related to assertions over classes of transaction, account balances, and disclosures that are relatively routine, non-complex, tend to be subject to systematic processing, and require little or no management judgement/ estimation. Although it is considered that there is a risk of material misstatement, there are no elevated or special factors related to the nature of the financial statement area, the likely magnitude of potential misstatements, or the likelihood of a risk occurring.
        </p>
      </ContentBlock>
      </div>

      <SubSection number="4.1" title="Summary risk assessment">
        <div className="mb-4 flex justify-between items-center">
          <label className="text-sm font-medium text-gray-700">
            Include Summary risk assessment section
          </label>
          <Select onValueChange={(value) => setValue("summaryRiskAssessment", value)}>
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
          <RiskSelection register={register} setValue={setValue} />
        </div>
      </SubSection>

      <SubSection number="4.2" title="Identified audit risks and planned testing strategy">
          <div className="mb-4 flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Include Identified audit risks and planned testing strategy section
            </label>
            <Select onValueChange={(value) => setValue("auditRisksStrategy", value)}>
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
            <p className="mb-4">
              We have presented below in more detail the reasons for the risk assessment highlighted
              above, and also our testing approach with respect to significant risks.
            </p>

            <p className="mb-4">
              An audit is a dynamic process, should we change our view of risk or approach to address the identified risks during the course of our audit, we will report this to those charged with governance.
            </p>

            <h5 className="font-semibold mb-3">Significant risks</h5>
            <RiskTable />
          </ContentBlock>
        </div>
      </SubSection>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("keyRisksDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("keyRisksInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};