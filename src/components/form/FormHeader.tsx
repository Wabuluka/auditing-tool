import { Input } from "../ui/input";
import { Label } from "../../components/ui/label";

export const FormHeader = () => {
  return (
    <div className="bg-[#f8f9fa] border border-[#dee2e6] rounded-lg p-6 mb-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="client">Client</Label>
          <Input id="client" placeholder="Enter client name" className="border-gray-300 bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="preparedBy">Prepared by</Label>
          <Input id="preparedBy" placeholder="Enter preparer name" className="border-gray-300 bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="periodEnded">Period ended</Label>
          <Input id="periodEnded" type="date" className="border-gray-300 bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="preparedDate">Date</Label>
          <Input id="preparedDate" type="date" className="border-gray-300 bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reviewedBy1">Reviewed by</Label>
          <Input id="reviewedBy1" placeholder="Enter reviewer name" className="border-gray-300 bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reviewedDate1">Date</Label>
          <Input id="reviewedDate1" type="date" className="border-gray-300 bg-white" />
        </div>
      </div>
    </div>
  );
};