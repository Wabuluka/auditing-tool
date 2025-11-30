import { FormSection } from "../form/FormSection";
import { SubSection } from "../form/SubSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface UseOfExpertsSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchBoolean: (fieldName: string) => boolean;
  getWatchString: (fieldName: string) => string;
}

export const UseOfExpertsSection = ({ register, setValue, getWatchBoolean: _getWatchBoolean, getWatchString }: UseOfExpertsSectionProps) => {
  return (
    <FormSection
      number="4"
      title="Use of Experts and Service Organisations"
      description="Details regarding the use of experts and service organisations in the audit process"
    >
      <div>
        <ContentBlock>
        {/* Management Experts Section - First Paragraph */}
        <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
          <div className="mb-4 flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Management uses experts
            </label>
            <Select onValueChange={(value) => setValue("managementUsesExperts", value)}>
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
            <p className="font-medium text-gray-900">
              Management makes use of experts in specific areas when preparing the Organisation's financial statements.
            </p>
          </div>

          {getWatchString("managementUsesExperts") === "YES" && (
            <div className="ml-7 mt-4 space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  (a) Item of Account
                </label>
                <TextArea
                  label="" // Add empty label or remove if not required
                  name="managementExpertItem"
                  placeholder="Specify the item of account where management uses experts..."
                  rows={3}
                  register={register}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  (b) Management Expert Identification
                </label>
                <TextArea
                  label=""
                  name="managementExpertDetails"
                  placeholder="Enter management expert's name, qualifications, and contact information..."
                  rows={4}
                  register={register}
                />
              </div>
            </div>
          )}
        </div>

        {/* Auditor's Experts Section - Second Paragraph */}
        <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
          <div className="mb-4 flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Auditor uses experts
            </label>
            <Select onValueChange={(value) => setValue("auditorUsesExperts", value)}>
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
            <p className="font-medium text-gray-900">
              We also use experts to assist us to obtain sufficient appropriate audit evidence on specific items of account.
            </p>
          </div>

          {getWatchString("auditorUsesExperts") === "YES" && (
            <div className="ml-7 mt-4 space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  (a) Item of Account
                </label>
                <TextArea
                  label=""
                  name="auditorExpertItem"
                  placeholder="Specify the item of account where auditor uses experts..."
                  rows={3}
                  register={register}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  (b) Auditor's Expert Identification
                </label>
                <TextArea
                  label=""
                  name="auditorExpertDetails"
                  placeholder="Enter auditor's expert name, qualifications, and contact information..."
                  rows={4}
                  register={register}
                />
              </div>
            </div>
          )}
        </div>
      </ContentBlock>

      <SubSection number="4.1" title="Service Organisations">
        <ContentBlock>
          <div className="p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
            <div className="mb-4 flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">
                Has service organisations
              </label>
              <Select onValueChange={(value) => setValue("hasServiceOrganisations", value)}>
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
              <p className="font-medium text-gray-900">
                International Standards on Auditing define service organisations as third party organisations that provide services to the Organisation that are part of its information systems relevant to financial reporting. We are required to obtain an understanding of the services provided by service organisations as well as evaluating the design and implementation of controls over those services.
              </p>
            </div>

            {getWatchString("hasServiceOrganisations") === "YES" && (
              <div className="ml-7 mt-4 space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    (a) Service Organisation and Nature of Service
                  </label>
                  <TextArea 
                    label=""
                    name="serviceOrganisationDetails"
                    placeholder="Specify the service organisation and the nature of their service..."
                    rows={3}
                    register={register}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    (b) Service Organisation Contact
                  </label>
                  <TextArea 
                    label=""
                    name="serviceOrganisationContact"
                    placeholder="Enter service organisation contact information..."
                    rows={3}
                    register={register}
                  />
                </div>
              </div>
            )}
          </div>
        </ContentBlock>
      </SubSection>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("expertDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("expertInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};