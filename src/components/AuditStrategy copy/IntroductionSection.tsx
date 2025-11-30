import { FormSection } from "../form/FormSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface IntroductionSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  watch: (name: string) => string;
}

export const IntroductionSection = ({ register, setValue, watch }: IntroductionSectionProps) => {
  const auditOpinion = watch("auditOpinion");
  return (
    <FormSection number="1" title="Introduction">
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
            <TextArea
              label="Introduction Details"
              name="introduction"
              placeholder="Enter introduction details..."
              rows={6}
              register={register}
              required={true}
            />
          </div>
        </div>
      </ContentBlock>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("introductionDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("introductionInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};