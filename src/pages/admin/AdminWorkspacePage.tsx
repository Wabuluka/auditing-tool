// Admin Workspace Page - Full workflow management for SMP Admin
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, Calendar, Eye, Edit, UserPlus, Building2, FileText, Search, ClipboardCheck, FileCheck, AlertCircle, ChevronDown, ChevronRight, User, UserCheck, Trash2, Download } from 'lucide-react';
import { useWorkspaceApi } from '../../hooks/useWorkspaceApi';
import type { FileSubmission, Assignment } from '../../hooks/useWorkspaceApi';
import { clientApi } from '../../lib/api';
import type { Client } from '../../Types/client';

// Local interfaces for workspace page
interface ClientData {
  id: string;
  name: string;
  status: 'profiling' | 'profiled' | 'planning' | 'fieldwork' | 'reporting' | 'completed' | 'pending';
  industry: string;
  profileCompletedDate: string;
  currentStage: 'profiling' | 'planning' | 'fieldwork' | 'reporting' | 'completed';
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  availability: 'available' | 'busy' | 'unavailable';
  avatar?: string;
}

interface ReviewItem {
  id: string;
  clientId: string;
  clientName: string;
  stage: 'profiling' | 'planning' | 'fieldwork' | 'reporting';
  assignedUserId: string;
  assignedUserName: string;
  submittedDate: string;
  status: 'pending_review' | 'approved' | 'rejected';
  files: SubmittedFile[];
}

interface SubmittedFile {
  id: string;
  fileName: string;
  fileType: 'document' | 'spreadsheet' | 'presentation';
  uploadDate: string;
  description: string;
}

// Mock clients will be replaced by real client data from API/localStorage
const mockClients: ClientData[] = [];

const mockUsers: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@firm.com', role: 'preparer', availability: 'available' },
  { id: '2', name: 'Bob Smith', email: 'bob@firm.com', role: 'reviewer', availability: 'available' },
  { id: '3', name: 'Carol Wilson', email: 'carol@firm.com', role: 'engagement_partner', availability: 'busy' },
  { id: '4', name: 'David Brown', email: 'david@firm.com', role: 'preparer', availability: 'available' },
  { id: '5', name: 'Emma Davis', email: 'emma@firm.com', role: 'reviewer', availability: 'available' },
];

// Mock data will be replaced by real assignments from API when available
/* const mockAssignments: Assignment[] = [
  {
    id: '1', client_id: '3', client_name: 'Finance Plus Ltd', user_id: '1', user_name: 'Alice Johnson', 
    user_role: 'preparer', activity: 'Risk Assessment', stage: 'planning', 
    assigned_date: '2024-11-01', due_date: '2024-11-15', progress: 75, status: 'in_progress'
  },
  {
    id: '2', client_id: '3', client_name: 'Finance Plus Ltd', user_id: '2', user_name: 'Bob Smith', 
    user_role: 'reviewer', activity: 'Planning Review', stage: 'planning', 
    assigned_date: '2024-11-02', due_date: '2024-11-20', progress: 30, status: 'assigned'
  },
  {
    id: '3', client_id: '3', client_name: 'Finance Plus Ltd', user_id: '4', user_name: 'David Brown', 
    user_role: 'preparer', activity: 'Internal Controls Testing', stage: 'fieldwork', 
    assigned_date: '2024-11-03', due_date: '2024-11-25', progress: 85, status: 'in_progress'
  },
  {
    id: '4', client_id: '1', client_name: 'Global Solutions Inc.', user_id: '1', user_name: 'Alice Johnson', 
    user_role: 'preparer', activity: 'Audit Planning', stage: 'planning', 
    assigned_date: '2024-11-01', due_date: '2024-11-18', progress: 60, status: 'in_progress'
  },
  {
    id: '5', client_id: '2', client_name: 'Manufacturing Corp', user_id: '5', user_name: 'Emma Davis', 
    user_role: 'reviewer', activity: 'Client Assessment Review', stage: 'profiling', 
    assigned_date: '2024-11-04', due_date: '2024-11-22', progress: 40, status: 'in_progress'
  },
  {
    id: '6', client_id: '5', client_name: 'Healthcare Partners', user_id: '2', user_name: 'Bob Smith', 
    user_role: 'reviewer', activity: 'Final Report Preparation', stage: 'reporting', 
    assigned_date: '2024-11-05', due_date: '2024-11-12', progress: 90, status: 'under_review'
  },
]; */

const mockReviewItems: ReviewItem[] = [
  {
    id: 'r1',
    clientId: '1',
    clientName: 'Global Solutions Inc.',
    stage: 'profiling',
    assignedUserId: '1',
    assignedUserName: 'Alice Johnson',
    submittedDate: '2024-11-06',
    status: 'pending_review',
    files: [
      {
        id: 'f1',
        fileName: 'Client_Profile_Analysis.docx',
        fileType: 'document',
        uploadDate: '2024-11-06',
        description: 'Comprehensive client background and risk assessment'
      },
      {
        id: 'f2',
        fileName: 'Industry_Analysis.xlsx',
        fileType: 'spreadsheet',
        uploadDate: '2024-11-06',
        description: 'Technology sector analysis and benchmarking'
      }
    ]
  },
  {
    id: 'r2',
    clientId: '2',
    clientName: 'Manufacturing Corp',
    stage: 'planning',
    assignedUserId: '4',
    assignedUserName: 'David Brown',
    submittedDate: '2024-11-05',
    status: 'pending_review',
    files: [
      {
        id: 'f3',
        fileName: 'Audit_Plan_2024.docx',
        fileType: 'document',
        uploadDate: '2024-11-05',
        description: 'Detailed audit plan and timeline'
      },
      {
        id: 'f4',
        fileName: 'Risk_Matrix.xlsx',
        fileType: 'spreadsheet',
        uploadDate: '2024-11-05',
        description: 'Risk assessment matrix and controls evaluation'
      },
      {
        id: 'f5',
        fileName: 'Planning_Presentation.pptx',
        fileType: 'presentation',
        uploadDate: '2024-11-05',
        description: 'Client presentation slides for planning phase'
      }
    ]
  },
  {
    id: 'r3',
    clientId: '5',
    clientName: 'Healthcare Partners',
    stage: 'fieldwork',
    assignedUserId: '2',
    assignedUserName: 'Bob Smith',
    submittedDate: '2024-11-04',
    status: 'pending_review',
    files: [
      {
        id: 'f6',
        fileName: 'Fieldwork_Summary.docx',
        fileType: 'document',
        uploadDate: '2024-11-04',
        description: 'Summary of fieldwork activities and findings'
      }
    ]
  }
];


// Type for localStorage client files
type ClientFileType = {
	name_of_company: string;
	business_sector: string;
	date_of_incorporation: string;
	registered_office?: string;
	status?: 'pending' | 'approved' | 'rejected' | 'profiling' | 'profiled' | 'planning' | 'fieldwork' | 'reporting' | 'completed';
};

// Mock admin user data
const AdminWorkspacePage: React.FC = () => {
  const navigate = useNavigate();
  
  // Use the real API hook instead of mock data
  const {
    workspaceMembers,
    fileSubmissions,
    assignments: apiAssignments,
    isLoading,
    fetchWorkspaceData,
    approveSubmission,
    rejectSubmission
  } = useWorkspaceApi();

  // Real client data state
  const [realClients, setRealClients] = useState<Client[]>([]);
  const [clientFiles, setClientFiles] = useState<ClientFileType[]>([]);
  const [clientDataLoading, setClientDataLoading] = useState(true);
  
  const [activeTab, setActiveTab] = useState<'assignments' | 'reviews' | 'overview'>('overview');

  // Load real client data from API and localStorage
  useEffect(() => {
    const loadClientData = async () => {
      try {
        setClientDataLoading(true);
        
        // Try to load from API first
        try {
          const clientsResponse = await clientApi.getClients();
          setRealClients(clientsResponse.results || []);
        } catch {
          console.log('API unavailable, using localStorage fallback');
          setRealClients([]);
        }
        
        // Load from localStorage as fallback/additional data
        try {
          const files = localStorage.getItem('client_files');
          if (files) {
            const parsedFiles = JSON.parse(files);
            setClientFiles(Array.isArray(parsedFiles) ? parsedFiles : []);
          }
        } catch (localError) {
          console.error('Error loading localStorage data:', localError);
          setClientFiles([]);
        }
      } catch (error) {
        console.error('Error loading client data:', error);
      } finally {
        setClientDataLoading(false);
      }
    };

    loadClientData();
  }, []);
  
  // Transform real client data to match workspace ClientData format
  const transformApiClients = (apiClients: Client[]) => {
    return apiClients.map(client => ({
      id: client.id?.toString() || '',
      name: client.client_name || client.name || '',
      status: (client.status as 'profiling' | 'profiled' | 'planning' | 'fieldwork' | 'reporting' | 'completed' | 'pending') || 'profiling',
      industry: client.business_sector || client.industry || 'Unknown',
      profileCompletedDate: client.created_at ? new Date(client.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      currentStage: (client.status as 'profiling' | 'planning' | 'fieldwork' | 'reporting' | 'completed') || 'profiling'
    }));
  };

  const transformClientFiles = (clientFiles: ClientFileType[]) => {
    return clientFiles.map((file, index) => ({
      id: `file-${index}`,
      name: file.name_of_company || '',
      status: (file.status as 'profiling' | 'profiled' | 'planning' | 'fieldwork' | 'reporting' | 'completed' | 'pending') || 'profiling',
      industry: file.business_sector || 'Unknown',
      profileCompletedDate: file.date_of_incorporation ? new Date(file.date_of_incorporation).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      currentStage: (file.status as 'profiling' | 'planning' | 'fieldwork' | 'reporting' | 'completed') || 'profiling'
    }));
  };

  // Combine and use real client data from both API and localStorage
  const apiClientData = transformApiClients(realClients);
  const localClientData = transformClientFiles(clientFiles);
  
  // Merge client data, preferring API data and avoiding duplicates
  const combinedClientData = [...apiClientData];
  localClientData.forEach(localClient => {
    const existsInApi = apiClientData.some(apiClient => 
      apiClient.name.toLowerCase() === localClient.name.toLowerCase()
    );
    if (!existsInApi) {
      combinedClientData.push(localClient);
    }
  });

  // Use combined real client data, fall back to mock only if no real data available
  const clients = combinedClientData.length > 0 ? combinedClientData : mockClients;
  
  // Local assignments state that combines API assignments with newly created ones
  const [localAssignments, setLocalAssignments] = useState<Assignment[]>([]);
  const assignments = [...(apiAssignments || []), ...localAssignments];
  
  // Assignment management
  const [showNewAssignment, setShowNewAssignment] = useState(false);
  const [showClientAssignmentModal, setShowClientAssignmentModal] = useState(false);
  const [selectedClientForAssignment] = useState<ClientData | null>(null);
  const [selectedClient, setSelectedClient] = useState<ClientData | null>(null);
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedRights, setSelectedRights] = useState('');
  const [expandedAssignmentForm, setExpandedAssignmentForm] = useState<{clientId: string, stage: string} | null>(null);
  const [newAssignmentData, setNewAssignmentData] = useState({
    userId: '',
    activity: '', // This field now represents rights (View Only/Edits)
    dueDate: ''
  });
  
  // Client expansion state
  const [expandedClients, setExpandedClients] = useState<Set<string>>(new Set());
  
  // Reviews state
  // Use real API data with fallback to mock data
  const reviewItems = fileSubmissions.length > 0 ? fileSubmissions.map((submission: FileSubmission) => ({
    id: submission.id,
    title: submission.id, // Using id as title since title doesn't exist
    description: `File submission for ${submission.client_name || 'Unknown Client'}`,
    submittedBy: submission.submitted_by,
    submittedDate: submission.submitted_date,
    status: submission.status,
    type: submission.stage, // Using stage as type since type doesn't exist
    clientName: submission.client_name || 'Unknown Client',
    stage: submission.stage || 'unknown',
    files: submission.files || [], // Include files for display
    comments: submission.comments || '' // Include existing comments
  })) : mockReviewItems;
  const [expandedReviewItems, setExpandedReviewItems] = useState<Set<string>>(new Set());
  const [reviewComments, setReviewComments] = useState<{[key: string]: string}>({});

  const handleSaveStageAssignment = async (clientId: string, stage: string) => {
    if (!newAssignmentData.userId || !newAssignmentData.activity || !newAssignmentData.dueDate) return;
    
    try {
      // Find client and user names for the assignment
      const client = clients.find(c => c.id === clientId);
      const workspaceMember = workspaceMembers.find(m => (m.user_id || m.id) === newAssignmentData.userId);
      const mockUser = mockUsers.find(u => u.id === newAssignmentData.userId);
      
      if (!client || (!workspaceMember && !mockUser)) {
        console.error('Client or user not found');
        return;
      }

      // Get user details
      const userName = workspaceMember ? workspaceMember.user_name : mockUser?.name || 'Unknown User';
      const userRole = workspaceMember ? workspaceMember.role : mockUser?.role || 'unknown';

      // Create new assignment object
      const newAssignment: Assignment = {
        id: `local-${Date.now()}`, // Generate unique ID
        client_id: clientId,
        client_name: client.name,
        user_id: newAssignmentData.userId,
        user_name: userName,
        user_role: userRole,
        activity: newAssignmentData.activity,
        stage: stage as 'profiling' | 'planning' | 'fieldwork' | 'reporting',
        assigned_date: new Date().toISOString().split('T')[0],
        due_date: newAssignmentData.dueDate,
        progress: 0,
        status: 'assigned'
      };

      // Add to local assignments
      setLocalAssignments(prev => [...prev, newAssignment]);
      
      // Reset form
      setNewAssignmentData({
        userId: '',
        activity: '',
        dueDate: ''
      });
      
      // Close the form
      setExpandedAssignmentForm(null);
      
      console.log('Assignment created successfully:', newAssignment);
    } catch (error) {
      console.error('Failed to create assignment:', error);
      // Handle error - you might want to show a toast notification
    }
  };

  const handleDeleteAssignment = async (assignmentId: string) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      try {
        // Check if it's a local assignment
        if (assignmentId.startsWith('local-')) {
          // Remove from local assignments
          setLocalAssignments(prev => prev.filter(a => a.id !== assignmentId));
        } else {
          // API assignment - would need API call when backend is available
          console.log('API assignment deletion not implemented yet:', assignmentId);
        }
        console.log('Assignment deleted successfully:', assignmentId);
      } catch (error) {
        console.error('Failed to delete assignment:', error);
        // Handle error - you might want to show a toast notification
      }
    }
  };

  const handleEditAssignment = async (assignment: Assignment) => {
    // Set the form data with the current assignment values
    setNewAssignmentData({
      userId: assignment.user_id,
      activity: assignment.activity,
      dueDate: assignment.due_date
    });
    
    // Expand the form for this client and stage
    setExpandedAssignmentForm({ clientId: assignment.client_id, stage: assignment.stage });
    
    // Delete the current assignment so it can be re-created with new data
    try {
      if (assignment.id.startsWith('local-')) {
        // Remove from local assignments
        setLocalAssignments(prev => prev.filter(a => a.id !== assignment.id));
      } else {
        // API assignment - would need API call when backend is available
        console.log('API assignment editing not implemented yet:', assignment.id);
      }
    } catch (error) {
      console.error('Failed to delete assignment for editing:', error);
      // Handle error - you might want to show a toast notification
    }
  };

  // Helper functions for client expansion
  const toggleClientExpansion = (clientId: string) => {
    setExpandedClients(prev => {
      const newSet = new Set(prev);
      if (newSet.has(clientId)) {
        newSet.delete(clientId);
      } else {
        newSet.add(clientId);
      }
      return newSet;
    });
  };

  const getStageAssignments = (clientId: string, stage: string) => {
    return assignments.filter(a => a.client_id === clientId && a.stage === stage);
  };

  // Audit stages for assignment
  const auditStages = [
    { key: 'profiling', label: 'Client Profiling', icon: Search, color: 'purple' },
    { key: 'planning', label: 'Planning', icon: FileText, color: 'green' },
    { key: 'fieldwork', label: 'Fieldwork', icon: ClipboardCheck, color: 'yellow' },
    { key: 'reporting', label: 'Reporting', icon: FileCheck, color: 'indigo' },
  ];

  // Main component render starts here

  if (isLoading || clientDataLoading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading workspace and client data...</p>
        </div>
      </div>
    );
  }

  // Show message when no real clients are available and data is loaded
  if (!isLoading && !clientDataLoading && clients.length === 0) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Clients Yet</h2>
          <p className="text-gray-600 mb-4">Start by adding clients from the Clients page to see them here in the workspace.</p>
          <button 
            onClick={() => navigate('/preparer/clients')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Clients Page
          </button>
        </div>
      </div>
    );
  }

  function handlePreviewFile(file: SubmittedFile | { url?: string; fileUrl?: string; fileName?: string }): void {
    // Try to open the file in a new tab if it has a URL, otherwise alert not available
    if ('url' in file && file.url) {
      window.open(file.url, '_blank', 'noopener,noreferrer');
    } else if ('fileUrl' in file && file.fileUrl) {
      window.open(file.fileUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('Preview not available for this file.');
    }
  }

  function handleDownloadFile(file: SubmittedFile | { url?: string; fileUrl?: string; fileName?: string }): void {
    // Try to download the file if it has a URL or fileUrl, otherwise alert not available
    const url = ('url' in file && file.url) || ('fileUrl' in file && file.fileUrl);
    if (url) {
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = file.fileName || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('Download not available for this file.');
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-600 mb-2">
              Workspace
            </h1>
            <p className="text-gray-600">
              Manage client assignments, track progress, and coordinate audit workflows.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                fetchWorkspaceData();
                // Refresh client data as well
                const loadClientData = async () => {
                  try {
                    setClientDataLoading(true);
                    const clientsResponse = await clientApi.getClients();
                    setRealClients(clientsResponse.results || []);
                  } catch {
                    console.log('API refresh failed, keeping existing data');
                  } finally {
                    setClientDataLoading(false);
                  }
                };
                loadClientData();
              }}
              className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              title="Refresh workspace and client data"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
            <button
              onClick={() => setShowNewAssignment(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              New Assignment
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Total Clients</div>
              <div className="text-2xl font-semibold text-gray-900">{clients.length}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Search className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Client Profiling</div>
              <div className="text-2xl font-semibold text-gray-900">{clients.filter(c => c.status === 'profiling').length}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Planning</div>
              <div className="text-2xl font-semibold text-gray-900">{clients.filter(c => c.status === 'planning').length}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <ClipboardCheck className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Field Work</div>
              <div className="text-2xl font-semibold text-gray-900">{clients.filter(c => c.status === 'fieldwork').length}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-2 rounded-lg">
              <FileCheck className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Reporting</div>
              <div className="text-2xl font-semibold text-gray-900">{clients.filter(c => c.status === 'reporting').length}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Pending</div>
              <div className="text-2xl font-semibold text-gray-900">{clients.filter(c => c.status === 'pending').length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'overview', label: 'Clients', icon: Building2 },
              { key: 'assignments', label: 'Assignments', icon: Users },
              { key: 'reviews', label: 'Reviews', icon: Calendar }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'assignments' | 'reviews' | 'overview')}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Client Assignment Management</h3>
            <p className="text-sm text-gray-600 mt-1">Click "Assign Roles" to manage stage assignments for each client</p>
          </div>
          <div className="divide-y divide-gray-200">
            {clients.map(client => (
              <div key={client.id} className="hover:bg-gray-50">
                {/* Client Header Row */}
                <div 
                  className="p-6 cursor-pointer flex items-center justify-between"
                  onClick={() => toggleClientExpansion(client.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {expandedClients.has(client.id) ? (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                      <Building2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{client.name}</h4>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm text-gray-500">Industry: {client.industry}</span>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          client.currentStage === 'profiling' ? 'bg-purple-100 text-purple-800' :
                          client.currentStage === 'planning' ? 'bg-green-100 text-green-800' :
                          client.currentStage === 'fieldwork' ? 'bg-yellow-100 text-yellow-800' :
                          client.currentStage === 'reporting' ? 'bg-indigo-100 text-indigo-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {client.currentStage === 'profiling' ? 'Profiling' :
                           client.currentStage === 'planning' ? 'Planning' :
                           client.currentStage === 'fieldwork' ? 'Field Work' :
                           client.currentStage === 'reporting' ? 'Reporting' :
                           'Completed'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {assignments.filter(a => a.client_id === client.id).length} assignments
                    </div>
                    <div className="text-sm text-gray-500">
                      Updated: {client.profileCompletedDate}
                    </div>
                  </div>
                </div>

                {/* Expanded Assignment Table */}
                {expandedClients.has(client.id) && (
                  <div className="px-6 pb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-4">Stage Assignments</h5>
                      
                      <div className="space-y-4">
                        {auditStages.map(stage => {
                          const stageAssignments = getStageAssignments(client.id, stage.key);
                          const StageIcon = stage.icon;
                          
                          return (
                            <div key={stage.key} className="border border-gray-200 rounded-lg overflow-hidden">
                              <div className={`px-4 py-3 bg-${stage.color}-50 border-b border-gray-200`}>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <StageIcon className={`w-5 h-5 text-${stage.color}-600`} />
                                    <span className="font-medium text-gray-900">{stage.label}</span>
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-${stage.color}-100 text-${stage.color}-800`}>
                                      {stageAssignments.length} assigned
                                    </span>
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (expandedAssignmentForm?.clientId === client.id && expandedAssignmentForm?.stage === stage.key) {
                                        setExpandedAssignmentForm(null);
                                      } else {
                                        setExpandedAssignmentForm({clientId: client.id, stage: stage.key});
                                        setNewAssignmentData({userId: '', activity: '', dueDate: ''});
                                      }
                                    }}
                                    className="flex items-center gap-1 text-xs px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                                  >
                                    {expandedAssignmentForm?.clientId === client.id && expandedAssignmentForm?.stage === stage.key ? (
                                      <>
                                        ✕ Cancel
                                      </>
                                    ) : (
                                      <>
                                        <UserPlus className="w-3 h-3" />
                                        Assign User
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                              
                              {stageAssignments.length > 0 && (
                                <div className="overflow-x-auto">
                                  <table className="w-full text-sm">
                                    <thead className="bg-gray-50">
                                      <tr>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">User</th>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">Role</th>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">Rights</th>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">Progress</th>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">Due Date</th>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">Status</th>
                                        <th className="px-4 py-2 text-left font-medium text-gray-700">Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                      {stageAssignments.map(assignment => (
                                        <tr key={assignment.id} className="hover:bg-gray-50">
                                          <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                              <User className="w-4 h-4 text-gray-400" />
                                              <span className="font-medium">{assignment.user_name}</span>
                                            </div>
                                          </td>
                                          <td className="px-4 py-3">
                                            <span className="capitalize text-gray-600">{assignment.user_role}</span>
                                          </td>
                                          <td className="px-4 py-3 text-gray-600">{assignment.activity}</td>
                                          <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                              <div className="w-16 bg-gray-200 rounded-full h-2">
                                                <div 
                                                  className="bg-blue-600 h-2 rounded-full" 
                                                  style={{ width: `${assignment.progress}%` }}
                                                />
                                              </div>
                                              <span className="text-xs text-gray-600">{assignment.progress}%</span>
                                            </div>
                                          </td>
                                          <td className="px-4 py-3 text-gray-600">{assignment.due_date}</td>
                                          <td className="px-4 py-3">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                              assignment.status === 'assigned' ? 'bg-gray-100 text-gray-800' :
                                              assignment.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                                              assignment.status === 'under_review' ? 'bg-yellow-100 text-yellow-800' :
                                              'bg-green-100 text-green-800'
                                            }`}>
                                              {assignment.status.replace('_', ' ')}
                                            </span>
                                          </td>
                                          <td className="px-4 py-3">
                                            <div className="flex gap-1">
                                              <button 
                                                className="p-1 text-red-600 hover:text-red-800"
                                                title="Delete assignment"
                                                onClick={() => handleDeleteAssignment(assignment.id)}
                                              >
                                                <Trash2 className="w-4 h-4" />
                                              </button>
                                              <button 
                                                className="p-1 text-gray-600 hover:text-gray-800"
                                                title="Edit assignment"
                                                onClick={() => handleEditAssignment(assignment)}
                                              >
                                                <Edit className="w-4 h-4" />
                                              </button>
                                            </div>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                              
                              {stageAssignments.length === 0 && (
                                <div className="px-4 py-6 text-center text-gray-500">
                                  <UserPlus className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                                  <p className="text-sm">No assignments for {stage.label}</p>
                                  <p className="text-xs text-gray-400">Click "Assign User" to add team members to this stage</p>
                                </div>
                              )}
                              
                              {/* Expandable Assignment Form */}
                              {expandedAssignmentForm?.clientId === client.id && expandedAssignmentForm?.stage === stage.key && (
                                <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                                  <h6 className="font-medium text-gray-900 mb-3">Assign Rights for {stage.label}</h6>
                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    {/* User Selection */}
                                    <div>
                                      <label className="block text-xs font-medium text-gray-700 mb-1">User</label>
                                      <select
                                        value={newAssignmentData.userId}
                                        onChange={(e) => setNewAssignmentData(prev => ({...prev, userId: e.target.value}))}
                                        className="w-full text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                      >
                                        <option value="">Select user...</option>
                                        {workspaceMembers.map(member => (
                                          <option key={member.id} value={member.user_id || member.id}>
                                            {member.user_name} - {member.role}
                                          </option>
                                        ))}
                                        {/* Fallback to mock users if no workspace members available */}
                                        {workspaceMembers.length === 0 && mockUsers.filter(u => u.availability === 'available').map(user => (
                                          <option key={user.id} value={user.id}>{user.name} - {user.role}</option>
                                        ))}
                                        {workspaceMembers.length === 0 && mockUsers.filter(u => u.availability === 'available').length === 0 && (
                                          <option value="" disabled>No available users</option>
                                        )}
                                      </select>
                                      {workspaceMembers.length === 0 && (
                                        <p className="text-xs text-amber-600 mt-1">
                                          💡 Add team members to workspace to assign them to tasks
                                        </p>
                                      )}
                                    </div>
                                    
                                    {/* Rights */}
                                    <div>
                                      <label className="block text-xs font-medium text-gray-700 mb-1">Rights</label>
                                      <select
                                        value={newAssignmentData.activity}
                                        onChange={(e) => setNewAssignmentData(prev => ({...prev, activity: e.target.value}))}
                                        className="w-full text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                      >
                                        <option value="">Select rights...</option>
                                        <option value="View Only">View Only</option>
                                        <option value="Edits">Edits</option>
                                      </select>
                                    </div>
                                    
                                    {/* Due Date */}
                                    <div>
                                      <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                                      <input
                                        type="date"
                                        value={newAssignmentData.dueDate}
                                        onChange={(e) => setNewAssignmentData(prev => ({...prev, dueDate: e.target.value}))}
                                        className="w-full text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                      />
                                    </div>
                                    
                                    {/* Action Buttons */}
                                    <div className="flex items-end gap-2">
                                      <button
                                        onClick={() => setExpandedAssignmentForm(null)}
                                        className="flex-1 px-3 py-1 text-xs border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        onClick={() => handleSaveStageAssignment(client.id, stage.key)}
                                        disabled={!newAssignmentData.userId || !newAssignmentData.activity || !newAssignmentData.dueDate}
                                        className="flex-1 px-3 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                                      >
                                        Save
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              )}
                              
                              {stageAssignments.length === 0 && (
                                <div className="px-4 py-6 text-center text-gray-500">
                                  <UserCheck className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                                  <p className="text-sm">No assignments for this stage yet</p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">All Assignments</h3>
              <button
                onClick={() => setShowNewAssignment(true)}
                className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Assignment
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rights</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stage</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Progress</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {assignments.map(assignment => (
                  <tr key={assignment.id}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{assignment.client_name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>
                        <div className="font-medium">{assignment.user_name}</div>
                        <div className="text-gray-500">{assignment.user_role}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{assignment.activity}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        assignment.stage === 'profiling' ? 'bg-purple-100 text-purple-800' :
                        assignment.stage === 'planning' ? 'bg-blue-100 text-blue-800' :
                        assignment.stage === 'fieldwork' ? 'bg-yellow-100 text-yellow-800' :
                        assignment.stage === 'reporting' ? 'bg-indigo-100 text-indigo-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {assignment.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${assignment.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{assignment.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{assignment.due_date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        assignment.status === 'assigned' ? 'bg-gray-100 text-gray-800' :
                        assignment.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                        assignment.status === 'under_review' ? 'bg-purple-100 text-purple-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {assignment.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button 
                          className="text-red-600 hover:text-red-800"
                          title="Delete assignment"
                          onClick={() => handleDeleteAssignment(assignment.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button 
                          className="text-gray-600 hover:text-gray-800"
                          title="Edit assignment"
                          onClick={() => handleEditAssignment(assignment)}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Pending Reviews</h3>
            <p className="text-sm text-gray-600 mt-1">Items submitted by team members awaiting SMP Admin approval</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {reviewItems.filter(item => item.status === 'pending_review').map(reviewItem => (
                <div key={reviewItem.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* Review Item Header */}
                  <div 
                    className="p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => {
                      const expanded = new Set(expandedReviewItems);
                      if (expanded.has(reviewItem.id)) {
                        expanded.delete(reviewItem.id);
                      } else {
                        expanded.add(reviewItem.id);
                      }
                      setExpandedReviewItems(expanded);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <h4 className="font-medium text-gray-900">{reviewItem.clientName}</h4>
                          <p className="text-sm text-gray-600">
                            {reviewItem.stage === 'profiling' ? 'Client Profiling' :
                             reviewItem.stage === 'planning' ? 'Planning' :
                             reviewItem.stage === 'fieldwork' ? 'Field Work' :
                             'Reporting'} - Submitted by {'assignedUserName' in reviewItem ? reviewItem.assignedUserName : reviewItem.submittedBy}
                          </p>
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          reviewItem.stage === 'profiling' ? 'bg-purple-100 text-purple-800' :
                          reviewItem.stage === 'planning' ? 'bg-green-100 text-green-800' :
                          reviewItem.stage === 'fieldwork' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-indigo-100 text-indigo-800'
                        }`}>
                          {reviewItem.stage === 'profiling' ? 'Profiling' :
                           reviewItem.stage === 'planning' ? 'Planning' :
                           reviewItem.stage === 'fieldwork' ? 'Field Work' :
                           'Reporting'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">
                          Submitted: {new Date(reviewItem.submittedDate).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-gray-400">
                          {expandedReviewItems.has(reviewItem.id) ? '▼' : '▶'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {expandedReviewItems.has(reviewItem.id) && (
                    <div className="p-4 border-t border-gray-200">
                      <h5 className="font-medium text-gray-900 mb-3">Submitted Files ({('files' in reviewItem ? reviewItem.files?.length : 0) || 0})</h5>
                      
                      {/* Files Display */}
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <div className="text-sm font-medium text-gray-700 mb-3">
                          Submitted Files ({('files' in reviewItem ? (reviewItem as ReviewItem).files?.length : 0) || 0})
                        </div>
                        
                        {('files' in reviewItem && Array.isArray((reviewItem as ReviewItem).files) ? (reviewItem as ReviewItem).files : []).length > 0 ? (
                          <div className="space-y-3">
                            {('files' in reviewItem && Array.isArray((reviewItem as ReviewItem).files) ? (reviewItem as ReviewItem).files : []).map((file: SubmittedFile, index: number) => (
                              <div key={file.id || index} className="bg-white border border-gray-200 rounded-lg p-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex items-start gap-3 flex-1">
                                    <div className="flex-shrink-0">
                                      <FileText className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h4 className="text-sm font-medium text-gray-900 truncate">
                                        {file.fileName}
                                      </h4>
                                      <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                                        <span className={`inline-flex px-2 py-1 rounded-full font-medium ${
                                          file.fileType === 'document' ? 'bg-blue-100 text-blue-800' :
                                          file.fileType === 'spreadsheet' ? 'bg-green-100 text-green-800' :
                                          'bg-orange-100 text-orange-800'
                                        }`}>
                                          {file.fileType}
                                        </span>
                                        <span>Uploaded: {new Date(file.uploadDate).toLocaleDateString()}</span>
                                      </div>
                                      {file.description && (
                                        <p className="text-sm text-gray-600 mt-2">{file.description}</p>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex gap-2 ml-3">
                                    <button 
                                      onClick={() => handlePreviewFile(file)}
                                      className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                                    >
                                      <Eye className="w-3 h-3 inline mr-1" />
                                      Preview
                                    </button>
                                    <button 
                                      onClick={() => handleDownloadFile(file)}
                                      className="px-3 py-1.5 text-xs bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                                    >
                                      <Download className="w-3 h-3 inline mr-1" />
                                      Download
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-6 text-gray-500">
                            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                            <p>No files submitted yet</p>
                          </div>
                        )}
                      </div>

                      {/* Comments Section */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Review Comments
                        </label>
                        <textarea
                          value={reviewComments[reviewItem.id] || ''}
                          onChange={(e) => setReviewComments(prev => ({
                            ...prev,
                            [reviewItem.id]: e.target.value
                          }))}
                          placeholder="Add your review comments here..."
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          rows={3}
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button 
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                          onClick={async () => {
                            try {
                              const comment = reviewComments[reviewItem.id] || 'Work approved by SMP Admin';
                              // Use the real API approval function
                              const result = await approveSubmission(reviewItem.id, comment);
                              if (result) {
                                // Reset comment field
                                setReviewComments(prev => ({
                                  ...prev,
                                  [reviewItem.id]: ''
                                }));
                                alert('Submission approved successfully!');
                              }
                            } catch (error) {
                              console.error('Failed to approve submission:', error);
                              alert('Error approving submission. Please try again.');
                            }
                          }}
                        >
                          ✓ Approve
                        </button>
                        <button 
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                          onClick={async () => {
                            const comment = reviewComments[reviewItem.id];
                            if (!comment || comment.trim() === '') {
                              alert('Please provide a reason for rejection in the comments field.');
                              return;
                            }
                            
                            if (window.confirm('Are you sure you want to reject this submission?')) {
                              try {
                                // Use the real API rejection function
                                const result = await rejectSubmission(reviewItem.id, comment);
                                if (result) {
                                  // Reset comment field
                                  setReviewComments(prev => ({
                                    ...prev,
                                    [reviewItem.id]: ''
                                  }));
                                  alert('Submission rejected. The user will be notified with your comments.');
                                }
                              } catch (error) {
                                console.error('Failed to reject submission:', error);
                                alert('Error rejecting submission. Please try again.');
                              }
                            }
                          }}
                        >
                          ✗ Reject
                        </button>
                        <button 
                          className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
                          onClick={() => {
                            const comment = reviewComments[reviewItem.id];
                            if (!comment || comment.trim() === '') {
                              alert('Please provide feedback in the comments field before sending back.');
                              return;
                            }
                            
                            if (window.confirm('Send this work back to the user with your comments?')) {
                              // This would be a separate API call for sending back with feedback
                              // For now, we'll use the reject function but with different messaging
                              rejectSubmission(reviewItem.id, `Please revise: ${comment}`)
                                .then((result) => {
                                  if (result) {
                                    setReviewComments(prev => ({
                                      ...prev,
                                      [reviewItem.id]: ''
                                    }));
                                    alert('Work sent back to user with your feedback.');
                                  }
                                })
                                .catch((error) => {
                                  console.error('Failed to send back submission:', error);
                                  alert('Error sending back submission. Please try again.');
                                });
                            }
                          }}
                        >
                          ↩ Send Back
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {reviewItems.filter(item => item.status === 'pending_review').length === 0 && (
                <div className="text-center py-8">
                  <div className="text-gray-500 text-lg mb-2">No pending reviews</div>
                  <div className="text-gray-400">All submitted work has been reviewed.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Client Assignment Modal */}
      {showClientAssignmentModal && selectedClientForAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedClientForAssignment.name}</h3>
                <p className="text-sm text-gray-600">Assign users to different audit stages</p>
              </div>
              <button
                onClick={() => setShowClientAssignmentModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              {auditStages.map(stage => {
                const stageAssignments = getStageAssignments(selectedClientForAssignment.id, stage.key);
                const StageIcon = stage.icon;
                
                return (
                  <div key={stage.key} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className={`px-6 py-4 bg-${stage.color}-50 border-b border-gray-200`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <StageIcon className={`w-6 h-6 text-${stage.color}-600`} />
                          <div>
                            <h4 className="font-semibold text-gray-900">{stage.label}</h4>
                            <p className="text-sm text-gray-600">{stageAssignments.length} users assigned</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <select 
                            onChange={(e) => {
                              if (e.target.value) {
                                // Mock assign user - replace with actual implementation when available
                                console.log('Assigning user to stage:', stage.key, 'User ID:', e.target.value, 'Activity:', `${stage.label} Activity`);
                                e.target.value = ''; // Reset selection
                              }
                            }}
                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                          >
                            <option value="">+ Assign User</option>
                            {workspaceMembers.map(member => (
                              <option key={member.id} value={member.user_id || member.id}>
                                {member.user_name} ({member.role})
                              </option>
                            ))}
                            {/* Fallback to mock users if no workspace members available */}
                            {workspaceMembers.length === 0 && mockUsers.filter(u => u.availability === 'available').map(user => (
                              <option key={user.id} value={user.id}>
                                {user.name} ({user.role})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    
                    {stageAssignments.length > 0 && (
                      <div className="p-4">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">User</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Role</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Rights</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Assigned Date</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Due Date</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Progress</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              {stageAssignments.map(assignment => (
                                <tr key={assignment.id} className="hover:bg-gray-50">
                                  <td className="px-4 py-3 font-medium text-gray-900">{assignment.user_name}</td>
                                  <td className="px-4 py-3 text-gray-600 capitalize">{assignment.user_role}</td>
                                  <td className="px-4 py-3 text-gray-600">{assignment.activity}</td>
                                  <td className="px-4 py-3 text-gray-600">{assignment.assigned_date}</td>
                                  <td className="px-4 py-3 text-gray-600">{assignment.due_date}</td>
                                  <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                      <div className="w-16 bg-gray-200 rounded-full h-2">
                                        <div 
                                          className={`bg-${stage.color}-500 h-2 rounded-full`} 
                                          style={{ width: `${assignment.progress}%` }}
                                        />
                                      </div>
                                      <span className="text-xs text-gray-500">{assignment.progress}%</span>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                      assignment.status === 'assigned' ? 'bg-gray-100 text-gray-800' :
                                      assignment.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                      assignment.status === 'under_review' ? 'bg-purple-100 text-purple-800' :
                                      'bg-green-100 text-green-800'
                                    }`}>
                                      {assignment.status.replace('_', ' ')}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3">
                                    <div className="flex gap-1">
                                      <button className="text-blue-600 hover:text-blue-800">
                                        <Eye className="w-4 h-4" />
                                      </button>
                                      <button className="text-gray-600 hover:text-gray-800">
                                        <Edit className="w-4 h-4" />
                                      </button>
                                      <button 
                                        onClick={async () => {
                                          try {
                                            // Mock delete assignment - replace with actual API call when available
                                            console.log('Deleting assignment:', assignment.id);
                                          } catch (error) {
                                            console.error('Failed to delete assignment:', error);
                                          }
                                        }}
                                        className="text-red-600 hover:text-red-800"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {stageAssignments.length === 0 && (
                      <div className="p-6 text-center text-gray-500">
                        No users assigned to this stage yet
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={() => setShowClientAssignmentModal(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Assignment Modal */}
      {showNewAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">New Assignment</h3>
              <button
                onClick={() => {
                  setShowNewAssignment(false);
                  setSelectedClient(null);
                  setSelectedUser('');
                  setSelectedRights('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Client Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                <select
                  value={selectedClient?.id || ''}
                  onChange={(e) => {
                    const client = clients.find(c => c.id === e.target.value);
                    setSelectedClient(client || null);
                  }}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select a client...</option>
                  {clients.filter(c => c.status !== 'completed').map(client => (
                    <option key={client.id} value={client.id}>{client.name} - {client.currentStage}</option>
                  ))}
                </select>
              </div>

              {/* User Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User</label>
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select a user...</option>
                  {workspaceMembers.map(member => (
                    <option key={member.id} value={member.user_id || member.id}>
                      {member.user_name} - {member.role}
                    </option>
                  ))}
                  {/* Fallback to mock users if no workspace members available */}
                  {workspaceMembers.length === 0 && mockUsers.filter(u => u.availability === 'available').map(user => (
                    <option key={user.id} value={user.id}>{user.name} - {user.role}</option>
                  ))}
                </select>
              </div>

              {/* Rights Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rights</label>
                <select
                  value={selectedRights}
                  onChange={(e) => setSelectedRights(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select rights...</option>
                  <option value="View Only">View Only</option>
                  <option value="Edits">Edits</option>
                </select>
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowNewAssignment(false);
                  setSelectedClient(null);
                  setSelectedUser('');
                  setSelectedRights('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                disabled={!selectedClient || !selectedUser || !selectedRights}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Create Assignment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminWorkspacePage;