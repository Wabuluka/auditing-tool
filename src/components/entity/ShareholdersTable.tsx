import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

interface Shareholder {
  id: string;
  name: string;
  activeInBusiness: string;
  ownershipPercent: string;
  title: string;
}

export const ShareholdersTable = () => {
  const [shareholders, setShareholders] = useState<Shareholder[]>([
    { id: "1", name: "", activeInBusiness: "", ownershipPercent: "", title: "" },
  ]);

  const addRow = () => {
    const newShareholder: Shareholder = {
      id: Date.now().toString(),
      name: "",
      activeInBusiness: "",
      ownershipPercent: "",
      title: "",
    };
    setShareholders([...shareholders, newShareholder]);
  };

  const removeRow = (id: string) => {
    if (shareholders.length > 1) {
      setShareholders(shareholders.filter(s => s.id !== id));
    }
  };

  const updateShareholder = (id: string, field: keyof Shareholder, value: string) => {
    setShareholders(shareholders.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="bg-gray-100">Name</TableHead>
              <TableHead className="bg-gray-100">Active in Business</TableHead>
              <TableHead className="bg-gray-100">% Ownership</TableHead>
              <TableHead className="bg-gray-100">Title</TableHead>
              <TableHead className="bg-gray-100 w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shareholders.map((shareholder) => (
              <TableRow key={shareholder.id}>
                <TableCell>
                  <Input
                    value={shareholder.name}
                    onChange={(e) => updateShareholder(shareholder.id, "name", e.target.value)}
                    placeholder="Shareholder name"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Select
                    value={shareholder.activeInBusiness}
                    onValueChange={(value) => updateShareholder(shareholder.id, "activeInBusiness", value)}
                  >
                    <SelectTrigger className="bg-gray-50">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={shareholder.ownershipPercent}
                    onChange={(e) => updateShareholder(shareholder.id, "ownershipPercent", e.target.value)}
                    placeholder="%"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    value={shareholder.title}
                    onChange={(e) => updateShareholder(shareholder.id, "title", e.target.value)}
                    placeholder="Title/Role"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRow(shareholder.id)}
                    disabled={shareholders.length === 1}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Button 
        type="button" 
        variant="outline" 
        size="sm" 
        onClick={addRow}
        className="bg-blue-800 text-white hover:bg-blue-900 hover:text-white"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Shareholder
      </Button>
    </div>
  );
};