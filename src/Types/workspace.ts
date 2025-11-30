// Workspace Types for Assignment Management System

export type WorkflowStage = 
  | 'profiling' 
  | 'acceptance' 
  | 'planning' 
  | 'fieldwork' 
  | 'reporting';

export type WorkStatus = 
  | 'not_started'
  | 'draft' 
  | 'submitted' 
  | 'under_review' 
  | 'approved' 
  | 'rejected'
  | 'completed';

export type UserRole = 'admin' | 'preparer' | 'reviewer';

// ================================
// CORE WORKSPACE INTERFACES
// ================================

/**
 * Assignment - Links users to clients at specific stages
 */
export interface Assignment {
  id: string;
  clientId: number;
  clientName: string;
  stage: WorkflowStage;
  preparerId: number | null;
  preparerName: string | null;
  reviewerId: number | null;
  reviewerName: string | null;
  assignedBy: number; // admin who created assignment
  assignedDate: string;
  dueDate: string | null;
  priority: 'low' | 'medium' | 'high';
}

/**
 * Work Item - Represents work being done on a client at a specific stage
 */
export interface WorkItem {
  id: string;
  clientId: number;
  clientName: string;
  stage: WorkflowStage;
  status: WorkStatus;
  assignedTo: number | null; // preparer
  reviewerAssigned: number | null;
  submittedBy: number | null;
  submittedAt: string | null;
  reviewedBy: number | null;
  reviewedAt: string | null;
  approvedBy: number | null;
  approvedAt: string | null;
  lastModified: string;
  data: Record<string, unknown>; // Form data stored as JSON
  comments: Comment[];
  progress: number; // 0-100 percentage
}

/**
 * Comment for communication between roles
 */
export interface Comment {
  id: string;
  workItemId: string;
  userId: number;
  userName: string;
  userRole: UserRole;
  text: string;
  createdAt: string;
  isInternal: boolean; // internal comments vs client-facing
}

/**
 * Stage Progress tracking for each client
 */
export interface StageProgress {
  clientId: number;
  clientName: string;
  profiling: WorkStatus;
  acceptance: WorkStatus;
  planning: WorkStatus;
  fieldwork: WorkStatus;
  reporting: WorkStatus;
  overallProgress: number; // 0-100
  currentStage: WorkflowStage | null;
}

// ================================
// ROLE-SPECIFIC VIEW INTERFACES
// ================================

/**
 * My Assignment (Preparer & Reviewer see the same interface)
 * Shows only work assigned to them
 */
export interface MyAssignment {
  id: string;
  clientId: number;
  clientName: string;
  stage: WorkflowStage;
  status: WorkStatus;
  assignedDate: string;
  dueDate: string | null;
  lastModified: string;
  progress: number;
  isOverdue: boolean;
  hasComments: boolean;
  commentCount: number;
  rights?: string; // 'View Only' or 'Edits' - assigned user permissions
  assignedBy?: string; // Name of who assigned this task
  // For reviewer role
  submittedBy?: string; // preparer name
  submittedAt?: string;
}

/**
 * Admin Workflow Item (Admin sees everything with management controls)
 */
export interface AdminWorkflowItem {
  id: string;
  clientId: number;
  clientName: string;
  currentStage: WorkflowStage;
  overallStatus: WorkStatus;
  preparerId: number | null;
  preparerName: string | null;
  reviewerId: number | null;
  reviewerName: string | null;
  submittedDate: string | null;
  reviewedDate: string | null;
  isOverdue: boolean;
  commentCount: number;
  stageProgress: {
    [K in WorkflowStage]: WorkStatus;
  };
  // Admin action flags
  canAssignPreparer: boolean;
  canAssignReviewer: boolean;
  canApprove: boolean;
  canReject: boolean;
  canReassign: boolean;
}

// ================================
// FILTER & SEARCH INTERFACES
// ================================

export interface WorkspaceFilters {
  stage: WorkflowStage | 'all';
  status: WorkStatus | 'all';
  assignee: number | 'all'; // user ID
  priority: 'low' | 'medium' | 'high' | 'all';
  dateRange: {
    from: string | null;
    to: string | null;
  };
  searchTerm: string;
}

export interface WorkspaceSortOptions {
  field: 'clientName' | 'stage' | 'status' | 'assignedDate' | 'dueDate' | 'priority';
  direction: 'asc' | 'desc';
}

// ================================
// ACTION INTERFACES
// ================================

export interface AssignmentAction {
  type: 'assign_preparer' | 'assign_reviewer' | 'reassign' | 'unassign';
  clientId: number;
  stage: WorkflowStage;
  userId: number | null;
  assignedBy: number;
}

export interface WorkflowAction {
  type: 'submit' | 'approve' | 'reject' | 'move_to_next_stage';
  workItemId: string;
  performedBy: number;
  comment?: string;
}

export interface NotificationSettings {
  emailOnAssignment: boolean;
  emailOnSubmission: boolean;
  emailOnApproval: boolean;
  emailOnRejection: boolean;
  emailOnOverdue: boolean;
}

// ================================
// WORKSPACE DASHBOARD METRICS
// ================================

export interface WorkspaceMetrics {
  // For all roles
  totalAssignments: number;
  activeAssignments: number;
  completedThisWeek: number;
  overdueCount: number;
  
  // Admin-specific metrics
  totalClients?: number;
  unassignedClients?: number;
  pendingApprovals?: number;
  stageCounts?: {
    [K in WorkflowStage]: number;
  };
  
  // Performance metrics
  averageCompletionTime?: number; // in days
  approvalRate?: number; // percentage
}

// ================================
// API RESPONSE INTERFACES
// ================================

export interface WorkspaceApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface WorkspaceState {
  assignments: MyAssignment[];
  adminWorkflowItems: AdminWorkflowItem[];
  stageProgress: StageProgress[];
  metrics: WorkspaceMetrics;
  filters: WorkspaceFilters;
  sortOptions: WorkspaceSortOptions;
  isLoading: boolean;
  error: string | null;
}

// ================================
// STAGE CONFIGURATION
// ================================

export const WORKFLOW_STAGES: { [K in WorkflowStage]: { name: string; order: number; icon: string } } = {
  profiling: { name: 'Client Profiling', order: 1, icon: '👤' },
  acceptance: { name: 'Client Acceptance', order: 2, icon: '✓' },
  planning: { name: 'Planning', order: 3, icon: '📋' },
  fieldwork: { name: 'Field Work', order: 4, icon: '🔍' },
  reporting: { name: 'Reporting', order: 5, icon: '📊' }
};

export const WORK_STATUS_CONFIG: { [K in WorkStatus]: { label: string; color: string; bgColor: string } } = {
  not_started: { label: 'Not Started', color: 'text-gray-600', bgColor: 'bg-gray-100' },
  draft: { label: 'Draft', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
  submitted: { label: 'Submitted', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  under_review: { label: 'Under Review', color: 'text-orange-600', bgColor: 'bg-orange-100' },
  approved: { label: 'Approved', color: 'text-green-600', bgColor: 'bg-green-100' },
  rejected: { label: 'Rejected', color: 'text-red-600', bgColor: 'bg-red-100' },
  completed: { label: 'Completed', color: 'text-emerald-600', bgColor: 'bg-emerald-100' }
};