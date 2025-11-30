import { useState } from "react";
import { Checkbox } from "../../../components/ui/checkbox";
import { Textarea } from "../../../components/ui/textarea";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Plus } from "lucide-react";

interface Risk {
  sn: number;
  description: string;
  fraud: boolean;
  error: boolean;
  judgment: boolean;
  plannedResponse: string;
}

const initialRisks: Risk[] = [
  {
    sn: 1,
    description: "Management override of controls",
    fraud: false,
    error: false,
    judgment: false,
    plannedResponse: "We plan to address the management override controls by performing journal entry testing, reviewing accounting estimates for bias, and evaluating the business rationale for significant unusual transactions."
  },
  {
    sn: 2,
    description: "Valuation of property, plant and equipment",
    fraud: false,
    error: false,
    judgment: false,
    plannedResponse: "We will evaluate the design and implementation of controls, assess the valuer's competence and objectivity, test data accuracy, and challenge assumptions used in valuations."
  }
];

export const RiskAssessmentTable = () => {
  const [risks, setRisks] = useState<Risk[]>(initialRisks);

  const addNewRisk = () => {
    const newSn = Math.max(...risks.map(r => r.sn)) + 1;
    const newRisk: Risk = {
      sn: newSn,
      description: "",
      fraud: false,
      error: false,
      judgment: false,
      plannedResponse: ""
    };
    setRisks([...risks, newRisk]);
  };

  const updateRisk = (sn: number, field: keyof Risk, value: string | boolean) => {
    setRisks(risks.map(risk =>
      risk.sn === sn ? { ...risk, [field]: value } : risk
    ));
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-900">
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold">SN</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Description</th>
              <th className="border border-gray-300 px-4 py-3 text-center font-semibold">Fraud</th>
              <th className="border border-gray-300 px-4 py-3 text-center font-semibold">Error</th>
              <th className="border border-gray-300 px-4 py-3 text-center font-semibold">Judgment</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Planned Response</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((risk) => (
              <tr key={risk.sn} className="hover:bg-gray-50 transition-colors border-b border-gray-200">
                <td className="border-r border-gray-300 px-4 py-3">{risk.sn}</td>
                <td className="border border-gray-300 px-4 py-3">
                  <Input
                    value={risk.description}
                    onChange={(e) => updateRisk(risk.sn, 'description', e.target.value)}
                    placeholder="Enter risk description..."
                    className="w-full bg-gray-50"
                  />
                </td>
                <td className="border border-gray-300 px-4 py-3 text-center">
                  <div className="flex justify-center bg-gray-50 rounded px-2 py-1">
                    <Checkbox
                      checked={risk.fraud}
                      onCheckedChange={(checked) => updateRisk(risk.sn, 'fraud', !!checked)}
                    />
                  </div>
                </td>
                <td className="border border-gray-300 px-4 py-3 text-center">
                  <div className="flex justify-center bg-gray-50 rounded px-2 py-1">
                    <Checkbox
                      checked={risk.error}
                      onCheckedChange={(checked) => updateRisk(risk.sn, 'error', !!checked)}
                    />
                  </div>
                </td>
                <td className="border border-gray-300 px-4 py-3 text-center">
                  <div className="flex justify-center bg-gray-50 rounded px-2 py-1">
                    <Checkbox
                      checked={risk.judgment}
                      onCheckedChange={(checked) => updateRisk(risk.sn, 'judgment', !!checked)}
                    />
                  </div>
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  <Textarea
                    value={risk.plannedResponse}
                    onChange={(e) => updateRisk(risk.sn, 'plannedResponse', e.target.value)}
                    placeholder="Enter planned response..."
                    className="min-h-[80px] resize-none bg-gray-50"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end">
        <Button onClick={addNewRisk} size="sm" className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add New Risk
        </Button>
      </div>
    </div>
  );
};
