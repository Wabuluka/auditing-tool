import { Card } from '../../components/ui/card';
import { useState } from 'react';
import { Upload, X, FileText } from 'lucide-react';

interface AuditProgramRow {
  id: number;
  section: string;
  content: string;
  assertionsAddressed: string;
  wpRef: string;
  workCompleted: string;
  satisfactory: string;
  satisfactoryExplanation?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadDate: Date;
}

const ASSERTION_OPTIONS = [
  { value: '', label: 'Select assertion...' },
  { value: 'C', label: '(C) Classification' },
  { value: 'A', label: '(A) Accuracy' },
  { value: 'CO', label: '(CO) Completeness' },
  { value: 'E', label: '(E) Existence' },
  { value: 'O', label: '(O) Occurrence' },
  { value: 'RO', label: '(RO) Rights & Obligations' },
  { value: 'V', label: '(V) Valuation' },
  { value: 'PD', label: '(PD) Presentation & Disclosure' }
];

const SATISFACTORY_OPTIONS = [
  { value: '', label: 'Select...' },
  { value: 'YES', label: 'YES' },
  { value: 'NO', label: 'NO' },
  { value: 'N/A', label: 'N/A' }
];

const AuditProgramTrade = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string>('');

  const [rows, setRows] = useState<AuditProgramRow[]>([
    {
      id: 1,
      section: 'PLANNING CONSIDERATIONS',
      content: 'Refer to key controls identified, risks (including fraud risks) identified and the approach to assessed risk.',
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 2,
      section: 'AUDIT RISK',
      content: `• An entity or management may intentionally account for or understate the accounts payable
• There is risk of duplicate payment to vendors as well as the payments made to inappropriate suppliers or vendors.
• There is risk of late or missed payment to suppliers or vendors. This may result in penalty from vendors or further reassessment on tightening the credit terms in the future.
• Possible risk on missing the accruals.
• There is a risk of possible fraud both internal (among internal staff) and external parties where collusion happens between staff and vendors of misstating payables.
• There is no proper segregation of duties between the person to approve the purchases, record invoices into system as well as the person who makes the payment. In addition, the person who performs the reconciliation on accounts payable is also not segregated.
• No proper reconciliation between accounts payable listing to General Ledger (GL) or to Trial Balance (TB).`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 3,
      section: 'AUDIT OBJECTIVES',
      content: `• To ensure completeness of the accounts payable
• To ensure the existence of the accounts payable reported in the Balance Sheet
• To ensure that there is enforceable rights and obligations for the accounts payable
• To ensure the accuracy of accounts recorded in the Balance Sheet
• To ensure the valuation and allocation has been properly carried out for the recording of accounts payable
• To ensure that there is proper presentation and disclosures in the financial statements.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 4,
      section: '1. LEAD SCHEDULE',
      content: `• Obtain or prepare a lead schedule setting out the movement in the period for each category of trade and other payables.

• Obtain an ageing trade payables list and verify the accuracy of age analysis by comparing the analysis with dates on underlying invoices.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 5,
      section: '2. ACCOUNTING POLICIES',
      content: 'Confirm that the accounting policies applied to related party balances comply with the applicable accounting framework.',
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 6,
      section: '3. TESTING OF CONTROLS',
      content: 'Test the key controls identified Forms 2.05, 2.06 and 2.07 and conclude on the effectiveness of their design and effectiveness of operation throughout the period. Identify the assertions for which they contribute significant assurance.',
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 7,
      section: '4. ANALYTICAL PROCEDURES',
      content: `• Review inventories for reasonableness and consistency with previous years. Enquire into and obtain explanations for any.

• Consider if substantive procedures will be effective. If so;
    (a) Determine the objective of the procedure
    (b) Determine the examination method
    (c) Define a significance deviation
    (d) Specify the reliance desired
    (e) Determine the expected result
    (f) Examine any deviation from the expected result
    (g) Evaluate the result and conclude
    (h) Identify the assertions to which analytical procedures have contributed significant assurance.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 8,
      section: '5. SUBSTANTIVE PROCEDURES',
      content: '',
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 9,
      section: '6.1 TRADE PAYABLES',
      content: `• Agree suppliers' statements to the creditors' ledger balances: Verify any reconciling items

• Obtain a list of creditors' ledger balances and agree the list with the control account in the general ledger.

• Review the list for omissions of known major suppliers.

• Check the additions of the list and the control account.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 10,
      section: '6.2 CREDITORS\' STATEMENT RECONCILIATIONS',
      content: `• Select a sample of creditor balances and obtain reconciliations to the suppliers' statements. Agree the respective balances on the reconciliation to:
  - The supplier's statement.
  - The creditors' ledger.

• Test reconciling items as follows:
  ➢ For invoices appearing on creditors' statements but not in client's books, check correctness of cut-off by verifying to receiving documents (GRNs).
  ➢ For payments made not reflected on the creditor's statement, trace payment to list of outstanding cheques in the bank reconciliations.
  ➢ For invoices appearing in the client's books but not in the creditor's statement, check to receiving documents (GRNs) to ensure that goods were received before the cut-off date.
  ➢ For payments appearing in creditor's statement but not in client's books could indicate incorrect posting. Consider whether adjustments are required to the bank balances and creditors.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 11,
      section: '6.3 CREDITOR CIRCULARISATION',
      content: `• Consider circularisation where:
  - Suppliers' statements are unavailable;
  - Weaknesses in control systems exist;
  - There are a small number of major suppliers;
  - There are unusual creditors (such as material unusual loans); or
  - Previous problems have been encountered.

• Include in the circularisation:
  - Suppliers with large balances at the year-end;
  - Suppliers with large balances at other times;
  - Unusual balances; and
  - A sample of other suppliers.

• Review the replies and categorise:
  - Balance agreed;
  - Balance disagreed;
  - Confirmation refused; and
  - No reply.

• If the balance is not agreed:
  - Ascertain and verify explanations; and
  - Acknowledge the creditor's reply.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 12,
      section: '6.4 ALTERNATIVE PROCEDURES',
      content: `▪ Examine goods received records to establish whether all accounts have been accrued.

▪ Check cut off to verify that goods received before the year end have been recorded (verify Goods received notes to purchase accruals). In case of goods in transit, check that these have been subsequently received after the year end, if not covered under inventory.

▪ Review payments after the year end to establish whether they relate to liabilities existing at the year end.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 13,
      section: '6.5 FOREIGN CURRENCY TRADE PAYABLES',
      content: `• Consider independent confirmations.

• Ensure that cut-off is accurate, if not covered under "Inventory". Generally, ownership passes as follows:
  - Free on-board basis (FOB) - when the goods leave the seller's premises.
  - Cost, insurance, freight (CIF) basis - when goods reach the purchaser.

• The valuation of trade accounts payable denominated in foreign currency should be verified. Ensure that the translation of these foreign currency payables have been done at appropriate year-end rates. The accuracy of the conversion to shillings on initial recognition must also be checked.

• Ensure that foreign exchange difference has been calculated correctly and transferred to the profit and loss account.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 14,
      section: '6.6 EMPLOYEE TAXES',
      content: `• Check whether the accruals are correct.

• Verify the liability with underlying records, checking that the creditor relates to specific deductions not yet paid.

• Verify the reconciliation of the employee tax control accounts and examine reconciling items to ensure correct treatment.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 15,
      section: '6.7 EMPLOYEE LEAVE LIABILITIES',
      content: `Obtain schedules showing calculation of employee liabilities, agree to the trial balance and carry out the following audit procedures

▪ Review if provision for outstanding leave has been made in accordance with the accounting framework

▪ Agree list of provision for outstanding leave and agree to the final payroll report for the year and ensure that all employees eligible for annual leave are included in the leave liability calculation.

▪ Compare the reasonableness of the liabilities to prior year, quantifying this analysis

▪ Ensure that all costs have been included in the annual leave and leave provision.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 16,
      section: '6.8 VAT PAYABLE',
      content: `• Compare VAT returns with the VAT control account and obtain explanations for discrepancies.

• Trace payments to / repayments from the tax authorities, from the general ledger or cashbook to the VAT returns.

• Check the amounts shown as payable or receivable at the year-end have been paid or received, since the year-end.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 17,
      section: '6.9 ACCRUALS',
      content: `• Confirm the accruals in the accounts with supporting documentation.

• Review if provision for outstanding leave has been made in accordance with IAS 19

• Ensure round sum / estimated accruals are reasonable.

• Examine post year-end cash payments and invoices to see if any further amounts should be accrued.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 18,
      section: '6.10 DEFERRED INCOME',
      content: `• Consider whether any income recognised this year should be deferred particularly in accordance with the applicable accounting framework.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 19,
      section: '6.11 OTHER CREDITORS',
      content: `• Consider whether there are any liabilities that have not been accrued, and confirm the details.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 20,
      section: '6.12 SCRUTINY',
      content: `• Scrutinise the records of purchases and general ledger and sub-ledgers for unusual items or balances including debit balances, round sum accounts.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 21,
      section: '6.13 PRESENTATION AND DISCLOSURE',
      content: `• Ensure that disclosure of trade and other payables in the draft financial statements complies with the applicable framework.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 22,
      section: '6.14 ADDITIONAL TESTS',
      content: `Consider whether additional tests are required`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    }
  ]);

  const handleSatisfactoryChange = (rowId: number, value: string) => {
    setRows(rows.map(row => 
      row.id === rowId 
        ? { ...row, satisfactory: value, satisfactoryExplanation: value === 'YES' ? '' : row.satisfactoryExplanation }
        : row
    ));
  };

  const handleExplanationChange = (rowId: number, value: string) => {
    setRows(rows.map(row => 
      row.id === rowId 
        ? { ...row, satisfactoryExplanation: value }
        : row
    ));
  };

  const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx'];
  const ALLOWED_MIME_TYPES = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];

  const validateFile = (file: File): boolean => {
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!ALLOWED_EXTENSIONS.includes(fileExtension)) {
      setUploadError(`Invalid file type. Only PDF, Word (.doc, .docx), and Excel (.xls, .xlsx) files are allowed.`);
      return false;
    }
    
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setUploadError(`Invalid file format. Please upload a valid document.`);
      return false;
    }
    
    setUploadError('');
    return true;
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (validateFile(file)) {
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          uploadDate: new Date()
        };
        setUploadedFiles([...uploadedFiles, newFile]);
      }
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    
    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (validateFile(file)) {
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          uploadDate: new Date()
        };
        setUploadedFiles([...uploadedFiles, newFile]);
      }
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Audit Program - Trade Payables</h1>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="border border-gray-600 p-3 text-left font-semibold text-sm"></th>
                <th className="border border-gray-600 p-3 text-center font-semibold text-sm">
                  Assertions addressed
                </th>
                <th className="border border-gray-600 p-3 text-center font-semibold text-sm">
                  W/P Ref
                </th>
                <th className="border border-gray-600 p-3 text-center font-semibold text-sm">
                  Work completed<br />initials and date
                </th>
                <th className="border border-gray-600 p-3 text-center font-semibold text-sm">
                  Satisfactory
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-4" colSpan={5}>
                    <div className="space-y-3">
                      <h3 className="font-bold text-white bg-gray-800 px-3 py-2 text-sm uppercase">
                        {row.section}
                      </h3>
                      {row.content && (
                        <div className="text-sm text-gray-900 whitespace-pre-line px-3">
                          {row.content}
                        </div>
                      )}
                      {row.section !== 'PLANNING CONSIDERATIONS' && (
                        <div className="grid grid-cols-4 gap-4 mt-4">
                          <div className="border border-gray-300 p-3 bg-white min-h-[60px]">
                            <select
                              className="w-full h-full border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2 bg-white cursor-pointer"
                              value={row.assertionsAddressed}
                              onChange={() => {}}
                            >
                              {ASSERTION_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="border border-gray-300 p-3 bg-white min-h-[60px]">
                            <input
                              type="text"
                              className="w-full h-full border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2"
                              placeholder="W/P Ref"
                              value={row.wpRef}
                              readOnly
                            />
                          </div>
                          <div className="border border-gray-300 p-3 bg-white min-h-[60px]">
                            <input
                              type="text"
                              className="w-full h-full border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2"
                              placeholder="Initials & Date"
                              value={row.workCompleted}
                              readOnly
                            />
                          </div>
                          <div className="border border-gray-300 p-3 bg-white min-h-[60px]">
                            <div className="space-y-2">
                              <select
                                className="w-full border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2 bg-white cursor-pointer"
                                value={row.satisfactory}
                                onChange={(e) => handleSatisfactoryChange(row.id, e.target.value)}
                              >
                                {SATISFACTORY_OPTIONS.map((option) => (
                                  <option key={option.value} value={option.value}>
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                              {(row.satisfactory === 'NO' || row.satisfactory === 'N/A') && (
                                <textarea
                                  className="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2 text-sm"
                                  placeholder="Please explain..."
                                  value={row.satisfactoryExplanation || ''}
                                  onChange={(e) => handleExplanationChange(row.id, e.target.value)}
                                  rows={3}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Document Upload Section */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Trade Payables Documents</h2>
        
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 mb-2">
            Drag and drop your file here, or
          </p>
          <label className="inline-block">
            <input
              type="file"
              className="hidden"
              onChange={handleFileSelect}
              accept=".pdf,.doc,.docx,.xls,.xlsx"
            />
            <span className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer inline-block">
              Browse Files
            </span>
          </label>
          <p className="text-sm text-gray-500 mt-2">
            Supported formats: PDF, Word (.doc, .docx), Excel (.xls, .xlsx)
          </p>
        </div>

        {uploadError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{uploadError}</p>
          </div>
        )}

        {uploadedFiles.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-3">Uploaded Documents</h3>
            <div className="space-y-2">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(file.size)} • {file.uploadDate.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    aria-label="Remove file"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AuditProgramTrade;
