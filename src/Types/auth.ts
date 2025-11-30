// User Interface
export interface User {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string | null;
  origin: string | null;
  firm: string | { id: string; name: string } | null;
  is_active: boolean;
  phone_number: string | null;
  address: string | null;
  gender: string | null;
  practicing_certificate_number: string | null;
  practicing_certificate?: string | null; 
  profile_picture: string | null;
  email_verified: boolean;
  date_joined: string;
  assigned_by: string | null;
  assigned_by_name: string | null;
  assigned_at: string | null;
  groups: string[];
  user_permissions: string[];
  firm_name?: string | null;
  profile_image?: string | null;
}

// Login Interfaces
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// Auth State
export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// User Management - Create User
export interface CreateUserData {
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
  password: string;
}

// User Management - Update User
export interface UpdateUserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  firm?: string; 
  phone_number?: string;
  address?: string;
  gender?: string;
  practicing_certificate_number?: string; 
  practicing_certificate?: File; 
}

// Password Reset Interfaces
export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  detail: string;
}

// SMP Firm Interface
export interface SMPFirm {
  id: string;
  name: string;
  license_number: string;
  address: string;
  po_box?: string;
  firm_certificate?: string;
  contact_email: string;
  contact_phone: string;
  country: string;
  created_at: string;
  created_by: string;
}

// Create SMP Firm
export interface CreateSMPFirmData {
  name: string;
  license_number: string;
  address: string;
  po_box?: string;
  firm_certificate?: File | string;
  contact_email: string;
  contact_phone: string;
  country: string;
}

// Available User Roles
export type UserRole =
  | 'Preparer'
  | 'Reviewer'
  | 'Engagement Partner'
  | 'Practicing Accountant'
  | 'QAR ICPAU'
  | 'ICPAU Admin';

// Gender Options
export type Gender = 'Male' | 'Female';

// Helper type for form data
export type UserFormData = CreateUserData;




