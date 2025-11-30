import { useState } from "react";
import { ContentBlock } from "../form/ContentBlock";
import { type UseFormRegister, type UseFormSetValue, type FieldValues } from "react-hook-form";

interface RiskSelectionProps {
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
}

export const RiskSelection = ({ register }: RiskSelectionProps) => {
  const [showCustomRisk, setShowCustomRisk] = useState(false);
  const [customRiskInput, setCustomRiskInput] = useState("");
  const [additionalRisks, setAdditionalRisks] = useState<string[]>([]);

  const predefinedRisks = [
    "Management override of controls",
    "Valuation of the financial instruments",
    "Valuation of property, plant and equipment",
  ];

  const allRisks = [...predefinedRisks, ...additionalRisks];

  const addCustomRisk = () => {
    if (customRiskInput.trim()) {
      const newRisk = customRiskInput.trim();
      setAdditionalRisks(prev => [...prev, newRisk]);
      setCustomRiskInput("");
      setShowCustomRisk(false);
    }
  };

  return (
    <ContentBlock>
      <p className="mb-3">
        The following highlights those risks which we deem to be significant and other enhanced
        risks in respect of the organization:
      </p>

      {/* Risk Selection Checkboxes */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select Risks (you can select multiple)
        </label>
        <div className="space-y-3">
          {allRisks.map((risk, index) => (
            <div key={index} className="flex items-start gap-3">
              <input
                type="checkbox"
                className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-1"
                {...register(`selectedRisks.${index}`)}
                value={risk}
              />
              <span className="text-sm text-gray-700">{risk}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Custom Risk Button */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() => setShowCustomRisk(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
        >
          + Add Custom Risk
        </button>
      </div>

      {/* Custom Risk Input */}
      {showCustomRisk && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded">
          <h4 className="font-semibold text-blue-800 mb-3">Add Custom Risk</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Custom Risk Description
              </label>
              <input
                type="text"
                value={customRiskInput}
                onChange={(e) => setCustomRiskInput(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="Enter custom risk description..."
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomRisk();
                  }
                }}
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={addCustomRisk}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors duration-200"
              >
                Add Custom Risk
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCustomRisk(false);
                  setCustomRiskInput("");
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </ContentBlock>
  );
};