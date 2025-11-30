import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

export const RiskTable = () => {
  return (
    <div className="border border-gray-200 rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200"> {/* Added border styling */}
            <TableHead className="w-12 border-r border-gray-200">SN</TableHead> {/* Added border styling */}
            <TableHead className="border-r border-gray-200">Description</TableHead> {/* Added border styling */}
            <TableHead className="w-16 text-center border-r border-gray-200">Fraud</TableHead> {/* Added border styling */}
            <TableHead className="w-16 text-center border-r border-gray-200">Error</TableHead> {/* Added border styling */}
            <TableHead className="w-24 text-center border-r border-gray-200">Judgment</TableHead> {/* Added border styling */}
            <TableHead>Planned Response</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="border-b border-gray-200"> {/* Added border styling */}
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8 w-full" placeholder="1" />
            </TableCell>
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8" placeholder="Management override of controls" />
            </TableCell>
            <TableCell className="text-center border-r border-gray-200"> {/* Added border styling */}
              <div className="flex justify-center">
                <Checkbox />
              </div>
            </TableCell>
            <TableCell className="text-center border-r border-gray-200"> {/* Added border styling */}
              <div className="flex justify-center">
                <Checkbox />
              </div>
            </TableCell>
            <TableCell className="text-center border-r border-gray-200"> {/* Added border styling */}
              <div className="flex justify-center">
                <Checkbox />
              </div>
            </TableCell>
            <TableCell>
              <Textarea className="min-h-[60px]" placeholder="Enter planned response" />
            </TableCell>
          </TableRow>
          <TableRow> {/* No border on last row */}
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8 w-full" placeholder="2" />
            </TableCell>
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8" placeholder="Add risk description" />
            </TableCell>
            <TableCell className="text-center border-r border-gray-200"> {/* Added border styling */}
              <div className="flex justify-center">
                <Checkbox />
              </div>
            </TableCell>
            <TableCell className="text-center border-r border-gray-200"> {/* Added border styling */}
              <div className="flex justify-center">
                <Checkbox />
              </div>
            </TableCell>
            <TableCell className="text-center border-r border-gray-200"> {/* Added border styling */}
              <div className="flex justify-center">
                <Checkbox />
              </div>
            </TableCell>
            <TableCell>
              <Textarea className="min-h-[60px]" placeholder="Enter planned response" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};