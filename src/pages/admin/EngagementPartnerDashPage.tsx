import React, { useState } from 'react';
import { Users, CheckCircle, Clock, TrendingUp, X, UserPlus, Search, Download } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, trend, trendUp, icon }) => (
  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
      <div className="text-gray-400">{icon}</div>
    </div>
    <div className="mb-2">
      <div className="text-3xl font-bold text-yellow-500">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
    </div>
    <div className={`text-sm flex items-center gap-1 ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
      <span>{trendUp ? '↑' : '↓'}</span>
      <span>{trend} since last month</span>
    </div>
  </div>
);

interface ChartData {
  month: string;
  active: number;
  new: number;
}

interface RoleData {
  role: string;
  percentage: number;
  color: string;
}

interface Client {
  id: number;
  clientName: string;
  engagementType: string;
  complianceStatus: string;
  status: string;
  lastUpdated: string;
  assignedReviewer: string;
  assignedPreparer: string;
}

interface StaffMember {
  name: string;
  email: string;
}

interface FormData {
  clientName: string;
  engagementType: string;
  complianceStatus: string;
  status: string;
  startDate: string;
}

interface AssignData {
  reviewer: string;
  preparer: string;
}

interface Errors {
  clientName?: string;
  engagementType?: string;
  complianceStatus?: string;
  status?: string;
  startDate?: string;
}

interface AssignErrors {
  reviewer?: string;
  preparer?: string;
}

const AdminDashboard: React.FC = () => {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [showAssignModal, setShowAssignModal] = useState<boolean>(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [exportFormat, setExportFormat] = useState<string>('csv');

  const chartData: ChartData[] = [
    { month: 'Jan', active: 1800, new: 450 },
    { month: 'Feb', active: 1850, new: 480 },
    { month: 'Mar', active: 1920, new: 520 },
    { month: 'Apr', active: 1950, new: 500 },
    { month: 'May', active: 2000, new: 550 },
    { month: 'Jun', active: 2100, new: 580 },
    { month: 'Jul', active: 2200, new: 600 },
    { month: 'Aug', active: 2400, new: 620 }
  ];

  const roleData: RoleData[] = [
    { role: 'Administrator', percentage: 15, color: 'bg-blue-500' },
    { role: 'Preparer', percentage: 35, color: 'bg-yellow-500' },
    { role: 'Reviewer', percentage: 28, color: 'bg-black' },
    { role: 'QA Reviewer', percentage: 22, color: 'bg-green-500' }
  ];

  const [clients, setClients] = useState<Client[]>([
    {
      id: 1,
      clientName: 'ABC Corporation',
      engagementType: 'Audit',
      complianceStatus: 'Compliant',
      status: 'In Progress',
      lastUpdated: '2025-10-10',
      assignedReviewer: 'Not Assigned',
      assignedPreparer: 'Not Assigned'
    },
    {
      id: 2,
      clientName: 'XYZ Limited',
      engagementType: 'Tax',
      complianceStatus: 'Pending',
      status: 'Pending',
      lastUpdated: '2025-10-12',
      assignedReviewer: 'Not Assigned',
      assignedPreparer: 'Not Assigned'
    },
    {
      id: 3,
      clientName: 'Global Enterprises',
      engagementType: 'Advisory',
      complianceStatus: 'Compliant',
      status: 'Completed',
      lastUpdated: '2025-10-08',
      assignedReviewer: 'Emily Brown',
      assignedPreparer: 'David Lee'
    }
  ]);

  const reviewersList: StaffMember[] = [
    { name: 'John Doe', email: 'john.doe@icpau.co.ug' },
    { name: 'Mike Johnson', email: 'mike.johnson@icpau.co.ug' },
    { name: 'Emily Brown', email: 'emily.brown@icpau.co.ug' },
    { name: 'Robert Wilson', email: 'robert.wilson@icpau.co.ug' },
    { name: 'Sarah Davis', email: 'sarah.davis@icpau.co.ug' },
    { name: 'Michael Chen', email: 'michael.chen@icpau.co.ug' }
  ];

  const preparersList: StaffMember[] = [
    { name: 'Jane Smith', email: 'jane.smith@icpau.co.ug' },
    { name: 'Sarah Wilson', email: 'sarah.wilson@icpau.co.ug' },
    { name: 'David Lee', email: 'david.lee@icpau.co.ug' },
    { name: 'Jennifer Taylor', email: 'jennifer.taylor@icpau.co.ug' },
    { name: 'Christopher Martin', email: 'christopher.martin@icpau.co.ug' },
    { name: 'Amanda Garcia', email: 'amanda.garcia@icpau.co.ug' }
  ];

  const [formData, setFormData] = useState<FormData>({
    clientName: '',
    engagementType: '',
    complianceStatus: '',
    status: '',
    startDate: ''
  });

  const [assignData, setAssignData] = useState<AssignData>({
    reviewer: '',
    preparer: ''
  });

  const [errors, setErrors] = useState<Errors>({});
  const [assignErrors, setAssignErrors] = useState<AssignErrors>({});

  const maxValue = Math.max(...chartData.map(d => d.active));
  const minValue = Math.min(...chartData.map(d => d.new));

  const filteredClients = clients.filter(client =>
    client.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.engagementType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.assignedReviewer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.assignedPreparer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sendEmailNotification = async (email: string, role: string, clientName: string): Promise<void> => {
    console.log(`📧 Sending email to: ${email}`);
    console.log(`Subject: New Client Assignment - ${clientName}`);
    console.log(`Body: You have been assigned as ${role} for client: ${clientName}`);
    
    await new Promise(resolve => setTimeout(resolve, 500));
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    
    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Client name is required';
    } else if (formData.clientName.trim().length < 2) {
      newErrors.clientName = 'Client name must be at least 2 characters long';
    }

    if (!formData.engagementType) newErrors.engagementType = 'Please select engagement type';
    if (!formData.complianceStatus) newErrors.complianceStatus = 'Please select compliance status';
    if (!formData.status) newErrors.status = 'Please select status';
    if (!formData.startDate) newErrors.startDate = 'Date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateAssignForm = (): boolean => {
    const newErrors: AssignErrors = {};
    
    if (!assignData.reviewer) newErrors.reviewer = 'Please select a reviewer';
    if (!assignData.preparer) newErrors.preparer = 'Please select a preparer';

    setAssignErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name as keyof Errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAssignInputChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setAssignData(prev => ({ ...prev, [name]: value }));
    
    if (assignErrors[name as keyof AssignErrors]) {
      setAssignErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (): void => {
    if (validateForm()) {
      const newClient: Client = {
        id: clients.length + 1,
        clientName: formData.clientName.trim(),
        engagementType: formData.engagementType,
        complianceStatus: formData.complianceStatus,
        status: formData.status,
        lastUpdated: formData.startDate,
        assignedReviewer: 'Not Assigned',
        assignedPreparer: 'Not Assigned'
      };
      
      setClients([newClient, ...clients]);
      setFormData({ clientName: '', engagementType: '', complianceStatus: '', status: '', startDate: '' });
      setErrors({});
      setShowForm(false);
      alert('✅ Client added successfully!');
    }
  };

  const handleAssignClick = (client: Client): void => {
    setSelectedClient(client);
    setAssignData({
      reviewer: client.assignedReviewer !== 'Not Assigned' ? client.assignedReviewer : '',
      preparer: client.assignedPreparer !== 'Not Assigned' ? client.assignedPreparer : ''
    });
    setAssignErrors({});
    setShowAssignModal(true);
  };

  const handleFinalAssign = async (): Promise<void> => {
    if (validateAssignForm() && selectedClient) {
      try {
        setClients(clients.map(client => 
          client.id === selectedClient.id ? { 
            ...client, 
            assignedReviewer: assignData.reviewer,
            assignedPreparer: assignData.preparer,
            lastUpdated: new Date().toISOString().split('T')[0]
          } : client
        ));

        const reviewerInfo = reviewersList.find(r => r.name === assignData.reviewer);
        const preparerInfo = preparersList.find(p => p.name === assignData.preparer);

        if (reviewerInfo) {
          await sendEmailNotification(reviewerInfo.email, 'Reviewer', selectedClient.clientName);
        }

        if (preparerInfo) {
          await sendEmailNotification(preparerInfo.email, 'Preparer', selectedClient.clientName);
        }

        alert(`✅ Assignment Successful!\n\n📧 Email notifications sent to:\n- ${assignData.reviewer} (Reviewer)\n- ${assignData.preparer} (Preparer)`);
        
        setShowAssignModal(false);
        setSelectedClient(null);
        setAssignData({ reviewer: '', preparer: '' });
        setAssignErrors({});
      } catch (error) {
        alert('❌ Failed to send notifications. Please try again.');
        console.error('Assignment error:', error);
      }
    }
  };

  const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  const resetForm = (): void => {
    setFormData({ clientName: '', engagementType: '', complianceStatus: '', status: '', startDate: '' });
    setErrors({});
    setShowForm(false);
  };

  const resetAssignForm = (): void => {
    setAssignData({ reviewer: '', preparer: '' });
    setAssignErrors({});
    setShowAssignModal(false);
  };

  const handleExport = (): void => {
    const data = filteredClients.map(client => ({
      'Client Name': client.clientName,
      'Engagement Type': client.engagementType,
      'Status': client.status,
      'Last Updated': client.lastUpdated,
      'Assigned Reviewer': client.assignedReviewer,
      'Assigned Preparer': client.assignedPreparer
    }));

    let content = '';
    let mimeType = '';
    let fileExtension = '';

    switch (exportFormat) {
      case 'csv': {
        const headers = Object.keys(data[0]).join(',');
        const rows = data.map(row => Object.values(row).join(','));
        content = [headers, ...rows].join('\n');
        mimeType = 'text/csv';
        fileExtension = 'csv';
        break;
      }
      
      case 'json': {
        content = JSON.stringify(data, null, 2);
        mimeType = 'application/json';
        fileExtension = 'json';
        break;
      }
      
      case 'txt': {
        content = data.map(row => 
          Object.entries(row).map(([key, value]) => `${key}: ${value}`).join('\n')
        ).join('\n\n');
        mimeType = 'text/plain';
        fileExtension = 'txt';
        break;
      }
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `client_files.${fileExtension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen bg-gray-50">
      {/* Main Content */}
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hello, Welcome to Admin Dashboard!</h1>
          <p className="text-gray-600">Your comprehensive management overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Clients"
            value="2,850"
            subtitle="Overall registered clients"
            trend="+5.2%"
            trendUp={true}
            icon={<Users size={24} />}
          />
          <StatCard
            title="Approved Clients"
            value="2,120"
            subtitle="Clients with verified status"
            trend="+3.1%"
            trendUp={true}
            icon={<CheckCircle size={24} />}
          />
          <StatCard
            title="Pending Reviews"
            value="45"
            subtitle="Remaining action in last 24h"
            trend="-1.5%"
            trendUp={false}
            icon={<Clock size={24} />}
          />
          <StatCard
            title="Approved Rate"
            value="74.3%"
            subtitle="Overall client approval percentage"
            trend="+0.8%"
            trendUp={true}
            icon={<TrendingUp size={24} />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Client Activity Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Client Activity Overview</h3>
            <p className="text-sm text-gray-600 mb-6">Monthly active clients and new registrations.</p>
            
            <div className="relative h-64">
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
                <span>2600</span>
                <span>1950</span>
                <span>1300</span>
                <span>650</span>
                <span>0</span>
              </div>

              <div className="ml-12 h-full relative">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="absolute w-full border-t border-gray-100"
                    style={{ top: `${i * 25}%` }}
                  />
                ))}

                <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                  <polyline
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    points={chartData.map((d, i) => 
                      `${(i / (chartData.length - 1)) * 400},${200 - ((d.active - minValue) / (maxValue - minValue)) * 180}`
                    ).join(' ')}
                  />
                  <polyline
                    fill="none"
                    stroke="#ec4899"
                    strokeWidth="2"
                    points={chartData.map((d, i) => 
                      `${(i / (chartData.length - 1)) * 400},${200 - ((d.new - minValue) / (maxValue - minValue)) * 180}`
                    ).join(' ')}
                  />
                </svg>

                <div className="absolute bottom-0 w-full flex justify-between text-xs text-gray-500 mt-2">
                  {chartData.map((d) => (
                    <span key={d.month}>{d.month}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-6 mt-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-sm text-gray-600">Monthly Active Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pink-500"></div>
                <span className="text-sm text-gray-600">New Registrations</span>
              </div>
            </div>
          </div>

          {/* User Role Distribution */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">User Role Distribution</h3>
            <p className="text-sm text-gray-600 mb-6">Breakdown of users by their assigned roles.</p>
            
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {roleData.reduce((acc, role, i) => {
                    const prevTotal = roleData.slice(0, i).reduce((sum, r) => sum + r.percentage, 0);
                    const startAngle = (prevTotal / 100) * 360;
                    const endAngle = ((prevTotal + role.percentage) / 100) * 360;
                    const largeArc = role.percentage > 50 ? 1 : 0;
                    
                    const spacing = 2;
                    const adjustedStartAngle = startAngle + (spacing * i);
                    const adjustedEndAngle = endAngle - spacing;
                    
                    const x1 = 50 + 40 * Math.cos((adjustedStartAngle * Math.PI) / 180);
                    const y1 = 50 + 40 * Math.sin((adjustedStartAngle * Math.PI) / 180);
                    const x2 = 50 + 40 * Math.cos((adjustedEndAngle * Math.PI) / 180);
                    const y2 = 50 + 40 * Math.sin((adjustedEndAngle * Math.PI) / 180);
                    
                    const colors: Record<string, string> = {
                      'bg-blue-500': '#3b82f6',
                      'bg-yellow-500': '#eab308',
                      'bg-black': '#000000',
                      'bg-green-500': '#22c55e'
                    };
                    
                    return [
                      ...acc,
                      <path
                        key={i}
                        d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={colors[role.color]}
                        stroke="white"
                        strokeWidth="2"
                      />
                    ];
                  }, [] as React.ReactElement[])}
                  <circle cx="50" cy="50" r="25" fill="white" />
                </svg>
              </div>
            </div>

            <div className="space-y-3">
              {roleData.map((role) => (
                <div key={role.role} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${role.color}`}></div>
                    <span className="text-sm text-gray-700">{role.role}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{role.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Client Files Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Recent Client Files</h2>
                <p className="text-sm text-gray-600">Client File Status</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search clients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none w-64"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                  >
                    <option value="csv">CSV</option>
                    <option value="json">JSON</option>
                    <option value="txt">TXT</option>
                  </select>
                  <button
                    onClick={handleExport}
                    className="bg-blue-900 text-yellow-400 px-4 py-2 rounded font-semibold hover:bg-blue-800 transition flex items-center gap-2 text-sm"
                  >
                    <Download size={16} />
                    Export
                  </button>
                </div>

                <button
                  onClick={() => setShowForm(true)}
                  className="bg-blue-900 text-yellow-400 px-4 py-2 rounded font-semibold hover:bg-blue-800 transition flex items-center gap-2 text-sm"
                >
                  <UserPlus size={16} />
                  Add Client
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Engagement Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Updated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assigned Reviewer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assigned Preparer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {client.clientName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {client.engagementType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        client.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        client.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                        client.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {client.lastUpdated}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {client.assignedReviewer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {client.assignedPreparer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleAssignClick(client)}
                        className="px-4 py-2 bg-blue-900 text-yellow-400 rounded-md hover:bg-blue-800 transition-colors font-semibold text-sm"
                      >
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Client Modal */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}>
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-5 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Add New Client Profile</h3>
              <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                <X size={22} />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Client Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    errors.clientName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter client or company name"
                />
                {errors.clientName && (
                  <p className="text-red-600 text-xs mt-1">{errors.clientName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Engagement Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="engagementType"
                  value={formData.engagementType}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    errors.engagementType ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- Select Type --</option>
                  <option value="Audit">Audit</option>
                  <option value="Tax">Tax</option>
                  <option value="Advisory">Advisory</option>
                  <option value="Assurance">Assurance</option>
                </select>
                {errors.engagementType && (
                  <p className="text-red-600 text-xs mt-1">{errors.engagementType}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Compliance Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="complianceStatus"
                  value={formData.complianceStatus}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    errors.complianceStatus ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- Select Status --</option>
                  <option value="Compliant">Compliant</option>
                  <option value="Pending">Pending</option>
                  <option value="Non-Compliant">Non-Compliant</option>
                </select>
                {errors.complianceStatus && (
                  <p className="text-red-600 text-xs mt-1">{errors.complianceStatus}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    errors.status ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- Select Status --</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                {errors.status && (
                  <p className="text-red-600 text-xs mt-1">{errors.status}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  min={getTodayDate()}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    errors.startDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.startDate && (
                  <p className="text-red-600 text-xs mt-1">{errors.startDate}</p>
                )}
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  onClick={resetForm}
                  className="flex-1 px-4 py-2 border border-red-500 bg-white text-red-500 rounded-md hover:bg-red-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-900 text-yellow-400 rounded-md hover:bg-blue-800 font-semibold"
                >
                  Add Client Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assign Staff Modal */}
      {showAssignModal && selectedClient && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}>
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
            <div className="sticky top-0 bg-white border-b px-5 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Assign Staff to Client</h3>
              <button onClick={resetAssignForm} className="text-gray-500 hover:text-gray-700">
                <X size={22} />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                <p className="text-sm text-blue-800">
                  Assigning staff for:
                </p>
                <p className="text-sm font-semibold text-blue-900 mt-1">{selectedClient.clientName}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Assign Reviewer <span className="text-red-500">*</span>
                </label>
                <select
                  name="reviewer"
                  value={assignData.reviewer}
                  onChange={handleAssignInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    assignErrors.reviewer ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- Select Reviewer --</option>
                  {reviewersList.map((reviewer) => (
                    <option key={reviewer.name} value={reviewer.name}>
                      {reviewer.name}
                    </option>
                  ))}
                </select>
                {assignErrors.reviewer && (
                  <p className="text-red-600 text-xs mt-1">{assignErrors.reviewer}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Assign Preparer <span className="text-red-500">*</span>
                </label>
                <select
                  name="preparer"
                  value={assignData.preparer}
                  onChange={handleAssignInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    assignErrors.preparer ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- Select Preparer --</option>
                  {preparersList.map((preparer) => (
                    <option key={preparer.name} value={preparer.name}>
                      {preparer.name}
                    </option>
                  ))}
                </select>
                {assignErrors.preparer && (
                  <p className="text-red-600 text-xs mt-1">{assignErrors.preparer}</p>
                )}
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mt-4">
                <p className="text-xs text-yellow-800">
                  📧 Email notifications will be sent to both the reviewer and preparer once you confirm the assignment.
                </p>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  onClick={resetAssignForm}
                  className="flex-1 px-4 py-2 border border-red-500 bg-white text-red-500 rounded-md hover:bg-red-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFinalAssign}
                  className="flex-1 px-4 py-2 bg-blue-900 text-yellow-400 rounded-md hover:bg-blue-800 font-semibold"
                >
                  Confirm Assignment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;