import type { 
  Client, 
  CreateClientData, 
  ApiResponse,
  PaginatedResponse 
} from '../Types/client';

import type {
  ChecklistCategory,
  ChecklistSection,
  ChecklistQuestion,
  ChecklistInstance,
  ChecklistResponse,
  ClientProfile,
  OwnershipType,
  BusinessSector,
  CreateChecklistInstanceRequest,
  CreateChecklistResponseRequest,
  UpdateChecklistInstanceRequest,
  CreateClientProfileRequest,
  BulkResponseRequest,
  ChecklistApiResponse,
  PaginatedChecklistResponse
} from '../Types/checklist';

import type { User } from '../Types/auth';
import type { FileSubmission } from '../hooks/useWorkspaceApi';
import type { Comment } from '../Types/workspace';
import type { 
  ClientAcceptanceAPIPayload, 
  ClientAcceptanceAPIResponse,
  ClientAcceptanceListResponse
} from '../pages/preparer/client-acceptance/types';

import type {
  AuditStrategyApiResponse,
  PaginatedAuditStrategyResponse,
  CreateAuditStrategyData,
  UpdateAuditStrategyData
} from '../Types/audit-strategy';

import type { 
  AuditChecklistAPIPayload, 
  AuditChecklistAPIResponse,
  AuditChecklistListResponse
} from '../Types/auditChecklist';

const API_BASE_URL = (import.meta as unknown as { env: { VITE_API_BASE_URL?: string } }).env.VITE_API_BASE_URL || 'http://157.245.161.120:8000';

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/api/login/`,
  LOGOUT: `${API_BASE_URL}/api/logout/`,
  REFRESH: `${API_BASE_URL}/api/refresh/`,
  USER_PROFILE: `${API_BASE_URL}/api/user-profile/`,
  VERIFY_OTP: `${API_BASE_URL}/api/verify-otp/`,
  SEND_OTP: `${API_BASE_URL}/api/send-otp/`,
  ACTIVATE_ACCOUNT: `${API_BASE_URL}/api/activate-account/`,
  AUDIT_CHECKLIST_DETAIL: `${API_BASE_URL}/api/auditchecklist/`,
  AUDIT_CHECKLISTS: `${API_BASE_URL}/api/auditchecklists/`,



  
  // User Management
  USERS: `${API_BASE_URL}/api/userprofiles/`,
  
  // Client Management
  CLIENTS: `${API_BASE_URL}/api/clients/`,
  CLIENT_CREATE: `${API_BASE_URL}/api/clients/`,
  CLIENT_DETAIL: (id: string) => `${API_BASE_URL}/api/clients/${id}/`,
  
  // Client Profiles
  CLIENT_PROFILES: `${API_BASE_URL}/api/client-profiles/`,
  CLIENT_PROFILE_CREATE: `${API_BASE_URL}/api/client-profiles/`,
  CLIENT_PROFILE_DETAIL: (id: string) => `${API_BASE_URL}/api/client-profiles/${id}/`,
  
  // Checklist Management (for Client Acceptance Form)
  CHECKLIST_CATEGORIES: `${API_BASE_URL}/api/checklist-categories/`,
  CHECKLIST_SECTIONS: `${API_BASE_URL}/api/checklist-sections/`,
  CHECKLIST_QUESTIONS: `${API_BASE_URL}/api/checklist-questions/`,
  CHECKLIST_INSTANCES: `${API_BASE_URL}/api/checklist-instances/`,
  CHECKLIST_INSTANCE_DETAIL: (id: string) => `${API_BASE_URL}/api/checklist-instances/${id}/`,
  CHECKLIST_RESPONSES: `${API_BASE_URL}/api/checklist-responses/`,
  CHECKLIST_RESPONSE_DETAIL: (id: string) => `${API_BASE_URL}/api/checklist-responses/${id}/`,
  

  // Audit Strategy Documents
  AUDIT_STRATEGIES_DOCUMENTS: `${API_BASE_URL}/api/auditsrategiesdocuments/`,
  AUDIT_STRATEGY_DOCUMENT_DETAIL: (id: string) => `${API_BASE_URL}/api/auditsrategiesdocuments/${id}/`,

  OWNERSHIP_TYPES: `${API_BASE_URL}/api/ownership-types/`,
  BUSINESS_SECTORS: `${API_BASE_URL}/api/business-sectors/`,
  
  // Workspace Management
  WORKSPACE_MEMBERS: `${API_BASE_URL}/api/workspace-members/`,
  WORKSPACE_MEMBER_DETAIL: (id: string) => `${API_BASE_URL}/api/workspace-members/${id}/`,
  
  // File Submissions
  FILE_SUBMISSIONS: `${API_BASE_URL}/api/file-submissions/`,
  FILE_SUBMISSION_DETAIL: (id: string) => `${API_BASE_URL}/api/file-submissions/${id}/`,
  
  // Comments
  COMMENTS: `${API_BASE_URL}/api/comments/`,
  COMMENT_DETAIL: (id: string) => `${API_BASE_URL}/api/comments/${id}/`,
  
  
  AUDIT_STRATEGIES: `${API_BASE_URL}/api/audit-strategies/`,
  ENGAGEMENTS: `${API_BASE_URL}/api/engagements/`,
  FIRMS: `${API_BASE_URL}/api/firms/`,
  RISK_ASSESSMENTS: `${API_BASE_URL}/api/risk-assessments/`,
  COMPLIANCE_CHECKS: `${API_BASE_URL}/api/compliance-checks/`,
  INDEPENDENCE_CHECKS: `${API_BASE_URL}/api/independence-checks/`,
  
  // Client Acceptance
  CLIENT_ACCEPTANCES: `${API_BASE_URL}/api/client-acceptances/`,
  CLIENT_ACCEPTANCE_DETAIL: (id: string) => `${API_BASE_URL}/api/client-acceptances/${id}/`,
  
  // Dashboard
  DASHBOARD: `${API_BASE_URL}/api/dashboard/`,
  DASHBOARD_METRICS: `${API_BASE_URL}/api/dashboard/metrics/`,
  RECENT_ACTIVITY: `${API_BASE_URL}/api/recent-activity/`,
  
} as const;

// API utility functions
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Token ${token}` }),
  };
};
// Client API functions
export const clientApi = {
  // Create new client
  createClient: async (clientData: CreateClientData): Promise<ApiResponse<Client>> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_CREATE, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(clientData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create client');
    }

    return response.json();
  },

  // Get all clients
  getClients: async (): Promise<PaginatedResponse<Client>> => {
    const response = await fetch(API_ENDPOINTS.CLIENTS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch clients');
      } catch {
        throw new Error(errorText || 'Failed to fetch clients');
      }
    }

    const data = await response.json();
    
    // Backend returns array directly, wrap in pagination structure
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      };
    }
    
    return data;
  },

  // Get client by ID
  getClient: async (id: string): Promise<ApiResponse<Client>> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_DETAIL(id), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch client');
    }

    return response.json();
  },

  // Update client
  updateClient: async (id: string, clientData: Partial<CreateClientData>): Promise<ApiResponse<Client>> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_DETAIL(id), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(clientData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update client');
    }

    return response.json();
  },

  // Delete client
  deleteClient: async (id: string): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_DETAIL(id), {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete client');
    }
  },
};

// User API functions
export const userApi = {
  // Get all users (filtered by firm)
  getUsers: async (): Promise<PaginatedResponse<User>> => {
    const response = await fetch(API_ENDPOINTS.USERS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch users');
      } catch {
        throw new Error(errorText || 'Failed to fetch users');
      }
    }

    const data = await response.json();
    
    // Backend returns array directly, wrap in pagination structure
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      };
    }
    
    return data;
  },
};

// Dashboard API functions - to be implemented later when endpoints are available
export const dashboardApi = {
  // Placeholder for future dashboard API functions
};

// OTP API functions
export const otpApi = {
  // Verify OTP
  verifyOtp: async (email: string, otp_code: string): Promise<{ message: string; success: boolean }> => {
    const response = await fetch(API_ENDPOINTS.VERIFY_OTP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, otp_code }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Failed to verify OTP');
    }

    return data;
  },

  // Send/Resend OTP
  sendOtp: async (email: string): Promise<{ message: string; success: boolean }> => {
    const response = await fetch(API_ENDPOINTS.SEND_OTP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Failed to send OTP');
    }

    return data;
  },
};

// Account Activation API functions
export const accountApi = {
  // Activate account with new password
  activateAccount: async (email: string, new_password: string, confirm_password: string): Promise<{ message: string; success: boolean }> => {
    const response = await fetch(API_ENDPOINTS.ACTIVATE_ACCOUNT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, new_password, confirm_password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Failed to activate account');
    }

    return data;
  },
};

// Checklist API functions for Client Acceptance Form
export const checklistApi = {
  // Get all checklist categories (Client Matters, Firm Matters, etc.)
  getCategories: async (): Promise<PaginatedChecklistResponse<ChecklistCategory>> => {
    const response = await fetch(API_ENDPOINTS.CHECKLIST_CATEGORIES, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch checklist categories');
    }

    return response.json();
  },

  // Get sections for a category
  getSections: async (categoryId?: number): Promise<PaginatedChecklistResponse<ChecklistSection>> => {
    const url = categoryId 
      ? `${API_ENDPOINTS.CHECKLIST_SECTIONS}?category=${categoryId}`
      : API_ENDPOINTS.CHECKLIST_SECTIONS;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch checklist sections');
    }

    return response.json();
  },

  // Get questions for a section or category
  getQuestions: async (sectionId?: number, categoryId?: number): Promise<PaginatedChecklistResponse<ChecklistQuestion>> => {
    let url = API_ENDPOINTS.CHECKLIST_QUESTIONS;
    const params = new URLSearchParams();
    
    if (sectionId) params.append('section', sectionId.toString());
    if (categoryId) params.append('category', categoryId.toString());
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch checklist questions');
    }

    return response.json();
  },

  // Create a new checklist instance
  createInstance: async (data: CreateChecklistInstanceRequest): Promise<ChecklistApiResponse<ChecklistInstance>> => {
    const response = await fetch(API_ENDPOINTS.CHECKLIST_INSTANCES, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create checklist instance');
    }

    return response.json();
  },

  // Update checklist instance (e.g., submit for approval)
  updateInstance: async (id: number, data: UpdateChecklistInstanceRequest): Promise<ChecklistApiResponse<ChecklistInstance>> => {
    const response = await fetch(API_ENDPOINTS.CHECKLIST_INSTANCE_DETAIL(id.toString()), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update checklist instance');
    }

    return response.json();
  },

  // Get checklist instance by ID
  getInstance: async (id: number): Promise<ChecklistApiResponse<ChecklistInstance>> => {
    const response = await fetch(API_ENDPOINTS.CHECKLIST_INSTANCE_DETAIL(id.toString()), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch checklist instance');
    }

    return response.json();
  },

  // Create a single response
  createResponse: async (data: CreateChecklistResponseRequest): Promise<ChecklistApiResponse<ChecklistResponse>> => {
    const response = await fetch(API_ENDPOINTS.CHECKLIST_RESPONSES, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create response');
    }

    return response.json();
  },

  // Create multiple responses at once
  createBulkResponses: async (data: BulkResponseRequest): Promise<ChecklistApiResponse<ChecklistResponse[]>> => {
    // Create responses one by one (can be optimized if backend supports bulk creation)
    const responses = [];
    for (const responseData of data.responses) {
      const response = await checklistApi.createResponse({
        instance: data.instance,
        question: responseData.question,
        answer: responseData.answer,
        notes: responseData.notes,
      });
      responses.push(response.data);
    }
    
    return {
      data: responses,
      success: true,
      message: 'Bulk responses created successfully'
    };
  },

  // Get responses for a checklist instance
  getResponses: async (instanceId: number): Promise<PaginatedChecklistResponse<ChecklistResponse>> => {
    const response = await fetch(`${API_ENDPOINTS.CHECKLIST_RESPONSES}?instance=${instanceId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch checklist responses');
    }

    return response.json();
  },

  // Update a specific response
  updateResponse: async (id: number, data: Partial<CreateChecklistResponseRequest>): Promise<ChecklistApiResponse<ChecklistResponse>> => {
    const response = await fetch(API_ENDPOINTS.CHECKLIST_RESPONSE_DETAIL(id.toString()), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update response');
    }

    return response.json();
  },
};

// Client Profile API functions
export const clientProfileApi = {
  // Create client profile
  createProfile: async (data: CreateClientProfileRequest): Promise<ChecklistApiResponse<ClientProfile>> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_PROFILE_CREATE, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create client profile');
    }

    return response.json();
  },

  // Get client profile by ID
  getProfile: async (id: number): Promise<ChecklistApiResponse<ClientProfile>> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_PROFILE_DETAIL(id.toString()), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch client profile');
    }

    return response.json();
  },

  // Update client profile
  updateProfile: async (id: number, data: Partial<CreateClientProfileRequest>): Promise<ChecklistApiResponse<ClientProfile>> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_PROFILE_DETAIL(id.toString()), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update client profile');
    }

    return response.json();
  },

  // Get all profiles for a client
  getClientProfiles: async (clientId: number): Promise<PaginatedChecklistResponse<ClientProfile>> => {
    const response = await fetch(`${API_ENDPOINTS.CLIENT_PROFILES}?client=${clientId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch client profiles');
    }

    return response.json();
  },
};

// Reference Data API functions
export const referenceDataApi = {
  // Get ownership types for dropdown
  getOwnershipTypes: async (): Promise<PaginatedChecklistResponse<OwnershipType>> => {
    const response = await fetch(API_ENDPOINTS.OWNERSHIP_TYPES, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch ownership types');
    }

    return response.json();
  },

  // Get business sectors for dropdown
  getBusinessSectors: async (): Promise<PaginatedChecklistResponse<BusinessSector>> => {
    const response = await fetch(API_ENDPOINTS.BUSINESS_SECTORS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch business sectors');
    }

    return response.json();
  },
};

// Workspace Members API functions
export const workspaceMembersApi = {
  // Get all workspace members
  getMembers: async (): Promise<User[]> => {
    const response = await fetch(API_ENDPOINTS.WORKSPACE_MEMBERS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch workspace members');
    }

    return response.json();
  },

  // Create workspace member
  createMember: async (memberData: Partial<User>): Promise<User> => {
    const response = await fetch(API_ENDPOINTS.WORKSPACE_MEMBERS, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(memberData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create workspace member');
    }

    return response.json();
  },

  // Get workspace member by ID
  getMember: async (id: string): Promise<User> => {
    const response = await fetch(API_ENDPOINTS.WORKSPACE_MEMBER_DETAIL(id), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch workspace member');
    }

    return response.json();
  },

  // Update workspace member
  updateMember: async (id: string, memberData: Partial<User>): Promise<User> => {
    const response = await fetch(API_ENDPOINTS.WORKSPACE_MEMBER_DETAIL(id), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(memberData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update workspace member');
    }

    return response.json();
  },

  // Delete workspace member
  deleteMember: async (id: string): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.WORKSPACE_MEMBER_DETAIL(id), {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete workspace member');
    }
  },
};

// File Submissions API functions
export const fileSubmissionsApi = {
  // Get all file submissions
  getSubmissions: async (): Promise<FileSubmission[]> => {
    const response = await fetch(API_ENDPOINTS.FILE_SUBMISSIONS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch file submissions');
    }

    return response.json();
  },

  // Create file submission
  createSubmission: async (submissionData: Partial<FileSubmission>): Promise<FileSubmission> => {
    const response = await fetch(API_ENDPOINTS.FILE_SUBMISSIONS, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(submissionData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create file submission');
    }

    return response.json();
  },

  // Get file submission by ID
  getSubmission: async (id: string): Promise<FileSubmission> => {
    const response = await fetch(API_ENDPOINTS.FILE_SUBMISSION_DETAIL(id), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch file submission');
    }

    return response.json();
  },

  // Update file submission
  updateSubmission: async (id: string, submissionData: Partial<FileSubmission>): Promise<FileSubmission> => {
    const response = await fetch(API_ENDPOINTS.FILE_SUBMISSION_DETAIL(id), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(submissionData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update file submission');
    }

    return response.json();
  },

  // Delete file submission
  deleteSubmission: async (id: string): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.FILE_SUBMISSION_DETAIL(id), {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete file submission');
    }
  },
};

// Comments API functions
export const commentsApi = {
  // Get all comments
  getComments: async (): Promise<Comment[]> => {
    const response = await fetch(API_ENDPOINTS.COMMENTS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch comments');
    }

    return response.json();
  },

  // Create comment
  createComment: async (commentData: Partial<Comment>): Promise<Comment> => {
    const response = await fetch(API_ENDPOINTS.COMMENTS, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(commentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create comment');
    }

    return response.json();
  },

  // Get comment by ID
  getComment: async (id: string): Promise<Comment> => {
    const response = await fetch(API_ENDPOINTS.COMMENT_DETAIL(id), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch comment');
    }

    return response.json();
  },

  // Update comment
  updateComment: async (id: string, commentData: Partial<Comment>): Promise<Comment> => {
    const response = await fetch(API_ENDPOINTS.COMMENT_DETAIL(id), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(commentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update comment');
    }

    return response.json();
  },

  // Delete comment
  deleteComment: async (id: string): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.COMMENT_DETAIL(id), {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete comment');
    }
  },
};

// Client Acceptance API functions
export const clientAcceptanceApi = {
  // Get all client acceptances
  getClientAcceptances: async (): Promise<ClientAcceptanceListResponse> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_ACCEPTANCES, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch client acceptances');
      } catch {
        throw new Error(errorText || 'Failed to fetch client acceptances');
      }
    }

    const data = await response.json();
    
    // Backend returns array directly, wrap in pagination structure
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      } as ClientAcceptanceListResponse;
    }
    
    return data as ClientAcceptanceListResponse;
  },

  // Get client acceptance by ID
  getClientAcceptance: async (id: string | number): Promise<ClientAcceptanceAPIResponse> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString()), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch client acceptance');
      } catch {
        throw new Error(errorText || 'Failed to fetch client acceptance');
      }
    }

    return response.json();
  },

  // Create client acceptance (draft or complete)
  createClientAcceptance: async (data: ClientAcceptanceAPIPayload): Promise<ClientAcceptanceAPIResponse> => {
    // Transform data to ensure correct types
    const payload: ClientAcceptanceAPIPayload = {
      ...data, // Spread all fields first
      
      // Override with transformed values
      client: typeof data.client === 'string' ? parseInt(data.client, 10) : data.client,
      status: data.status || 'Draft',
      
      // Transform financial fields to numbers if they're strings
      entity_annual_turnover: data.entity_annual_turnover 
        ? (typeof data.entity_annual_turnover === 'string' 
            ? parseFloat(data.entity_annual_turnover) 
            : data.entity_annual_turnover)
        : null,
      entity_gross_assets: data.entity_gross_assets 
        ? (typeof data.entity_gross_assets === 'string' 
            ? parseFloat(data.entity_gross_assets) 
            : data.entity_gross_assets)
        : null,
      entity_annual_expense: data.entity_annual_expense 
        ? (typeof data.entity_annual_expense === 'string' 
            ? parseFloat(data.entity_annual_expense) 
            : data.entity_annual_expense)
        : null,
      entity_total_staff: data.entity_total_staff 
        ? (typeof data.entity_total_staff === 'string' 
            ? parseInt(data.entity_total_staff, 10) 
            : data.entity_total_staff)
        : null,
      partner_industry_experience_years: data.partner_industry_experience_years
        ? (typeof data.partner_industry_experience_years === 'string'
            ? parseInt(data.partner_industry_experience_years, 10)
            : data.partner_industry_experience_years)
        : null,
    };

    const response = await fetch(API_ENDPOINTS.CLIENT_ACCEPTANCES, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        // Format validation errors for display
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        // Handle field-specific errors
        const errors = Object.entries(errorData)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to create client acceptance');
      } catch {
        throw new Error(errorText || 'Failed to create client acceptance');
      }
    }

    return response.json();
  },

  // Update client acceptance
  updateClientAcceptance: async (
    id: string | number, 
    data: Partial<ClientAcceptanceAPIPayload>
  ): Promise<ClientAcceptanceAPIResponse> => {
    // Transform data similarly to create
    const payload: Partial<ClientAcceptanceAPIPayload> = {
      ...data,
      // Transform numeric fields if present
      ...(data.entity_annual_turnover && {
        entity_annual_turnover: typeof data.entity_annual_turnover === 'string'
          ? parseFloat(data.entity_annual_turnover)
          : data.entity_annual_turnover
      }),
      ...(data.entity_gross_assets && {
        entity_gross_assets: typeof data.entity_gross_assets === 'string'
          ? parseFloat(data.entity_gross_assets)
          : data.entity_gross_assets
      }),
      ...(data.entity_annual_expense && {
        entity_annual_expense: typeof data.entity_annual_expense === 'string'
          ? parseFloat(data.entity_annual_expense)
          : data.entity_annual_expense
      }),
      ...(data.entity_total_staff && {
        entity_total_staff: typeof data.entity_total_staff === 'string'
          ? parseInt(data.entity_total_staff, 10)
          : data.entity_total_staff
      }),
    };

    const response = await fetch(API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString()), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        const errors = Object.entries(errorData)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to update client acceptance');
      } catch {
        throw new Error(errorText || 'Failed to update client acceptance');
      }
    }

    return response.json();
  },

  // Delete client acceptance
  deleteClientAcceptance: async (id: string | number): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString()), {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete client acceptance');
    }
  },
  
  // Get client acceptance by client ID (helper method)
  getClientAcceptanceByClient: async (clientId: number): Promise<ClientAcceptanceAPIResponse | null> => {
    const response = await fetch(`${API_ENDPOINTS.CLIENT_ACCEPTANCES}?client=${clientId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.results?.[0] || data[0] || null;
  },

  // Submit for review (dedicated endpoint)
  submitForReview: async (
    id: string | number,
    data?: {
      reviewed_by?: number;
      decision_justification?: string;
    }
  ): Promise<ClientAcceptanceAPIResponse> => {
    const response = await fetch(
      `${API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString())}submit_for_review/`,
      {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data || {}),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        if (errorData.error) {
          throw new Error(errorData.error);
        }
        const errors = (Object.entries(errorData) as Array<[string, string | string[]]>)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to submit for review');
      } catch {
        throw new Error(errorText || 'Failed to submit for review');
      }
    }

    return response.json();
  },

  // Approve client acceptance (Partner only)
  approveClientAcceptance: async (
    id: string | number,
    data?: {
      decision_justification?: string;
    }
  ): Promise<ClientAcceptanceAPIResponse> => {
    const response = await fetch(
      `${API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString())}approve/`,
      {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data || {}),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        if (errorData.error) {
          throw new Error(errorData.error);
        }
        const errors = (Object.entries(errorData) as Array<[string, string | string[]]>)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to approve client acceptance');
      } catch {
        throw new Error(errorText || 'Failed to approve client acceptance');
      }
    }

    return response.json();
  },

  // Reject client acceptance (Partner only)
  rejectClientAcceptance: async (
    id: string | number,
    data: {
      decision_justification: string;
    }
  ): Promise<ClientAcceptanceAPIResponse> => {
    const response = await fetch(
      `${API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString())}reject/`,
      {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        if (errorData.error) {
          throw new Error(errorData.error);
        }
        const errors = (Object.entries(errorData) as Array<[string, string | string[]]>)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to reject client acceptance');
      } catch {
        throw new Error(errorText || 'Failed to reject client acceptance');
      }
    }

    return response.json();
  },

  // Get risk summary for acceptance
  getRiskSummary: async (id: string | number): Promise<Record<string, unknown>> => {
    const response = await fetch(
      `${API_ENDPOINTS.CLIENT_ACCEPTANCE_DETAIL(id.toString())}risk_summary/`,
      {
        method: 'GET',
        headers: getAuthHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to get risk summary');
    }

    return response.json();
  },
};

// Engagement API functions
export const engagementApi = {
  // Get all engagements
  getEngagements: async (): Promise<PaginatedResponse<Record<string, unknown>>> => {
    const response = await fetch(API_ENDPOINTS.ENGAGEMENTS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch engagements');
      } catch {
        throw new Error(errorText || 'Failed to fetch engagements');
      }
    }

    const data = await response.json();
    
    // Backend returns array directly, wrap in pagination structure
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      };
    }
    
    return data;
  },

  // Get engagement by ID
  getEngagement: async (id: string): Promise<Record<string, unknown>> => {
    const response = await fetch(`${API_ENDPOINTS.ENGAGEMENTS}${id}/`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch engagement');
    }

    return response.json();
  },

  // Create engagement
  createEngagement: async (engagementData: Record<string, unknown>): Promise<Record<string, unknown>> => {
    const response = await fetch(API_ENDPOINTS.ENGAGEMENTS, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(engagementData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create engagement');
    }

    return response.json();
  },

  // Update engagement
  updateEngagement: async (id: string, engagementData: Record<string, unknown>): Promise<Record<string, unknown>> => {
    const response = await fetch(`${API_ENDPOINTS.ENGAGEMENTS}${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(engagementData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update engagement');
    }

    return response.json();
  },

  // Delete engagement
  deleteEngagement: async (id: string): Promise<void> => {
    const response = await fetch(`${API_ENDPOINTS.ENGAGEMENTS}${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete engagement');
    }
  },
};

// Audit Strategy Documents API functions
export const auditStrategyApi = {
  // Get all audit strategy documents
  getAuditStrategies: async (): Promise<PaginatedAuditStrategyResponse> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_STRATEGIES_DOCUMENTS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch audit strategies');
      } catch {
        throw new Error(errorText || 'Failed to fetch audit strategies');
      }
    }

    const data = await response.json();
    
    // Backend returns array directly, wrap in pagination structure
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      };
    }
    
    return data;
  },

  // Get audit strategy document by ID
  getAuditStrategy: async (id: string): Promise<AuditStrategyApiResponse> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_STRATEGY_DOCUMENT_DETAIL(id), {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch audit strategy');
      } catch {
        throw new Error(errorText || 'Failed to fetch audit strategy');
      }
    }

    const data = await response.json();
    return {
      data,
      success: true,
      message: 'Audit strategy fetched successfully'
    };
  },

  // Create new audit strategy document
  createAuditStrategy: async (data: CreateAuditStrategyData): Promise<AuditStrategyApiResponse> => {
    // Transform engagement to number if it's a string
    const payload: CreateAuditStrategyData = {
      ...data,
      engagement: typeof data.engagement === 'string' ? parseInt(data.engagement, 10) : data.engagement,
    };

    const response = await fetch(API_ENDPOINTS.AUDIT_STRATEGIES_DOCUMENTS, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        // Handle field-specific errors
        const errors = Object.entries(errorData)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to create audit strategy');
      } catch {
        throw new Error(errorText || 'Failed to create audit strategy');
      }
    }

    const responseData = await response.json();
    return {
      data: responseData,
      success: true,
      message: 'Audit strategy created successfully'
    };
  },

  // Update audit strategy document
  updateAuditStrategy: async (id: string, data: UpdateAuditStrategyData): Promise<AuditStrategyApiResponse> => {
    // Transform engagement to number if it's a string
    const payload: UpdateAuditStrategyData = {
      ...data,
      ...(data.engagement !== undefined && {
        engagement: typeof data.engagement === 'string' ? parseInt(data.engagement, 10) : data.engagement,
      }),
    };

    const response = await fetch(API_ENDPOINTS.AUDIT_STRATEGY_DOCUMENT_DETAIL(id), {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        const errors = Object.entries(errorData)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to update audit strategy');
      } catch {
        throw new Error(errorText || 'Failed to update audit strategy');
      }
    }

    const responseData = await response.json();
    return {
      data: responseData,
      success: true,
      message: 'Audit strategy updated successfully'
    };
  },

  // Delete audit strategy document
  deleteAuditStrategy: async (id: string): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_STRATEGY_DOCUMENT_DETAIL(id), {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete audit strategy');
    }
  },

  // Get audit strategies by engagement ID
  getAuditStrategiesByEngagement: async (engagementId: number): Promise<PaginatedAuditStrategyResponse> => {
    const response = await fetch(`${API_ENDPOINTS.AUDIT_STRATEGIES_DOCUMENTS}?engagement=${engagementId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch audit strategies for engagement');
      } catch {
        throw new Error(errorText || 'Failed to fetch audit strategies for engagement');
      }
    }

    const data = await response.json();
    
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      };
    }
    
    return data;
  },

  // Submit for approval
  submitForApproval: async (id: string): Promise<AuditStrategyApiResponse> => {
    const response = await fetch(`${API_ENDPOINTS.AUDIT_STRATEGY_DOCUMENT_DETAIL(id)}submit_for_approval/`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to submit for approval');
      } catch {
        throw new Error(errorText || 'Failed to submit for approval');
      }
    }

    const responseData = await response.json();
    return {
      data: responseData,
      success: true,
      message: 'Audit strategy submitted for approval successfully'
    };
  },

  // Approve audit strategy
  approveAuditStrategy: async (id: string, approvedBy: string): Promise<AuditStrategyApiResponse> => {
    const response = await fetch(`${API_ENDPOINTS.AUDIT_STRATEGY_DOCUMENT_DETAIL(id)}approve/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ approved_by: approvedBy }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to approve audit strategy');
      } catch {
        throw new Error(errorText || 'Failed to approve audit strategy');
      }
    }

    const responseData = await response.json();
    return {
      data: responseData,
      success: true,
      message: 'Audit strategy approved successfully'
    };
  },

  // Complete team attestation
  completeTeamAttestation: async (id: string): Promise<AuditStrategyApiResponse> => {
    const response = await fetch(`${API_ENDPOINTS.AUDIT_STRATEGY_DOCUMENT_DETAIL(id)}complete_attestation/`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to complete team attestation');
      } catch {
        throw new Error(errorText || 'Failed to complete team attestation');
      }
    }

    const responseData = await response.json();
    return {
      data: responseData,
      success: true,
      message: 'Team attestation completed successfully'
    };
  }
};

// Audit Checklist API functions
export const auditChecklistApi = {
  // Get all audit checklists
  getAuditChecklists: async (): Promise<AuditChecklistListResponse> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_CHECKLISTS, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch audit checklists');
      } catch {
        throw new Error(errorText || 'Failed to fetch audit checklists');
      }
    }

    const data = await response.json();

    // Backend returns array directly, wrap in pagination structure
    if (Array.isArray(data)) {
      return {
        results: data,
        count: data.length,
        next: null,
        previous: null,
      };
    }

    return data;
  },

  // Get audit checklist by ID
  getAuditChecklist: async (): Promise<AuditChecklistAPIResponse> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_CHECKLIST_DETAIL, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.detail || errorData.message || 'Failed to fetch audit checklist');
      } catch {
        throw new Error(errorText || 'Failed to fetch audit checklist');
      }
    }

    return response.json();
  },

  // Create new audit checklist
  createAuditChecklist: async (data: AuditChecklistAPIPayload): Promise<AuditChecklistAPIResponse> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_CHECKLISTS, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        // Handle field-specific errors
        const errors = Object.entries(errorData)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to create audit checklist');
      } catch {
        throw new Error(errorText || 'Failed to create audit checklist');
      }
    }

    return response.json();
  },

  // Update audit checklist
  updateAuditChecklist: async ( data: Partial<AuditChecklistAPIPayload>): Promise<AuditChecklistAPIResponse> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_CHECKLIST_DETAIL, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorText = await response.text();
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          throw new Error(errorData.detail);
        }
        const errors = Object.entries(errorData)
          .map(([field, messages]) => {
            if (Array.isArray(messages)) {
              return `${field}: ${messages.join(', ')}`;
            }
            return `${field}: ${messages}`;
          })
          .join('\n');
        throw new Error(errors || 'Failed to update audit checklist');
      } catch {
        throw new Error(errorText || 'Failed to update audit checklist');
      }
    }

    return response.json();
  },

  // Delete audit checklist
  deleteAuditChecklist: async (): Promise<void> => {
    const response = await fetch(API_ENDPOINTS.AUDIT_CHECKLIST_DETAIL, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to delete audit checklist');
    }
  },
};

export { API_BASE_URL };