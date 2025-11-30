export const TimelineTable = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-table-header text-table-header-foreground">
            <th className="border border-table-border px-4 py-3 text-left font-semibold w-1/4">Planning and Risk Assessment</th>
            <th className="border border-table-border px-4 py-3 text-left font-semibold w-1/4">Interim</th>
            <th className="border border-table-border px-4 py-3 text-left font-semibold w-1/4">Fieldwork</th>
            <th className="border border-table-border px-4 py-3 text-left font-semibold w-1/4">Completion</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-muted/50 transition-colors">
            <td className="border border-table-border px-4 py-3 align-top">
              <div className="font-semibold mb-2">September - October 2024</div>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Planning visit</li>
                <li>Understanding the organization</li>
                <li>Initial risk assessments</li>
                <li>Risk identification</li>
                <li>Accounting treatments review</li>
                <li>Developing audit strategy</li>
                <li>Agreeing timetable</li>
                <li>Determination of materiality</li>
              </ul>
            </td>
            <td className="border border-table-border px-4 py-3 align-top">
              <div className="font-semibold mb-2">November - December 2024</div>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Documenting systems and controls</li>
                <li>Performing walkthroughs</li>
                <li>Interim controls testing</li>
                <li>Tests of IT general controls</li>
                <li>Early substantive testing</li>
                <li>Reassessment of audit plan</li>
              </ul>
            </td>
            <td className="border border-table-border px-4 py-3 align-top">
              <div className="font-semibold mb-2">November - December 2024</div>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Receiving draft financial statements</li>
                <li>Audit sampling</li>
                <li>Delivering audit strategy</li>
                <li>Testing transactions and balances</li>
                <li>Detailed work on significant risks</li>
                <li>Value for money work</li>
                <li>Communicating progress</li>
                <li>Clearance meeting</li>
              </ul>
            </td>
            <td className="border border-table-border px-4 py-3 align-top">
              <div className="font-semibold mb-2">January - February 2025</div>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Final review of financial statements</li>
                <li>Disclosure checklist</li>
                <li>Final audit file review</li>
                <li>Letter of representation</li>
                <li>Reporting to governance</li>
                <li>Reviewing subsequent events</li>
                <li>Signing auditor's report</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
