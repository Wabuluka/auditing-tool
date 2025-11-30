// Workspace Hook for Assignment Management
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useWorkspaceApi } from './useWorkspaceApi';
import type { Assignment } from './useWorkspaceApi';
import type {
  WorkspaceState,
  MyAssignment,
  AdminWorkflowItem,
  WorkspaceFilters,
  WorkspaceSortOptions,
  WorkspaceMetrics,
  UserRole,
  WorkflowAction,
  AssignmentAction
} from '../Types/workspace';

/**
 * Main workspace hook - handles all workspace functionality
 * Adapts interface based on user role (admin vs preparer/reviewer)
 */
export const useWorkspace = (userRole: UserRole, userId: number | string) => {
  // Get real assignment data from workspace API
  const { 
    assignments: apiAssignments,
    isLoading: apiLoading,
    error: apiError,
  } = useWorkspaceApi();

  const [state, setState] = useState<WorkspaceState>({
    assignments: [],
    adminWorkflowItems: [],
    stageProgress: [],
    metrics: {
      totalAssignments: 0,
      activeAssignments: 0,
      completedThisWeek: 0,
      overdueCount: 0
    },
    filters: {
      stage: 'all',
      status: 'all',
      assignee: 'all',
      priority: 'all',
      dateRange: { from: null, to: null },
      searchTerm: ''
    },
    sortOptions: {
      field: 'assignedDate',
      direction: 'desc'
    },
    isLoading: false,
    error: null
  });

  // Transform API assignments to MyAssignment format for user workspace
  const transformApiAssignmentsToMyAssignments = useCallback((assignments: Assignment[]): MyAssignment[] => {
    const userIdStr = userId.toString();
    
    // Filter assignments for the current user
    // If no user-specific assignments, return empty array (not all assignments)
    const userAssignments = assignments.filter(assignment => 
      assignment.user_id === userIdStr || assignment.user_id === userId.toString()
    );

    // If no assignments found, return empty array
    // The workspace will show "No assignments found" which is correct
    if (userAssignments.length === 0) {
      console.log('No assignments found for user:', userId);
      console.log('Available assignments:', assignments.length);
      return [];
    }

    return userAssignments.map(assignment => ({
      id: assignment.id,
      clientId: parseInt(assignment.client_id) || 0,
      clientName: assignment.client_name,
      stage: assignment.stage as 'profiling' | 'acceptance' | 'planning' | 'fieldwork' | 'reporting',
      status: transformAssignmentStatus(assignment.status),
      assignedDate: assignment.assigned_date,
      dueDate: assignment.due_date,
      lastModified: assignment.assigned_date, // Using assigned date as fallback
      progress: assignment.progress,
      isOverdue: new Date(assignment.due_date) < new Date() && assignment.status !== 'completed',
      hasComments: false, // Will be enhanced when we add comments
      commentCount: 0,
      rights: assignment.activity, // The activity field now contains rights (View Only/Edits)
      assignedBy: 'SMP Admin' // Could be enhanced to show actual assigner name
    }));
  }, [userId]);

  // Transform assignment status from API to workspace status
  const transformAssignmentStatus = (apiStatus: string) => {
    switch (apiStatus) {
      case 'assigned': return 'draft' as const;
      case 'in_progress': return 'draft' as const;
      case 'under_review': return 'submitted' as const;
      case 'completed': return 'approved' as const;
      default: return 'draft' as const;
    }
  };

  // Load workspace data combining real API data with any additional mock data
  const loadWorkspaceData = useCallback(() => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Transform real assignments for this user
      const userAssignments = transformApiAssignmentsToMyAssignments(apiAssignments || []);
      
      // Calculate metrics from real data
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      
      const metrics: WorkspaceMetrics = {
        totalAssignments: userAssignments.length,
        activeAssignments: userAssignments.filter(a => ['draft', 'rejected'].includes(a.status)).length,
        completedThisWeek: userAssignments.filter(a => 
          a.status === 'approved' && new Date(a.lastModified) >= weekAgo
        ).length,
        overdueCount: userAssignments.filter(a => a.isOverdue).length
      };

      // Get empty admin data for now (this will be replaced with real admin data later)
      const adminWorkflowItems: AdminWorkflowItem[] = [];
      
      setState(prev => ({
        ...prev,
        assignments: userAssignments,
        adminWorkflowItems: adminWorkflowItems,
        metrics,
        isLoading: false,
        error: null
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to load workspace data'
      }));
    }
  }, [userRole, apiAssignments, transformApiAssignmentsToMyAssignments]);

  // Initialize on mount and when API data changes
  useEffect(() => {
    loadWorkspaceData();
  }, [loadWorkspaceData]);

  // Update loading state based on API loading
  useEffect(() => {
    setState(prev => ({ ...prev, isLoading: apiLoading }));
  }, [apiLoading]);

  // Update error state based on API error
  useEffect(() => {
    setState(prev => ({ ...prev, error: apiError }));
  }, [apiError]);

  // Filter and sort data based on current filters
  const filteredAssignments = useMemo(() => {
    let filtered = state.assignments;
    
    // Apply filters
    if (state.filters.stage !== 'all') {
      filtered = filtered.filter(item => item.stage === state.filters.stage);
    }
    
    if (state.filters.status !== 'all') {
      filtered = filtered.filter(item => item.status === state.filters.status);
    }
    
    if (state.filters.searchTerm) {
      const term = state.filters.searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.clientName.toLowerCase().includes(term)
      );
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      const { field, direction } = state.sortOptions;
      let comparison = 0;
      
      switch (field) {
        case 'clientName':
          comparison = a.clientName.localeCompare(b.clientName);
          break;
        case 'assignedDate':
          comparison = new Date(a.assignedDate).getTime() - new Date(b.assignedDate).getTime();
          break;
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) comparison = 0;
          else if (!a.dueDate) comparison = 1;
          else if (!b.dueDate) comparison = -1;
          else comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        default:
          comparison = 0;
      }
      
      return direction === 'asc' ? comparison : -comparison;
    });
    
    return filtered;
  }, [state.assignments, state.filters, state.sortOptions]);

  const filteredAdminItems = useMemo(() => {
    let filtered = state.adminWorkflowItems;
    
    // Apply admin-specific filters
    if (state.filters.stage !== 'all') {
      filtered = filtered.filter(item => item.currentStage === state.filters.stage);
    }
    
    if (state.filters.status !== 'all') {
      filtered = filtered.filter(item => item.overallStatus === state.filters.status);
    }
    
    if (state.filters.assignee !== 'all') {
      filtered = filtered.filter(item => 
        item.preparerId === state.filters.assignee || 
        item.reviewerId === state.filters.assignee
      );
    }
    
    if (state.filters.searchTerm) {
      const term = state.filters.searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.clientName.toLowerCase().includes(term) ||
        item.preparerName?.toLowerCase().includes(term) ||
        item.reviewerName?.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  }, [state.adminWorkflowItems, state.filters]);

  // Actions
  const updateFilters = useCallback((newFilters: Partial<WorkspaceFilters>) => {
    setState(prev => ({
      ...prev,
      filters: { ...prev.filters, ...newFilters }
    }));
  }, []);

  const updateSort = useCallback((newSort: Partial<WorkspaceSortOptions>) => {
    setState(prev => ({
      ...prev,
      sortOptions: { ...prev.sortOptions, ...newSort }
    }));
  }, []);

  const performWorkflowAction = useCallback(async (action: WorkflowAction) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state based on action
      // This would be replaced with actual API calls
      console.log('Workflow action performed:', action);
      
      // Reload data
      loadWorkspaceData();
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Action failed'
      }));
    }
  }, [loadWorkspaceData]);

  const performAssignmentAction = useCallback(async (action: AssignmentAction) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state based on action
      console.log('Assignment action performed:', action);
      
      // Reload data
      loadWorkspaceData();
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Assignment action failed'
      }));
    }
  }, [loadWorkspaceData]);

  return {
    // Data (filtered based on role)
    assignments: userRole === 'admin' ? [] : filteredAssignments,
    adminWorkflowItems: userRole === 'admin' ? filteredAdminItems : [],
    stageProgress: state.stageProgress,
    metrics: state.metrics,
    
    // UI State
    filters: state.filters,
    sortOptions: state.sortOptions,
    isLoading: state.isLoading,
    error: state.error,
    
    // Actions
    updateFilters,
    updateSort,
    performWorkflowAction,
    performAssignmentAction,
    refresh: loadWorkspaceData
  };
};

