import { FormSection } from "../form/FormSection";
import { NestedSection } from "../form/NestedSection";
import { ContentBlock } from "../form/ContentBlock";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface IndependenceSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchString: (fieldName: string) => string;
}

export const IndependenceSection = ({ register, setValue, getWatchString }: IndependenceSectionProps) => {
  const independenceSections = [
    {
      key: "independenceCompliance",
      number: "7.1",
      title: "",
      content: "We are committed to independence and confirm that we comply with the International Code of Ethics for Professional Accountants (including International Independence Standards) as issued by the International Foundation for Ethics and Audit and the national ethics code and legislations on ethics. In addition, we have set out in this section any matters or relationships we believe may have a bearing on our independence or the objectivity of our audit team."
    },
    {
      key: "independenceAssessment",
      number: "",
      title: "",
      content: "Based on the information provided by you and our own internal procedures to safeguard our independence as auditors, we confirm that in our professional judgement there are no relationships between us and any of our related or subsidiary entities, and you and your related entities, that create any unacceptable threats to our independence within the regulatory or professional requirements governing us as your auditors."
    },
    {
      key: "currentIndependence",
      number: "",
      title: "",
      content: "We confirm, as at the date of this report, that the engagement team and others in the firm as appropriate, we (mention the firm) and, when applicable, our member firms, are independent and comply with relevant ethical requirements. However, if at any time you have concerns or questions about our integrity, objectivity or independence, please discuss these with the engagement partner."
    },
    {
      key: "nonAuditServices",
      number: "",
      title: "",
      content: "Prior to the provision of any non-audit services, we will undertake appropriate procedures to consider and fully assess the impact that providing the service may have on our independence as auditor."
    }
  ];

  const policies = [
    { key: "policyAnnualDeclaration", label: "Annual independence declaration for all partners and staff" },
    { key: "policyNewStaffConfirmation", label: "Independence confirmation and ethical training for new partners and staff" },
    { key: "policyRotation", label: "Rotation policies for audit engagement partners and key team members" },
    { key: "policyNonAuditApproval", label: "Client and engagement acceptance system for non-audit services approval" }
  ];

  return (
    <FormSection number="7" title="Confirmation of our independence">
      {independenceSections.slice(0, 2).map((section) => (
        <NestedSection key={section.key} number={section.number} title={section.title}>
           {(section.key === "independenceCompliance" || section.key === "independenceAssessment") && (
             <div className="mb-4 flex justify-end">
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
           )}
           <div>
             <ContentBlock>
               <div className="flex flex-col gap-4">
                 <div className="flex items-start gap-3 mb-4">
                   <div className="flex-1">
                     <p>{section.content}</p>
                   </div>
                 </div>
               </div>
             </ContentBlock>
           </div>
         </NestedSection>
       ))}

      {/* Independence Policies Section */}
      <NestedSection number="" title="">
         <div className="mb-4 flex justify-end">
           <Select onValueChange={(value) => setValue("independencePolicies", value)}>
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
                   <p>
                     We have policies and procedures in place that are designed to ensure that we carry out our work with integrity, objectivity, and independence.
                   </p>
                   {getWatchString("independencePolicies") === "YES" && (
                     <div className="mt-4 space-y-4">
                       <div>
                         <label className="block text-sm font-medium text-gray-700 mb-2">
                           Select the policies your firm has implemented:
                         </label>
                         <div className="space-y-3">
                           {policies.map((policy) => (
                             <div key={policy.key} className="flex items-center gap-3">
                               <input
                                 type="checkbox"
                                 className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                 {...register(policy.key)}
                               />
                               <span className="text-sm text-gray-700">{policy.label}</span>
                             </div>
                           ))}
                         </div>
                       </div>
                     </div>
                   )}
                 </div>
               </div>
             </div>
           </ContentBlock>
         </div>
       </NestedSection>

      {independenceSections.slice(2).map((section) => (
        <NestedSection key={section.key} number={section.number} title={section.title}>
           <div className="mb-4 flex justify-end">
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
                   </div>
                 </div>
               </div>
             </ContentBlock>
           </div>
         </NestedSection>
       ))}

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("independenceDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initials</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("independenceInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};