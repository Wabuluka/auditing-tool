import { useEffect, useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCredentials } from '../store/slices/authSlice';
import type {
  User,
  SMPFirm,
  CreateSMPFirmData,
  ForgotPasswordRequest,
  ForgotPasswordResponse
} from '../Types/auth';

export type CreateUserData = {
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  phone_number: string;
  firm?: string;
  address: string;
  gender: string;
  practicing_certificate_number?: string;
  practicing_certificate?: File;
  password?: string;
};

// Use type assertion for the environment variable
const API_BASE_URL = (import.meta as unknown as { env: { VITE_API_BASE_URL?: string } }).env.VITE_API_BASE_URL || 'http://157.245.161.120:8000';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth
  );

  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);

  const [firms, setFirms] = useState<SMPFirm[]>([]);
  const [firmsLoading, setFirmsLoading] = useState(false);
  const [firmsError, setFirmsError] = useState<string | null>(null);

  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser && !user) {
      try {
        const parsedUser: User = JSON.parse(storedUser);
        dispatch(setCredentials({ token: storedToken, user: parsedUser }));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        console.error('Error parsing stored user data:', error);
      }
    }
  }, [dispatch, user]);

  const getAuthToken = useCallback((): string => {
    const currentToken = token || localStorage.getItem('token');
    return currentToken || '';
  }, [token]);

  const fetchUsers = useCallback(async () => {
    setUsersLoading(true);
    setUsersError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const response = await fetch(`${API_BASE_URL}/api/userprofiles/`, {
        headers: {
          'Authorization': `Token ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data);
      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setUsersError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setUsersLoading(false);
    }
  }, [getAuthToken]);

  const createUser = useCallback(async (userData: CreateUserData) => {
    setUsersLoading(true);
    setUsersError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const formData = new FormData();
      
      formData.append('email', userData.email);
      formData.append('first_name', userData.first_name);
      formData.append('last_name', userData.last_name);
      formData.append('role', userData.role);
      formData.append('phone_number', userData.phone_number);
      
      if (userData.firm && userData.firm.trim() !== '') {
        formData.append('firm', userData.firm);
      }
      
      formData.append('address', userData.address);
      formData.append('gender', userData.gender);
      
      if (userData.practicing_certificate_number) {
        formData.append('practicing_certificate_number', userData.practicing_certificate_number);
      }
      
      if (userData.practicing_certificate && userData.practicing_certificate instanceof File) {
        formData.append('practicing_certificate', userData.practicing_certificate);
      }

      const response = await fetch(`${API_BASE_URL}/api/userprofiles/`, {
        method: 'POST',
        headers: {
          'Authorization': `Token ${authToken}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || errorData.message || 'Failed to create user');
      }

      const data = await response.json();
      await fetchUsers();
      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setUsersError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setUsersLoading(false);
    }
  }, [getAuthToken, fetchUsers]);

  const updateUser = useCallback(async (userId: string, userData: Partial<CreateUserData>) => {
    setUsersLoading(true);
    setUsersError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const { ...updateData } = userData;
      
      const formData = new FormData();
      
      if (updateData.email !== undefined) {
        formData.append('email', updateData.email);
      }
      if (updateData.first_name !== undefined) {
        formData.append('first_name', updateData.first_name);
      }
      if (updateData.last_name !== undefined) {
        formData.append('last_name', updateData.last_name);
      }
      if (updateData.role !== undefined) {
        formData.append('role', updateData.role);
      }
      if (updateData.phone_number !== undefined) {
        formData.append('phone_number', updateData.phone_number);
      }
      if (updateData.firm !== undefined) {
        formData.append('firm', updateData.firm || '');
      }
      if (updateData.address !== undefined) {
        formData.append('address', updateData.address);
      }
      if (updateData.gender !== undefined) {
        formData.append('gender', updateData.gender);
      }
      if (updateData.practicing_certificate_number !== undefined) {
        formData.append('practicing_certificate_number', updateData.practicing_certificate_number);
      }
      
      if (updateData.practicing_certificate && updateData.practicing_certificate instanceof File) {
        formData.append('practicing_certificate', updateData.practicing_certificate);
      }

      const response = await fetch(`${API_BASE_URL}/api/userprofiles/${userId}/`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Token ${authToken}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || errorData.message || 'Failed to update user');
      }

      const data = await response.json();
      await fetchUsers();
      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setUsersError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setUsersLoading(false);
    }
  }, [getAuthToken, fetchUsers]);

  const deleteUser = useCallback(async (userId: string) => {
    setUsersLoading(true);
    setUsersError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const response = await fetch(`${API_BASE_URL}/api/userprofiles/${userId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Token ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to delete user');
      await fetchUsers();
      return { success: true };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setUsersError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setUsersLoading(false);
    }
  }, [getAuthToken, fetchUsers]);

  const fetchFirms = useCallback(async () => {
    setFirmsLoading(true);
    setFirmsError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const response = await fetch(`${API_BASE_URL}/api/firms/`, {
        headers: {
          'Authorization': `Token ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to fetch firms');
      const data = await response.json();
      setFirms(data);
      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setFirmsError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setFirmsLoading(false);
    }
  }, [getAuthToken]);

  const createFirm = useCallback(async (firmData: CreateSMPFirmData & { firm_certificate?: File }) => {
    setFirmsLoading(true);
    setFirmsError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const formData = new FormData();
      
      formData.append('name', firmData.name);
      formData.append('license_number', firmData.license_number);
      formData.append('address', firmData.address);
      if (firmData.po_box) {
        formData.append('po_box', firmData.po_box);
      }
      formData.append('contact_email', firmData.contact_email);
      formData.append('contact_phone', firmData.contact_phone);
      formData.append('country', firmData.country);
      
      if (firmData.firm_certificate && firmData.firm_certificate instanceof File) {
        formData.append('firm_certificate', firmData.firm_certificate);
      }

      const response = await fetch(`${API_BASE_URL}/api/firms/`, {
        method: 'POST',
        headers: {
          'Authorization': `Token ${authToken}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || errorData.message || 'Failed to create firm');
      }

      const data = await response.json();
      await fetchFirms();
      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setFirmsError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setFirmsLoading(false);
    }
  }, [getAuthToken, fetchFirms]);

  const updateFirm = useCallback(async (firmId: string, firmData: Partial<CreateSMPFirmData> & { firm_certificate?: File }) => {
    setFirmsLoading(true);
    setFirmsError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const formData = new FormData();
      
      if (firmData.name !== undefined) formData.append('name', firmData.name);
      if (firmData.license_number !== undefined) formData.append('license_number', firmData.license_number);
      if (firmData.address !== undefined) formData.append('address', firmData.address);
      if (firmData.po_box !== undefined) formData.append('po_box', firmData.po_box);
      if (firmData.contact_email !== undefined) formData.append('contact_email', firmData.contact_email);
      if (firmData.contact_phone !== undefined) formData.append('contact_phone', firmData.contact_phone);
      if (firmData.country !== undefined) formData.append('country', firmData.country);
      
      if (firmData.firm_certificate && firmData.firm_certificate instanceof File) {
        formData.append('firm_certificate', firmData.firm_certificate);
      }

      const response = await fetch(`${API_BASE_URL}/api/firms/${firmId}/`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Token ${authToken}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || errorData.message || 'Failed to update firm');
      }

      const data = await response.json();
      await fetchFirms();
      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setFirmsError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setFirmsLoading(false);
    }
  }, [getAuthToken, fetchFirms]);

  const deleteFirm = useCallback(async (firmId: string) => {
    setFirmsLoading(true);
    setFirmsError(null);
    try {
      const authToken = getAuthToken();
      if (!authToken) throw new Error('No authentication token available');

      const response = await fetch(`${API_BASE_URL}/api/firms/${firmId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Token ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to delete firm');
      await fetchFirms();
      return { success: true };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setFirmsError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setFirmsLoading(false);
    }
  }, [getAuthToken, fetchFirms]);

  const forgotPassword = useCallback(async (requestData: ForgotPasswordRequest) => {
    setResetLoading(true);
    setResetError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/forgot-password/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
      });

      const data: ForgotPasswordResponse = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Failed to send reset email');

      return { success: true, data };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setResetError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setResetLoading(false);
    }
  }, []);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    users,
    usersLoading,
    usersError,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    firms,
    firmsLoading,
    firmsError,
    fetchFirms,
    createFirm,
    updateFirm,
    deleteFirm,
    resetLoading,
    resetError,
    forgotPassword
  };
};

export type { User, SMPFirm };
export default useAuth;