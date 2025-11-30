import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientAcceptanceApi } from '../../lib/api';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import type { ClientAcceptanceAPIResponse } from '../preparer/client-acceptance/types';

const PreEngagementModule: React.FC = () => {
  // Fetch client acceptances using TanStack Query
  const queryClient = useQueryClient();
  
  const { data: clientAcceptancesData, isLoading: clientsLoading, error: clientsError } = useQuery({
    queryKey: ['clientAcceptances'],
    queryFn: clientAcceptanceApi.getClientAcceptances,
  });

  const clientAcceptances = clientAcceptancesData?.results || [];
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [success, setSuccess] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showActionsMenu, setShowActionsMenu] = useState<number | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<ClientAcceptanceAPIResponse | null>(null);
  const [clientToAction, setClientToAction] = useState<ClientAcceptanceAPIResponse | null>(null);
  const [actionJustification, setActionJustification] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const actionsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(event.target as Node)) {
        setShowActionsMenu(null);
      }
    };

    if (showActionsMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showActionsMenu]);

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

  // Approve mutation
  const approveMutation = useMutation({
    mutationFn: (data: { id: number; justification?: string }) => 
      clientAcceptanceApi.approveClientAcceptance(data.id, {
        decision_justification: data.justification
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientAcceptances'] });
      setSuccess(`Client acceptance for "${clientToAction?.client_details?.client_name || 'Unknown'}" approved successfully!`);
      setShowApproveModal(false);
      setClientToAction(null);
      setActionJustification('');
      setIsSubmitting(false);
    },
    onError: (error: Error) => {
      setLocalError(error.message || 'Failed to approve client acceptance');
      setIsSubmitting(false);
    },
  });

  // Reject mutation
  const rejectMutation = useMutation({
    mutationFn: (data: { id: number; justification: string }) => 
      clientAcceptanceApi.rejectClientAcceptance(data.id, {
        decision_justification: data.justification
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientAcceptances'] });
      setSuccess(`Client acceptance for "${clientToAction?.client_details?.client_name || 'Unknown'}" rejected successfully!`);
      setShowRejectModal(false);
      setClientToAction(null);
      setActionJustification('');
      setIsSubmitting(false);
    },
    onError: (error: Error) => {
      setLocalError(error.message || 'Failed to reject client acceptance');
      setIsSubmitting(false);
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => 
      clientAcceptanceApi.deleteClientAcceptance(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientAcceptances'] });
      setSuccess(`Client acceptance "${clientToDelete?.client_details?.client_name || 'Unknown'}" deleted successfully!`);
      setIsSubmitting(false);
    },
    onError: (error: Error) => {
      setLocalError(error.message || 'Failed to delete client acceptance');
      setIsSubmitting(false);
    },
  });

  const getStatusColor = (status: string | undefined) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-800';
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getRiskColor = (risk: string | undefined) => {
    if (!risk) return 'bg-gray-100 text-gray-800';
    switch (risk) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewClient = (client: ClientAcceptanceAPIResponse) => {

  // Navigate to details page
    window.location.href = `/admin/pre-engagement/${client.id}`;
    setShowActionsMenu(null);
  };

  const handleEditClient = (client: ClientAcceptanceAPIResponse) => {

    setShowActionsMenu(null);
    // TODO: Navigate to edit form or open edit modal
    setLocalError(null);
    setSuccess(`Edit functionality for "${client.client_details?.client_name || 'Unknown'}" to be implemented`);
  };

  const handleDeleteClick = (client: ClientAcceptanceAPIResponse) => {
    setClientToDelete(client);
    setShowDeleteModal(true);
    setShowActionsMenu(null);
  };

  const confirmDelete = async () => {
    if (!clientToDelete) return;

    setIsSubmitting(true);
    setShowDeleteModal(false);
    
    deleteMutation.mutate(clientToDelete.id);
    setClientToDelete(null);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setClientToDelete(null);
  };

  const handleApproveClient = (client: ClientAcceptanceAPIResponse) => {
    setClientToAction(client);
    setShowApproveModal(true);
    setShowActionsMenu(null);
  };

  const handleRejectClient = (client: ClientAcceptanceAPIResponse) => {
    setClientToAction(client);
    setShowRejectModal(true);
    setShowActionsMenu(null);
  };

  const confirmApprove = async () => {
    if (!clientToAction) return;
    
    setIsSubmitting(true);
    approveMutation.mutate({
      id: clientToAction.id,
      justification: actionJustification || undefined
    });
  };

  const confirmReject = async () => {
    if (!clientToAction) return;
    
    // Validation: Rejection reason is required
    if (!actionJustification.trim()) {
      setLocalError('Rejection reason is required');
      return;
    }
    
    setIsSubmitting(true);
    rejectMutation.mutate({
      id: clientToAction.id,
      justification: actionJustification
    });
  };

  const cancelApprove = () => {
    setShowApproveModal(false);
    setClientToAction(null);
    setActionJustification('');
  };

  const cancelReject = () => {
    setShowRejectModal(false);
    setClientToAction(null);
    setActionJustification('');
    setLocalError(null);
  };



  const itemsPerPage = 5;
  const filteredClients = clientAcceptances.filter(c =>
    c.client_details &&
    c.client_details.client_name &&
    c.client_details.client_name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentClients = filteredClients.slice(startIndex, endIndex);

  const displayError = localError || (clientsError ? 'Failed to load client acceptances' : null);

  return (
    <div className="space-y-6 p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Pre-Engagement</h2>
          <p className="text-gray-600">Manage your client acceptance proposals and initial engagement steps.</p>
        </div>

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

        {displayError && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4 flex items-start">
            <svg className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="flex-1">
              <p className="text-red-800 text-sm font-medium">{displayError}</p>
            </div>
            <button onClick={() => setLocalError(null)} className="text-red-600 hover:text-red-800 transition-colors">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search by client name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {clientsLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-600">Loading client acceptances...</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prepared Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prepared By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentClients.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                        {searchQuery ? 'No client acceptances found matching your search' : 'No client acceptances found'}
                      </td>
                    </tr>
                  ) : (
                    currentClients.map((client) => (
                      <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8">
                              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                                <span className="text-sm font-medium text-white">
                                  {client.client_details?.client_name?.[0] || 'C'}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{client.client_details?.client_name || 'Unknown'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(client.status)}`}>
                            {client.status || 'Draft'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(client.overall_client_risk)}`}>
                            {client.overall_client_risk || 'N/A'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(client.prepared_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {client?.prepared_by_details?.full_name || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <div className="relative" ref={showActionsMenu === client.id ? actionsMenuRef : null}>
                              <button
                                onClick={() => setShowActionsMenu(showActionsMenu === client.id ? null : client.id)}
                                className="p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                              >
                                <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                </svg>
                              </button>
                              
                              {showActionsMenu === client.id && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20 border border-gray-200">
                                  <div className="py-1">
                                    <button
                                      onClick={() => handleViewClient(client)}
                                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left transition-colors"
                                    >
                                      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                      </svg>
                                      View Details
                                    </button>
                                    <button
                                      onClick={() => handleEditClient(client)}
                                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left transition-colors"
                                    >
                                      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                      </svg>
                                      Edit
                                    </button>
                                    {client.status === "Under Review" && (
                                      <>
                                        <button
                                          onClick={() => handleApproveClient(client)}
                                          className="flex items-center px-4 py-2 text-sm text-green-700 hover:bg-green-50 w-full text-left transition-colors"
                                        >
                                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                          </svg>
                                          Approve
                                        </button>
                                        <button
                                          onClick={() => handleRejectClient(client)}
                                          className="flex items-center px-4 py-2 text-sm text-orange-700 hover:bg-orange-50 w-full text-left transition-colors"
                                        >
                                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                          </svg>
                                          Reject
                                        </button>
                                      </>
                                    )}
                                    <button
                                      onClick={() => handleDeleteClick(client)}
                                      className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left transition-colors"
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

        {filteredClients.length > 0 && (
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
                  <span className="font-medium">{Math.min(endIndex, filteredClients.length)}</span> of{' '}
                  <span className="font-medium">{filteredClients.length}</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors ${
                        currentPage === index + 1
                          ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                          : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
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
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* View Client Acceptance Modal removed. Navigation will be added in next step. */}
        {/* View Client Acceptance Modal removed. Navigation will be added in next step. */}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && clientToDelete && (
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
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                      <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h3 className="ml-3 text-lg font-semibold text-gray-900">Delete Client Acceptance</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete the client acceptance for <span className="font-semibold">{clientToDelete.client_details?.client_name || 'Unknown'}</span>? This action cannot be undone.
                  </p>

                  <div className="flex justify-end space-x-3">
                    <Button
                      onClick={cancelDelete}
                      disabled={isSubmitting}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={confirmDelete}
                      disabled={isSubmitting}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Deleting...
                        </>
                      ) : (
                        'Delete'
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Approve Confirmation Modal */}
        {showApproveModal && clientToAction && (
          <>
            <div 
              className="fixed inset-0 bg-black/30 z-40"
              onClick={cancelApprove}
            />
            
            <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-4">
              <div 
                className="bg-white rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-6 py-6">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="ml-3 text-lg font-semibold text-gray-900">Approve Client Acceptance</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    Are you sure you want to approve the client acceptance for <span className="font-semibold">{clientToAction.client_details?.client_name || 'Unknown'}</span>?
                  </p>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Approval Notes (Optional)
                    </label>
                    <textarea
                      value={actionJustification}
                      onChange={(e) => setActionJustification(e.target.value)}
                      placeholder="Enter any additional notes or justification for this approval..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      rows={4}
                    />
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button
                      onClick={cancelApprove}
                      disabled={isSubmitting}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={confirmApprove}
                      disabled={isSubmitting}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Approving...
                        </>
                      ) : (
                        'Approve'
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Reject Confirmation Modal */}
        {showRejectModal && clientToAction && (
          <>
            <div 
              className="fixed inset-0 bg-black/30 z-40"
              onClick={cancelReject}
            />
            
            <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-4">
              <div 
                className="bg-white rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-6 py-6">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                      <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="ml-3 text-lg font-semibold text-gray-900">Reject Client Acceptance</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    Are you sure you want to reject the client acceptance for <span className="font-semibold">{clientToAction.client_details?.client_name || 'Unknown'}</span>?
                  </p>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rejection Reason <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={actionJustification}
                      onChange={(e) => setActionJustification(e.target.value)}
                      placeholder="Enter the reason for rejecting this client acceptance..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      rows={4}
                      required
                    />
                    {!actionJustification.trim() && (
                      <p className="mt-2 text-sm text-gray-500">
                        A rejection reason is required
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button
                      onClick={cancelReject}
                      disabled={isSubmitting}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={confirmReject}
                      disabled={isSubmitting || !actionJustification.trim()}
                      className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Rejecting...
                        </>
                      ) : (
                        'Reject'
                      )}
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

export default PreEngagementModule;