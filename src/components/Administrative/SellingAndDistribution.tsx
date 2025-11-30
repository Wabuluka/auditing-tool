import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { Printer, Save } from "lucide-react";

interface MonthlyData {
  month: string;
  hireVehicle: number;
  advertising: number;
  commission: number;
  total: number;
}

interface TestingData {
  month: string;
  hireVehicle: number;
  advertising: number;
  commission: number;
}

const SellingDistribution = () => {
  const [headerInfo, setHeaderInfo] = useState({
    client: "",
    period: "",
    scheduleRef: "U.03.1",
    preparedBy: "",
    preparedDate: "",
    reviewedBy: "",
    reviewedDate: "",
  });

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>(
    months.map(month => ({
      month,
      hireVehicle: 0,
      advertising: 0,
      commission: 0,
      total: 0,
    }))
  );

  const [testingData, setTestingData] = useState<TestingData[]>([
    { month: "February", hireVehicle: 0, advertising: 0, commission: 0 },
    { month: "June", hireVehicle: 0, advertising: 0, commission: 0 },
    { month: "October", hireVehicle: 0, advertising: 0, commission: 0 },
  ]);

  const [currentYear, setCurrentYear] = useState({
    hireVehicle: 0,
    advertising: 0,
    commission: 0,
  });

  const [priorYear, setPriorYear] = useState({
    hireVehicle: 0,
    advertising: 0,
    commission: 0,
  });

  const [findings, setFindings] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [varianceExplained, setVarianceExplained] = useState("");

  const calculateTotal = (hire: number, adv: number, comm: number) => hire + adv + comm;

  const handleMonthlyDataChange = (index: number, field: keyof Omit<MonthlyData, 'month' | 'total'>, value: string) => {
    const newData = [...monthlyData];
    const numValue = parseFloat(value) || 0;
    newData[index] = {
      ...newData[index],
      [field]: numValue,
      total: calculateTotal(
        field === 'hireVehicle' ? numValue : newData[index].hireVehicle,
        field === 'advertising' ? numValue : newData[index].advertising,
        field === 'commission' ? numValue : newData[index].commission
      )
    };
    setMonthlyData(newData);
  };

  const handleTestingDataChange = (index: number, field: keyof Omit<TestingData, 'month'>, value: string) => {
    const newData = [...testingData];
    newData[index] = {
      ...newData[index],
      [field]: parseFloat(value) || 0
    };
    setTestingData(newData);
  };

  const totalMonthly = monthlyData.reduce((acc, row) => ({
    hireVehicle: acc.hireVehicle + row.hireVehicle,
    advertising: acc.advertising + row.advertising,
    commission: acc.commission + row.commission,
    total: acc.total + row.total,
  }), { hireVehicle: 0, advertising: 0, commission: 0, total: 0 });

  const totalTesting = testingData.reduce((acc, row) => ({
    hireVehicle: acc.hireVehicle + row.hireVehicle,
    advertising: acc.advertising + row.advertising,
    commission: acc.commission + row.commission,
  }), { hireVehicle: 0, advertising: 0, commission: 0 });

  const averagePerMonth = {
    hireVehicle: totalTesting.hireVehicle / 3,
    advertising: totalTesting.advertising / 3,
    commission: totalTesting.commission / 3,
  };

  const extrapolated = {
    hireVehicle: averagePerMonth.hireVehicle * 12,
    advertising: averagePerMonth.advertising * 12,
    commission: averagePerMonth.commission * 12,
  };

  const variance = {
    hireVehicle: totalMonthly.hireVehicle - extrapolated.hireVehicle,
    advertising: totalMonthly.advertising - extrapolated.advertising,
    commission: totalMonthly.commission - extrapolated.commission,
  };

  const handlePrint = () => window.print();
  const handleSave = () => {
    console.log("Form saved", { headerInfo, monthlyData, testingData });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-3xl">Selling and Distribution Expense</CardTitle>
                <CardDescription>Audit Working Paper</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSave} variant="outline" size="sm">
                  <Save className="mr-2 h-4 w-4" />
                  Save
                </Button>
                <Button onClick={handlePrint} variant="outline" size="sm">
                  <Printer className="mr-2 h-4 w-4" />
                  Print
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Client</Label>
                <Input
                  value={headerInfo.client}
                  onChange={(e) => setHeaderInfo({ ...headerInfo, client: e.target.value })}
                  placeholder="Enter client name"
                />
              </div>
              <div className="space-y-2">
                <Label>Schedule Ref</Label>
                <Input value={headerInfo.scheduleRef} disabled />
              </div>
              <div className="space-y-2">
                <Label>Period</Label>
                <Input
                  value={headerInfo.period}
                  onChange={(e) => setHeaderInfo({ ...headerInfo, period: e.target.value })}
                  placeholder="e.g., Year ended 31/12/2024"
                />
              </div>
              <div className="space-y-2">
                <Label>Prepared By</Label>
                <Input
                  value={headerInfo.preparedBy}
                  onChange={(e) => setHeaderInfo({ ...headerInfo, preparedBy: e.target.value })}
                  placeholder="Enter name"
                />
              </div>
              <div className="space-y-2">
                <Label>Prepared Date</Label>
                <Input
                  type="date"
                  value={headerInfo.preparedDate}
                  onChange={(e) => setHeaderInfo({ ...headerInfo, preparedDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Reviewed By</Label>
                <Input
                  value={headerInfo.reviewedBy}
                  onChange={(e) => setHeaderInfo({ ...headerInfo, reviewedBy: e.target.value })}
                  placeholder="Enter name"
                />
              </div>
              <div className="space-y-2">
                <Label>Reviewed Date</Label>
                <Input
                  type="date"
                  value={headerInfo.reviewedDate}
                  onChange={(e) => setHeaderInfo({ ...headerInfo, reviewedDate: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Section */}
        <Card>
          <CardHeader>
            <CardTitle>Selling and Distribution Expense Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2 font-semibold">Breakdown</th>
                    <th className="text-right p-2 font-semibold">Current Year (Shs)</th>
                    <th className="text-right p-2 font-semibold">Prior Year (Shs)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-2">Hire of distribution Vehicle</td>
                    <td className="text-right p-2">
                      <Input
                        type="number"
                        className="text-right"
                        value={currentYear.hireVehicle}
                        onChange={(e) => setCurrentYear({ ...currentYear, hireVehicle: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                    <td className="text-right p-2">
                      <Input
                        type="number"
                        className="text-right"
                        value={priorYear.hireVehicle}
                        onChange={(e) => setPriorYear({ ...priorYear, hireVehicle: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2">Advertising</td>
                    <td className="text-right p-2">
                      <Input
                        type="number"
                        className="text-right"
                        value={currentYear.advertising}
                        onChange={(e) => setCurrentYear({ ...currentYear, advertising: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                    <td className="text-right p-2">
                      <Input
                        type="number"
                        className="text-right"
                        value={priorYear.advertising}
                        onChange={(e) => setPriorYear({ ...priorYear, advertising: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2">Commission to sales agents</td>
                    <td className="text-right p-2">
                      <Input
                        type="number"
                        className="text-right"
                        value={currentYear.commission}
                        onChange={(e) => setCurrentYear({ ...currentYear, commission: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                    <td className="text-right p-2">
                      <Input
                        type="number"
                        className="text-right"
                        value={priorYear.commission}
                        onChange={(e) => setPriorYear({ ...priorYear, commission: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                  </tr>
                  <tr className="bg-muted font-semibold">
                    <td className="p-2">Total</td>
                    <td className="text-right p-2">
                      {(currentYear.hireVehicle + currentYear.advertising + currentYear.commission).toLocaleString()}
                    </td>
                    <td className="text-right p-2">
                      {(priorYear.hireVehicle + priorYear.advertising + priorYear.commission).toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Breakdown - PC */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Breakdown</CardTitle>
            <CardDescription>PC - Prepared by client</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-2 font-semibold">Month</th>
                    <th className="text-right p-2 font-semibold">Hire of distribution Vehicle</th>
                    <th className="text-right p-2 font-semibold">Advertising</th>
                    <th className="text-right p-2 font-semibold">Commission to sales agents</th>
                    <th className="text-right p-2 font-semibold">TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.map((row, index) => (
                    <tr key={row.month} className="border-b hover:bg-muted/20">
                      <td className="p-2 font-medium">{row.month}</td>
                      <td className="p-2">
                        <Input
                          type="number"
                          className="text-right text-sm h-8"
                          value={row.hireVehicle}
                          onChange={(e) => handleMonthlyDataChange(index, 'hireVehicle', e.target.value)}
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="number"
                          className="text-right text-sm h-8"
                          value={row.advertising}
                          onChange={(e) => handleMonthlyDataChange(index, 'advertising', e.target.value)}
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="number"
                          className="text-right text-sm h-8"
                          value={row.commission}
                          onChange={(e) => handleMonthlyDataChange(index, 'commission', e.target.value)}
                        />
                      </td>
                      <td className="text-right p-2 font-semibold">
                        {row.total.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-muted font-semibold">
                    <td className="p-2">Total</td>
                    <td className="text-right p-2">{totalMonthly.hireVehicle.toLocaleString()}</td>
                    <td className="text-right p-2">{totalMonthly.advertising.toLocaleString()}</td>
                    <td className="text-right p-2">{totalMonthly.commission.toLocaleString()}</td>
                    <td className="text-right p-2">{totalMonthly.total.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Objective and Work Done */}
        <Card>
          <CardHeader>
            <CardTitle>Objective</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To ensure that selling and distribution expense is not materially overstated
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Work Done</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Obtain monthly summaries and review expenditure for reasonableness and consistency over the current period.</li>
              <li>Perform tests and verify items for month selected to supporting third party documents</li>
              <li>Check for the general compliance to VAT requirements Ref)</li>
            </ol>
          </CardContent>
        </Card>

        {/* Testing Section */}
        <Card>
          <CardHeader>
            <CardTitle>Testing Sample</CardTitle>
            <CardDescription>Sample months: February, June, October</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-2 font-semibold">Month</th>
                    <th className="text-right p-2 font-semibold">Hire of distribution Vehicle</th>
                    <th className="text-right p-2 font-semibold">Advertising</th>
                    <th className="text-right p-2 font-semibold">Commission to sales agents</th>
                  </tr>
                </thead>
                <tbody>
                  {testingData.map((row, index) => (
                    <tr key={row.month} className="border-b">
                      <td className="p-2 font-medium">{row.month}</td>
                      <td className="p-2">
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            className="text-right text-sm"
                            value={row.hireVehicle}
                            onChange={(e) => handleTestingDataChange(index, 'hireVehicle', e.target.value)}
                          />
                          <span className="text-xs text-muted-foreground whitespace-nowrap">I</span>
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            className="text-right text-sm"
                            value={row.advertising}
                            onChange={(e) => handleTestingDataChange(index, 'advertising', e.target.value)}
                          />
                          <span className="text-xs text-muted-foreground whitespace-nowrap">FN</span>
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            className="text-right text-sm"
                            value={row.commission}
                            onChange={(e) => handleTestingDataChange(index, 'commission', e.target.value)}
                          />
                          <span className="text-xs text-muted-foreground whitespace-nowrap">C</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-muted font-semibold">
                    <td className="p-2">Total</td>
                    <td className="text-right p-2">{totalTesting.hireVehicle.toLocaleString()}</td>
                    <td className="text-right p-2">{totalTesting.advertising.toLocaleString()}</td>
                    <td className="text-right p-2">{totalTesting.commission.toLocaleString()}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Average per month</td>
                    <td className="text-right p-2">{averagePerMonth.hireVehicle.toLocaleString()}</td>
                    <td className="text-right p-2">{averagePerMonth.advertising.toLocaleString()}</td>
                    <td className="text-right p-2">{averagePerMonth.commission.toLocaleString()}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Extrapolated for the year</td>
                    <td className="text-right p-2">{extrapolated.hireVehicle.toLocaleString()}</td>
                    <td className="text-right p-2">{extrapolated.advertising.toLocaleString()}</td>
                    <td className="text-right p-2">{extrapolated.commission.toLocaleString()}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">As per Ledger</td>
                    <td className="text-right p-2">{totalMonthly.hireVehicle.toLocaleString()}</td>
                    <td className="text-right p-2">{totalMonthly.advertising.toLocaleString()}</td>
                    <td className="text-right p-2">{totalMonthly.commission.toLocaleString()}</td>
                  </tr>
                  <tr className="bg-muted font-semibold">
                    <td className="p-2">Variance</td>
                    <td className="text-right p-2">{variance.hireVehicle.toLocaleString()}</td>
                    <td className="text-right p-2">{variance.advertising.toLocaleString()}</td>
                    <td className="text-right p-2">{variance.commission.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <Label>Variance Explained</Label>
              <Textarea
                value={varianceExplained}
                onChange={(e) => setVarianceExplained(e.target.value)}
                placeholder="Explain any significant variances..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Findings and Conclusion */}
        <Card>
          <CardHeader>
            <CardTitle>Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={findings}
              onChange={(e) => setFindings(e.target.value)}
              placeholder="Document any findings from the testing..."
              rows={4}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conclusion</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              placeholder="Provide your conclusion..."
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Key */}
        <Card>
          <CardHeader>
            <CardTitle>Key</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <div>^ - Cast checked</div>
              <div>I - Verified to the invoice</div>
              <div>FN - Verified to Fee note</div>
              <div>C - Verified Contract</div>
              <div>PC - Prepared by client</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SellingDistribution;
