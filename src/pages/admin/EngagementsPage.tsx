import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { FolderOpen } from 'lucide-react';
import { engagementApi } from '../../lib/api';

// Engagement interface matching backend model
interface TeamMember {
  id: number;
  engagement: number;
  user: string;
  user_details?: {
    id: string;
    username: string;
    full_name: string;
    email: string;
    role: string;
  };
  role: string;
}

interface Engagement {
  id: number;
  engagement_number?: string;
  name: string;
  client: number;
  client_name?: string;
  engagement_type: string;
  description: string | null;
  start_date: string;
  end_date: string;
  status: 'Draft' | 'Submitted' | 'Reviewed' | 'Approved' | 'Completed' | 'Rejected';
  materiality_consideration: string;
  firm: number | null;
  created_at: string;
  updated_at: string;
  updated_by: number | null;
  team_members?: TeamMember[];
}

const EngagementsPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const actionsMenuRef = useRef<HTMLDivElement>(null);
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showActionsMenu, setShowActionsMenu] = useState<number | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEngagement, setSelectedEngagement] = useState<Engagement | null>(null);
  const [engagementToDelete, setEngagementToDelete] = useState<Engagement | null>(null);

  // Fetch engagements with TanStack Query
  const { data: engagementsData, isLoading: engagementsLoading, isError: engagementsError, error: engagementsErrorObj } = useQuery({
    queryKey: ['engagements'],
    queryFn: async () => {
      const response = await engagementApi.getEngagements();
      return response.results || [];
    },
    staleTime: 30000,
    retry: 2,
  });

  const engagements = (engagementsData as unknown as Engagement[]) || [];

  // Delete mutation
  const deleteEngagementMutation = useMutation({
    mutationFn: async (engagementId: number) => {
      await engagementApi.deleteEngagement(engagementId.toString());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['engagements'] });
      setSuccess('Engagement deleted successfully!');
      setShowDeleteModal(false);
      setEngagementToDelete(null);
    },
    onError: (error: Error) => {
      console.error('Failed to delete engagement:', error);
      setLocalError(error.message || 'Failed to delete engagement. Please try again.');
      setShowDeleteModal(false);
      setEngagementToDelete(null);
    },
  });

  // Close actions menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(event.target as Node)) {
        setShowActionsMenu(null);
      }
    }
    if (showActionsMenu !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showActionsMenu]);

  // Auto-dismiss success and error messages
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  useEffect(() => {
    if (localError) {
      const timer = setTimeout(() => setLocalError(null), 8000);
      return () => clearTimeout(timer);
    }
  }, [localError]);

  // Get unique engagement types and statuses for filters
  const uniqueEngagementTypes = Array.from(new Set(engagements.map(e => e.engagement_type).filter(Boolean)));
  const statusOptions = ['Draft', 'Submitted', 'Reviewed', 'Approved', 'Completed', 'Rejected'];

  // Filtering logic
  const filteredEngagements = engagements.filter(engagement => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      engagement.name?.toLowerCase().includes(searchLower) ||
      engagement.client_name?.toLowerCase().includes(searchLower) ||
      engagement.engagement_type?.toLowerCase().includes(searchLower) ||
      engagement.description?.toLowerCase().includes(searchLower);

    const matchesStatus = statusFilter === '' || engagement.status === statusFilter;
    const matchesType = typeFilter === '' || engagement.engagement_type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredEngagements.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEngagements = filteredEngagements.slice(startIndex, endIndex);

  // Reset to page 1 when search/filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, typeFilter]);

  // Action handlers
  const handleDeleteClick = (engagement: Engagement) => {
    setEngagementToDelete(engagement);
    setShowDeleteModal(true);
    setShowActionsMenu(null);
  };

  const confirmDelete = async () => {
    if (!engagementToDelete) return;
    deleteEngagementMutation.mutate(engagementToDelete.id);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setEngagementToDelete(null);
  };

  const handleViewEngagement = (engagement: Engagement) => {
    setSelectedEngagement(engagement);
    setShowViewModal(true);
    setShowActionsMenu(null);
  };

  const handleEditEngagement = (engagement: Engagement) => {
    setShowActionsMenu(null);
    // Navigate to edit engagement page
    navigate('/admin/engagements/add', { state: { engagement, isEdit: true } });
  };

  const closeViewModal = () => {
    setShowViewModal(false);
    setSelectedEngagement(null);
  };

  const handleExportCSV = () => {
    try {
      const csvContent = [
        ['Engagement #', 'Engagement Name', 'Client', 'Type', 'Status', 'Start Date', 'End Date', 'Created At'],
        ...engagements.map(engagement => [
          engagement.engagement_number || `ENG-${engagement.id}`,
          engagement.name,
          engagement.client_name || `Client ${engagement.client}`,
          engagement.engagement_type || 'N/A',
          engagement.status,
          engagement.start_date,
          engagement.end_date,
          new Date(engagement.created_at).toLocaleDateString()
        ])
      ].map(row => row.join(',')).join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `engagements_export_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      setSuccess('Engagements exported successfully!');
    } catch {
      setLocalError('Failed to export engagements. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      case 'Submitted':
        return 'bg-blue-100 text-blue-800';
      case 'Reviewed':
        return 'bg-purple-100 text-purple-800';
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  function handlePlanningPhase(engagement: Engagement): void {
    // close actions menu and set selected engagement so modals/pages can use it immediately
      navigate(`/admin/audit-planning/${engagement.id}`);
   
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Engagement Management</h2>
        <p className="text-gray-600">
          Manage audit engagements, track progress, and monitor project deliverables.
        </p>
      </div>

      {/* Success Alert */}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4 flex items-start">
          <svg className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <p className="text-green-800 text-sm font-medium">{success}</p>
          </div>
          <button onClick={() => setSuccess(null)} className="text-green-600 hover:text-green-800 transition-colors">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Error Alert */}
      {(localError || engagementsError) && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4 flex items-start">
          <svg className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <p className="text-red-800 text-sm font-medium">
              {localError || (engagementsErrorObj as Error)?.message || 'An error occurred'}
            </p>
          </div>
          <button
            onClick={() => setLocalError(null)}
            className="text-red-600 hover:text-red-800 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Search and Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search engagements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={engagementsLoading}
          >
            <option value="">All Types</option>
            {uniqueEngagementTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={engagementsLoading}
          >
            <option value="">All Status</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <Button
            variant="outline"
            onClick={handleExportCSV}
            className="flex items-center space-x-2"
            disabled={engagements.length === 0}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Export CSV</span>
          </Button>

          <Button
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            onClick={() => navigate('/admin/engagements/add')}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add Engagement</span>
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {engagementsLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-600">Loading engagements...</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement #</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timeline</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentEngagements.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center">
                      <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No engagements found</h3>
                      <p className="text-gray-600">
                        {searchTerm || statusFilter || typeFilter
                          ? 'Try adjusting your search or filter criteria'
                          : 'Get started by creating your first engagement'}
                      </p>
                    </td>
                  </tr>
                ) : (
                  currentEngagements.map((engagement) => (
                    <tr key={engagement.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-blue-600">{engagement.engagement_number || `ENG-${engagement.id}`}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{engagement.name}</div>
                        <div className="text-sm text-gray-500">{engagement.materiality_consideration || 'No materiality notes'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 font-medium">{engagement.client_name || `Client #${engagement.client}`}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{engagement.engagement_type || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(engagement.status)}`}>
                          {engagement.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{new Date(engagement.start_date).toLocaleDateString()}</div>
                        <div className="text-sm text-gray-500">to {new Date(engagement.end_date).toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {engagement.team_members && engagement.team_members.length > 0 ? (
                            <div className="space-y-1">
                              {engagement.team_members.slice(0, 2).map((member) => (
                                <div key={member.id} className="flex items-center gap-1">
                                  <span className="font-medium">
                                    {member.user_details?.full_name || member.user_details?.username || 'Unknown'}
                                  </span>
                                  <span className="text-gray-500 text-xs">({member.role})</span>
                                </div>
                              ))}
                              {engagement.team_members.length > 2 && (
                                <div className="text-xs text-gray-500">
                                  +{engagement.team_members.length - 2} more
                                </div>
                              )}
                            </div>
                          ) : (
                            'Not assigned'
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex items-center space-x-2 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                          >
                            <FolderOpen className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-600">Open</span>
                          </Button>

                          <div className="relative" ref={showActionsMenu === engagement.id ? actionsMenuRef : null}>
                            <button
                              onClick={() => setShowActionsMenu(showActionsMenu === engagement.id ? null : engagement.id)}
                              className="p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                              </svg>
                            </button>

                            {showActionsMenu === engagement.id && (
                              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                                <div className="py-1">
                                  <button
                                    onClick={() => handleViewEngagement(engagement)}
                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                                  >
                                    <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    View Details
                                  </button>
                                   <button
                                    onClick={() => handlePlanningPhase(engagement)}
                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                                  >
                                    <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    Planning Phase
                                  </button>
                                  <button
                                    onClick={() => handleEditEngagement(engagement)}
                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                                  >
                                    <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Edit Engagement
                                  </button>
                                  <button
                                    onClick={() => handleDeleteClick(engagement)}
                                    className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                                  >
                                    <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Delete
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {filteredEngagements.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                <span className="font-medium">{Math.min(endIndex, filteredEngagements.length)}</span> of{' '}
                <span className="font-medium">{filteredEngagements.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="sr-only">Previous</span>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors ${currentPage === index + 1
                        ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="sr-only">Next</span>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* View Engagement Modal */}
      {showViewModal && selectedEngagement && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={closeViewModal}
          />

          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-3xl px-4 max-h-[90vh]">
            <div
              className="bg-white rounded-lg shadow-2xl max-h-full flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-white border-b border-gray-200 px-6 py-4 rounded-t-lg flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedEngagement.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">Engagement Details</p>
                  </div>
                  <button
                    onClick={closeViewModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 space-y-6 overflow-y-auto flex-1">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">Engagement Number</div>
                      <div className="mt-1 text-sm text-blue-600 font-semibold">{selectedEngagement.engagement_number || `ENG-${selectedEngagement.id}`}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">Status</div>
                      <div className="mt-1">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedEngagement.status)}`}>
                          {selectedEngagement.status}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">Engagement Name</div>
                      <div className="mt-1 text-sm text-gray-900 font-medium">{selectedEngagement.name}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">Client</div>
                      <div className="mt-1 text-sm text-gray-900 font-medium">
                        {selectedEngagement.client_name || `Client #${selectedEngagement.client}`}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">Type</div>
                      <div className="mt-1 text-sm text-gray-900">{selectedEngagement.engagement_type || 'N/A'}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">Start Date</div>
                      <div className="mt-1 text-sm text-gray-900">{new Date(selectedEngagement.start_date).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase">End Date</div>
                      <div className="mt-1 text-sm text-gray-900">{new Date(selectedEngagement.end_date).toLocaleDateString()}</div>
                    </div>
                  </div>
                </div>

                {selectedEngagement.description && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Description</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-900">{selectedEngagement.description}</p>
                    </div>
                  </div>
                )}

                {selectedEngagement.materiality_consideration && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Materiality Consideration</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-900">{selectedEngagement.materiality_consideration}</p>
                    </div>
                  </div>
                )}

                {selectedEngagement.team_members && selectedEngagement.team_members.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="space-y-3">
                        {selectedEngagement.team_members.map((member) => (
                          <div key={member.id} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {member.user_details?.full_name || member.user_details?.username || 'Unknown User'}
                              </div>
                              {member.user_details?.email && (
                                <div className="text-xs text-gray-500">{member.user_details.email}</div>
                              )}
                            </div>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {member.role}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="bg-white border-t border-gray-200 px-6 py-4 rounded-b-lg flex justify-between flex-shrink-0">
                <Button
                  onClick={() => handleEditEngagement(selectedEngagement)}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Engagement
                </Button>
                <Button
                  onClick={closeViewModal}
                  variant="outline"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && engagementToDelete && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={cancelDelete}
          />

          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-4">
            <div
              className="bg-white rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-6">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Delete Engagement</h3>
                </div>

                <p className="text-gray-600 mb-6">
                  Are you sure you want to delete <strong>{engagementToDelete.name}</strong>? This action cannot be undone.
                </p>

                <div className="flex justify-end space-x-3">
                  <Button
                    variant="outline"
                    onClick={cancelDelete}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={confirmDelete}
                    className="bg-red-600 hover:bg-red-700 text-white"
                    disabled={deleteEngagementMutation.isPending}
                  >
                    {deleteEngagementMutation.isPending ? 'Deleting...' : 'Delete'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EngagementsPage;