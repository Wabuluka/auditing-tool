// My Workspace Page - Shared by Preparer and Reviewer
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useWorkspace } from '../../hooks/useWorkspace';
import type { MyAssignment, WorkStatus, WorkflowStage } from '../../Types/workspace';
import { WORKFLOW_STAGES, WORK_STATUS_CONFIG } from '../../Types/workspace';
import { Upload, FileText, Clock, User } from 'lucide-react';

const MyWorkspacePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Get user role for workspace filtering
  const userRole = user?.role === 'Preparer' ? 'preparer' as const : 
                  user?.role === 'Reviewer' ? 'reviewer' as const : 'preparer' as const;
  
  const { 
    assignments, 
    metrics, 
    isLoading, 
    filters, 
    updateFilters 
  } = useWorkspace(userRole, user?.id || 'current-user');

  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'pending'>('active');
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<MyAssignment | null>(null);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadDescription, setUploadDescription] = useState('');

  // Filter assignments by tab
  const filteredAssignments = useMemo(() => {
    switch (activeTab) {
      case 'active':
        return assignments.filter(a => ['draft', 'rejected'].includes(a.status));
      case 'completed':
        return assignments.filter(a => ['approved', 'completed'].includes(a.status));
      case 'pending':
        return assignments.filter(a => ['submitted', 'under_review'].includes(a.status));
      default:
        return assignments;
    }
  }, [assignments, activeTab]);

  const getStatusBadge = (status: WorkStatus) => {
    const config = WORK_STATUS_CONFIG[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getStageBadge = (stage: WorkflowStage) => {
    const stageConfig = WORKFLOW_STAGES[stage];
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
        {stageConfig.icon} {stageConfig.name}
      </span>
    );
  };

  const getActionButton = (assignment: MyAssignment) => {
    // If user only has view rights, show view button
    if (assignment.rights === 'View Only') {
      return (
        <button
          onClick={() => navigateToWork(assignment)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
        >
          View Work
        </button>
      );
    }

    // If user has edit rights, show appropriate action buttons
    switch (assignment.status) {
      case 'draft':
        return (
          <div className="flex gap-2">
            <button
              onClick={() => navigateToWork(assignment)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
            >
              Continue Working
            </button>
            <button
              onClick={() => handleFileSubmission(assignment)}
              className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700 transition-colors flex items-center gap-1"
            >
              <Upload className="w-4 h-4" />
              Submit Files
            </button>
          </div>
        );
      case 'rejected':
        return (
          <div className="flex gap-2">
            <button
              onClick={() => navigateToWork(assignment)}
              className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm hover:bg-orange-700 transition-colors"
            >
              Revise Work
            </button>
            <button
              onClick={() => handleFileSubmission(assignment)}
              className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700 transition-colors flex items-center gap-1"
            >
              <Upload className="w-4 h-4" />
              Resubmit Files
            </button>
          </div>
        );
      case 'submitted':
      case 'under_review':
        return (
          <button
            onClick={() => navigateToWork(assignment)}
            className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-700 transition-colors"
            disabled
          >
            <Clock className="w-4 h-4 inline mr-1" />
            Under Review
          </button>
        );
      case 'approved':
        return (
          <button
            onClick={() => navigateToWork(assignment)}
            className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700 transition-colors"
          >
            View Approved Work
          </button>
        );
      default:
        return (
          <button
            onClick={() => navigateToWork(assignment)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
          >
            View Details
          </button>
        );
    }
  };

  const handleFileSubmission = (assignment: MyAssignment) => {
    setSelectedAssignment(assignment);
    setShowFileUpload(true);
    setUploadFiles([]);
    setUploadDescription('');
  };

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      setUploadFiles(Array.from(files));
    }
  };

  const handleSubmitFiles = async () => {
    if (!selectedAssignment || uploadFiles.length === 0) return;

    try {
      // Here we would normally call an API to submit files
      // For now, we'll simulate the submission
      console.log('Submitting files for assignment:', selectedAssignment.id);
      console.log('Files:', uploadFiles);
      console.log('Description:', uploadDescription);

      // Close modal and reset state
      setShowFileUpload(false);
      setSelectedAssignment(null);
      setUploadFiles([]);
      setUploadDescription('');

      // Show success message (you can replace with toast notification)
      alert('Files submitted successfully! They will be reviewed by the SMP Admin.');
      
    } catch (error) {
      console.error('Error submitting files:', error);
      alert('Error submitting files. Please try again.');
    }
  };

  const navigateToWork = (assignment: MyAssignment) => {
    // Navigate to appropriate work page based on stage
    switch (assignment.stage) {
      case 'profiling':
        navigate('/preparer/client-profiling', { 
          state: { clientId: assignment.clientId } 
        });
        break;
      case 'acceptance':
        navigate('/preparer/client-setup', { 
          state: { clientId: assignment.clientId } 
        });
        break;
      case 'planning':
        navigate('/preparer/planning', { 
          state: { clientId: assignment.clientId } 
        });
        break;
      case 'fieldwork':
        navigate('/preparer/fieldwork', { 
          state: { clientId: assignment.clientId } 
        });
        break;
      case 'reporting':
        navigate('/preparer/reporting', { 
          state: { clientId: assignment.clientId } 
        });
        break;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          My Workspace
        </h1>
        <p className="text-gray-600">
          Manage your assigned client work and track progress through workflow stages.
        </p>
      </div>

      {/* Recent Activity Notifications */}
      {assignments.some(a => ['approved', 'rejected'].includes(a.status)) && (
        <div className="bg-white rounded-lg shadow border-l-4 border-blue-500 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V7l-7-5zM8 18v-6h4v6H8zm2-8c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900">Recent Updates</h3>
              <div className="mt-2 text-sm text-gray-600">
                <ul className="space-y-1">
                  {assignments.filter(a => a.status === 'approved').slice(0, 2).map(assignment => (
                    <li key={assignment.id} className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                      <span><strong>{assignment.clientName}</strong> work has been approved</span>
                    </li>
                  ))}
                  {assignments.filter(a => a.status === 'rejected').slice(0, 2).map(assignment => (
                    <li key={assignment.id} className="flex items-center">
                      <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                      <span><strong>{assignment.clientName}</strong> work requires revision</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
                <span className="text-blue-600 font-semibold">📋</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Assignments</p>
              <p className="text-2xl font-semibold text-gray-900">{metrics.totalAssignments}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
                <span className="text-green-600 font-semibold">🔄</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active</p>
              <p className="text-2xl font-semibold text-gray-900">{metrics.activeAssignments}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-emerald-100 rounded-md flex items-center justify-center">
                <span className="text-emerald-600 font-semibold">✓</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completed This Week</p>
              <p className="text-2xl font-semibold text-gray-900">{metrics.completedThisWeek}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-red-100 rounded-md flex items-center justify-center">
                <span className="text-red-600 font-semibold">⚠️</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Overdue</p>
              <p className="text-2xl font-semibold text-gray-900">{metrics.overdueCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stage</label>
            <select
              value={filters.stage}
              onChange={(e) => updateFilters({ stage: e.target.value as 'all' | 'profiling' | 'planning' | 'fieldwork' | 'reporting' })}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Stages</option>
              {Object.entries(WORKFLOW_STAGES).map(([key, stage]) => (
                <option key={key} value={key}>{stage.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => updateFilters({ status: e.target.value as 'all' | 'not_started' | 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'completed' })}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              {Object.entries(WORK_STATUS_CONFIG).map(([key, status]) => (
                <option key={key} value={key}>{status.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input
              type="text"
              placeholder="Search clients..."
              value={filters.searchTerm}
              onChange={(e) => updateFilters({ searchTerm: e.target.value })}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex">
            <button
              onClick={() => setActiveTab('active')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'active'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Active ({assignments.filter(a => ['draft', 'rejected'].includes(a.status)).length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'pending'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pending Review ({assignments.filter(a => ['submitted', 'under_review'].includes(a.status)).length})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'completed'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Completed ({assignments.filter(a => ['approved', 'completed'].includes(a.status)).length})
            </button>
          </nav>
        </div>

        {/* Assignment List */}
        <div className="divide-y divide-gray-200">
          {filteredAssignments.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-gray-400 text-xl">📋</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
              <p className="text-gray-600">
                {activeTab === 'active' && "You don't have any active assignments at the moment."}
                {activeTab === 'pending' && "No assignments are currently pending review."}
                {activeTab === 'completed' && "You haven't completed any assignments yet."}
              </p>
            </div>
          ) : (
            filteredAssignments.map((assignment) => (
              <div key={assignment.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {assignment.clientName}
                      </h3>
                      {getStageBadge(assignment.stage)}
                      {getStatusBadge(assignment.status)}
                      {assignment.rights && (
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          assignment.rights === 'View Only' ? 'bg-gray-100 text-gray-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          <User className="w-3 h-3 mr-1" />
                          {assignment.rights}
                        </span>
                      )}
                      {assignment.isOverdue && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          ⚠️ Overdue
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-gray-500 mb-3">
                      <span>Assigned: {new Date(assignment.assignedDate).toLocaleDateString()}</span>
                      {assignment.dueDate && (
                        <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      )}
                      {assignment.assignedBy && (
                        <span>By: {assignment.assignedBy}</span>
                      )}
                      <span>Last modified: {new Date(assignment.lastModified).toLocaleDateString()}</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{assignment.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${assignment.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Status Messages */}
                    {assignment.status === 'approved' && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="ml-3">
                            <h4 className="text-sm font-medium text-green-800">Work Approved</h4>
                            <p className="text-sm text-green-700 mt-1">Your submission has been approved by the SMP Admin.</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {assignment.status === 'rejected' && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="ml-3">
                            <h4 className="text-sm font-medium text-red-800">Work Rejected</h4>
                            <p className="text-sm text-red-700 mt-1">Your submission requires revision. Please check the feedback below.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {assignment.status === 'submitted' && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <Clock className="w-5 h-5 text-blue-400" />
                          </div>
                          <div className="ml-3">
                            <h4 className="text-sm font-medium text-blue-800">Under Review</h4>
                            <p className="text-sm text-blue-700 mt-1">Your submission is being reviewed by the SMP Admin.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Admin Feedback Section */}
                    {(assignment.status === 'rejected' || assignment.status === 'approved') && assignment.hasComments && (
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          </div>
                          <div className="ml-3 flex-1">
                            <h4 className="text-sm font-medium text-gray-800">Feedback from SMP Admin</h4>
                            <div className="text-sm text-gray-600 mt-1 bg-white rounded border p-2">
                              {/* This would come from the API - showing placeholder for now */}
                              {assignment.status === 'rejected' ? 
                                'Please revise the following items: [Admin feedback would appear here]' :
                                'Good work! [Admin approval comments would appear here]'}
                            </div>
                            <div className="text-xs text-gray-500 mt-2">
                              Reviewed on {new Date(assignment.lastModified).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Comments indicator */}
                    {assignment.hasComments && (
                      <div className="flex items-center text-sm text-blue-600 mb-3">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        View feedback ({assignment.commentCount} items)
                      </div>
                    )}

                    {/* Submission info for reviewers */}
                    {assignment.submittedBy && (
                      <div className="text-sm text-gray-600 mb-3">
                        Submitted by {assignment.submittedBy} on{' '}
                        {assignment.submittedAt && new Date(assignment.submittedAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  <div className="ml-6 flex-shrink-0">
                    {getActionButton(assignment)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* File Upload Modal */}
      {showFileUpload && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Submit Files</h3>
              <button
                onClick={() => setShowFileUpload(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">
                <strong>Client:</strong> {selectedAssignment.clientName}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <strong>Stage:</strong> {WORKFLOW_STAGES[selectedAssignment.stage].name}
              </p>
            </div>

            {/* File Upload Area */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Files
              </label>
              <input
                type="file"
                multiple
                onChange={(e) => handleFileUpload(e.target.files)}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {uploadFiles.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600">Selected files:</p>
                  <ul className="text-sm text-gray-500">
                    {uploadFiles.map((file, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        {file.name} ({Math.round(file.size / 1024)} KB)
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={uploadDescription}
                onChange={(e) => setUploadDescription(e.target.value)}
                placeholder="Add any notes or comments about your submission..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowFileUpload(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitFiles}
                disabled={uploadFiles.length === 0}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Submit Files
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyWorkspacePage;