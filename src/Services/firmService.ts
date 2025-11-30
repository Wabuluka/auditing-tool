import { API_BASE_URL } from '../lib/api';

// Types for the firm creation API
export interface FirmData {
  name: string;
  license_number: string;
  contact_email: string;
  contact_phone: string;
  address: string;
  po_box?: string;
  country: string;
  firm_certificate?: File;
}

export interface AdminUserData {
  email: string;
  first_name: string;
  last_name: string;
  practicing_number?: string;
  phone_number?: string;
}

export interface CreateFirmRequest {
  firm: FirmData;
  admin_user: AdminUserData;
}

export interface CreateFirmResponse {
  id: string;
  firm: {
    id: string;
    name: string;
    license_number: string;
    contact_email: string;
    contact_phone: string;
    address: string;
    po_box?: string;
    country: string;
    firm_certificate?: string;
    created_at: string;
  };
  admin_user: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    practicing_number?: string;
    phone_number?: string;
  };
}

export interface FirmApiError {
  firm?: {
    name?: string[] | string;
    license_number?: string[] | string;
    contact_email?: string[] | string;
    contact_phone?: string[] | string;
    address?: string[] | string;
    po_box?: string[] | string;
    country?: string[] | string;
  };
  admin_user?: {
    email?: string[] | string;
    first_name?: string[] | string;
    last_name?: string[] | string;
    practicing_number?: string[] | string;
    phone_number?: string[] | string;
  };
  detail?: string;
  message?: string;
}

const getAuthHeaders = (includeContentType: boolean = true) => {
  const token = localStorage.getItem('token');
  const headers: HeadersInit = {
    ...(token && { Authorization: `Token ${token}` }),
  };
  
  if (includeContentType) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
};

export const firmApi = {
  /**
   * Create a new firm with admin user
   * Note: When sending files, we need to use FormData, but the backend expects
   * a nested JSON structure with firm and admin_user objects
   */
  createFirm: async (data: CreateFirmRequest): Promise<CreateFirmResponse> => {
    const { firm, admin_user } = data;
    
    // Check if we need to send a file
    const hasFile = firm.firm_certificate instanceof File;
    
    if (hasFile) {
      // Use FormData for file upload
      const formData = new FormData();
      
      // Add firm data as nested JSON structure
      const firmData: Record<string, string> = {
        name: firm.name,
        license_number: firm.license_number,
        contact_email: firm.contact_email,
        contact_phone: firm.contact_phone,
        address: firm.address,
        country: firm.country,
      };
      
      if (firm.po_box) {
        firmData.po_box = firm.po_box;
      }
      
      // Append firm fields with "firm." prefix
      Object.entries(firmData).forEach(([key, value]) => {
        formData.append(`firm.${key}`, value);
      });
      
      // Add file
      if (firm.firm_certificate) {
        formData.append('firm.firm_certificate', firm.firm_certificate);
      }
      
      // Add admin_user data with "admin_user." prefix
      formData.append('admin_user.email', admin_user.email);
      formData.append('admin_user.first_name', admin_user.first_name);
      formData.append('admin_user.last_name', admin_user.last_name);
      
      if (admin_user.practicing_number) {
        formData.append('admin_user.practicing_number', admin_user.practicing_number);
      }
      if (admin_user.phone_number) {
        formData.append('admin_user.phone_number', admin_user.phone_number);
      }
      
      const response = await fetch(`${API_BASE_URL}/api/firms/create_with_admin/`, {
        method: 'POST',
        headers: getAuthHeaders(false), // Don't include Content-Type for FormData
        body: formData,
      });
      
      if (!response.ok) {
        const errorData: FirmApiError = await response.json();
        throw errorData;
      }
      
      return response.json();
    } else {
      // Send as JSON if no file
      const requestBody: CreateFirmRequest = {
        firm: {
          name: firm.name,
          license_number: firm.license_number,
          contact_email: firm.contact_email,
          contact_phone: firm.contact_phone,
          address: firm.address,
          country: firm.country,
          ...(firm.po_box && { po_box: firm.po_box }),
        },
        admin_user: {
          email: admin_user.email,
          first_name: admin_user.first_name,
          last_name: admin_user.last_name,
          ...(admin_user.practicing_number && { practicing_number: admin_user.practicing_number }),
          ...(admin_user.phone_number && { phone_number: admin_user.phone_number }),
        },
      };
      
      const response = await fetch(`${API_BASE_URL}/api/firms/create_with_admin/`, {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify(requestBody),
      });
      
      if (!response.ok) {
        const errorData: FirmApiError = await response.json();
        throw errorData;
      }
      
      return response.json();
    }
  },
};
