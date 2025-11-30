import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface Customer {
  id: string;
  name: string;
  annualVolume: string;
  reference: string;
}

export const CustomersTable = () => {
  const [customers, setCustomers] = useState<Customer[]>([
    { id: "1", name: "", annualVolume: "", reference: "" },
  ]);

  const addRow = () => {
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: "",
      annualVolume: "",
      reference: "",
    };
    setCustomers([...customers, newCustomer]);
  };

  const removeRow = (id: string) => {
    if (customers.length > 1) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const updateCustomer = (id: string, field: keyof Customer, value: string) => {
    setCustomers(customers.map(c => 
      c.id === id ? { ...c, [field]: value } : c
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
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <Input
                    value={customer.name}
                    onChange={(e) => updateCustomer(customer.id, "name", e.target.value)}
                    placeholder="Customer name"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    value={customer.annualVolume}
                    onChange={(e) => updateCustomer(customer.id, "annualVolume", e.target.value)}
                    placeholder="Volume or percentage"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    value={customer.reference}
                    onChange={(e) => updateCustomer(customer.id, "reference", e.target.value)}
                    placeholder="Working paper reference"
                    className="bg-gray-50"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRow(customer.id)}
                    disabled={customers.length === 1}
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
        Add Customer
      </Button>
    </div>
  );
};