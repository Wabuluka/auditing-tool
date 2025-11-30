import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../hooks/useAuth';
import type { CreateUserData } from '../../hooks/useAuth';

interface UserFormData extends CreateUserData {
  practicing_certificate?: File;
  practicing_certificate_number?: string;
}

interface ValidationErrors {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  phone_number?: string;
  address?: string;
  gender?: string;
  practicing_certificate_number?: string;
}

const AddUserFormPage = () => {
  const navigate = useNavigate();

  const { 
    user,
    createUser,
    firms,
    firmsLoading,
    fetchFirms
  } = useAuth();

  const [localError, setLocalError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<UserFormData>({
    email: '',
    first_name: '',
    last_name: '',
    role: '',
    phone_number: '',
    firm: '',
    address: '',
    gender: '',
    practicing_certificate_number: '',
    practicing_certificate: undefined
  });

  const allRoles = [
    'Preparer',
    'Reviewer',
    'Engagement Partner',
    'Practicing Accountant',
    'QAR ICPAU',
    'ICPAU Admin'
  ];

  const roles = user?.role === 'ICPAU Admin' 
    ? allRoles.slice(-4)
    : user?.role === 'Practicing Accountant' || user?.role === 'Engagement Partner'
    ? allRoles.slice(0, 4)
    : allRoles;

  useEffect(() => {
    // Only fetch firms if user is not SMP Admin or Engagement Partner
    if (user?.role !== 'Practicing Accountant' && user?.role !== 'Engagement Partner') {
      fetchFirms();
    }
  }, [fetchFirms, user?.role]);

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        break;
      case 'first_name':
        if (!value.trim()) return 'First name is required';
        if (value.trim().length < 2) return 'First name must be at least 2 characters';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'First name can only contain letters';
        break;
      case 'last_name':
        if (!value.trim()) return 'Last name is required';
        if (value.trim().length < 2) return 'Last name must be at least 2 characters';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'Last name can only contain letters';
        break;
      case 'role':
        if (!value) return 'Role is required';
        break;
      case 'phone_number':
        if (!value.trim()) return 'Phone number is required';
        if (!/^[0-9+\-\s()]+$/.test(value)) return 'Please enter a valid phone number';
        if (value.replace(/[^0-9]/g, '').length < 9) return 'Phone number must be at least 9 digits';
        break;
      case 'address':
        if (!value.trim()) return 'Address is required';
        if (value.trim().length < 3) return 'Address must be at least 3 characters';
        break;
      case 'gender':
        if (!value) return 'Gender is required';
        break;
      case 'practicing_certificate_number':
        // Optional field - no validation if empty
        if (value.trim() && value.trim().length < 3) return 'Practicing certificate number must be at least 3 characters';
        break;
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const errors: ValidationErrors = {};
    
    Object.keys(formData).forEach((key) => {
      if (key !== 'practicing_certificate' && key !== 'firm') {
        const error = validateField(key, formData[key as keyof UserFormData] as string);
        if (error) {
          errors[key as keyof ValidationErrors] = error;
        }
      }
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Validate field on change if it's been touched
    if (touched[name]) {
      const error = validateField(name, value);
      setValidationErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    setValidationErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setLocalError('Please select a PDF file');
        setTimeout(() => setLocalError(null), 3000);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setLocalError('File size must be less than 5MB');
        setTimeout(() => setLocalError(null), 3000);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      setFormData({
        ...formData,
        practicing_certificate: file
      });
      setLocalError(null);
    }
  };

  const removeFile = () => {
    setFormData({
      ...formData,
      practicing_certificate: undefined
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      if (key !== 'practicing_certificate' && key !== 'firm') {
        acc[key] = true;
      }
      return acc;
    }, {} as { [key: string]: boolean });
    setTouched(allTouched);

    // Validate form
    if (!validateForm()) {
      setLocalError('Please fix all validation errors before submitting');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const result = await createUser(formData);
      if (result.success) {
        navigate('/admin/users', { state: { message: 'User created successfully!' } });
      } else {
        setLocalError(result.error || 'Failed to create user. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClassName = (fieldName: string) => {
    const baseClass = "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 disabled:bg-gray-100 transition-colors";
    if (touched[fieldName] && validationErrors[fieldName as keyof ValidationErrors]) {
      return `${baseClass} border-red-300 focus:ring-red-500 focus:border-red-500`;
    }
    return `${baseClass} border-gray-300 focus:ring-blue-500 focus:border-blue-500`;
  };

  const getSelectClassName = (fieldName: string) => {
    const baseClass = "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 disabled:bg-gray-100 transition-colors";
    if (touched[fieldName] && validationErrors[fieldName as keyof ValidationErrors]) {
      return `${baseClass} border-red-300 focus:ring-red-500 focus:border-red-500`;
    }
    return `${baseClass} border-gray-300 focus:ring-blue-500 focus:border-blue-500`;
  };

  return (
    <div className="space-y-6 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Add New User
        </h2>
        <p className="text-gray-600">
          Create a new user account with the required information
        </p>
      </div>

      {localError && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6 flex items-start">
          <svg className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <p className="text-red-800 text-sm font-medium">{localError}</p>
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

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <Input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                placeholder="user@example.com"
                className={getInputClassName('email')}
              />
              {touched.email && validationErrors.email && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.email}
                </p>
              )}
            </div>

            {/* First Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name <span className="text-red-500">*</span>
              </label>
              <Input 
                type="text" 
                name="first_name" 
                value={formData.first_name} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                placeholder="John"
                className={getInputClassName('first_name')}
              />
              {touched.first_name && validationErrors.first_name && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.first_name}
                </p>
              )}
            </div>

            {/* Last Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name <span className="text-red-500">*</span>
              </label>
              <Input 
                type="text" 
                name="last_name" 
                value={formData.last_name} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                placeholder="Doe"
                className={getInputClassName('last_name')}
              />
              {touched.last_name && validationErrors.last_name && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.last_name}
                </p>
              )}
            </div>

            {/* Role Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role <span className="text-red-500">*</span>
              </label>
              <select 
                name="role" 
                value={formData.role} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={getSelectClassName('role')}
              >
                <option value="">Select Role</option>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              {touched.role && validationErrors.role && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.role}
                </p>
              )}
            </div>

            {/* Phone Number Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <Input 
                type="tel" 
                name="phone_number" 
                value={formData.phone_number} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                placeholder="0763337019"
                className={getInputClassName('phone_number')}
              />
              {touched.phone_number && validationErrors.phone_number && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.phone_number}
                </p>
              )}
            </div>

            {/* Gender Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender <span className="text-red-500">*</span>
              </label>
              <select 
                name="gender" 
                value={formData.gender} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={getSelectClassName('gender')}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              {touched.gender && validationErrors.gender && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.gender}
                </p>
              )}
            </div>

            {/* Firm Field */}
            {user?.role !== 'Practicing Accountant' && user?.role !== 'Engagement Partner' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Firm</label>
                <select 
                  name="firm" 
                  value={formData.firm} 
                  onChange={handleInputChange} 
                  disabled={firmsLoading || isSubmitting}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition-colors"
                >
                  <option value="">Select Firm</option>
                  {firms.map(firm => (
                    <option key={firm.id} value={firm.id}>{firm.name}</option>
                  ))}
                </select>
                {firmsLoading && <p className="text-xs text-gray-500 mt-1">Loading firms...</p>}
              </div>
            )}

            {/* Practicing Certificate Number Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Practicing Certificate Number
              </label>
              <Input 
                type="text" 
                name="practicing_certificate_number" 
                value={formData.practicing_certificate_number} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                placeholder="CG098765"
                className={getInputClassName('practicing_certificate_number')}
              />
              {touched.practicing_certificate_number && validationErrors.practicing_certificate_number && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.practicing_certificate_number}
                </p>
              )}
            </div>

            {/* Address Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address <span className="text-red-500">*</span>
              </label>
              <Input 
                type="text" 
                name="address" 
                value={formData.address} 
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                placeholder="Ntinda"
                className={getInputClassName('address')}
              />
              {touched.address && validationErrors.address && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {validationErrors.address}
                </p>
              )}
            </div>

          {/* Practicing Certificate Field */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Practicing Certificate (PDF)
            </label>
            <div className="space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                disabled={isSubmitting}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:bg-gray-100 transition-colors"
              />
              {formData.practicing_certificate && (
                <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-md border border-blue-200">
                  <span className="text-sm text-blue-900 flex items-center">
                    <svg className="h-4 w-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="truncate">{formData.practicing_certificate.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={removeFile}
                    disabled={isSubmitting}
                    className="text-blue-600 hover:text-blue-800 disabled:opacity-50 ml-2 flex-shrink-0 transition-colors"
                    title="Remove file"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
              <p className="text-xs text-gray-600 font-\\9bold">PDF files only, maximum 5MB</p>
            </div>
          </div>

          </div>

          <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-200">
            <Button
                          type="button"
                          variant="outline"
                          onClick={() => navigate('/admin/users')}
                          disabled={isSubmitting}
                          className="border-red-500 text-red-600 hover:bg-red-50"
                        >
                          Cancel
                        </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating...
                </span>
              ) : (
                'Create User'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUserFormPage;
