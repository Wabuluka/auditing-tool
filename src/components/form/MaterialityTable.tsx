import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Input } from "../../components/ui/input";

export const MaterialityTable = () => {
  return (
    <div className="border border-gray-200 rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200"> {/* Added border styling */}
            <TableHead className="border-r border-gray-200">Detail</TableHead> {/* Added border styling */}
            <TableHead className="text-right border-r border-gray-200">Amount (UGX)</TableHead> {/* Added border styling */}
            <TableHead>Benchmark</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="border-b border-gray-200"> {/* Added border styling */}
            <TableCell className="font-medium border-r border-gray-200">Overall materiality</TableCell> {/* Added border styling */}
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8 text-right" placeholder="0.00" type="number" />
            </TableCell>
            <TableCell>
              <Input className="h-8" placeholder="2% of gross expenditure" />
            </TableCell>
          </TableRow>
          <TableRow className="border-b border-gray-200"> {/* Added border styling */}
            <TableCell className="font-medium border-r border-gray-200">Performance materiality</TableCell> {/* Added border styling */}
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8 text-right" placeholder="0.00" type="number" />
            </TableCell>
            <TableCell>
              <Input className="h-8" placeholder="75% of overall materiality" />
            </TableCell>
          </TableRow>
          <TableRow> {/* No border on last row */}
            <TableCell className="font-medium border-r border-gray-200">Clearly trivial threshold</TableCell> {/* Added border styling */}
            <TableCell className="border-r border-gray-200"> {/* Added border styling */}
              <Input className="h-8 text-right" placeholder="0.00" type="number" />
            </TableCell>
            <TableCell>
              <Input className="h-8" placeholder="5% of overall materiality" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};