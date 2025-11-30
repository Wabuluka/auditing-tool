import React, { useState } from 'react';
import { Clock, Filter, Eye, Edit, ClipboardCheck, Hourglass, ThumbsUp } from 'lucide-react';

interface AuditReport {
  id: number;
  reportName: string;
  date: string;
  status: string;
  severity: string;
  auditor: string;
}

const App: React.FC = () => {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('2 selected');
  const [auditor, setAuditor] = useState('');

  const auditReports: AuditReport[] = [
    {
      id: 1,
      reportName: 'Q1 Financial Audit 2024',
      date: '2024-03-15',
      status: 'Completed',
      severity: 'High',
      auditor: 'Lauryn'
    },
    {
      id: 2,
      reportName: 'Annual Security Audit 2023',
      date: '2023-12-01',
      status: 'Pending',
      severity: 'Medium',
      auditor: 'Derrick'
    },
    {
      id: 3,
      reportName: 'Vendor Risk Assessment - ABC Corp',
      date: '2024-02-10',
      status: 'Overdue',
      severity: 'High',
      auditor: 'Sarah'
    }
  ];

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'Completed':
        return 'bg-blue-500 text-white';
      case 'Pending':
        return 'bg-yellow-500 text-white';
      case 'Overdue':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const handleResetFilters = () => {
    setDateFrom('');
    setDateTo('');
    setSelectedStatus('');
    setSelectedCategory('2 selected');
    setAuditor('');
  };

  const handleApplyFilters = () => {
    alert('Filters applied successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Stats Cards - Updated with centered headings */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {/* Total Audits Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Total Audits</h2>
          <div className="flex flex-col items-center justify-center mb-2">
            <ClipboardCheck className="w-6 h-6 text-blue-600 mb-2" />
            <div className="text-3xl font-bold text-gray-800">1,245</div>
          </div>
          <div className="text-xs text-gray-500 text-center">Total audits conducted this year</div>
        </div>

        {/* Pending Reviews Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Pending Reviews</h2>
          <div className="flex flex-col items-center justify-center mb-2">
            <Hourglass className="w-6 h-6 text-yellow-600 mb-2" />
            <div className="text-3xl font-bold text-yellow-600">87</div>
          </div>
          <div className="text-xs text-gray-500 text-center">Reports awaiting review</div>
        </div>

        {/* Approved Reports Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Approved Reports</h2>
          <div className="flex flex-col items-center justify-center mb-2">
            <ThumbsUp className="w-6 h-6 text-green-600 mb-2" />
            <div className="text-3xl font-bold text-gray-800">980</div>
          </div>
          <div className="text-xs text-gray-500 text-center">Reports successfully approved</div>
        </div>

        {/* Overdue Actions Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Overdue Actions</h2>
          <div className="flex flex-col items-center justify-center mb-2">
            <Clock className="w-6 h-6 text-red-600 mb-2" />
            <div className="text-3xl font-bold text-red-600">12</div>
          </div>
          <div className="text-xs text-gray-500 text-center">Actions past due date</div>
        </div>
      </div>

      {/* Filter and Chart Section - Updated grid to make filter container wider */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {/* Filter Reports - Improved spacing and balanced layout */}
        <div className="col-span-2 bg-white rounded-lg shadow-sm p-8 border border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold text-gray-800">Filter Reports</h2>
            <Filter className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-6">
            {/* Date Range and Status - Horizontal Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Date Range</label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="YYYY-MM"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="YYYY-MM"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">Select Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Overdue">Overdue</option>
                </select>
              </div>
            </div>

            {/* Category and Auditor - Horizontal Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option>2 selected</option>
                  <option>Financial</option>
                  <option>Security</option>
                  <option>Compliance</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Auditor</label>
                <input
                  type="text"
                  placeholder="e.g Sarah"
                  value={auditor}
                  onChange={(e) => setAuditor(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Buttons positioned to the right with smaller size */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-blue-900 text-yellow-400 rounded text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                Reset Filters
              </button>
              <button
                onClick={handleApplyFilters}
                className="px-4 py-2 bg-blue-900 text-yellow-400 rounded text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Audit Trend Chart - Legend moved below the graph */}
        <div className="col-span-2 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">Audit Trend</h2>
          <div className="relative h-72">
            <svg className="w-full h-full" viewBox="0 0 600 280">
              {/* Y-axis labels - Left side with values 80, 60, 40, 20, 0 */}
              <text x="50" y="50" className="text-sm fill-gray-600" textAnchor="end">80</text>
              <text x="50" y="100" className="text-sm fill-gray-600" textAnchor="end">60</text>
              <text x="50" y="150" className="text-sm fill-gray-600" textAnchor="end">40</text>
              <text x="50" y="200" className="text-sm fill-gray-600" textAnchor="end">20</text>
              <text x="50" y="250" className="text-sm fill-gray-600" textAnchor="end">0</text>

              {/* Horizontal grid lines */}
              <line x1="60" y1="50" x2="540" y2="50" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="60" y1="100" x2="540" y2="100" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="60" y1="150" x2="540" y2="150" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="60" y1="200" x2="540" y2="200" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="60" y1="250" x2="540" y2="250" stroke="#e5e7eb" strokeWidth="1" />

              {/* Trend line - smooth curve */}
              <path
                d="M 80,130 
                   C 130,120 150,140 180,110
                   C 210,80 250,90 280,70
                   C 310,50 350,60 380,40
                   C 410,20 450,30 480,10
                   C 510,0 530,5 540,2"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* X-axis month labels - Centered below */}
              <text x="120" y="270" className="text-sm fill-gray-600" textAnchor="middle">Jan</text>
              <text x="200" y="270" className="text-sm fill-gray-600" textAnchor="middle">Feb</text>
              <text x="280" y="270" className="text-sm fill-gray-600" textAnchor="middle">Mar</text>
              <text x="360" y="270" className="text-sm fill-gray-600" textAnchor="middle">Apr</text>
              <text x="440" y="270" className="text-sm fill-gray-600" textAnchor="middle">May</text>
              <text x="520" y="270" className="text-sm fill-gray-600" textAnchor="middle">Jun</text>
            </svg>
          </div>
          {/* Legend - Audits - Moved below the graph */}
          <div className="flex items-center justify-center mt-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-sm mr-2"></div>
              <span className="text-sm text-gray-600">Audits</span>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Reports Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Audit Reports</h2>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Report Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Auditor
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {auditReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">{report.reportName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{report.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        report.status
                      )}`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{report.severity}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{report.auditor}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
          <span className="text-sm text-gray-600">Page 1 of 5</span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm">
              ←
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;