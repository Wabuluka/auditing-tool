import { useAuth } from "../../hooks/useAuth";

const DashboardPage = () => {
   const { user } = useAuth();
   console.log("Authenticated User:", user);
  const clientFiles = [
    {
      clientName: "Alpha Bank",
      engagementType: "Financial Audit",
      status: "In Progress",
      lastUpdated: "2024-10-01",
      action: "View Details"
    },
    {
      clientName: "Tech Innovations Ltd",
      engagementType: "Tax Advisory",
      status: "Under Review",
      lastUpdated: "2024-09-27",
      action: "View Details"
    },
    {
      clientName: "Green Earth Group",
      engagementType: "Compliance Audit",
      status: "Completed",
      lastUpdated: "2024-09-25",
      action: "View Details"
    },
    {
      clientName: "Urban Development Corp",
      engagementType: "Financial Audit",
      status: "In Progress",
      lastUpdated: "2024-09-22",
      action: "View Details"
    },
    {
      clientName: "BlueCare Pharma",
      engagementType: "Financial Statement",
      status: "In Progress",
      lastUpdated: "2024-09-20",
      action: "View Details"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6"> 
      {/* User Management Overview */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Hello {user?.first_name}, Welcome to Admin Dashboard!</h1>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">User Management Overview</h3>
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Total Users Card */}
          <div className="bg-[#003366] text-white rounded-lg p-4 w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white text-xs font-medium mb-1">Total Users</p>
                <p className="text-3xl font-bold mb-1 text-[#FFD700]">2,450</p>
                <p className="text-white text-xs">Across all roles</p>
              </div>
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-white opacity-80" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Active Users Card */}
          <div className="bg-[#003366] text-white rounded-lg p-4 w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white text-xs font-medium mb-1">Active Users (Last 24h)</p>
                <p className="text-3xl font-bold mb-1 text-[#FFD700]">1,870</p>
                <p className="text-white text-xs">76.3% of total users</p>
              </div>
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-white opacity-80" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
            </div>
          </div>

          {/* User Roles Distribution Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]">
            <h4 className="text-xs font-semibold text-gray-900 mb-3">User Roles Distribution</h4>
            <div className="flex items-center justify-center">
              <div className="relative w-28 h-28">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                    fill="none"
                  />
                  {/* SMP User segment - 73% (blue) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#0066cc"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="183.4 251.2"
                    strokeDashoffset="0"
                  />
                  {/* ICPAU Reviewer segment - 6% (green) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#28a745"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="15.1 251.2"
                    strokeDashoffset="-183.4"
                  />
                  {/* Administrator segment - 20% (light green) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#90ee90"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="50.2 251.2"
                    strokeDashoffset="-198.5"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-gray-900">73%</span>
                </div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center">
                  <div className="w-2.5 h-2.5 bg-[#0066cc] rounded-sm mr-2"></div>
                  <span className="text-gray-700">SMP User</span>
                </div>
                <span className="font-semibold text-gray-900">73%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center">
                  <div className="w-2.5 h-2.5 bg-[#28a745] rounded-sm mr-2"></div>
                  <span className="text-gray-700">ICPAU Reviewer</span>
                </div>
                <span className="font-semibold text-gray-900">6%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center">
                  <div className="w-2.5 h-2.5 bg-[#90ee90] rounded-sm mr-2"></div>
                  <span className="text-gray-700">Administrator</span>
                </div>
                <span className="font-semibold text-gray-900">20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Client Files */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Client Files</h3>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h4 className="text-md font-medium text-gray-900">Client File Status</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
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
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {clientFiles.map((file, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {file.clientName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {file.engagementType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(file.status)}`}>
                        {file.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {file.lastUpdated}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                      {file.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Administrative Actions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Administrative Actions</h3>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-4">
            <h4 className="text-md font-medium text-gray-900 mb-3">Admin Tools</h4>
            <div className="flex flex-wrap gap-3">
              <button className="bg-[#1e3a8a] hover:bg-blue-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Add New User
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors border">
                Manage User Roles
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;