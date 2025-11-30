import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface KeyManagement {
  id: string;
  name: string;
  responsibility: string;
}

export const KeyManagementTable = () => {
  const [management, setManagement] = useState<KeyManagement[]>([
    { id: "1", name: "", responsibility: "" },
  ]);

  const addRow = () => {
    const newManagement: KeyManagement = {
      id: Date.now().toString(),
      name: "",
      responsibility: "",
    };
    setManagement([...management, newManagement]);
  };

  const removeRow = (id: string) => {
    if (management.length > 1) {
      setManagement(management.filter(m => m.id !== id));
    }
  };

  const updateManagement = (id: string, field: keyof KeyManagement, value: string) => {
    setManagement(management.map(m => 
      m.id === id ? { ...m, [field]: value } : m
    ));
  };

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="bg-gray-100">Name</TableHead>
              <TableHead className="bg-gray-100">Responsibility</TableHead>
              <TableHead className="bg-gray-100 w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {management.map((person) => (
              <TableRow key={person.id}>
                <TableCell>
                  <Input
                    value={person.name}
                    onChange={(e) => updateManagement(person.id, "name", e.target.value)}
                    placeholder="Manager name"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    value={person.responsibility}
                    onChange={(e) => updateManagement(person.id, "responsibility", e.target.value)}
                    placeholder="Management responsibility"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRow(person.id)}
                    disabled={management.length === 1}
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
        Add Key Management
      </Button>
    </div>
  );
};