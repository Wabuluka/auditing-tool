/**
 * useWorkspaceApi Hook
 * Manages workspace data using real API endpoints
 */

import { useState, useEffect, useCallback } from 'react';
import { workspaceMembersApi, fileSubmissionsApi, commentsApi, clientApi } from '../lib/api';
import type { Client } from '../Types/client';
import type { User } from '../Types/auth';

export interface WorkspaceMember {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  role: 'preparer' | 'reviewer' | 'engagement_partner';
  availability: 'available' | 'busy' | 'unavailable';
  created_at: string;
  updated_at: string;
}

export interface FileSubmission {
  id: string;
  client_id: string;
  client_name?: string;
  submitted_by: string;
  submitted_by_name?: string;
  stage: 'profiling' | 'planning' | 'fieldwork' | 'reporting';
  files: Array<{
    id: string;
    fileName: string;
    fileType: string;
    uploadDate: string;
    description?: string;
  }>;
  status: 'pending_review' | 'approved' | 'rejected';
  submitted_date: string;
  reviewed_date?: string;
  reviewed_by?: string;
  comments?: string;
}

export interface Assignment {
  id: string;
  client_id: string;
  client_name: string;
  user_id: string;
  user_name: string;
  user_role: string;
  activity: string;
  stage: 'profiling' | 'planning' | 'fieldwork' | 'reporting';
  assigned_date: string;
  due_date: string;
  progress: number;
  status: 'assigned' | 'in_progress' | 'under_review' | 'completed';
}

export const useWorkspaceApi = () => {
  const [workspaceMembers, setWorkspaceMembers] = useState<WorkspaceMember[]>([]);
  const [fileSubmissions, setFileSubmissions] = useState<FileSubmission[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all workspace data
  const fetchWorkspaceData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const [membersResponse, submissionsResponse, clientsResponse] = await Promise.all([
        workspaceMembersApi.getMembers(),
        fileSubmissionsApi.getSubmissions(),
        clientApi.getClients(),
      ]);

      // Transform User objects to WorkspaceMember objects
      const transformedMembers = (membersResponse || []).map((user: User) => ({
        id: user.id,
        user_id: user.id,
        user_name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username,
        user_email: user.email,
        role: (user.role as 'preparer' | 'reviewer' | 'engagement_partner') || 'preparer',
        availability: 'available' as const, // Default availability
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }));

      setWorkspaceMembers(transformedMembers);
      setFileSubmissions(submissionsResponse || []);
      setClients(clientsResponse.results || clientsResponse || []);
      
      // Transform file submissions into assignments for display
      const transformedAssignments = (submissionsResponse || []).map((submission: FileSubmission) => ({
        id: submission.id,
        client_id: submission.client_id || submission.client_id,
        client_name: submission.client_name || 'Unknown Client',
        user_id: submission.submitted_by,
        user_name: submission.submitted_by_name || 'Unknown User',
        user_role: 'preparer',
        activity: `${submission.stage} Work`,
        stage: submission.stage,
        assigned_date: submission.submitted_date,
        due_date: submission.reviewed_date || '',
        progress: submission.status === 'approved' ? 100 : submission.status === 'pending_review' ? 50 : 0,
        status: submission.status === 'pending_review' ? 'under_review' as const : submission.status === 'approved' ? 'completed' as const : 'assigned' as const
      }));
      
      setAssignments(transformedAssignments);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch workspace data');
      console.error('Error fetching workspace data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create workspace member assignment
  const createAssignment = useCallback(async (assignmentData: {
    client_id: string;
    user_id: string;
    activity: string;
    stage: string;
    due_date: string;
  }) => {
    try {
      // Create a workspace member entry for this assignment
      const memberData = {
        user_id: assignmentData.user_id,
        role: 'preparer', // Default role, could be passed as parameter
        client_id: assignmentData.client_id,
        activity: assignmentData.activity,
        stage: assignmentData.stage,
        due_date: assignmentData.due_date,
      };

      await workspaceMembersApi.createMember(memberData);
      
      // Refresh data
      await fetchWorkspaceData();
      
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create assignment');
      throw err;
    }
  }, [fetchWorkspaceData]);

  // Update assignment
  const updateAssignment = useCallback(async (id: string, updateData: Partial<Assignment>) => {
    try {
      await workspaceMembersApi.updateMember(id, updateData);
      await fetchWorkspaceData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update assignment');
      throw err;
    }
  }, [fetchWorkspaceData]);

  // Delete assignment
  const deleteAssignment = useCallback(async (id: string) => {
    try {
      await workspaceMembersApi.deleteMember(id);
      await fetchWorkspaceData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete assignment');
      throw err;
    }
  }, [fetchWorkspaceData]);

  // Approve file submission
  const approveSubmission = useCallback(async (submissionId: string, comment: string = '') => {
    try {
      await fileSubmissionsApi.updateSubmission(submissionId, {
        status: 'approved',
        reviewed_date: new Date().toISOString(),
        comments: comment
      });

      if (comment.trim()) {
        await commentsApi.createComment({
          workItemId: submissionId,
          text: comment,
          userId: 1, // TODO: Get from auth context
          userName: 'Current User', // TODO: Get from auth context
          userRole: 'reviewer',
          createdAt: new Date().toISOString(),
          isInternal: false
        });
      }

      await fetchWorkspaceData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve submission');
      throw err;
    }
  }, [fetchWorkspaceData]);

  // Reject file submission
  const rejectSubmission = useCallback(async (submissionId: string, comment: string) => {
    try {
      await fileSubmissionsApi.updateSubmission(submissionId, {
        status: 'rejected',
        reviewed_date: new Date().toISOString(),
        comments: comment
      });

      if (comment.trim()) {
        await commentsApi.createComment({
          workItemId: submissionId,
          text: comment,
          userId: 1, // TODO: Get from auth context
          userName: 'Current User', // TODO: Get from auth context
          userRole: 'reviewer',
          createdAt: new Date().toISOString(),
          isInternal: false
        });
      }

      await fetchWorkspaceData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reject submission');
      throw err;
    }
  }, [fetchWorkspaceData]);

  // Calculate metrics from the data
  const metrics = {
    totalClients: clients.length,
    clientProfiling: clients.filter(c => c.status === 'profiling').length,
    planning: clients.filter(c => c.status === 'planning').length,
    fieldwork: clients.filter(c => c.status === 'fieldwork').length,
    reporting: clients.filter(c => c.status === 'reporting').length,
    pending: fileSubmissions.filter(s => s.status === 'pending_review').length,
    activeAssignments: assignments.filter(a => a.status === 'in_progress' || a.status === 'assigned').length,
    availableUsers: workspaceMembers.filter(m => m.availability === 'available').length,
  };

  // Load data on mount and when window regains focus
  useEffect(() => {
    fetchWorkspaceData();
    
    // Refresh data when window regains focus (user returns to tab)
    const handleFocus = () => {
      fetchWorkspaceData();
    };
    
    window.addEventListener('focus', handleFocus);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, [fetchWorkspaceData]);

  return {
    // Data
    workspaceMembers,
    fileSubmissions,
    clients,
    assignments,
    metrics,
    
    // State
    isLoading,
    error,
    
    // Actions
    fetchWorkspaceData,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    approveSubmission,
    rejectSubmission,
    
    // Clear error
    clearError: () => setError(null),
  };
};