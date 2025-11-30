import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientApi } from '../../lib/api';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import type { Client } from '../../Types/client';

const Clients: React.FC = () => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	const actionsMenuRef = useRef<HTMLDivElement>(null);
	
	// State management
	const [currentPage, setCurrentPage] = useState(1);
	const [searchTerm, setSearchTerm] = useState('');
	const [industryFilter, setIndustryFilter] = useState('');
	const [showActionsMenu, setShowActionsMenu] = useState<number | null>(null);
	const [success, setSuccess] = useState<string | null>(null);
	const [localError, setLocalError] = useState<string | null>(null);
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [showViewModal, setShowViewModal] = useState(false);
	const [selectedClient, setSelectedClient] = useState<Client | null>(null);
	const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
	
	// Fetch clients with TanStack Query
	const { data: clientsData, isLoading: clientsLoading, isError: clientsError, error: clientsErrorObj } = useQuery({
		queryKey: ['clients'],
		queryFn: clientApi.getClients,
		staleTime: 30000,
		retry: 2,
	});

	// Get clients array - safely extract from paginated response
	const clients: Client[] = Array.isArray(clientsData?.results) 
		? clientsData.results 
		: [];

	// Delete mutation
	const deleteClientMutation = useMutation({
		mutationFn: async (clientId: number) => {
			await clientApi.deleteClient(clientId.toString());
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['clients'] });
			setSuccess('Client deleted successfully!');
			setShowDeleteModal(false);
			setClientToDelete(null);
		},
		onError: (error: Error) => {
			console.error('Failed to delete client:', error);
			setLocalError(error.message || 'Failed to delete client. Please try again.');
			setShowDeleteModal(false);
			setClientToDelete(null);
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

	// Get unique industries for filter
	const uniqueIndustries = Array.from(new Set(clients.map(c => c.industry).filter(Boolean)));

	// Filtering logic
	const filteredClients = clients.filter(client => {
		const searchLower = searchTerm.toLowerCase();
		const matchesSearch = 
			client.client_name?.toLowerCase().includes(searchLower) ||
			client.company_registration_number?.toLowerCase().includes(searchLower) ||
			client.contact_email?.toLowerCase().includes(searchLower) ||
			client.primary_activity?.toLowerCase().includes(searchLower);
		
		const matchesIndustry = industryFilter === '' || client.industry === industryFilter;
		
		return matchesSearch && matchesIndustry;
	});

	// Pagination
	const itemsPerPage = 10;
	const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;
	const currentClients = filteredClients.slice(startIndex, endIndex);

	// Reset to page 1 when search/filter changes
	useEffect(() => {
		setCurrentPage(1);
	}, [searchTerm, industryFilter]);

	// Action handlers
	const handleDeleteClick = (client: Client) => {
		setClientToDelete(client);
		setShowDeleteModal(true);
		setShowActionsMenu(null);
	};

	const confirmDelete = async () => {
		if (!clientToDelete) return;
		deleteClientMutation.mutate(clientToDelete.id!);
	};

	const cancelDelete = () => {
		setShowDeleteModal(false);
		setClientToDelete(null);
	};

	const handleViewClient = (client: Client) => {
		setSelectedClient(client);
		setShowViewModal(true);
		setShowActionsMenu(null);
	};

	const handleEditClient = (client: Client) => {
		setShowActionsMenu(null);
		navigate('/admin/client-profiling', { state: { client, isEdit: true } });
	};

	const closeViewModal = () => {
		setShowViewModal(false);
		setSelectedClient(null);
	};

	const handleExportCSV = () => {
		try {
			const csvContent = [
				['Client Name', 'Registration Number', 'Industry', 'Contact Email', 'Phone', 'Annual Turnover', 'Total Employees', 'Created At'],
				...clients.map(client => [
					client.client_name,
					client.company_registration_number,
					client.industry || 'N/A',
					client.contact_email,
					client.contact_phone,
					client.annual_turnover || 'N/A',
					client.total_employees?.toString() || 'N/A',
					client.created_at ? new Date(client.created_at).toLocaleDateString() : 'N/A'
				])
			].map(row => row.join(',')).join('\n');

			const blob = new Blob([csvContent], { type: 'text/csv' });
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `clients_export_${new Date().toISOString().split('T')[0]}.csv`;
			a.click();
			window.URL.revokeObjectURL(url);
			setSuccess('Clients exported successfully!');
		} catch {
			setLocalError('Failed to export clients. Please try again.');
		}
	};

	const formatCurrency = (value: string | null | undefined) => {
		if (!value) return 'N/A';
		return new Intl.NumberFormat('en-UG', {
			style: 'currency',
			currency: 'UGX',
			minimumFractionDigits: 0
		}).format(parseFloat(value));
	};

	const getAcceptanceStatus = (client: Client) => {
		if (!client.acceptance) return 'Pending';
		return client.acceptance.status || 'Pending';
	};

	const getAcceptanceStatusColor = (status: string) => {
		switch (status.toLowerCase()) {
			case 'approved':
				return 'bg-green-100 text-green-800';
			case 'under review':
				return 'bg-yellow-100 text-yellow-800';
			case 'rejected':
				return 'bg-red-100 text-red-800';
			default:
				return 'bg-gray-100 text-gray-800';
		}
	};

	return (
		<div className="space-y-6 p-6">
			{/* Header Section */}
			<div className="mb-6">
				<h2 className="text-2xl font-bold text-gray-900 mb-2">Client Management</h2>
				<p className="text-gray-600">
					Manage client profiles, track information, and monitor client data.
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
			{(localError || clientsError) && (
				<div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4 flex items-start">
					<svg className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<div className="flex-1">
						<p className="text-red-800 text-sm font-medium">
							{localError || (clientsErrorObj as Error)?.message || 'An error occurred'}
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
							placeholder="Search clients..."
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
						value={industryFilter}
						onChange={(e) => setIndustryFilter(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
						disabled={clientsLoading}
					>
						<option value="">All Industries</option>
						{uniqueIndustries.map((industry) => (
							<option key={industry} value={industry}>
								{industry}
							</option>
						))}
					</select>

					<Button 
						variant="outline" 
						onClick={handleExportCSV} 
						className="flex items-center space-x-2"
						disabled={clients.length === 0}
					>
						<svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
						</svg>
						<span>Export CSV</span>
					</Button>
					
					<Button 
						className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors" 
						onClick={() => navigate('/admin/client-profiling')}
					>
						<svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
						</svg>
						<span>Add Client</span>
					</Button>
				</div>
			</div>

			{/* Loading State */}
			{clientsLoading ? (
				<div className="flex justify-center items-center py-12">
					<div className="flex flex-col items-center">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
						<p className="text-gray-600">Loading clients...</p>
					</div>
				</div>
			) : (
				<div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
					<div className="overflow-x-auto">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client Name</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Industry</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Annual Turnover</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employees</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acceptance Status</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{currentClients.length === 0 ? (
									<tr>
										<td colSpan={8} className="px-6 py-12 text-center">
											<svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
											</svg>
											<h3 className="text-lg font-medium text-gray-900 mb-2">No clients found</h3>
											<p className="text-gray-600">
												{searchTerm || industryFilter
													? 'Try adjusting your search or filter criteria'
													: 'Get started by adding your first client profile'}
											</p>
										</td>
									</tr>
								) : (
									currentClients.map((client) => (
										<tr key={client.id} className="hover:bg-gray-50">
											<td className="px-6 py-4">
												<div className="text-sm font-medium text-gray-900">{client.client_name}</div>
												<div className="text-sm text-gray-500">{client.company_registration_number}</div>
											</td>
											<td className="px-6 py-4">
												<div className="text-sm text-gray-900">{client.industry || 'N/A'}</div>
												<div className="text-sm text-gray-500">{client.ownership_nature || 'N/A'}</div>
											</td>
											<td className="px-6 py-4">
												<div className="text-sm text-gray-900">{client.contact_email}</div>
												<div className="text-sm text-gray-500">{client.contact_phone}</div>
											</td>
											<td className="px-6 py-4">
												<div className="text-sm text-gray-900">{client.tax_identification_number}</div>
												<div className="text-sm text-gray-500">
													{client.date_of_incorporation 
														? new Date(client.date_of_incorporation).toLocaleDateString()
														: 'N/A'}
												</div>
											</td>
											<td className="px-6 py-4">
												<div className="text-sm text-gray-900">{formatCurrency(client.annual_turnover)}</div>
												<div className="text-sm text-gray-500">FY End: {client.financial_year_end || 'N/A'}</div>
											</td>
											<td className="px-6 py-4">
												<div className="text-sm text-gray-900">{client.total_employees || 'N/A'}</div>
												<div className="text-sm text-gray-500">{formatCurrency(client.gross_assets)}</div>
											</td>
											<td className="px-6 py-4">
												<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getAcceptanceStatusColor(getAcceptanceStatus(client))}`}>
													{getAcceptanceStatus(client)}
												</span>
											</td>
											<td className="px-6 py-4 text-sm font-medium">
												<div className="flex items-center space-x-2">
													<div className="relative" ref={showActionsMenu === client.id ? actionsMenuRef : null}>
														<button
															className="p-1 rounded-full hover:bg-gray-200 focus:outline-none"
															onClick={() => setShowActionsMenu(showActionsMenu === client.id ? null : client.id || null)}
															aria-label="More actions"
														>
															<svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
																<circle cx="4" cy="10" r="2" />
																<circle cx="10" cy="10" r="2" />
																<circle cx="16" cy="10" r="2" />
															</svg>
														</button>
														{showActionsMenu === client.id && (
															<div className="absolute right-0 w-48 bg-white border border-gray-200 rounded-md shadow-xl z-50 top-full mt-1">
																<div className="py-1">
																	<button
																		className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
																		onClick={() => handleViewClient(client)}
																	>
																		<svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																			<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
																			<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
																		</svg>
																		View Client
																	</button>
																	<button
																		className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
																		onClick={() => handleEditClient(client)}
																	>
																		<svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																			<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
																		</svg>
																		Edit Client
																	</button>
																	<button
																		className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
																		onClick={() => {
																			setShowActionsMenu(null);
																			navigate('/admin/client-acceptance-form', { state: { client } });
																		}}
																	>
																		<svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																			<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
																		</svg>
																		Client Acceptance
																	</button>
																	<hr className="my-1 border-gray-200" />
																	<button
																		className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
																		onClick={() => handleDeleteClick(client)}
																	>
																		<svg className="w-4 h-4 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																			<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
																		</svg>
																		Delete Client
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
									<span className="sr-only">Previous</span>
									<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
									</svg>
								</button>
								
								{[...Array(totalPages)].map((_, index) => (
									<button
										key={index}
										onClick={() => setCurrentPage(index + 1)}
										className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors ${
											currentPage === index + 1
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

			{/* View Client Modal */}
			{showViewModal && selectedClient && (
				<>
					<div 
						className="fixed inset-0 bg-black/30 z-40"
						onClick={closeViewModal}
					/>
					
					<div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-5xl px-4 max-h-[90vh]">
						<div 
							className="bg-white rounded-lg shadow-2xl max-h-full flex flex-col"
							onClick={(e) => e.stopPropagation()}
						>
							{/* Header */}
							<div className="bg-white border-b border-gray-200 px-6 py-4 rounded-t-lg flex-shrink-0">
								<div className="flex items-center justify-between">
									<div>
										<h3 className="text-xl font-bold text-gray-900">{selectedClient.client_name}</h3>
										<p className="text-sm text-gray-500 mt-1">Complete Client Profile</p>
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

							{/* Content - Scrollable Area */}
							<div className="px-6 py-6 space-y-8 overflow-y-auto flex-1" style={{ maxHeight: 'calc(90vh - 180px)' }}>
								{/* Basic Information Section */}
								<div>
									<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
										<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
										</svg>
										Basic Information
									</h4>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Client Name</div>
											<div className="mt-1 text-sm text-gray-900 font-medium">{selectedClient.client_name}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Registration Number</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.company_registration_number}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Tax ID (TIN)</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.tax_identification_number}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Industry</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.industry || 'N/A'}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Incorporation Type</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.incorporation_type || 'N/A'}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Ownership Nature</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.ownership_nature || 'N/A'}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Date of Incorporation</div>
											<div className="mt-1 text-sm text-gray-900">
												{selectedClient.date_of_incorporation 
													? new Date(selectedClient.date_of_incorporation).toLocaleDateString('en-US', { 
														year: 'numeric', 
														month: 'long', 
														day: 'numeric' 
													})
													: 'N/A'}
											</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Created At</div>
											<div className="mt-1 text-sm text-gray-900">
												{new Date(selectedClient.created_at).toLocaleDateString('en-US', { 
													year: 'numeric', 
													month: 'long', 
													day: 'numeric' 
												})}
											</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Last Updated</div>
											<div className="mt-1 text-sm text-gray-900">
												{new Date(selectedClient.updated_at).toLocaleDateString('en-US', { 
													year: 'numeric', 
													month: 'long', 
													day: 'numeric' 
												})}
											</div>
										</div>
									</div>
								</div>

								{/* Contact Information Section */}
								<div>
									<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
										<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
										</svg>
										Contact Information
									</h4>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Email</div>
											<div className="mt-1 text-sm text-gray-900">
												<a href={`mailto:${selectedClient.contact_email}`} className="text-blue-600 hover:underline">
													{selectedClient.contact_email}
												</a>
											</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Phone</div>
											<div className="mt-1 text-sm text-gray-900">
												<a href={`tel:${selectedClient.contact_phone}`} className="text-blue-600 hover:underline">
													{selectedClient.contact_phone}
												</a>
											</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Registered Office</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.registered_office || 'N/A'}</div>
										</div>
										<div className="md:col-span-2 lg:col-span-3">
											<div className="text-xs font-medium text-gray-500 uppercase">Principal Office</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.principal_office || 'N/A'}</div>
										</div>
									</div>
								</div>

								{/* Business Activity Section */}
								<div>
									<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
										<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
										</svg>
										Business Activity
									</h4>
									<div className="bg-gray-50 p-4 rounded-lg space-y-4">
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Primary Activity</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.primary_activity || 'N/A'}</div>
										</div>
										{selectedClient.secondary_activity && (
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Secondary Activity</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.secondary_activity}</div>
											</div>
										)}
									</div>
								</div>

									{/* Additional Details Section */}
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
											</svg>
											Additional Details
										</h4>
										<div className="bg-gray-50 p-4 rounded-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Nature of Ownership</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.ownership_nature || selectedClient.nature_of_ownership || 'N/A'}</div>
											</div>
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Business Sector</div>
												<div className="mt-1 text-sm text-gray-900">{(selectedClient.business_sector || selectedClient.industry) || 'N/A'}</div>
											</div>
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Key Products / Services</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.key_products_services || 'N/A'}</div>
											</div>
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Position in Industry</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.position_in_industry || 'N/A'}</div>
											</div>
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Major Competitors</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.major_competitors || 'N/A'}</div>
											</div>
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Company Secretaries</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.company_secretaries || 'N/A'}</div>
											</div>
											<div>
												<div className="text-xs font-medium text-gray-500 uppercase">Accounting Period</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.accounting_period || 'N/A'}</div>
											</div>
											<div className="md:col-span-2 lg:col-span-3">
												<div className="text-xs font-medium text-gray-500 uppercase">Specialised Accounting Policies / Laws</div>
												<div className="mt-1 text-sm text-gray-900">{selectedClient.specialised_accounting_policies || selectedClient.specialised_laws_regulations || 'N/A'}</div>
											</div>
										</div>
									</div>

									{/* Financial Information Section */}
								<div>
									<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
										<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
										</svg>
										Financial Information
									</h4>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-lg">
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Annual Turnover</div>
											<div className="mt-1 text-sm text-gray-900 font-semibold">{formatCurrency(selectedClient.annual_turnover)}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Gross Assets</div>
											<div className="mt-1 text-sm text-gray-900 font-semibold">{formatCurrency(selectedClient.gross_assets)}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Annual Expense</div>
											<div className="mt-1 text-sm text-gray-900 font-semibold">{formatCurrency(selectedClient.annual_expense)}</div>
										</div>
										<div>
											<div className="text-xs font-medium text-gray-500 uppercase">Total Employees</div>
											<div className="mt-1 text-sm text-gray-900 font-semibold">{selectedClient.total_employees || 'N/A'}</div>
										</div>
										<div className="md:col-span-2 lg:col-span-4">
											<div className="text-xs font-medium text-gray-500 uppercase">Financial Year End</div>
											<div className="mt-1 text-sm text-gray-900">{selectedClient.financial_year_end || 'N/A'}</div>
										</div>
									</div>
								</div>

								{/* Acceptance Status Section */}
								{selectedClient.acceptance && (
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
											</svg>
											Acceptance Status
										</h4>
										<div className="bg-gray-50 p-4 rounded-lg">
											<div className="flex items-center space-x-4">
												<span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getAcceptanceStatusColor(selectedClient.acceptance.status)}`}>
													{selectedClient.acceptance.status}
												</span>
												{selectedClient.acceptance.final_decision && (
													<div className="text-sm text-gray-900">
														<span className="font-medium">Decision:</span> {selectedClient.acceptance.final_decision}
													</div>
												)}
											</div>
										</div>
									</div>
								)}

								{/* Directors Section */}
								{selectedClient.directors.length > 0 && (
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
											</svg>
											Directors ({selectedClient.directors.length})
										</h4>
										<div className="space-y-3">
											{selectedClient.directors.map((director, idx) => (
												<div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
													<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Name</div>
															<div className="mt-1 text-sm text-gray-900 font-medium">{director.name}</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Address</div>
															<div className="mt-1 text-sm text-gray-900">{director.address || 'N/A'}</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Executive Responsibility</div>
															<div className="mt-1 text-sm text-gray-900">{director.executive_responsibility || 'N/A'}</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}

								{/* Shareholders Section */}
								{selectedClient.shareholders.length > 0 && (
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
											</svg>
											Shareholders ({selectedClient.shareholders.length})
										</h4>
										<div className="space-y-3">
											{selectedClient.shareholders.map((shareholder, idx) => (
												<div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
													<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Name</div>
															<div className="mt-1 text-sm text-gray-900 font-medium">{shareholder.name}</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Ownership Percentage</div>
															<div className="mt-1 text-sm text-gray-900 font-semibold">{shareholder.percent_ownership}%</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Active in Business</div>
															<div className="mt-1">
																<span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
																	shareholder.active_in_business 
																		? 'bg-green-100 text-green-800' 
																		: 'bg-gray-100 text-gray-800'
																}`}>
																	{shareholder.active_in_business ? 'Yes' : 'No'}
																</span>
															</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}

								{/* Key Management Section */}
								{selectedClient.key_management.length > 0 && (
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
											</svg>
											Key Management Personnel ({selectedClient.key_management.length})
										</h4>
										<div className="space-y-3">
											{selectedClient.key_management.map((member, idx) => (
												<div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
													<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Name</div>
															<div className="mt-1 text-sm text-gray-900 font-medium">{member.name}</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Position</div>
															<div className="mt-1 text-sm text-gray-900">{member.position || 'N/A'}</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}

								{/* Related Parties Section */}
								{selectedClient.related_parties.length > 0 && (
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
											</svg>
											Related Parties ({selectedClient.related_parties.length})
										</h4>
										<div className="space-y-3">
											{selectedClient.related_parties.map((party, idx) => (
												<div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
													<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Name</div>
															<div className="mt-1 text-sm text-gray-900 font-medium">{party.name}</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Relationship</div>
															<div className="mt-1 text-sm text-gray-900">{party.relationship || 'N/A'}</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}

								{/* Competitors Section */}
								{selectedClient.competitors.length > 0 && (
									<div>
										<h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
											<svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
											</svg>
											Competitors ({selectedClient.competitors.length})
										</h4>
										<div className="space-y-3">
											{selectedClient.competitors.map((competitor, idx) => (
												<div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
													<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Name</div>
															<div className="mt-1 text-sm text-gray-900 font-medium">{competitor.name}</div>
														</div>
														<div>
															<div className="text-xs font-medium text-gray-500 uppercase">Market Position</div>
															<div className="mt-1 text-sm text-gray-900">{competitor.position || 'N/A'}</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}
							</div>

							{/* Footer */}
							<div className="bg-white border-t border-gray-200 px-6 py-4 rounded-b-lg flex justify-between flex-shrink-0">
								<Button
									onClick={() => handleEditClient(selectedClient)}
									className="bg-blue-600 hover:bg-blue-700 text-white"
								>
									<svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
									</svg>
									Edit Client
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
									<div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
										<svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
										</svg>
									</div>
									<h3 className="text-lg font-medium text-gray-900">Delete Client</h3>
								</div>
								
								<p className="text-gray-600 mb-6">
									Are you sure you want to delete <strong>{clientToDelete.client_name}</strong>? This action cannot be undone.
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
										disabled={deleteClientMutation.isPending}
									>
										{deleteClientMutation.isPending ? 'Deleting...' : 'Delete'}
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

export default Clients;
