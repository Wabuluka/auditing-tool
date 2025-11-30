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

const AuditProgram = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string>('');

  const [rows, setRows] = useState<AuditProgramRow[]>([
    {
      id: 1,
      section: 'PLANNING CONSIDERATIONS',
      content: '',
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 2,
      section: 'AUDIT RISK',
      content: `The risk of material misstatement of related party relationships and transactions arising as a result of;
• Failure to identify or disclose related party relationships and transactions, either because they do not recognise the need to do so or are not aware of the relationships that fall within the definition;
• Use of unidentified related parties to cover up fraudulent activities or financial reporting.
• Misrepresentation of the related party transactions in the financial statements.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 3,
      section: 'AUDIT OBJECTIVE',
      content: `(a) To obtain an understanding of related party relationships and transactions sufficient to be able:
    ▪ to recognise fraud risk factors, if any, arising from related party relationships and transactions that are relevant to the identification and assessment of the risks of material misstatement due to fraud; and
    ▪ to conclude whether the financial statements, in so far as they are affected by those relationships and transactions: – achieve fair presentation; or – are not misleading: and
    ▪ to obtain sufficient appropriate audit evidence about whether related party requirements and transactions have been appropriately identified, accounted for and disclosed in accordance with the applicable financial reporting framework.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: ''
    },
    {
      id: 4,
      section: '1. LEAD SCHEDULE',
      content: 'Obtain or prepare a lead schedule setting out the movement in the period for each category of related party balances.',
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
      section: '3. TESTS OF CONTROL',
      content: `▪ Understand the controls, if any, that management has put in place to identify, account for and disclose related party transactions and to approve significant transactions with related parties, and significant transactions outside the normal course of business.

▪ If few or no processes are in place for dealing with related party relationships and transactions, seek to obtain an understanding of those relationships and transactions by asking management.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 7,
      section: '4. SUBSTANTIVE PROCEDURES',
      content: '',
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 8,
      section: '4.1. IDENTIFICATION',
      content: `• Identify all related parties. The following procedures can be adopted to identify related parties:

- Review the entity's procedures for identification of related parties;
- Review minutes of the meetings of shareholders and those charged with governance & any other records or documents considered necessary, such as regulatory returns, tax returns and records of investments;
- Inquire as to the affiliation of those charged with governance and officers with other entities
- Review shareholder records to determine the names of principal shareholders or, if appropriate, obtain a listing of principal shareholders from the share register;
- inspecting bank and legal confirmations obtained as part of other audit procedures;
- Ask management about changes from the prior period, the nature of the relationships, whether any transactions have been entered into and the type and purpose of the transactions.
- Plan the audit of related party relationships and transactions by updating existing information, and, where possible, obtain a list of related parties from clients or compile a list based on discussions with clients
- Ensure that all firm staff are informed about any changes to related party relationships throughout the engagement and are aware of the need to bring such changes to the attention of the rest of the team`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 9,
      section: '',
      content: `• Identify transactions with related parties through the following procedures:
- Performing detailed tests of transactions.

- Performing detailed tests of balances.

- Reviewing accounting records for large or unusual transactions or balances, paying particular attention to transactions recognised at or near the end of the reporting period.

- Follow up indicators of the existence of undisclosed related parties or related party transactions.

- Where the existence of related party relationships or transactions that management has not previously identified or disclosed is indicated, communicate the information to team members promptly and;

(a) request management to identify all such transactions;
(b) ask why controls failed to identify or disclose the related parties or transactions;
(c) perform appropriate substantive procedures;
(d) reconsider the risk that further unidentified or undisclosed relationships or transactions may exist and evaluate the implications for the audit

- Consider the impact of undisclosed related party relationships and transactions as a potential fraud risk.

- Discuss related party relationships with others within the firm who may provide other services to the client.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 10,
      section: '4.2. PRICING AND VOLUME',
      content: `• Confirm the pricing policy for transfers of goods does not conflict with tax and other legislation in either the sending or receiving country and identify transaction not at arms length.

• Verify if all applicable taxes (VAT, withholding tax) have been charged and include any exceptions in the summary of adjusted / unadjusted errors.

• Review related party transactions during the year for large or unusual items. (This will reveal transactions, which may have implications, or may affect the rights of minority shareholders in the company).

• Verify the volumes of related party transactions including key management compensation, trading volumes, management fees and interest paid to / received from related parties.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 11,
      section: '4.3. BALANCE SHEET',
      content: `• Check the extraction of period end related party balances from the accounting records.

• Check whether there are any related party balances in other accounts (for example in accruals, sundry debtors or work in progress).

• Check the balances with written and dated confirmations from related parties ensuring all reconciling items are valid and have been properly dealt with. (Note exceptions in the schedule of adjusted / unadjusted errors.)

• Ensure any provisions made against related party receivables are disclosed.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 12,
      section: '5. SCRUTINY',
      content: `• Scrutinise the ledger accounts for unusual transactions / balances including transactions not carried out on a usual commercial basis and investigate whether these are with related parties.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 13,
      section: '6. PRESENTATION AND DISCLOSURE',
      content: `• Ensure that disclosure of related party balances in the draft financial statements complies with the applicable accounting framework.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
    },
    {
      id: 14,
      section: '7. COMPLETION PROCEDURES',
      content: `• Obtain a representation that management has disclosed the identity of related parties, relationships and transactions of which they are aware and that related parties and transactions have been appropriately accounted for and disclosed.

• Communicate significant related party matters arising during the audit to those charged with governance unless all of those charged with governance are involved in its management.

• Consider the implications of the findings from work performed on related parties and related party transactions for the audit opinion.`,
      assertionsAddressed: '',
      wpRef: '',
      workCompleted: '',
      satisfactory: '',
      satisfactoryExplanation: ''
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
        <h1 className="text-2xl font-bold text-gray-900">Audit Program</h1>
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
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Related Party Documents</h2>
        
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

export default AuditProgram;
