import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

interface BusinessData {
  dateOfIncorporation?: string;
  registeredOffice?: string;
  locationOfPrincipalOffice?: string;
  natureOfOwnership?: string;
  businessSector?: string;
  primaryActivities?: string;
  secondaryActivities?: string;
  keyProducts?: string;
  positionInIndustry?: string;
  majorCompetitors?: string;
  companySecretaries?: string;
  specialisedAccountingPolicies?: string;
  specialisedLawsRegulations?: string;
  significantAcquisitionsDisposals?: string;
  changesInOwnershipManagement?: string;
  changesInActivitiesLocations?: string;
}

interface BusinessDetailsTableProps {
  businessData?: BusinessData;
}

export const BusinessDetailsTable = ({ businessData }: BusinessDetailsTableProps) => {
  return (
    <div className="overflow-x-auto">
      <Table className="border border-gray-300">
        <TableHeader>
          <TableRow>
            <TableHead className="w-1/4 bg-gray-100 border border-gray-300">Field</TableHead>
            <TableHead className="bg-gray-100 border border-gray-300">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Date of Incorporation</TableCell>
            <TableCell className="border border-gray-300">
              <Input type="date" defaultValue={businessData?.dateOfIncorporation || ''} />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Registered Office</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="Enter registered office address" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Location of Principal Office</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="If different from registered office" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Nature of Ownership</TableCell>
            <TableCell className="border border-gray-300">
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select ownership type</option>
                <option value="private">Private Limited Company</option>
                <option value="public">Public Limited Company</option>
                <option value="public-quoted">Public Quoted Company</option>
                <option value="limited-guarantee">Limited by Guarantee</option>
                <option value="sole-proprietorship">Sole Proprietorship</option>
                <option value="partnership">Partnership</option>
                <option value="llp">Limited Liability Partnership (LLP)</option>
                <option value="cooperative">Cooperative Society</option>
                <option value="non-profit">Non-Profit Organization</option>
                <option value="government">Government Owned</option>
                <option value="subsidiary">Subsidiary Company</option>
                <option value="holding">Holding Company</option>
                <option value="joint-venture">Joint Venture</option>
              </select>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Business Sector</TableCell>
            <TableCell className="border border-gray-300">
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select business sector</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="trading">Trading</option>
                <option value="retail">Retail</option>
                <option value="wholesale">Wholesale</option>
                <option value="services">Services</option>
                <option value="technology">Technology/IT</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance & Banking</option>
                <option value="insurance">Insurance</option>
                <option value="real-estate">Real Estate</option>
                <option value="construction">Construction</option>
                <option value="transportation">Transportation & Logistics</option>
                <option value="hospitality">Hospitality & Tourism</option>
                <option value="education">Education</option>
                <option value="agriculture">Agriculture</option>
                <option value="mining">Mining & Extraction</option>
                <option value="energy">Energy & Utilities</option>
                <option value="telecom">Telecommunications</option>
                <option value="media">Media & Entertainment</option>
                <option value="professional-services">Professional Services</option>
                <option value="non-profit">Non-Profit</option>
              </select>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Primary Activity/ies</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="Describe primary business activities" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Secondary Activity/ies</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="Describe secondary business activities" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Key Products</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="List key products or services" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Position in the Industry/Sector</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="Market position and competitive standing" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Major Competitors</TableCell>
            <TableCell className="border border-gray-300">
              <Textarea rows={2} placeholder="Details of major competitors and their position" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-semibold border border-gray-300">Company Secretaries</TableCell>
            <TableCell className="border border-gray-300">
              <Input placeholder="Name of company secretaries" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};