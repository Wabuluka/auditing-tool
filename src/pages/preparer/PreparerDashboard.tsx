import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, RefreshCw, Users, FileText, Download, X, Settings, Activity, UserPlus, Key, ClipboardCheck, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface ClientFileStatus {
  client_id: number;
  client_name: string;
  engagement_type: string;
  status: string;
  updated_at: string;
}

interface ClientFile {
  file_id: number;
  file_name: string;
  file_type: string;
  file_size: string;
  uploaded_at: string;
  uploaded_by: string;
}

interface DashboardStats {
  totalUsers: number;
  totalReviews: number;
  totalReports: number;
  activeClients: number;
  pendingTasks: number;
  user_roles_distribution?: {
    [key: string]: number;
  };
}

const Dashboard: React.FC = () => {
  const [userName, setUserName] = useState<string>('');
  const [firmName, setFirmName] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [clients, setClients] = useState<ClientFileStatus[]>([]);
  const [clientsLoading, setClientsLoading] = useState<boolean>(false);
  const [selectedClient, setSelectedClient] = useState<ClientFileStatus | null>(null);
  const [clientFiles, setClientFiles] = useState<ClientFile[]>([]);
  const [isFileViewerOpen, setIsFileViewerOpen] = useState<boolean>(false);
  const [filesLoading, setFilesLoading] = useState<boolean>(false);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalReviews: 0,
    totalReports: 0,
    activeClients: 0,
    pendingTasks: 0,
    user_roles_distribution: {}
  });
  const [statsLoading, setStatsLoading] = useState<boolean>(false);

  const { user, firms } = useAuth();
  const navigate = useNavigate();

  // Predefined client files data
  const predefinedClientFiles: ClientFile[] = [
    {
      file_id: 1,
      file_name: 'financial_statements_q4_2024.pdf',
      file_type: 'PDF',
      file_size: '2.4 MB',
      uploaded_at: '2025-01-15T10:30:00Z',
      uploaded_by: 'John Smith'
    },
    {
      file_id: 2,
      file_name: 'tax_documents_2024.zip',
      file_type: 'ZIP',
      file_size: '5.7 MB',
      uploaded_at: '2025-01-14T14:20:00Z',
      uploaded_by: 'Sarah Johnson'
    },
    {
      file_id: 3,
      file_name: 'audit_report_final.docx',
      file_type: 'DOCX',
      file_size: '1.2 MB',
      uploaded_at: '2025-01-13T09:15:00Z',
      uploaded_by: 'Mike Chen'
    }
  ];

  // Mock client data
  const getMockClientData = useCallback((): ClientFileStatus[] => [
    {
      client_id: 1,
      client_name: 'Global Solutions Inc.',
      engagement_type: 'Annual Audit',
      status: 'In Progress',
      updated_at: '2025-01-15T10:30:00Z'
    },
    {
      client_id: 2,
      client_name: 'Tech Innovation Ltd.',
      engagement_type: 'Tax Advisory',
      status: 'Under Review',
      updated_at: '2025-01-14T14:20:00Z'
    },
    {
      client_id: 3,
      client_name: 'Metropolitan Bank Corp.',
      engagement_type: 'Compliance Review',
      status: 'Completed',
      updated_at: '2025-01-16T08:45:00Z'
    },
    {
      client_id: 4,
      client_name: 'Green Energy Partners',
      engagement_type: 'Financial Consulting',
      status: 'Pending',
      updated_at: '2025-01-13T16:20:00Z'
    }
  ], []);

  // Helper functions
  const getGreeting = useCallback((): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  // Sample data - replace with actual data from your API
  // const stats = [
  //   {
  //     title: "Total Clients",
  //     value: "1,245",
  //     subtitle: "Increased by 20% this quarter",
  //     icon: Users,
  //     trend: "up"
  //   },
  //   {
  //     title: "Pending Submissions", 
  //     value: "12",
  //     subtitle: "Awaiting partner review",
  //     icon: FileCheck,
  //     trend: "neutral"
  //   },
  //   {
  //     title: "Open Engagements",
  //     value: "87",
  //     subtitle: "Currently in progress",
  //     icon: Activity,
  //     trend: "up"
  //   }
  // ];

  const formatDate = useCallback((dateString: string): string => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Invalid Date';
    }
  }, []);

  const getFileIcon = useCallback((fileType: string): string => {
    const type = fileType.toUpperCase();
    switch (type) {
      case 'PDF':
        return '📄';
      case 'ZIP':
        return '🗜️';
      case 'DOCX':
      case 'DOC':
        return '📝';
      case 'XLSX':
      case 'XLS':
        return '📊';
      case 'PNG':
      case 'JPG':
      case 'JPEG':
        return '🖼️';
      default:
        return '📎';
    }
  }, []);

  // CORRECTED NAVIGATION HANDLERS - All using absolute paths
  const handleWorkspaceManagement = () => {
    navigate('/admin/workspace');
  };

  const handleAddUser = () => {
    navigate('/admin/users/add');
  };

  const handleManageRoles = () => {
    navigate('/admin/role-management/add');
  };

  const handleViewAuditLogs = () => {
    navigate('/admin/activity-logs');
  };

  const handleSystemSettings = () => {
    navigate('/admin/my-profile-settings');
  };

  const getStatusColor = useCallback((status: string): string => {
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case 'completed':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'in progress':
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'under review':
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'pending':
        return 'bg-gray-100 text-gray-800 border border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  }, []);

  // Get firm name from firm data
  const getFirmName = useCallback((firmData: string | { id: string; name: string } | null): string => {
    if (!firmData) return '';
    
    if (typeof firmData === 'object' && 'name' in firmData) {
      return firmData.name;
    }
    
    if (typeof firmData === 'string') {
      const firmObj = firms.find(f => f.id === firmData);
      return firmObj ? firmObj.name : '';
    }
    
    return '';
  }, [firms]);

  // User data management
  const getUserData = useCallback(async (): Promise<{ firstName: string; firmName: string }> => {
    try {
      const storedUser = localStorage.getItem('currentUser') || 
                        sessionStorage.getItem('currentUser') ||
                        localStorage.getItem('user') ||
                        sessionStorage.getItem('user');

      let firstName = '';
      let userFirm: string | { id: string; name: string } | null = null;

      if (storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          
          // Extract first name
          if (userData.first_name) {
            firstName = userData.first_name;
          } else {
            const fullName = userData.name || userData.username || userData.email || 'User';
            
            if (fullName.includes(' ')) {
              firstName = fullName.split(' ')[0];
            } else if (fullName.includes('@')) {
              firstName = fullName.split('@')[0];
            } else {
              firstName = fullName;
            }
          }

          // Get firm data
          if (userData.firm) {
            userFirm = userData.firm;
          }
        } catch {
          if (storedUser.includes(' ')) {
            firstName = storedUser.split(' ')[0];
          } else if (storedUser.includes('@')) {
            firstName = storedUser.split('@')[0];
          } else {
            firstName = storedUser;
          }
        }
      }

      // If we have useAuth user data, prefer that
      if (user) {
        if (user.first_name) {
          firstName = user.first_name;
        }
        if (user.firm) {
          userFirm = user.firm;
        }
      }

      const resolvedFirmName = getFirmName(userFirm);

      return { 
        firstName: firstName || 'Admin', 
        firmName: resolvedFirmName 
      };
    } catch {
      return { firstName: 'Admin', firmName: '' };
    }
  }, [user, getFirmName]);

  // API functions
  const fetchDashboardStats = useCallback(async (): Promise<DashboardStats> => {
    setStatsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      return {
        totalUsers: 4,
        totalReviews: 0,
        totalReports: 0,
        activeClients: 42,
        pendingTasks: 18
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {
        totalUsers: 4,
        totalReviews: 0,
        totalReports: 0,
        activeClients: 0,
        pendingTasks: 0
      };
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchClientFiles = useCallback(async (): Promise<ClientFile[]> => {
    setFilesLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      return predefinedClientFiles;
    } catch (error) {
      console.error('Error fetching client files:', error);
      return [];
    } finally {
      setFilesLoading(false);
    }
  }, [predefinedClientFiles]);

  const fetchClients = useCallback(async (): Promise<ClientFileStatus[]> => {
    try {
      setClientsLoading(true);
      return getMockClientData();
    } catch {
      return getMockClientData();
    } finally {
      setClientsLoading(false);
    }
  }, [getMockClientData]);

  // Event handlers
  const handleViewDetails = useCallback(async (clientId: number) => {
    try {
      const client = clients.find(c => c.client_id === clientId);
      if (!client) {
        console.error('Client not found');
        return;
      }

      setSelectedClient(client);
      setIsFileViewerOpen(true);
      
      const files = await fetchClientFiles();
      setClientFiles(files);
    } catch (error) {
      console.error('Error viewing client details:', error);
    }
  }, [clients, fetchClientFiles]);

  const closeFileViewer = useCallback(() => {
    setIsFileViewerOpen(false);
    setSelectedClient(null);
    setClientFiles([]);
  }, []);

  const handleDownloadFile = useCallback((file: ClientFile) => {
    console.log('Downloading file:', file.file_name);
    
    const blob = new Blob([`Mock content for ${file.file_name}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.file_name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert(`Downloading ${file.file_name}...\n\nFile has been downloaded successfully.`);
  }, []);

  const handlePreviewFile = useCallback((file: ClientFile) => {
    console.log('Previewing file:', file.file_name);
    
    const previewWindow = window.open('', '_blank');
    if (previewWindow) {
      previewWindow.document.write(`
        <html>
          <head>
            <title>Preview: ${file.file_name}</title>
            <style>
              body { 
                font-family: Arial, sans-serif; 
                padding: 20px; 
                background: #f5f5f5;
              }
              .preview-container {
                background: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                max-width: 600px;
                margin: 0 auto;
              }
              .file-icon { 
                font-size: 48px; 
                text-align: center;
                margin-bottom: 20px;
              }
              .file-info { 
                margin-bottom: 20px; 
              }
              .info-row { 
                display: flex; 
                justify-content: space-between; 
                padding: 8px 0;
                border-bottom: 1px solid #eee;
              }
              .info-label { 
                font-weight: bold; 
                color: #666;
              }
            </style>
          </head>
          <body>
            <div class="preview-container">
              <div class="file-icon">${getFileIcon(file.file_type)}</div>
              <h2>File Preview: ${file.file_name}</h2>
              <div class="file-info">
                <div class="info-row">
                  <span class="info-label">File Type:</span>
                  <span>${file.file_type}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">File Size:</span>
                  <span>${file.file_size}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Uploaded By:</span>
                  <span>${file.uploaded_by}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Upload Date:</span>
                  <span>${formatDate(file.uploaded_at)}</span>
                </div>
              </div>
              <p><em>This is a preview of the file content. In a real application, the actual file content would be displayed here.</em></p>
            </div>
          </body>
        </html>
      `);
      previewWindow.document.close();
    }
  }, [formatDate, getFileIcon]);

  const refreshClients = useCallback(async () => {
    const clientData = await fetchClients();
    setClients(clientData);
  }, [fetchClients]);

  const refreshDashboardStats = useCallback(async () => {
    const stats = await fetchDashboardStats();
    setDashboardStats(stats);
  }, [fetchDashboardStats]);

  // Effects
  useEffect(() => {
    const fetchUserData = async () => {
      setIsLoading(true);
      try {
        const { firstName, firmName: resolvedFirmName } = await getUserData();
        setUserName(firstName);
        setFirmName(resolvedFirmName);
        setGreeting(getGreeting());
      } catch {
        console.error('Failed to load user data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [getUserData, getGreeting]);

  useEffect(() => {
    refreshClients();
    refreshDashboardStats();
  }, [refreshClients, refreshDashboardStats]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-base font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {greeting}, {userName ? (
              <span className="text-blue-900">{userName}</span>
            ) : (
              <span className="text-gray-500">Welcome</span>
            )}!
          </h1>
          <p className="text-lg font-bold text-gray-800">
            {firmName ? (
              <>Welcome to <span className="text-blue-900">{firmName} Audit Firm</span></>
            ) : (
              'Welcome to your dashboard overview'
            )}
          </p>
        </div>

        {/* Stats Cards - Updated to match PreparerDashboard style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Users Card */}
          <div className="bg-blue-900 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-blue-900">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-white uppercase tracking-wide">
                    Total Users
                  </p>
                  <div className="p-2 rounded-lg">
                    <Users className="h-5 w-5 text-blue-200" />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-3xl font-bold text-white">
                    {statsLoading ? '...' : dashboardStats.totalUsers}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-green-400" />
                </div>
                <p className="text-sm text-blue-200 mt-2">
                  Across all roles
                </p>
              </div>
            </div>
          </div>

          {/* Total Reviews Card */}
          <div className="bg-blue-900 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-blue-900">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-white uppercase tracking-wide">
                    Total Reviews
                  </p>
                  <div className="p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-200" />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-3xl font-bold text-white">
                    {statsLoading ? '...' : dashboardStats.totalReviews}
                  </h3>
                </div>
                <p className="text-sm text-blue-200 mt-2">
                  <span className="font-bold">0</span> of total reviews
                </p>
                <p className="text-xs text-blue-300 mt-1">Last 24 hours</p>
              </div>
            </div>
          </div>

          {/* Total Reports Card */}
          <div className="bg-blue-900 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-blue-900">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-white uppercase tracking-wide">
                    Total Reports
                  </p>
                  <div className="p-2 rounded-lg">
                    <Activity className="h-5 w-5 text-blue-200" />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-3xl font-bold text-white">
                    {statsLoading ? '...' : dashboardStats.totalReports}
                  </h3>
                </div>
                <p className="text-sm text-blue-200 mt-2">
                  Generated reports
                </p>
                <p className="text-xs text-blue-300 mt-1">This month</p>
              </div>
            </div>
          </div>

          {/* User Roles Distribution Card */}
          <div className="bg-blue-900 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-blue-900">
            <div className="flex flex-col">
              <h3 className="text-sm font-medium text-white uppercase tracking-wide mb-4">
                User Roles Distribution
              </h3>
              
              <div className="relative mb-4 flex justify-center">
                <svg className="w-32 h-32 -rotate-90">
                  <circle cx="64" cy="64" r="48" fill="none" stroke="#60A5FA" strokeWidth="18" 
                    strokeDasharray="220 999" strokeLinecap="round" />
                  <circle cx="64" cy="64" r="48" fill="none" stroke="transparent" strokeWidth="18" 
                    strokeDasharray="5 999" strokeDashoffset="-220" />
                  <circle cx="64" cy="64" r="48" fill="none" stroke="#93C5FD" strokeWidth="18" 
                    strokeDasharray="60 999" strokeDashoffset="-225" strokeLinecap="round" />
                  <circle cx="64" cy="64" r="48" fill="none" stroke="transparent" strokeWidth="18" 
                    strokeDasharray="3 999" strokeDashoffset="-285" />
                  <circle cx="64" cy="64" r="48" fill="none" stroke="#DBEAFE" strokeWidth="18" 
                    strokeDasharray="18 999" strokeDashoffset="-288" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-3xl font-bold text-white leading-none">02</div>
                  <div className="text-xs text-blue-200 font-bold uppercase tracking-wide mt-1">Total</div>
                </div>
              </div>
              
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full flex-shrink-0"></div>
                    <span className="text-xs text-white font-semibold">SMP User</span>
                  </div>
                  <span className="text-sm font-bold text-blue-200">06%</span>
                </div>
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-300 rounded-full flex-shrink-0"></div>
                    <span className="text-xs text-white font-semibold">SMP Reviewer</span>
                  </div>
                  <span className="text-sm font-bold text-blue-200">02%</span>
                </div>
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-100 rounded-full flex-shrink-0"></div>
                    <span className="text-xs text-white font-semibold">Administrator</span>
                  </div>
                  <span className="text-sm font-bold text-blue-200">03%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client File Status Table */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Client File Status</h2>
            <p className="text-gray-600 text-base">Monitor and manage client engagements and files</p>
          </div>
          <div className="flex items-center gap-3">
            {clients.length > 0 && (
              <span className="text-base text-gray-600 bg-gray-100 px-4 py-2 rounded-lg border border-gray-200 font-medium">
                Showing {clients.length} client files
              </span>
            )}
            <button
              onClick={refreshClients}
              disabled={clientsLoading}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 font-semibold shadow-md hover:shadow-lg text-base"
            >
              <RefreshCw className={`w-5 h-5 ${clientsLoading ? 'animate-spin' : ''}`} />
              {clientsLoading ? 'Refreshing...' : 'Refresh Data'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg mb-6 border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Client Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Engagement Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Last Updated
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {clientsLoading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <RefreshCw className="animate-spin w-8 h-8 text-blue-900 mb-3" />
                        <span className="text-gray-600 text-base">Loading client data...</span>
                      </div>
                    </td>
                  </tr>
                ) : clients.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <FileText className="w-12 h-12 text-gray-300 mb-3" />
                        <span className="text-gray-600 text-base">No clients found</span>
                        <button 
                          onClick={refreshClients}
                          className="mt-3 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-base font-medium"
                        >
                          Refresh Data
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  clients.map((client) => (
                    <tr key={client.client_id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-900">
                        {client.client_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-base text-gray-700">
                        {client.engagement_type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(client.status)}`}>
                          {client.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-base text-gray-700">
                        {formatDate(client.updated_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => handleViewDetails(client.client_id)}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-base font-semibold transition-colors px-3 py-1.5 rounded-lg hover:bg-blue-50"
                        >
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions - Updated with proper navigation */}
        <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Quick Administrative Actions</h2>
          <p className="text-base text-gray-600 mb-6">Manage users, roles, and system settings</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <button 
              onClick={handleAddUser}
              className="flex items-center justify-center gap-2 px-5 py-4 bg-white border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all font-semibold text-base"
            >
              <UserPlus className="w-5 h-5" />
              Add New User
            </button>
            <button 
              onClick={handleWorkspaceManagement}
              className="flex items-center justify-center gap-2 px-5 py-4 bg-white border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all font-semibold text-base"
            >
              <ClipboardCheck className="w-5 h-5" />
              Workspace
            </button>
            <button 
              onClick={handleManageRoles}
              className="flex items-center justify-center gap-2 px-5 py-4 bg-white border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all font-semibold text-base"
            >
              <Key className="w-5 h-5" />
              Manage Roles
            </button>
            <button 
              onClick={handleViewAuditLogs}
              className="flex items-center justify-center gap-2 px-5 py-4 bg-white border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all font-semibold text-base"
            >
              <Activity className="w-5 h-5" />
              Audit Logs
            </button>
            <button 
              onClick={handleSystemSettings}
              className="flex items-center justify-center gap-2 px-5 py-4 bg-white border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all font-semibold text-base"
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* File Viewer Modal */}
      {isFileViewerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 transition-opacity" onClick={closeFileViewer}>
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          </div>
          
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-3xl border border-gray-300 max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gray-50">
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-gray-900 truncate">
                  {selectedClient?.client_name}
                </h2>
                <p className="text-base text-gray-600 mt-1 truncate">
                  {selectedClient?.engagement_type} • 
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-sm font-semibold ${getStatusColor(selectedClient?.status || '')}`}>
                    {selectedClient?.status}
                  </span>
                </p>
              </div>
              <button
                onClick={closeFileViewer}
                className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-200 flex-shrink-0 ml-3"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 max-h-[calc(90vh-180px)] overflow-y-auto">
              {filesLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <RefreshCw className="animate-spin w-8 h-8 text-blue-900 mb-3" />
                  <span className="text-gray-600 text-base">Loading files...</span>
                </div>
              ) : clientFiles.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-1">No Files</h3>
                  <p className="text-gray-500 text-base">No files available for this client</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base font-bold text-gray-800 uppercase tracking-wide">
                      Files ({clientFiles.length})
                    </h3>
                    <span className="text-sm text-gray-500">
                      Click on actions to preview or download
                    </span>
                  </div>
                  {clientFiles.map((file) => (
                    <div
                      key={file.file_id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="text-2xl flex-shrink-0">
                          {getFileIcon(file.file_type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 text-base truncate">
                            {file.file_name}
                          </h4>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                            <span className="font-medium">{file.file_type}</span>
                            <span>•</span>
                            <span>{file.file_size}</span>
                            <span>•</span>
                            <span>{file.uploaded_by}</span>
                            <span>•</span>
                            <span>{formatDate(file.uploaded_at)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                        <button
                          onClick={() => handlePreviewFile(file)}
                          className="flex items-center justify-center p-2.5 text-blue-600 hover:text-blue-800 transition-colors rounded-lg hover:bg-blue-50"
                          title="Preview file"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDownloadFile(file)}
                          className="flex items-center justify-center p-2.5 text-green-600 hover:text-green-800 transition-colors rounded-lg hover:bg-green-50"
                          title="Download file"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center p-6 border-t border-gray-200 bg-gray-50">
              <div className="text-base text-gray-600">
                Client ID: <span className="font-semibold">{selectedClient?.client_id}</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={closeFileViewer}
                  className="px-5 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors font-medium text-base"
                >
                  Close
                </button>
                <button
                  onClick={() => selectedClient && handleViewDetails(selectedClient.client_id)}
                  className="flex items-center gap-2 px-5 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium text-base"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;