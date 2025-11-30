import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../hooks/useAuth';
import type { SMPFirm } from '../../Types/auth';

interface SMPFormData {
  name: string;
  license_number: string;
  address: string;
  po_box: string; 
  firm_certificate?: File | null; 
  contact_email: string;
  contact_phone: string;
  country: string;
}

const SMPAdminAccountsPage = () => {
  const navigate = useNavigate();
  const { 
    firms, 
    firmsLoading, 
    firmsError, 
    fetchFirms, 
    updateFirm,
    deleteFirm
  } = useAuth();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certificateUrl, setCertificateUrl] = useState<string | null>(null);
  const [pdfLoadError, setPdfLoadError] = useState(false);
  const [selectedFirm, setSelectedFirm] = useState<SMPFirm | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  
  const editFileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<SMPFormData>({
    name: '',
    license_number: '',
    address: '',
    po_box: '', 
    firm_certificate: null, 
    contact_email: '',
    contact_phone: '',
    country: 'Uganda'
  });

  useEffect(() => {
    fetchFirms();
  }, [fetchFirms]);

  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    if (submitSuccess && !showEditModal && !showDeleteModal) {
      const timer = setTimeout(() => {
        setSubmitSuccess(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitSuccess, showEditModal, showDeleteModal]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate PDF file
      if (file.type !== 'application/pdf') {
        setSubmitError('Please select a PDF file');
        setTimeout(() => setSubmitError(null), 3000);
        return;
      }
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setSubmitError('File size must be less than 5MB');
        setTimeout(() => setSubmitError(null), 3000);
        return;
      }
      setFormData({
        ...formData,
        firm_certificate: file
      });
    }
  };

  const removeFile = () => {
    setFormData({
      ...formData,
      firm_certificate: null
    });
    if (editFileInputRef.current) editFileInputRef.current.value = '';
  };

  // Helper function to extract filename from URL
  const getFilenameFromUrl = (url: string) => {
    try {
      const urlParts = url.split('/');
      const filename = urlParts[urlParts.length - 1];
      // Decode URI component to handle encoded characters
      return decodeURIComponent(filename);
    } catch {
      return 'Certificate.pdf';
    }
  };

  const handleViewCertificate = (certificateUrl: string) => {
    setCertificateUrl(certificateUrl);
    setPdfLoadError(false);
    setShowCertificateModal(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFirm) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);
    
    const submitData = {
      ...formData,
      po_box: formData.po_box || undefined,
      firm_certificate: formData.firm_certificate || undefined
    };
    
    const result = await updateFirm(selectedFirm.id, submitData);
    
    if (result.success) {
      setSubmitSuccess('SMP Account updated successfully!');
      setTimeout(() => {
        setShowEditModal(false);
        setSelectedFirm(null);
        resetForm();
      }, 2000);
    } else {
      setSubmitError(result.error || 'Failed to update SMP account. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  const handleDelete = async () => {
    if (!selectedFirm) return;

    setIsSubmitting(true);
    setSubmitError(null);
    
    const result = await deleteFirm(selectedFirm.id);
    
    if (result.success) {
      setSubmitSuccess('SMP Account deleted successfully!');
      setTimeout(() => {
        setShowDeleteModal(false);
        setSelectedFirm(null);
      }, 1500);
    } else {
      setSubmitError(result.error || 'Failed to delete SMP account. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      license_number: '',
      address: '',
      po_box: '',
      firm_certificate: null,
      contact_email: '',
      contact_phone: '',
      country: 'Uganda'
    });
    setSubmitError(null);
    if (editFileInputRef.current) editFileInputRef.current.value = '';
  };

  const closeModal = () => {
    setShowEditModal(false);
    setShowViewModal(false);
    setShowDeleteModal(false);
    setSelectedFirm(null);
    resetForm();
  };

  const openViewModal = (firm: SMPFirm) => {
    setSelectedFirm(firm);
    setShowViewModal(true);
    setOpenMenuId(null);
  };

  const openEditModal = (firm: SMPFirm) => {
    setSelectedFirm(firm);
    setFormData({
      name: firm.name,
      license_number: firm.license_number,
      address: firm.address,
      po_box: firm.po_box || '',
      firm_certificate: null, 
      contact_email: firm.contact_email,
      contact_phone: firm.contact_phone,
      country: firm.country
    });
    setShowEditModal(true);
    setOpenMenuId(null);
  };

  const openDeleteModal = (firm: SMPFirm) => {
    setSelectedFirm(firm);
    setShowDeleteModal(true);
    setOpenMenuId(null);
  };

  const toggleMenu = (e: React.MouseEvent, firmId: string) => {
    e.stopPropagation();
    setOpenMenuId(openMenuId === firmId ? null : firmId);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const itemsPerPage = 5;
  
  // Updated search to include P.O. Box
  const filteredFirms = firms.filter(firm => {
    const searchLower = searchTerm.toLowerCase();
    return (
      (firm.name?.toLowerCase() || '').includes(searchLower) ||
      (firm.contact_email?.toLowerCase() || '').includes(searchLower) ||
      (firm.license_number?.toLowerCase() || '').includes(searchLower) ||
      (firm.address?.toLowerCase() || '').includes(searchLower) ||
      (firm.po_box?.toLowerCase() || '').includes(searchLower) || 
      (firm.contact_phone?.toLowerCase() || '').includes(searchLower) ||
      (firm.country?.toLowerCase() || '').includes(searchLower)
    );
  });

  const totalPages = Math.ceil(filteredFirms.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFirms = filteredFirms.slice(startIndex, endIndex);

  const countries = ['Uganda'];

  return (
    <div className="space-y-6 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Firm Accounts</h2>
        <p className="text-gray-600">
          Manage Small and Medium-sized Practice (SMP) firm accounts and their administrators.
        </p>
      </div>

      {firmsError && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex items-start">
            <svg className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-medium text-red-800">Error loading firms</p>
              <p className="text-sm text-red-700">{firmsError}</p>
            </div>
          </div>
        </div>
      )}

      {submitSuccess && !showEditModal && !showDeleteModal && (
        <div className="mb-4 bg-green-50 border border-green-200 rounded-md p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <svg className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm font-medium text-green-800">{submitSuccess}</p>
            </div>
            <button 
              onClick={() => setSubmitSuccess(null)}
              className="text-green-600 hover:text-green-800"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search SMP accounts..."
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
        
        <div className="flex items-center space-x-2">
  <Button 
    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors" 
    onClick={() => navigate('/admin/firms/add')}
  >
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
    <span>Register New Firm Account</span>
  </Button>
</div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Firm Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">License Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">P.O. Box</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Country</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Certificate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {firmsLoading ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex flex-col justify-center items-center">
                      <svg className="animate-spin h-8 w-8 text-blue-600 mb-3" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <p className="text-sm font-medium">Loading SMP accounts...</p>
                    </div>
                  </td>
                </tr>
              ) : currentFirms.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <p className="text-gray-500 font-medium">
                      {searchTerm ? 'No SMP accounts found matching your search' : 'No SMP accounts found'}
                    </p>
                    {!searchTerm && (
                      <p className="text-sm text-gray-400 mt-1">Get started by registering a new SMP account</p>
                    )}
                  </td>
                </tr>
              ) : (
                currentFirms.map((firm) => (
                  <tr key={firm.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{firm.name}</div>
                          <div className="text-sm text-gray-500">{firm.address}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{firm.license_number}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{firm.contact_email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{firm.contact_phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{firm.po_box || '-'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{firm.country}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {firm.firm_certificate ? (
                        <button
                          onClick={() => handleViewCertificate(firm.firm_certificate!)}
                          className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-md bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors max-w-xs"
                          title={getFilenameFromUrl(firm.firm_certificate)}
                        >
                          <svg className="h-3 w-3 mr-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="truncate">{getFilenameFromUrl(firm.firm_certificate)}</span>
                        </button>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="relative">
                        <button
                          onClick={(e) => toggleMenu(e, firm.id)}
                          className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100 transition-colors"
                        >
                          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                        
                        {openMenuId === firm.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <div className="py-1">
                              <button
                                onClick={() => openViewModal(firm)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center transition-colors"
                              >
                                <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                View Details
                              </button>
                              <button
                                onClick={() => openEditModal(firm)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center transition-colors"
                              >
                                <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Edit
                              </button>
                              <button
                                onClick={() => openDeleteModal(firm)}
                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center transition-colors"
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
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {filteredFirms.length > 0 && !firmsLoading && (
        <div className="flex items-center justify-between">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                <span className="font-medium">{Math.min(endIndex, filteredFirms.length)}</span> of{' '}
                <span className="font-medium">{filteredFirms.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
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
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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

      {/* Certificate Preview Modal */}
      {showCertificateModal && certificateUrl && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => {
              setShowCertificateModal(false);
              setCertificateUrl(null);
              setPdfLoadError(false);
            }}
          />
          
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-4xl h-[90vh] px-4">
            <div 
              className="bg-white rounded-lg shadow-2xl h-full flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-lg font-bold text-gray-900">Certificate Preview</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <a
                    href={certificateUrl}
                    download
                    className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                  >
                    <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download
                  </a>
                  <a
                    href={certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                  >
                    <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Open
                  </a>
                  <button
                    onClick={() => {
                      setShowCertificateModal(false);
                      setCertificateUrl(null);
                      setPdfLoadError(false);
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="flex-1 p-4 overflow-hidden bg-gray-50">
                {pdfLoadError ? (
                  <div className="flex flex-col items-center justify-center h-full space-y-4">
                    <svg className="h-20 w-20 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <div className="text-center">
                      <p className="text-lg font-medium text-gray-900 mb-2">Preview not available</p>
                      <p className="text-sm text-gray-600 mb-4">This PDF cannot be displayed in the browser.</p>
                      <div className="flex gap-3 justify-center">
                        <a
                          href={certificateUrl}
                          download
                          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                        >
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Download PDF
                        </a>
                        <a
                          href={certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                        >
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Open in New Tab
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <embed
                    src={`${certificateUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                    type="application/pdf"
                    className="w-full h-full rounded"
                    onError={() => setPdfLoadError(true)}
                  />
                )}
              </div>
              
              <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
                <p className="text-sm text-gray-600 truncate">
                  <span className="font-medium">File:</span> {getFilenameFromUrl(certificateUrl)}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* View Modal */}
      {showViewModal && selectedFirm && (
        <>
          <div 
            className="fixed inset-0 bg-black/30 z-40"
            onClick={closeModal}
          />
          
          <div className="fixed left-1/2 top-20 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
            <div 
              className="bg-white rounded-lg shadow-2xl max-h-[calc(100vh-6rem)] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-8 py-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">SMP Account Details</h2>
                  <button
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Firm Name</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.name}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">License Number</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.license_number}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Physical Address</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.address}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">P.O. Box</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.po_box || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Contact Email</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.contact_email}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Contact Phone</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.contact_phone}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Country</label>
                      <p className="text-base font-semibold text-gray-900">{selectedFirm.country}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Created Date</label>
                      <p className="text-base font-semibold text-gray-900">{formatDate(selectedFirm.created_at)}</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-medium text-gray-500 mb-2">Firm Certificate</label>
                    {selectedFirm.firm_certificate ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewCertificate(selectedFirm.firm_certificate!)}
                          className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                        >
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          Preview Certificate
                        </button>
                        <a 
                          href={selectedFirm.firm_certificate} 
                          download
                          className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                        >
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Download
                        </a>
                      </div>
                    ) : (
                      <p className="text-base font-semibold text-gray-900">No certificate uploaded</p>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-end mt-6 pt-6 border-t">
                  <Button
                    onClick={closeModal}
                    className="bg-gray-600 hover:bg-gray-700"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedFirm && (
        <>
          <div 
            className="fixed inset-0 bg-black/30 z-40"
            onClick={closeModal}
          />
          
          <div className="fixed left-1/2 top-20 -translate-x-1/2 z-50 w-full max-w-3xl px-4">
            <div 
              className="bg-white rounded-lg shadow-2xl max-h-[calc(100vh-6rem)] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-8 py-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Edit SMP Account</h2>
                  <p className="text-sm text-gray-600 mt-1">Update the information for {selectedFirm.name}</p>
                </div>
                
                {submitSuccess && (
                  <div className="mb-4 bg-green-50 border border-green-200 rounded-md p-4 animate-fade-in">
                    <div className="flex items-start">
                      <svg className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm font-medium text-green-800">{submitSuccess}</p>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4 animate-fade-in">
                    <div className="flex items-start">
                      <svg className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm font-medium text-red-800">{submitError}</p>
                    </div>
                  </div>
                )}
                
                <form onSubmit={handleEditSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">SMP Firm Details</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Firm Name <span className="text-red-500">*</span>
                        </label>
                        <Input 
                          type="text" 
                          name="name" 
                          placeholder="Enter firm name"
                          value={formData.name} 
                          onChange={handleInputChange} 
                          required 
                          disabled={isSubmitting}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          License Number <span className="text-red-500">*</span>
                        </label>
                        <Input 
                          type="text" 
                          name="license_number" 
                          placeholder="Enter license number"
                          value={formData.license_number} 
                          onChange={handleInputChange} 
                          required 
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Physical Address <span className="text-red-500">*</span>
                        </label>
                        <Input 
                          type="text" 
                          name="address" 
                          placeholder="Enter physical address"
                          value={formData.address} 
                          onChange={handleInputChange} 
                          required 
                          disabled={isSubmitting}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          P.O. Box
                        </label>
                        <Input 
                          type="text" 
                          name="po_box" 
                          placeholder="Enter P.O. Box (optional)"
                          value={formData.po_box} 
                          onChange={handleInputChange} 
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Firm Certificate (PDF)
                        {selectedFirm.firm_certificate && (
                          <span className="ml-2 text-xs text-gray-500">
                            Current certificate on file
                          </span>
                        )}
                      </label>
                      <div className="space-y-2">
                        <input
                          ref={editFileInputRef}
                          type="file"
                          accept="application/pdf"
                          onChange={handleFileChange}
                          disabled={isSubmitting}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                        {formData.firm_certificate && (
                          <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-md">
                            <span className="text-sm text-blue-900 flex items-center">
                              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              {formData.firm_certificate.name}
                            </span>
                            <button
                              type="button"
                              onClick={removeFile}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        )}
                        <p className="text-xs text-gray-500">Upload new certificate to replace existing (PDF only, max 5MB)</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contact Email <span className="text-red-500">*</span>
                        </label>
                        <Input 
                          type="email" 
                          name="contact_email" 
                          placeholder="Enter contact email"
                          value={formData.contact_email} 
                          onChange={handleInputChange} 
                          required 
                          disabled={isSubmitting}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contact Phone Number <span className="text-red-500">*</span>
                        </label>
                        <Input 
                          type="tel" 
                          name="contact_phone" 
                          placeholder="Enter phone number"
                          value={formData.contact_phone} 
                          onChange={handleInputChange} 
                          required 
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country <span className="text-red-500">*</span>
                      </label>
                      <select 
                        name="country" 
                        value={formData.country} 
                        onChange={handleInputChange} 
                        required 
                        disabled={isSubmitting}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {countries.map((country) => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-between space-x-3 pt-6 border-t">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={closeModal}
                      disabled={isSubmitting}
                      className="border-red-500 text-red-600 hover:bg-red-50"
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-yellow-400" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span className="text-yellow-400 font-semibold">Updating...</span>
                        </span>
                      ) : (
                        <span className="text-yellow-400 font-semibold">Update SMP Account</span>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedFirm && (
        <>
          <div 
            className="fixed inset-0 bg-black/30 z-40"
            onClick={closeModal}
          />
          
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-4">
            <div 
              className="bg-white rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-8 py-6">
                <div className="mb-6">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
                    <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 text-center">Delete SMP Account</h2>
                  <p className="text-gray-600 text-center mt-2">
                    Are you sure you want to delete <strong className="text-gray-900">{selectedFirm.name}</strong>?
                  </p>
                  <p className="text-sm text-red-600 text-center mt-2 font-medium">
                    This action cannot be undone and will permanently remove all associated data.
                  </p>
                </div>
                
                {submitError && (
                  <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4 animate-fade-in">
                    <div className="flex items-start">
                      <svg className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm font-medium text-red-800">{submitError}</p>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closeModal}
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleDelete}
                    disabled={isSubmitting}
                    className="flex-1 bg-red-600 hover:bg-red-700"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Deleting...
                      </span>
                    ) : (
                      'Delete Account'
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

export default SMPAdminAccountsPage;