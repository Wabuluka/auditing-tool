import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface Supplier {
  id: string;
  name: string;
  annualVolume: string;
  reference: string;
}

export const SuppliersTable = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: "1", name: "", annualVolume: "", reference: "" },
  ]);

  const addRow = () => {
    const newSupplier: Supplier = {
      id: Date.now().toString(),
      name: "",
      annualVolume: "",
      reference: "",
    };
    setSuppliers([...suppliers, newSupplier]);
  };

  const removeRow = (id: string) => {
    if (suppliers.length > 1) {
      setSuppliers(suppliers.filter(s => s.id !== id));
    }
  };

  const updateSupplier = (id: string, field: keyof Supplier, value: string) => {
    setSuppliers(suppliers.map(s => 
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
              <TableHead className="bg-gray-100">Estimated Annual Volume / %</TableHead>
              <TableHead className="bg-gray-100">W/P Reference</TableHead>
              <TableHead className="bg-gray-100 w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {suppliers.map((supplier) => (
              <TableRow key={supplier.id}>
                <TableCell>
                  <Input
                    value={supplier.name}
                    onChange={(e) => updateSupplier(supplier.id, "name", e.target.value)}
                    placeholder="Supplier name"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    value={supplier.annualVolume}
                    onChange={(e) => updateSupplier(supplier.id, "annualVolume", e.target.value)}
                    placeholder="Volume or percentage"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    value={supplier.reference}
                    onChange={(e) => updateSupplier(supplier.id, "reference", e.target.value)}
                    placeholder="Working paper reference"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRow(supplier.id)}
                    disabled={suppliers.length === 1}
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
        Add Supplier
      </Button>
    </div>
  );
};