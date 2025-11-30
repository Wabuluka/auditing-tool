import { FormSection } from "../form/FormSection";
import { NestedSection } from "../form/NestedSection";
import { ContentBlock } from "../form/ContentBlock";
import { TextArea } from "../form/TextArea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { type UseFormRegister, type FieldValues, type UseFormSetValue } from "react-hook-form";

interface MaterialitySectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  getWatchString: (fieldName: string) => string;
}

export const MaterialitySection = ({ register, setValue, getWatchString }: MaterialitySectionProps) => {
  return (
    <FormSection number="8" title="Materiality and misstatements">
      <NestedSection number="" title="">
        <div>
          <ContentBlock>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="font-medium mb-2">Definitions</p>
                  <p>
                    Materiality is an expression of the relative significance or importance of a particular matter in the context of the financial statements as a whole.
                  </p>
                  <p className="mt-2">
                    Misstatements in the financial statements are considered to be material if they could, individually or in aggregate, reasonably be expected to influence the economic decisions of users based on the financial statements.
                  </p>
                </div>
              </div>
            </div>
          </ContentBlock>
        </div>
      </NestedSection>

      {/* Materiality Determination ContentBlock */}
      <NestedSection number="8.1" title="Materiality">
        <div className="mb-4 flex justify-between items-center">
          <label className="text-sm font-medium text-gray-700">
            {/* Include Materiality Determination section */}
          </label>
          <Select onValueChange={(value) => setValue("materialityDetermination", value)}>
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
        
        <ContentBlock>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p>
                  We determine materiality for the financial statements as a whole (overall materiality) using a benchmark that, in our professional judgement, is most appropriate to entity.
                </p>
                <p className="mt-2">
                  We also determine an amount less than materiality (performance materiality), which is applied when we carry out our audit procedures and is designed to reduce to an appropriately low level the probability that the aggregate of uncorrected and undetected misstatements exceeds overall materiality.
                </p>
                <p className="mt-2">
                  Further, we set a threshold above which all misstatements we identify during our audit (adjusted and unadjusted) will be reported to the Authority.
                </p>
                <p className="mt-2">
                  Judgements on materiality are made in light of surrounding circumstances and are affected by the size and nature of a misstatement, or a combination of both. Judgements about materiality are based on a consideration of the common financial information needs of users as a group and not on specific individual users.
                </p>
                <p className="mt-2">
                  An assessment of what is material is a matter of professional judgement and is affected by our perception of the financial information needs of the users of the financial statements.
                </p>

              </div>
            </div>
          </div>
        </ContentBlock>
      </NestedSection>

      {/* Materiality Planning and Revision ContentBlock */}
      <NestedSection number="" title="">
        <div className="mb-4 flex justify-between items-center">
          <label className="text-sm font-medium text-gray-700">
            {/* Include Materiality Planning and Revision section */}
          </label>
          <Select onValueChange={(value) => setValue("materialityPlanning", value)}>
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
        
        <ContentBlock>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p>
                  We consider overall materiality and performance materiality while planning and performing our audit based on quantitative and qualitative factors.
                </p>
                <p className="mt-2">
                  When planning our audit, we make judgements about the size of misstatements we consider to be material. This provides a basis for our risk assessment procedures, including identifying and assessing the risks of material misstatement, and determining the nature, timing and extent of our responses to those risks.
                </p>
                <p className="mt-2">
                  The overall materiality and performance materiality that we determine does not necessarily mean that uncorrected misstatements that are below materiality, individually or in aggregate, will be considered immaterial.
                </p>
                <p className="mt-2">
                  We revise materiality as our audit progresses should we become aware of information that would have caused us to determine a different amount had we been aware of that information at the planning stage.
                </p>

                {getWatchString("materialityPlanning") === "NO" && (
                  <div className="mt-4">
                    <TextArea
                      label="Please explain why materiality planning and revision does not apply"
                      name="materialityPlanningExplanation"
                      placeholder="Explain why materiality planning and revision considerations do not apply in this context..."
                      rows={4}
                      register={register}
                    />
                  </div>
                )}

                {getWatchString("materialityPlanning") === "YES" && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cross Reference
                    </label>
                    <input
                      type="text"
                      className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="Enter cross reference..."
                      {...register("materialityPlanningRef")}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </ContentBlock>
      </NestedSection>

      <NestedSection number="" title="">
        <div className="mb-4 flex justify-between items-center">
          <label className="text-sm font-medium text-gray-700">
            {/* Include Materiality section */}
          </label>
          <Select onValueChange={(value) => setValue("materialitySection", value)}>
            <SelectTrigger className="w-32 border-gray-300">
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="YES">YES</SelectItem>
              <SelectItem value="NO">NO</SelectItem>
              <SelectItem value="NA">NA</SelectItem>
              <SelectItem value="OTHER">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <ContentBlock>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="mt-4">
                  <p className="font-medium mb-2">In making our assessment we assume that users:</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        {...register("userKnowledge")}
                      />
                      <span className="text-sm text-gray-700">Have a reasonable knowledge of business, economic activities, and accounts;</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        {...register("userWillingness")}
                      />
                      <span className="text-sm text-gray-700">Have a willingness to study the information in the financial statements with reasonable diligence;</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        {...register("userUnderstandMateriality")}
                      />
                      <span className="text-sm text-gray-700">Understand that financial statements are prepared, presented, and audited to levels of materiality;</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        {...register("userRecogniseUncertainties")}
                      />
                      <span className="text-sm text-gray-700">Recognise the uncertainties inherent in the measurement of amounts based on the use of estimates, judgement, and consideration of future events; and</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        {...register("userMakeDecisions")}
                      />
                      <span className="text-sm text-gray-700">Will make reasonable economic decisions based on the information in the financial statements.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ContentBlock>

        <ContentBlock>
          <p>
            We consider that gross expenditure at the surplus/deficit on the provision of services level is the key focus of users of the financial statements and, as such, we base our materiality levels around this benchmark.
          </p>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select the most applicable benchmark:
            </label>
            <select
              className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              {...register("selectedBenchmark")}
            >
              <option value="">-- Select benchmark --</option>
              <option value="profitBeforeTax">(a) Profit before tax or normalised (or adjusted) profit before tax</option>
              <option value="totalIncome">(b) Total income or total expenses</option>
              <option value="grossProfit">(c) Gross profit</option>
              <option value="totalEquity">(d) Total equity</option>
              <option value="netAssets">(e) Net assets</option>
            </select>
          </div>
        </ContentBlock>

        <ContentBlock>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="mt-4">
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Materiality Threshold Percentage
                    </label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        className="w-24 p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        placeholder="2"
                        defaultValue="2"
                        {...register("materialityPercentage")}
                      />
                      <span className="text-gray-700">%</span>
                    </div>
                  </div>

                  <p className="mt-4">
                    We consider the above benchmark as the best option for materiality setting because of:
                  </p>
                  <div className="mt-2">
                    <select
                      className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      {...register("benchmarkReason")}
                    >
                      <option value="">-- Select reason --</option>
                      <option value="nature">the nature of the entity and the industry in which it operates</option>
                      <option value="userFocus">users focus on the particular item in the financial statements</option>
                      <option value="volatility">the relative volatility of the benchmark</option>
                      <option value="other">Any other (please explain)</option>
                    </select>
                  </div>

                  {getWatchString("benchmarkReason") === "other" && (
                    <div className="mt-4">
                      <TextArea
                        label="Other reasons for benchmark selection (if applicable):"
                        name="benchmarkOtherReasons"
                        placeholder="Explain any other reasons for selecting this benchmark..."
                        rows={3}
                        register={register}
                      />
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <p>
                    As set out in the table below, based on the draft financial statements we anticipate overall materiality for the year ended
                    <input
                      type="text"
                      className="mx-2 p-1 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-32"
                      placeholder="e.g., 31 December 2024"
                      {...register("materialityYearEnd")}
                    />
                    to be in the region of
                    <input
                      type="text"
                      className="mx-2 p-1 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-32"
                      placeholder="e.g., $500,000"
                      {...register("overallMaterialityAmount")}
                    />
                    , and performance materiality to be in the region of
                    <input
                      type="text"
                      className="mx-2 p-1 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-32"
                      placeholder="e.g., $375,000"
                      {...register("performanceMaterialityAmount")}
                    />.
                  </p>
                </div>

                <div className="mt-6">
                  <p>
                    We will accumulate misstatements identified during our audit that are above our determined clearly trivial threshold.
                  </p>
                  <p className="mt-2">
                    We have set a clearly trivial threshold for individual misstatements we identify (a reporting threshold) for reporting to the organisation and management that is consistent with a threshold where misstatements below that amount would not need to be accumulated because we expect that the accumulation of such amounts would not have a material effect on the financial statements.
                  </p>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Based on our preliminary assessment of overall materiality, our proposed clearly trivial threshold is:
                    </label>
                    <input 
                      type="text" 
                      className="w-full md:w-64 p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="e.g., $15,000"
                      {...register("clearlyTrivialThreshold")}
                    />
                    <p className="text-sm text-gray-600 mt-1">
                      Based on 3% of overall materiality.
                    </p>
                  </div>

                  <p className="mt-4">
                    Each misstatement above the reporting threshold that we identify will be classified as:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mt-2">
                    <li>
                      <strong>Adjusted:</strong> Those misstatements that we identify and are corrected by management.
                    </li>
                    <li>
                      <strong>Unadjusted:</strong> Those misstatements that we identify that are not corrected by management.
                    </li>
                  </ul>

                  <p className="mt-4">
                    We will report all misstatements above the reporting threshold to management and request that they are corrected. If they are not corrected, we will report each misstatement to the organisation as unadjusted misstatements and, if they remain uncorrected, we will communicate the effect that they may have individually, or in aggregate, on our audit opinion.
                  </p>

                  <p className="mt-4">
                    Misstatements also cover qualitative misstatements, including those relating to the notes of the financial statements.
                  </p>
                </div>

                {getWatchString("materialitySection") === "YES" && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cross Reference
                    </label>
                    <input
                      type="text"
                      className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="Enter cross reference..."
                      {...register("materialitySectionRef")}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </ContentBlock>
      </NestedSection>
    </FormSection>
  );
};
