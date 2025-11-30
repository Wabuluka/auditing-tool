import { FileText, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { useState } from "react";

const Index = () => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    costOfSales: true,
    purchases: false,
    depthTest: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-header-bg text-header-text shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <FileText className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-bold">Audit Working Papers</h1>
              <p className="text-sm text-header-text/80">Cost of Sales & Purchases Schedule</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Document Info Card */}
        <Card className="mb-6 border-primary/20">
          <CardHeader className="bg-table-header">
            <CardTitle className="text-lg">Document Information</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold text-muted-foreground">Client:</span>
                <span className="ml-2">_________________</span>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground">Schedule ref:</span>
                <span className="ml-2">U.01</span>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground">Period:</span>
                <span className="ml-2">_________________</span>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground">Prepared by:</span>
                <span className="ml-2">_________________</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cost of Sales Schedule */}
        <Card className="mb-6">
          <CardHeader className="bg-table-header cursor-pointer" onClick={() => toggleSection('costOfSales')}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle>Cost of Sales - Schedule U.01</CardTitle>
                <Badge variant="secondary">Lead Schedule</Badge>
              </div>
              {expandedSections.costOfSales ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </div>
          </CardHeader>
          {expandedSections.costOfSales && (
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-table-header">
                      <th className="border border-table-border px-4 py-2 text-left font-semibold">Description</th>
                      <th className="border border-table-border px-4 py-2 text-left font-semibold">Ref</th>
                      <th className="border border-table-border px-4 py-2 text-right font-semibold">Current Year (Shs)</th>
                      <th className="border border-table-border px-4 py-2 text-right font-semibold">Prior Year (Shs)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-table-border px-4 py-3">Opening stock</td>
                      <td className="border border-table-border px-4 py-3"></td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="border border-table-border px-4 py-3">Purchases</td>
                      <td className="border border-table-border px-4 py-3 text-primary font-medium">U.02/1</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">0</td>
                    </tr>
                    <tr>
                      <td className="border border-table-border px-4 py-3">Production costs</td>
                      <td className="border border-table-border px-4 py-3"></td>
                      <td className="border border-table-border px-4 py-3 text-right"></td>
                      <td className="border border-table-border px-4 py-3 text-right"></td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="border border-table-border px-4 py-3">Closing stock</td>
                      <td className="border border-table-border px-4 py-3 text-primary font-medium">F.01</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr>
                      <td className="border border-table-border px-4 py-3">Goods in transit</td>
                      <td className="border border-table-border px-4 py-3 text-primary font-medium">F.01</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr className="bg-table-header font-bold">
                      <td className="border border-table-border px-4 py-3" colSpan={2}>Total</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">OBJECTIVE:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Purchases made during the year are adequately supported, disclosed and are accounted for in the correct period</li>
                    <li>The system was in operations throughout the period as per the laid down procedures</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-primary mb-2">SUMMARY OF WORK DONE:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Carry out test of controls on the key controls identified during planning (U.02/2)</li>
                    <li>Check purchases in the general ledger or cash book to supporting documentation (U.02/2)</li>
                    <li>Check that purchases are valid (U.02/2)</li>
                    <li>Check that purchases have been allocated to the correct general and purchase ledger accounts (U.02/2)</li>
                    <li>Test the sequence of goods received notes to ensure they are complete (U.02/2)</li>
                    <li>Carry out cut-off test for goods purchases (U.02/3)</li>
                    <li>Carry out cut-off test for goods returned (U.02/4)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Purchases Schedule */}
        <Card className="mb-6">
          <CardHeader className="bg-table-header cursor-pointer" onClick={() => toggleSection('purchases')}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle>Purchases - Schedule U.02/1</CardTitle>
                <Badge variant="outline">Detail Schedule</Badge>
              </div>
              {expandedSections.purchases ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </div>
          </CardHeader>
          {expandedSections.purchases && (
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-table-header">
                      <th className="border border-table-border px-4 py-2 text-left font-semibold">Description</th>
                      <th className="border border-table-border px-4 py-2 text-right font-semibold">Current Year (Shs)</th>
                      <th className="border border-table-border px-4 py-2 text-right font-semibold">Prior Year (Shs)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-table-border px-4 py-3">Purchases - Local</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="border border-table-border px-4 py-3">Import Purchases</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr>
                      <td className="border border-table-border px-4 py-3">Printing</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="border border-table-border px-4 py-3">Import Duty</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                    <tr className="bg-table-header font-bold">
                      <td className="border border-table-border px-4 py-3">Total (Balance as per trial balance)</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                      <td className="border border-table-border px-4 py-3 text-right">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                <p className="font-medium">KEY:</p>
                <p>BTB - Balance as per trial balance</p>
                <p>PC - Prepared by Client</p>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Purchase Depth Test */}
        <Card>
          <CardHeader className="bg-table-header cursor-pointer" onClick={() => toggleSection('depthTest')}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle>Purchase Depth Test - Schedule U.02/2</CardTitle>
                <Badge variant="outline">Testing</Badge>
              </div>
              {expandedSections.depthTest ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </div>
          </CardHeader>
          {expandedSections.depthTest && (
            <CardContent className="pt-6">
              <div className="mb-4">
                <h4 className="font-semibold text-primary mb-2">SAMPLE SELECTED:</h4>
                <p className="text-sm text-muted-foreground">
                  Obtained the ledger and selected the material # number of samples and traced the invoices and respective LPO and GRN
                </p>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-primary mb-2">WORK DONE:</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                  <li>For the sample picked check whether the GRN are in serial sequence</li>
                  <li>Verified invoice to GRN and delivery note confirming the quantities</li>
                  <li>Checked if invoice is stamped posted</li>
                  <li>Checked if invoice is stamped paid</li>
                  <li>Checked that input VAT is correctly claimed and trace the same to VAT return</li>
                  <li>Verified invoice to GRN and delivery note confirming the quantities</li>
                  <li>Check if GRN is properly posted to the bin card</li>
                </ol>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-table-header">
                      <th className="border border-table-border px-3 py-2 text-left font-semibold">#</th>
                      <th className="border border-table-border px-3 py-2 text-left font-semibold">Supplier</th>
                      <th className="border border-table-border px-3 py-2 text-left font-semibold">Inv No.</th>
                      <th className="border border-table-border px-3 py-2 text-left font-semibold">Date</th>
                      <th className="border border-table-border px-3 py-2 text-right font-semibold">Shs</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">1</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">2</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">3</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">4</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">5</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">6</th>
                      <th className="border border-table-border px-2 py-2 text-center font-semibold">7</th>
                      <th className="border border-table-border px-3 py-2 text-left font-semibold">Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { supplier: "Supplier A", inv: "OV 090" },
                      { supplier: "Supplier B", inv: "AV 670" },
                      { supplier: "Supplier C", inv: "230" },
                      { supplier: "Supplier D", inv: "4678" },
                    ].map((item, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? "bg-muted/30" : ""}>
                        <td className="border border-table-border px-3 py-2">{idx + 1}</td>
                        <td className="border border-table-border px-3 py-2">{item.supplier}</td>
                        <td className="border border-table-border px-3 py-2">{item.inv}</td>
                        <td className="border border-table-border px-3 py-2"></td>
                        <td className="border border-table-border px-3 py-2 text-right">0</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-2 py-2 text-center text-accent">✓</td>
                        <td className="border border-table-border px-3 py-2"></td>
                      </tr>
                    ))}
                    <tr className="bg-table-header font-semibold">
                      <td className="border border-table-border px-3 py-2" colSpan={4}>Total sample</td>
                      <td className="border border-table-border px-3 py-2 text-right">0</td>
                      <td className="border border-table-border px-2 py-2" colSpan={8}></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 text-sm">
                <h4 className="font-semibold text-primary mb-2">KEY:</h4>
                <div className="flex gap-6 text-muted-foreground">
                  <p><span className="text-accent">✓</span> - Test satisfactory</p>
                  <p><span className="text-destructive">✗</span> - Test not satisfactory</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-muted/50 rounded-md">
                <h4 className="font-semibold text-primary mb-2">FINDINGS:</h4>
                <p className="text-sm text-muted-foreground">1.) None</p>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Work done on purchases as per the summary indicated on the lead schedules (U.01)</p>
        </div>
      </main>
    </div>
  );
};

export default Index;
