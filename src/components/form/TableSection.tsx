import { type ReactNode } from "react";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";

interface TableSectionProps {
  number: string;
  title: string;
  children?: ReactNode;
}

export const TableSection = ({ number, title, children }: TableSectionProps) => {
  return (
    <div className="space-y-4">
      <div className="bg-[#f8f9fa] border border-gray-200 rounded-lg p-4"> {/* Changed to border-gray-200 */}
        <h4 className="text-base font-semibold text-gray-900 mb-4">
          {number} {title}
        </h4>
        <div className="bg-white border border-gray-200 rounded overflow-hidden"> {/* Changed to border-gray-200 */}
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-0 bg-[#f8f9fa] border-b border-gray-200"> {/* Changed to border-gray-200 */}
            <div className="col-span-5 p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
              <span className="text-sm font-semibold text-gray-900">Benchmark</span>
            </div>
            <div className="col-span-3 p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
              <span className="text-sm font-semibold text-gray-900">Amount</span>
            </div>
            <div className="col-span-1 p-3 border-r border-gray-200 text-center"> {/* Changed to border-gray-200 */}
              <span className="text-sm font-semibold text-gray-900">Y/N</span>
            </div>
            <div className="col-span-1 p-3 border-r border-gray-200 text-center"> {/* Changed to border-gray-200 */}
              <span className="text-sm font-semibold text-gray-900">N/A</span>
            </div>
            <div className="col-span-2 p-3 text-center">
              <span className="text-sm font-semibold text-gray-900">Date & Ref Percentage</span>
            </div>
          </div>
          
          {/* Table Body */}
          <div className="divide-y divide-gray-200"> {/* Changed to divide-gray-200 */}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

interface TableRowProps {
  benchmark: string;
  amount?: string;
  showCheckboxes?: boolean;
  showInputs?: boolean;
}

export const TableRow = ({ benchmark, amount, showCheckboxes = true, showInputs = true }: TableRowProps) => {
  return (
    <div className="grid grid-cols-12 gap-0">
      <div className="col-span-5 p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
        <span className="text-sm text-gray-700">{benchmark}</span>
      </div>
      <div className="col-span-3 p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
        {amount ? (
          <span className="text-sm text-gray-700">{amount}</span>
        ) : (
          <Input 
            className="h-8 text-sm border-gray-200 focus:border-blue-500 focus:ring-blue-500" 
            placeholder="0.00" 
          />
        )}
      </div>
      {showCheckboxes && (
        <>
          <div className="col-span-1 p-3 border-r border-gray-200 flex justify-center items-center"> {/* Changed to border-gray-200 */}
            <Checkbox className="border-gray-200 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" /> {/* Changed to border-gray-200 */}
          </div>
          <div className="col-span-1 p-3 border-r border-gray-200 flex justify-center items-center"> {/* Changed to border-gray-200 */}
            <Checkbox className="border-gray-200 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" /> {/* Changed to border-gray-200 */}
          </div>
        </>
      )}
      {showInputs && (
        <div className="col-span-2 p-3">
          <Input 
            className="h-8 text-sm border-gray-200 focus:border-blue-500 focus:ring-blue-500"  
            placeholder="Initials" 
          />
        </div>
      )}
    </div>
  );
};

// Usage example for the materiality table
export const MaterialityTableExample = () => {
  return (
    <div className="space-y-6">
      {/* First Table - Materiality Details */}
      <div className="bg-[#f8f9fa] border border-gray-200 rounded-lg p-4"> {/* Changed to border-gray-200 */}
        <h4 className="text-base font-semibold text-gray-900 mb-4">Materiality Details</h4>
        <div className="bg-white border border-gray-200 rounded overflow-hidden"> {/* Changed to border-gray-200 */}
          <div className="grid grid-cols-3 gap-0 bg-[#f8f9fa] border-b border-gray-200"> {/* Changed to border-gray-200 */}
            <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
              <span className="text-sm font-semibold text-gray-900">Detail</span>
            </div>
            <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
              <span className="text-sm font-semibold text-gray-900">Amount (UGX)</span>
            </div>
            <div className="p-3">
              <span className="text-sm font-semibold text-gray-900">Benchmark</span>
            </div>
          </div>
          <div className="divide-y divide-gray-200"> {/* Changed to divide-gray-200 */}
            <div className="grid grid-cols-3 gap-0">
              <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
                <span className="text-sm text-gray-700">Overall materiality</span>
              </div>
              <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
                <Input className="h-8 text-sm border-gray-200" placeholder="0.00" /> {/* Changed to border-gray-200 */}
              </div>
              <div className="p-3">
                <span className="text-sm text-gray-700">2% of gross expenditure</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-0">
              <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
                <span className="text-sm text-gray-700">Performance materiality</span>
              </div>
              <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
                <Input className="h-8 text-sm border-gray-200" placeholder="0.00" /> {/* Changed to border-gray-200 */}
              </div>
              <div className="p-3">
                <span className="text-sm text-gray-700">75% of overall materiality</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-0">
              <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
                <span className="text-sm text-gray-700">Clearly trivial threshold</span>
              </div>
              <div className="p-3 border-r border-gray-200"> {/* Changed to border-gray-200 */}
                <Input className="h-8 text-sm border-gray-200" placeholder="0.00" /> {/* Changed to border-gray-200 */}
              </div>
              <div className="p-3">
                <span className="text-sm text-gray-700">5% of overall materiality</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Table - Materiality Calculation Summary */}
      <TableSection number="8.2" title="Materiality Calculation Summary">
        <TableRow 
          benchmark="Current Financial Statements" 
          amount="2025 All rights reserved." 
          showInputs={false}
        />
      </TableSection>
    </div>
  );
};