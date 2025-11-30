import { FormSection } from "../form/FormSection"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface AuditFeesSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchString: (fieldName: string) => string;
}

export const AuditFeesSection = ({ register, setValue }: AuditFeesSectionProps) => {
  return (
    <FormSection number="6" title="Audit fees and other services">
      <div className="mb-4 flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">
          Include Audit fees and other services section
        </label>
        <Select onValueChange={(value) => setValue("includeAuditFees", value)}>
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
          The audit fees{" "}
          <input
            type="text"
            className="inline-block w-40 p-1 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="(exclusive of VAT)"
            {...register("vatClause")}
          />{" "}
          for the audit of{" "}
          <input
            type="text"
            className="inline-block w-48 p-1 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="organization"
            {...register("organization")}
          />{" "}
          for the year ended{" "}
          <input
            type="text"
            className="inline-block w-32 p-1 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="period"
            {...register("period")}
          />{" "}
          are set out below
        </p>

        <div className="mt-4 space-y-2">
          {[1, 2, 3].map((index) => (
            <div key={index} className="flex gap-4 items-center">
              <input
                type="text"
                className="flex-1 p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder={`Fee item ${index}`}
                {...register(`feeItem${index}`)}
              />
              <input
                type="number"
                className="w-32 p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="Amount"
                {...register(`feeAmount${index}`)}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              {...register("auditFeesDate")}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Enter initials..."
              {...register("auditFeesInitials")}
            />
          </div>
        </div>
      </div>
    </FormSection>
  );
};