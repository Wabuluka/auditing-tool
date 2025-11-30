import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { firmApi, type CreateFirmRequest, type FirmApiError } from '../../Services/firmService';

interface FormValues {
  // Firm fields
  name: string;
  license_number: string;
  address: string;
  po_box: string;
  firm_certificate: File | null;
  contact_email: string;
  contact_phone: string;
  country: string;
  // Admin user fields
  admin_email: string;
  admin_first_name: string;
  admin_last_name: string;
  admin_practicing_number: string;
  admin_phone_number: string;
}

// Validation schema using Yup
const validationSchema = Yup.object({
  // Firm validation
  name: Yup.string()
    .min(2, 'Firm name must be at least 2 characters')
    .required('Firm name is required'),
  license_number: Yup.string()
    .min(3, 'License number must be at least 3 characters')
    .required('License number is required'),
  address: Yup.string()
    .min(3, 'Address must be at least 3 characters')
    .required('Physical address is required'),
  po_box: Yup.string(),
  firm_certificate: Yup.mixed<File>()
    .nullable()
    .test('fileType', 'Please select a PDF file', function(value: File | null | undefined) {
      if (!value) return true; // Optional field
      return value instanceof File ? value.type === 'application/pdf' : true;
    })
    .test('fileSize', 'File size must be less than 5MB', function(value: File | null | undefined) {
      if (!value) return true; // Optional field
      return value instanceof File ? value.size <= 5 * 1024 * 1024 : true;
    }),
  contact_email: Yup.string()
    .email('Please enter a valid email address')
    .required('Contact email is required'),
  contact_phone: Yup.string()
    .matches(/^[0-9+\-\s()]+$/, 'Please enter a valid phone number')
    .test('minDigits', 'Phone number must be at least 9 digits', function(value: string | undefined) {
      if (!value) return false;
      const digitsOnly = value.replace(/[^0-9]/g, '');
      return digitsOnly.length >= 9;
    })
    .required('Contact phone number is required'),
  country: Yup.string()
    .required('Country is required'),
  // Admin user validation
  admin_email: Yup.string()
    .email('Please enter a valid email address')
    .required('Admin email is required'),
  admin_first_name: Yup.string()
    .min(2, 'First name must be at least 2 characters')
    .required('Admin first name is required'),
  admin_last_name: Yup.string()
    .min(2, 'Last name must be at least 2 characters')
    .required('Admin last name is required'),
  admin_practicing_number: Yup.string(),
  admin_phone_number: Yup.string()
    .matches(/^[0-9+\-\s()]+$/, 'Please enter a valid phone number')
    .test('minDigits', 'Phone number must be at least 9 digits', function(value: string | undefined) {
      if (!value) return true; // Optional field
      const digitsOnly = value.replace(/[^0-9]/g, '');
      return digitsOnly.length >= 9;
    }),
});

const FirmFormPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const countries = ['Uganda'];

  // TanStack Query mutation for firm creation
  const createFirmMutation = useMutation({
    mutationFn: (data: CreateFirmRequest) => firmApi.createFirm(data),
    onSuccess: () => {
      toast.success('SMP Account created successfully!', {
        description: 'The firm and admin user have been created. Login credentials have been sent to the admin email.',
        duration: 5000,
      });
      navigate('/admin/firms');
    },
    onError: (error: FirmApiError) => {
      // Handle server errors with detailed field-level feedback
      const firmErrors = error.firm;
      const adminErrors = error.admin_user;
      
      // Helper function to extract error message (handles both string and array)
      const getErrorMessage = (errorValue: string | string[] | undefined): string | null => {
        if (!errorValue) return null;
        if (typeof errorValue === 'string') return errorValue;
        if (Array.isArray(errorValue) && errorValue.length > 0) return errorValue[0];
        return null;
      };
      
      if (firmErrors) {
        Object.entries(firmErrors).forEach(([field, errorValue]) => {
          const message = getErrorMessage(errorValue);
          if (message) {
            toast.error(`Firm ${field}`, {
              description: message,
              duration: 5000,
            });
          }
        });
      }
      
      if (adminErrors) {
        Object.entries(adminErrors).forEach(([field, errorValue]) => {
          const message = getErrorMessage(errorValue);
          if (message) {
            toast.error(`Admin ${field}`, {
              description: message,
              duration: 5000,
            });
          }
        });
      }
      
      // Show generic error if no specific field errors
      if (!firmErrors && !adminErrors) {
        toast.error('Failed to create SMP account', {
          description: error.detail || error.message || 'An unexpected error occurred. Please try again.',
          duration: 5000,
        });
      }
    },
  });

  // Formik form management
  const formik = useFormik<FormValues>({
    initialValues: {
      name: '',
      license_number: '',
      address: '',
      po_box: '',
      firm_certificate: null,
      contact_email: '',
      contact_phone: '',
      country: 'Uganda',
      admin_email: '',
      admin_first_name: '',
      admin_last_name: '',
      admin_practicing_number: '',
      admin_phone_number: '',
    },
    validationSchema,
    onSubmit: (values: FormValues) => {
      const requestData: CreateFirmRequest = {
        firm: {
          name: values.name,
          license_number: values.license_number,
          contact_email: values.contact_email,
          contact_phone: values.contact_phone,
          address: values.address,
          country: values.country,
          ...(values.po_box && { po_box: values.po_box }),
          ...(values.firm_certificate && { firm_certificate: values.firm_certificate }),
        },
        admin_user: {
          email: values.admin_email,
          first_name: values.admin_first_name,
          last_name: values.admin_last_name,
          ...(values.admin_practicing_number && { practicing_number: values.admin_practicing_number }),
          ...(values.admin_phone_number && { phone_number: values.admin_phone_number }),
        },
      };
      
      createFirmMutation.mutate(requestData);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast.error('Invalid file type', {
          description: 'Please select a PDF file',
          duration: 3000,
        });
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File too large', {
          description: 'File size must be less than 5MB',
          duration: 3000,
        });
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      formik.setFieldValue('firm_certificate', file);
    }
  };

  const removeFile = () => {
    formik.setFieldValue('firm_certificate', null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getInputClassName = (fieldName: keyof FormValues) => {
    const baseClass = "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 disabled:bg-gray-100 transition-colors";
    const hasError = formik.touched[fieldName] && formik.errors[fieldName];
    if (hasError) {
      return `${baseClass} border-red-300 focus:ring-red-500 focus:border-red-500`;
    }
    return `${baseClass} border-gray-300 focus:ring-blue-500 focus:border-blue-500`;
  };

  const getSelectClassName = (fieldName: keyof FormValues) => {
    const baseClass = "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 disabled:bg-gray-100 transition-colors";
    const hasError = formik.touched[fieldName] && formik.errors[fieldName];
    if (hasError) {
      return `${baseClass} border-red-300 focus:ring-red-500 focus:border-red-500`;
    }
    return `${baseClass} border-gray-300 focus:ring-blue-500 focus:border-blue-500`;
  };

  return (
    <div className="space-y-6 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Register New Firm</h2>
        <p className="text-gray-600">
          Fill in the details to create a new  firm account
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <form onSubmit={formik.handleSubmit} className="p-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4"> Firm Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Firm Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Firm Name <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="text" 
                    name="name" 
                    placeholder="Enter firm name"
                    value={formik.values.name} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('name')}
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.name}
                    </p>
                  )}
                </div>

                {/* License Number Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    License Number <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="text" 
                    name="license_number" 
                    placeholder="Enter license number"
                    value={formik.values.license_number} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('license_number')}
                  />
                  {formik.touched.license_number && formik.errors.license_number && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.license_number}
                    </p>
                  )}
                </div>

                {/* Physical Address Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Physical Address <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="text" 
                    name="address" 
                    placeholder="Enter physical address"
                    value={formik.values.address} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('address')}
                  />
                  {formik.touched.address && formik.errors.address && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.address}
                    </p>
                  )}
                </div>

                {/* P.O. Box Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    P.O. Box
                  </label>
                  <Input 
                    type="text" 
                    name="po_box" 
                    placeholder="Enter P.O. Box (optional)"
                    value={formik.values.po_box} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition-colors"
                  />
                </div>

                {/* Country Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <select 
                    name="country" 
                    value={formik.values.country} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getSelectClassName('country')}
                  >
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  {formik.touched.country && formik.errors.country && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.country}
                    </p>
                  )}
                </div>

                {/* Firm Certificate Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Firm Certificate (PDF)
                  </label>
                  <div className="space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileChange}
                      disabled={createFirmMutation.isPending}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:bg-gray-100 transition-colors"
                    />
                    {formik.values.firm_certificate && (
                      <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-md border border-blue-200">
                        <span className="text-sm text-blue-900 flex items-center">
                          <svg className="h-4 w-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="truncate">{formik.values.firm_certificate.name}</span>
                        </span>
                        <button
                          type="button"
                          onClick={removeFile}
                          disabled={createFirmMutation.isPending}
                          className="text-blue-600 hover:text-blue-800 disabled:opacity-50 ml-2 flex-shrink-0 transition-colors"
                          title="Remove file"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    )}
                    {formik.touched.firm_certificate && formik.errors.firm_certificate && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {formik.errors.firm_certificate}
                      </p>
                    )}
                    <p className="text-xs text-gray-600 font-semibold">PDF files only, maximum 5MB</p>
                  </div>
                </div>

                {/* Contact Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Email <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="email" 
                    name="contact_email" 
                    placeholder="contact@example.com"
                    value={formik.values.contact_email} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('contact_email')}
                  />
                  {formik.touched.contact_email && formik.errors.contact_email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.contact_email}
                    </p>
                  )}
                </div>

                {/* Contact Phone Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone Number <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="tel" 
                    name="contact_phone" 
                    placeholder="0763337019"
                    value={formik.values.contact_phone} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('contact_phone')}
                  />
                  {formik.touched.contact_phone && formik.errors.contact_phone && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.contact_phone}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Admin User Section */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Firm Practitioner User Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Admin Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="email" 
                    name="admin_email" 
                    placeholder="admin@example.com"
                    value={formik.values.admin_email} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('admin_email')}
                  />
                  {formik.touched.admin_email && formik.errors.admin_email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.admin_email}
                    </p>
                  )}
                </div>

                {/* Admin First Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="text" 
                    name="admin_first_name" 
                    placeholder="Enter first name"
                    value={formik.values.admin_first_name} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('admin_first_name')}
                  />
                  {formik.touched.admin_first_name && formik.errors.admin_first_name && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.admin_first_name}
                    </p>
                  )}
                </div>

                {/* Admin Last Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="text" 
                    name="admin_last_name" 
                    placeholder="Enter last name"
                    value={formik.values.admin_last_name} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className={getInputClassName('admin_last_name')}
                  />
                  {formik.touched.admin_last_name && formik.errors.admin_last_name && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.admin_last_name}
                    </p>
                  )}
                </div>

                {/* Admin Practicing Number Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Practicing Number
                  </label>
                  <Input 
                    type="text" 
                    name="admin_practicing_number" 
                    placeholder="CPA-2025-001 (optional)"
                    value={formik.values.admin_practicing_number} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition-colors"
                  />
                </div>

                {/* Admin Phone Number Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <Input 
                    type="tel" 
                    name="admin_phone_number" 
                    placeholder="+256700123456 (optional)"
                    value={formik.values.admin_phone_number} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={createFirmMutation.isPending}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition-colors"
                  />
                  {formik.touched.admin_phone_number && formik.errors.admin_phone_number && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formik.errors.admin_phone_number}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Initial Account Setup Info */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Initial Account Setup</h3>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900 mb-1">Important Information</h4>
                    <p className="text-sm text-blue-800">
                      Once registered, an email will be sent to the Admin Email with login credentials. 
                      The SMP Admin will be responsible for creating and managing all internal users within their firm.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-between pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/firms')}
                disabled={createFirmMutation.isPending}
                className="border-red-500 text-red-600 hover:bg-red-50"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createFirmMutation.isPending || !formik.isValid}
                className="bg-blue-800 hover:bg-blue-700"
              >
                {createFirmMutation.isPending ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-yellow-400 font-semibold">Registering...</span>
                  </span>
                ) : (
                  <span className="text-white font-semibold">Register SMP Account</span>
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FirmFormPage;
