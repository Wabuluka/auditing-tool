import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, Calendar, User, FileText, Clock, AlertCircle, CheckCircle, Info, XCircle, Activity, Shield, TrendingUp, Eye, RefreshCw } from 'lucide-react';

interface AuditLog {
  id: string;
  timestamp: Date;
  user: string;
  userRole: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  status: 'success' | 'warning' | 'error' | 'info';
  clientName?: string;
  engagementId?: string;
  changesFrom?: string;
  changesTo?: string;
}

const AuditLogsSystem: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterUser, setFilterUser] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const logsPerPage = 20;

  const auditLogs: AuditLog[] = [
    {
      id: 'AL-2025-001',
      timestamp: new Date('2025-10-24T09:15:00'),
      user: 'John Mukasa, CPA',
      userRole: 'Audit Manager',
      action: 'Created New Engagement',
      module: 'Engagement Management',
      details: 'New audit engagement initiated for ABC Manufacturing Ltd - FY 2024/2025 statutory audit under ISA standards',
      ipAddress: '41.210.142.175',
      status: 'success',
      clientName: 'ABC Manufacturing Ltd',
      engagementId: 'ENG-2025-0045'
    },
    {
      id: 'AL-2025-002',
      timestamp: new Date('2025-10-24T09:42:00'),
      user: 'Sarah Nakato, ACCA',
      userRole: 'Senior Auditor',
      action: 'Updated Risk Assessment',
      module: 'Risk Assessment',
      details: 'Modified inherent risk assessment for inventory valuation - COVID-19 impact on market prices and obsolescence considerations',
      ipAddress: '41.210.142.180',
      status: 'warning',
      clientName: 'XYZ Trading Corporation',
      engagementId: 'ENG-2025-0032',
      changesFrom: 'Medium Risk',
      changesTo: 'High Risk'
    },
    {
      id: 'AL-2025-003',
      timestamp: new Date('2025-10-24T10:18:00'),
      user: 'David Okello, CPA',
      userRole: 'Partner',
      action: 'Approved Audit Report',
      module: 'Quality Control & Review',
      details: 'Final review completed and approved unmodified audit opinion for DEF Logistics Ltd per IESBA Code requirements',
      ipAddress: '41.210.142.165',
      status: 'success',
      clientName: 'DEF Logistics Ltd',
      engagementId: 'ENG-2024-0198'
    },
    {
      id: 'AL-2025-004',
      timestamp: new Date('2025-10-24T10:35:00'),
      user: 'System Administrator',
      userRole: 'Admin',
      action: 'Failed Authentication Attempt',
      module: 'Security & Access Control',
      details: 'Multiple failed login attempts detected from unauthorized IP address - Account temporarily locked per security protocol',
      ipAddress: '197.234.56.89',
      status: 'error'
    },
    {
      id: 'AL-2025-005',
      timestamp: new Date('2025-10-24T11:05:00'),
      user: 'James Ssali, ACA',
      userRole: 'Audit Associate',
      action: 'Completed Working Paper',
      module: 'Audit Documentation',
      details: 'Finalized substantive testing procedures for cash and bank balances - ISA 500 evidence requirements satisfied',
      ipAddress: '41.210.142.188',
      status: 'success',
      clientName: 'GHI Services Ltd',
      engagementId: 'ENG-2025-0067'
    },
    {
      id: 'AL-2025-006',
      timestamp: new Date('2025-10-24T11:30:00'),
      user: 'Grace Atim, CPA(U)',
      userRole: 'Audit Manager',
      action: 'Adjusted Materiality',
      module: 'Planning & Scoping',
      details: 'Performance materiality recalculated based on updated financial statements - Adjustment from UGX 45M to UGX 52M',
      ipAddress: '41.210.142.192',
      status: 'info',
      clientName: 'JKL Investments Ltd',
      engagementId: 'ENG-2025-0041',
      changesFrom: 'UGX 45,000,000',
      changesTo: 'UGX 52,000,000'
    },
    {
      id: 'AL-2025-007',
      timestamp: new Date('2025-10-24T12:15:00'),
      user: 'Peter Waswa, CPA',
      userRole: 'Senior Auditor',
      action: 'Generated Client Report',
      module: 'Reporting & Communication',
      details: 'Management letter generated with 12 control deficiencies identified - Requires partner review before issuance',
      ipAddress: '41.210.142.175',
      status: 'success',
      clientName: 'MNO Pharmaceuticals Ltd',
      engagementId: 'ENG-2025-0053'
    },
    {
      id: 'AL-2025-008',
      timestamp: new Date('2025-10-24T13:00:00'),
      user: 'Agnes Tumusiime, ACCA',
      userRole: 'Audit Associate',
      action: 'Archived Engagement File',
      module: 'File Management',
      details: 'Engagement file archived per 7-year retention policy - All working papers digitized and secured in compliance repository',
      ipAddress: '41.210.142.185',
      status: 'info',
      clientName: 'PQR Construction Ltd',
      engagementId: 'ENG-2018-0234'
    },
    {
      id: 'AL-2025-009',
      timestamp: new Date('2025-10-24T13:45:00'),
      user: 'Moses Kityo, CPA(U)',
      userRole: 'Quality Control Reviewer',
      action: 'Flagged Quality Issue',
      module: 'Quality Control & Review',
      details: 'Engagement quality control review identified insufficient audit evidence for revenue recognition - Requires additional procedures',
      ipAddress: '41.210.142.198',
      status: 'warning',
      clientName: 'STU Hospitality Group',
      engagementId: 'ENG-2025-0078'
    },
    {
      id: 'AL-2025-010',
      timestamp: new Date('2025-10-24T14:20:00'),
      user: 'Rebecca Nabirye, CPA',
      userRole: 'Tax Manager',
      action: 'Updated Independence Declaration',
      module: 'Ethics & Independence',
      details: 'Annual independence declaration submitted - No threats to independence identified per IESBA requirements',
      ipAddress: '41.210.142.170',
      status: 'success'
    },
    {
      id: 'AL-2025-011',
      timestamp: new Date('2025-10-24T14:55:00'),
      user: 'Daniel Opio, ACCA',
      userRole: 'Senior Auditor',
      action: 'Uploaded Client Documents',
      module: 'Document Management',
      details: 'Received and uploaded client trial balance, bank statements, and supporting schedules for Q3 2024 review',
      ipAddress: '41.210.142.182',
      status: 'success',
      clientName: 'VWX Retail Limited',
      engagementId: 'ENG-2025-0089'
    },
    {
      id: 'AL-2025-012',
      timestamp: new Date('2025-10-24T15:30:00'),
      user: 'Catherine Amongi, CPA',
      userRole: 'Partner',
      action: 'Assigned Team Resources',
      module: 'Resource Management',
      details: 'Allocated audit team for new engagement - 1 Manager, 2 Senior Auditors, 3 Associates for 4-week fieldwork',
      ipAddress: '41.210.142.165',
      status: 'success',
      clientName: 'YZA Technologies Ltd',
      engagementId: 'ENG-2025-0095'
    }
  ];

  const modules = [
    'all',
    'Engagement Management',
    'Risk Assessment',
    'Audit Documentation',
    'Quality Control & Review',
    'Security & Access Control',
    'Planning & Scoping',
    'Reporting & Communication',
    'File Management',
    'Ethics & Independence',
    'Document Management',
    'Resource Management'
  ];

  const statuses = ['all', 'success', 'warning', 'error', 'info'];
  
  const uniqueUsers = ['all', ...Array.from(new Set(auditLogs.map(log => log.user)))];

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const matchesSearch = 
        log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.engagementId?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesModule = filterModule === 'all' || log.module === filterModule;
      const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
      const matchesUser = filterUser === 'all' || log.user === filterUser;
      
      const matchesDateRange = 
        (!dateRange.start || new Date(log.timestamp) >= new Date(dateRange.start)) &&
        (!dateRange.end || new Date(log.timestamp) <= new Date(dateRange.end));

      return matchesSearch && matchesModule && matchesStatus && matchesUser && matchesDateRange;
    });
  }, [auditLogs, searchTerm, filterModule, filterStatus, filterUser, dateRange]);

  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-rose-600" />;
      case 'info':
        return <Info className="w-4 h-4 text-blue-600" />;
      default:
        return null;
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'error':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'info':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const exportLogs = () => {
    const csv = [
      ['Log ID', 'Timestamp', 'User', 'Role', 'Action', 'Module', 'Details', 'IP Address', 'Status', 'Client', 'Engagement ID'].join(','),
      ...filteredLogs.map(log => [
        log.id,
        log.timestamp.toISOString(),
        `"${log.user}"`,
        log.userRole,
        `"${log.action}"`,
        `"${log.module}"`,
        `"${log.details}"`,
        log.ipAddress,
        log.status,
        log.clientName || '',
        log.engagementId || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ICPAU-Audit-Logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterModule('all');
    setFilterStatus('all');
    setFilterUser('all');
    setDateRange({ start: '', end: '' });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-md">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Audit Activity Logs</h1>
                <p className="text-sm text-slate-600">Institute of Certified Public Accountants of Uganda</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs text-slate-500">Last Updated</div>
                <div className="text-sm font-medium text-slate-700">{new Date().toLocaleString()}</div>
              </div>
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-full mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Activities</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{filteredLogs.length}</p>
                <p className="text-xs text-slate-500 mt-1">Filtered results</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Successful</p>
                <p className="text-3xl font-bold text-emerald-600 mt-2">
                  {filteredLogs.filter(log => log.status === 'success').length}
                </p>
                <p className="text-xs text-emerald-600 mt-1">
                  {filteredLogs.length > 0 ? ((filteredLogs.filter(log => log.status === 'success').length / filteredLogs.length) * 100).toFixed(0) : 0}% success rate
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Warnings</p>
                <p className="text-3xl font-bold text-amber-600 mt-2">
                  {filteredLogs.filter(log => log.status === 'warning').length}
                </p>
                <p className="text-xs text-amber-600 mt-1">Requires attention</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-sm">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Critical Issues</p>
                <p className="text-3xl font-bold text-rose-600 mt-2">
                  {filteredLogs.filter(log => log.status === 'error').length}
                </p>
                <p className="text-xs text-rose-600 mt-1">Immediate action needed</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center shadow-sm">
                <XCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-slate-600" />
            <h2 className="text-lg font-semibold text-slate-900">Filter & Search</h2>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by user, action, client, engagement ID, or details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 text-slate-900 placeholder-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">Module</label>
                <select
                  value={filterModule}
                  onChange={(e) => setFilterModule(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 text-sm"
                >
                  {modules.map(module => (
                    <option key={module} value={module}>
                      {module === 'all' ? 'All Modules' : module}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 text-sm"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>
                      {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">User</label>
                <select
                  value={filterUser}
                  onChange={(e) => setFilterUser(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 text-sm"
                >
                  {uniqueUsers.map(user => (
                    <option key={user} value={user}>
                      {user === 'all' ? 'All Users' : user}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">Actions</label>
                <button
                  onClick={exportLogs}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Calendar className="w-5 h-5 text-slate-500" />
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 text-sm"
              />
              <span className="text-slate-500 font-medium">to</span>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    User & Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Action
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Module
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Client/Engagement
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {currentLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-slate-400 mt-0.5" />
                        <div className="text-sm">
                          <div className="font-medium text-slate-900">
                            {log.timestamp.toLocaleDateString('en-GB')}
                          </div>
                          <div className="text-slate-500">
                            {log.timestamp.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2">
                        <User className="w-4 h-4 text-slate-400 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-slate-900">{log.user}</div>
                          <div className="text-xs text-slate-500">{log.userRole}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-slate-900">{log.action}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-md border border-blue-200">
                        {log.module}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {log.clientName && (
                          <div className="font-medium text-slate-900">{log.clientName}</div>
                        )}
                        {log.engagementId && (
                          <div className="text-xs text-slate-500">{log.engagementId}</div>
                        )}
                        {!log.clientName && !log.engagementId && (
                          <span className="text-slate-400">—</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(log.status)}
                        <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md border ${getStatusBadgeClass(log.status)}`}>
                          {log.status.toUpperCase()}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-16">
              <Filter className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600 font-medium">No audit logs found</p>
              <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search criteria</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50">
              <div className="text-sm text-slate-600">
                Showing {indexOfFirstLog + 1} to {Math.min(indexOfLastLog, filteredLogs.length)} of {filteredLogs.length} logs
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedLog && (
          <div className="fixed inset-0 bg-white bg-opacity-95 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200">
              {/* Header - White with subtle border */}
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Audit Log Details</h3>
                    <p className="text-slate-600 text-sm mt-0.5">Complete activity information</p>
                  </div>
                  <button
                    onClick={() => setSelectedLog(null)}
                    className="text-slate-500 hover:bg-slate-100 rounded-lg p-2 transition-colors"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Main content */}
              <div className="p-6 space-y-6 bg-white">
                <div className={`rounded-xl p-4 border-2 ${getStatusBadgeClass(selectedLog.status)}`}>
                  <div className="flex items-center gap-3">
                    {getStatusIcon(selectedLog.status)}
                    <div>
                      <div className="font-semibold">
                        {selectedLog.status === 'success' && 'Action Completed Successfully'}
                        {selectedLog.status === 'warning' && 'Action Completed with Warnings'}
                        {selectedLog.status === 'error' && 'Critical Issue Detected'}
                        {selectedLog.status === 'info' && 'Informational Activity'}
                      </div>
                      <div className="text-sm opacity-90">{selectedLog.action}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Log ID</label>
                    <p className="text-slate-900 font-mono font-medium mt-1">{selectedLog.id}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Timestamp</label>
                    <p className="text-slate-900 font-medium mt-1">
                      {selectedLog.timestamp.toLocaleString('en-GB', { 
                        dateStyle: 'full', 
                        timeStyle: 'medium' 
                      })}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">User</label>
                    <p className="text-slate-900 font-medium mt-1">{selectedLog.user}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Role</label>
                    <p className="text-slate-900 font-medium mt-1">{selectedLog.userRole}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Module</label>
                    <p className="text-slate-900 font-medium mt-1">{selectedLog.module}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">IP Address</label>
                    <p className="text-slate-900 font-mono font-medium mt-1">{selectedLog.ipAddress}</p>
                  </div>
                </div>

                {(selectedLog.clientName || selectedLog.engagementId) && (
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <label className="text-xs font-semibold text-blue-700 uppercase tracking-wide flex items-center gap-2 mb-3">
                      <FileText className="w-4 h-4" />
                      Engagement Information
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedLog.clientName && (
                        <div>
                          <p className="text-xs text-blue-600 font-medium">Client Name</p>
                          <p className="text-slate-900 font-medium mt-1">{selectedLog.clientName}</p>
                        </div>
                      )}
                      {selectedLog.engagementId && (
                        <div>
                          <p className="text-xs text-blue-600 font-medium">Engagement ID</p>
                          <p className="text-slate-900 font-mono font-medium mt-1">{selectedLog.engagementId}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {(selectedLog.changesFrom && selectedLog.changesTo) && (
                  <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                    <label className="text-xs font-semibold text-amber-700 uppercase tracking-wide flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4" />
                      Changes Made
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-amber-600 font-medium">Previous Value</p>
                        <p className="text-slate-900 font-medium mt-1">{selectedLog.changesFrom}</p>
                      </div>
                      <div>
                        <p className="text-xs text-amber-600 font-medium">New Value</p>
                        <p className="text-slate-900 font-medium mt-1">{selectedLog.changesTo}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Detailed Description</label>
                  <p className="text-slate-900 mt-2 leading-relaxed">{selectedLog.details}</p>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border border-indigo-200">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-indigo-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-indigo-900">Compliance & Standards</p>
                      <p className="text-sm text-indigo-700 mt-1">
                        This activity log is maintained in accordance with ISA 230 (Audit Documentation), 
                        IESBA Code of Ethics, and ICPAU Practice Standards for quality control and regulatory compliance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-white px-6 py-4 flex justify-end gap-3 rounded-b-2xl border-t border-slate-200">
                <button
                  onClick={() => setSelectedLog(null)}
                  className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const logData = JSON.stringify(selectedLog, null, 2);
                    const blob = new Blob([logData], { type: 'application/json' });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `audit-log-${selectedLog.id}.json`;
                    a.click();
                  }}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-sm"
                >
                  Export Log
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditLogsSystem;