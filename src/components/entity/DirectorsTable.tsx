import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

interface Director {
  id: string;
  name: string;
  type: string;
  responsibilities: string;
}

export const DirectorsTable = () => {
  const [directors, setDirectors] = useState<Director[]>([
    { id: "1", name: "", type: "", responsibilities: "" },
  ]);

  const addRow = () => {
    const newDirector: Director = {
      id: Date.now().toString(),
      name: "",
      type: "",
      responsibilities: "",
    };
    setDirectors([...directors, newDirector]);
  };

  const removeRow = (id: string) => {
    if (directors.length > 1) {
      setDirectors(directors.filter(d => d.id !== id));
    }
  };

  const updateDirector = (id: string, field: keyof Director, value: string) => {
    setDirectors(directors.map(d => 
      d.id === id ? { ...d, [field]: value } : d
    ));
  };

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="bg-gray-100">Name</TableHead>
              <TableHead className="bg-gray-100">Type</TableHead>
              <TableHead className="bg-gray-100">Board Responsibilities</TableHead>
              <TableHead className="bg-gray-100 w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {directors.map((director) => (
              <TableRow key={director.id}>
                <TableCell>
                  <Input
                    value={director.name}
                    onChange={(e) => updateDirector(director.id, "name", e.target.value)}
                    placeholder="Director name"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Select
                    value={director.type}
                    onValueChange={(value) => updateDirector(director.id, "type", value)}
                  >
                    <SelectTrigger className="bg-gray-50">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Executive">Executive</SelectItem>
                      <SelectItem value="Non Executive">Non Executive</SelectItem>
                      <SelectItem value="Independent">Independent</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Textarea
                    value={director.responsibilities}
                    onChange={(e) => updateDirector(director.id, "responsibilities", e.target.value)}
                    placeholder="Board responsibilities"
                    rows={2}
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRow(director.id)}
                    disabled={directors.length === 1}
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
        Add Director
      </Button>
    </div>
  );
};