import { FormSection } from "../form/FormSection";
import { SubSection } from "../form/SubSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { Card, CardContent } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  type UseFormRegister,
  type FieldValues,
  type UseFormSetValue,
} from "react-hook-form";

interface CommunicationSectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchBoolean: (fieldName: string) => boolean;
  getWatchString: (fieldName: string) => string;
}

export const CommunicationSection = ({
  register,
  setValue,
  getWatchBoolean,
  getWatchString,
}: CommunicationSectionProps) => {

  const completionCommunicationPoints = [
    {
      key: "completionCommunicationDeficiencies",
      label: "Significant deficiencies in internal control",
    },
    {
      key: "completionCommunicationSignificantFindings",
      label: "Significant findings from the audit",
    },
    {
      key: "completionCommunicationMattersDiscussed",
      label: "Significant matters discussed with management",
    },
    {
      key: "completionCommunicationDifficulties",
      label: "Significant difficulties, if any, encountered during the audit",
    },
    {
      key: "completionCommunicationAccountingPractices",
      label:
        "Qualitative aspects of the entity's accounting practices, including accounting policies, accounting estimates and financial statement disclosures",
    },
    {
      key: "completionCommunicationConclusions",
      label:
        "Our conclusions on the significant audit risks and areas of management judgement",
    },
    {
      key: "completionCommunicationMisstatements",
      label: "Summary of misstatements",
    },
    {
      key: "completionCommunicationRepresentationLetter",
      label: "Management representation letter",
    },
    {
      key: "completionCommunicationDraftReport",
      label: "Our proposed draft audit report",
    },
    { key: "completionCommunicationIndependence", label: "Independence" },
  ];

  const updateSections = [
    {
      key: "newStandards",
      label: "Are there any New standards and amendments?",
      refField: "newStandardsDetails",
      textArea: true,
    },
    {
      key: "accountingSystemsChanges",
      label: "Are there Changes in the accounting systems?",
      refField: "systemsChangesRef",
      textArea: false,
    },
    {
      key: "businessRegulatoryChanges",
      label: "Are there Changes in the business and regulatory Environment?",
      refField: "environmentChangesRef",
      textArea: false,
    },
  ];

  return (
    <FormSection number="9" title="Key communication points">
      <ContentBlock>
        <p>
          Communication with the Organization is a two-way feedback process at
          the heart of our client service commitment. ISA260 (Revised)
          Communication with Those Charged with Governance and ISA 265
          Communicating Deficiencies in Internal Control to Those Charged With
          Governance and Management specifically require us to communicate a
          number of points with you.
        </p>
      </ContentBlock>

      <div className="mb-4 flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">
          {/* Include Form, timing and content of our communications section */}
        </label>
        <Select
          onValueChange={(value) => setValue("includeFormTimingContent", value)}
        >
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
        <SubSection
          number="9.1"
          title="Form, timing and content of our communications"
        >
          <Card>
            <CardContent className="text-base text-gray-700 leading-relaxed min-h-[200px]">
              <div className="mb-6">
                <p className="mb-4">We will present the following reports:</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("auditStrategyMemorandum")}
                    />
                    <span className="text-sm text-gray-700">
                      Our Audit Strategy Memorandum
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("auditCompletionReport")}
                    />
                    <span className="text-sm text-gray-700">
                      Our Audit Completion Report
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("managementLetter")}
                    />
                    <span className="text-sm text-gray-700">
                      Management letter
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("auditorsAnnualReport")}
                    />
                    <span className="text-sm text-gray-700">
                      Auditor's Annual Report
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("interimReports")}
                    />
                    <span className="text-sm text-gray-700">
                      Interim Audit Reports
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("specialPurpose")}
                    />
                    <span className="text-sm text-gray-700">
                      Special Purpose Reports
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("regulatory")}
                    />
                    <span className="text-sm text-gray-700">
                      Regulatory Compliance Reports
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      {...register("otherReports")}
                    />
                    <span className="text-sm text-gray-700">
                      Other reports (please specify)
                    </span>
                  </div>
                </div>

                {getWatchBoolean("otherReports") && (
                  <div className="mt-2">
                    <input
                      type="text"
                      className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="Please specify other reports..."
                      {...register("otherReportsSpecified")}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="mb-4 flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              {/* Include Documents Discussion section */}
            </label>
            <Select
              onValueChange={(value) =>
                setValue("includeDocumentsDiscussion", value)
              }
            >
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
            <Card>
              <CardContent className="text-base text-gray-700 leading-relaxed min-h-[200px]">
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-1">
                    <p>
                      These documents will be discussed with management prior to
                      being presented to yourselves and their comments will be
                      incorporated as appropriate.
                    </p>
                    {getWatchString("includeDocumentsDiscussion") === "NO" && (
                      <div className="mt-4">
                        <TextArea
                          label="Please explain why the documents will not be discussed with management"
                          name="documentsDiscussionExplanation"
                          placeholder="Explain why discussion with management would not be held..."
                          rows={4}
                          register={register}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </SubSection>
      </div>

      <div className="mb-4 flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">
          {/* Include Key communication points at the planning stage section */}
        </label>
        <Select
          onValueChange={(value) =>
            setValue("includePlanningCommunication", value)
          }
        >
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
        <SubSection
          number="9.2"
          title="Key communication points at the planning stage as included in this Audit strategy memorandum"
        >
          <ContentBlock>
            <p>Select all that apply:</p>

            <label>
              <input type="checkbox" /> Our responsibilities in relation to the
              audit of the financial statements
            </label>
            <br />

            <label>
              <input type="checkbox" /> The planned scope and timing of the
              audit
            </label>
            <br />

            <label>
              <input type="checkbox" /> Significant audit risks and areas of
              management judgement
            </label>
            <br />

            <label>
              <input type="checkbox" /> Our commitment to independence
            </label>
            <br />

            <label>
              <input type="checkbox" /> Responsibilities for preventing and
              detecting errors
            </label>
            <br />

            <label>
              <input type="checkbox" /> Materiality and misstatements
            </label>
            <br />

            <label>
              <input type="checkbox" /> Fees for audit and other services
            </label>
            <br />

            <label>
              <input type="checkbox" /> Other (please specify)
            </label>
            <br />
            <input
              type="text"
              placeholder="If Other, please specify..."
              style={{ width: "100%", marginTop: "8px" }}
            />
          </ContentBlock>
        </SubSection>
      </div>

      <div className="mb-4 flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">
          Include Key communication points at the completion stage section
        </label>
        <Select
          onValueChange={(value) =>
            setValue("includeCompletionCommunication", value)
          }
        >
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
        <SubSection
          number="9.3"
          title="Key communication points at the completion stage to be included in our Audit Completion Report"
        >
          <ContentBlock>
            <div className="space-y-3">
              <div className="flex items-start gap-3 mb-4">
                <div className="flex-1">
                  <p className="font-medium mb-2">
                    Do you agree with the key communication points at the
                    completion stage?
                  </p>
                  {getWatchString("completionCommunicationAgreement") ===
                    "YES" && (
                    <div className="mt-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cross Reference
                      </label>
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        placeholder="Enter cross reference..."
                        {...register("completionCommunicationAgreementRef")}
                      />
                    </div>
                  )}
                </div>
              </div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select key communication points that apply:
              </label>

              {completionCommunicationPoints.map((point) => (
                <div key={point.key} className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-1"
                    {...register(point.key)}
                  />
                  <div>
                    <p>{point.label}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-1"
                  {...register("completionCommunicationOther")}
                />
                <div className="flex-1">
                  <p>Other (please specify)</p>
                  {getWatchBoolean("completionCommunicationOther") && (
                    <div className="mt-2">
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        placeholder="Please specify other communication points..."
                        {...register("otherCompletionPoints")}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ContentBlock>
        </SubSection>
      </div>

      <div className="mb-4 flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">
          Include Current year updates, forthcoming accounting & other issues
          section
        </label>
        <Select
          onValueChange={(value) =>
            setValue("includeCurrentYearUpdates", value)
          }
        >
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
        <SubSection
          number="9.4"
          title="Current year updates, forthcoming accounting & other issues"
        >
          <ContentBlock>
            <div className="space-y-6">
              {updateSections.map((section) => (
                <div key={section.key}>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">
                          {section.label}
                        </label>
                        <Select
                          onValueChange={(value) =>
                            setValue(section.key, value)
                          }
                        >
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
                      {getWatchString(section.key) === "YES" && (
                        <div className="mt-2">
                          {section.textArea ? (
                            <TextArea
                              label={section.label}
                              name={section.refField}
                              placeholder="Please mention/add the new standards and amendments..."
                              rows={4}
                              register={register}
                            />
                          ) : (
                            <>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Cross Reference to Understanding the Entity's
                                Business and Environment
                              </label>
                              <input
                                type="text"
                                className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                placeholder="Enter cross reference..."
                                {...register(section.refField)}
                              />
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ContentBlock>
        </SubSection>
      </div>

      <ContentBlock>
        <p>
          Note: Each member of the engagement team is required to sign off
          Engagement Team attestation. In signing off, each member of the
          engagement team confirms that the Audit Strategy and Plan has been
          fully read by each member of the team before the commencement of the
          engagement, and further confirm that each team member is independent
          of the engagement and will comply to the International Foundation for
          Ethics and Audit Code of Ethics and all applicable ethical standards
          and requirements as promulgated by the ICPAU
        </p>
      </ContentBlock>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("communicationDate")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Initials
          </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Enter initials..."
            {...register("communicationInitials")}
          />
        </div>
      </div>
    </FormSection>
  );
};
