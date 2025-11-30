import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { clientApi } from '../../lib/api';
import type { CreateClientData } from '../../Types/client';

// Industry Options
const INDUSTRIES = [
  'Accounting & Auditing',
  'Agriculture & Farming',
  'Arts & Entertainment',
  'Automotive',
  'Banking & Financial Services',
  'Construction & Real Estate',
  'Education & Training',
  'Energy & Utilities',
  'Food & Beverage',
  'Healthcare & Medical Services',
  'Hospitality & Tourism',
  'Information Technology',
  'Insurance',
  'Legal Services',
  'Manufacturing - Textiles',
  'Manufacturing - Food Processing',
  'Manufacturing - Other',
  'Media & Communications',
  'Mining & Quarrying',
  'Non-Profit & NGO',
  'Professional Services',
  'Retail & Wholesale',
  'Telecommunications',
  'Transportation & Logistics',
  'Other',
];

// Incorporation Type Options
const INCORPORATION_TYPES = [
  'Private Limited Company',
  'Public Limited Company',
  'Partnership',
  'Sole Proprietorship',
  'Non-Governmental Organization (NGO)',
  'Trust',
  'Cooperative Society',
  'Other',
];

// Ownership Nature Options
const OWNERSHIP_NATURES = [
  'Private',
  'Public',
  'Public quoted'
];

// Validation Schema
const clientValidationSchema = Yup.object().shape({
  // Required Basic Information
  client_name: Yup.string()
    .required('Company name is required')
    .min(2, 'Company name must be at least 2 characters')
    .max(255, 'Company name is too long'),
  
  company_registration_number: Yup.string()
    .required('Company registration number is required')
    .max(100, 'Registration number is too long'),
  
  tax_identification_number: Yup.string()
    .required('Tax identification number (TIN) is required')
    .max(50, 'TIN is too long'),
  
  industry: Yup.string()
    .required('Industry is required'),
  
  contact_email: Yup.string()
    .email('Invalid email address')
    .required('Contact email is required'),
  
  contact_phone: Yup.string()
    .required('Contact phone is required')
    .matches(/^[0-9+\-\s()]*$/, 'Invalid phone number format'),
  
  // Optional Date Field
  date_of_incorporation: Yup.date()
    .nullable()
    .max(new Date(), 'Date cannot be in the future')
    .typeError('Invalid date format'),
  
  // Text Fields
  registered_office: Yup.string().max(500, 'Too long'),
  principal_office: Yup.string().max(500, 'Too long'),
  incorporation_type: Yup.string().max(100, 'Too long'),
  ownership_nature: Yup.string().max(100, 'Too long'),
  company_secretaries: Yup.string().max(255, 'Too long'),
});

const ClientProfilingPage: React.FC = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(true);

  // Create client mutation
  const createClientMutation = useMutation({
    mutationFn: (data: CreateClientData) => clientApi.createClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      toast.success('Client profile created successfully!', {
        description: 'The client has been added to your workspace.',
        duration: 4000,
      });
      formik.resetForm();
      setShowForm(false);
      setTimeout(() => {
        navigate('/admin/clients');
      }, 1000);
    },
    onError: (error: Error) => {
      toast.error('Failed to create client profile', {
        description: error.message || 'Please check your input and try again.',
        duration: 5000,
      });
    },
  });

  // Formik form handler
  const formik = useFormik({
    initialValues: {
      // Required Basic Information
      client_name: '',
      company_registration_number: '',
      tax_identification_number: '',
      industry: '',
      contact_email: '',
      contact_phone: '',
      
      // Optional Basic Information
      date_of_incorporation: '',
      registered_office: '',
      principal_office: '',
      incorporation_type: '',
      ownership_nature: '',
      company_secretaries: '',
    },
    validationSchema: clientValidationSchema,
    onSubmit: async (values) => {
      // Prepare data for API
      const clientData: Record<string, unknown> = {
        client_name: values.client_name,
        company_registration_number: values.company_registration_number,
        tax_identification_number: values.tax_identification_number,
        industry: values.industry,
        contact_email: values.contact_email,
        contact_phone: values.contact_phone,
        
        // Optional fields - send only if filled
        ...(values.date_of_incorporation && { date_of_incorporation: values.date_of_incorporation }),
        ...(values.registered_office && { registered_office: values.registered_office }),
        ...(values.principal_office && { principal_office: values.principal_office }),
        ...(values.incorporation_type && { incorporation_type: values.incorporation_type }),
        ...(values.ownership_nature && { ownership_nature: values.ownership_nature }),
        ...(values.company_secretaries && { company_secretaries: values.company_secretaries }),
      };

      createClientMutation.mutate(clientData as unknown as CreateClientData);
    },
  });

  const renderField = (
    id: string,
    label: string,
    type: string = 'text',
    required: boolean = false,
    placeholder?: string,
    isTextarea: boolean = false
  ) => {
    const fieldProps = formik.getFieldProps(id);
    const error = formik.touched[id as keyof typeof formik.touched] && formik.errors[id as keyof typeof formik.errors];
    
    return (
      <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        {isTextarea ? (
          <textarea
            id={id}
            rows={3}
            placeholder={placeholder}
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              error ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            {...fieldProps}
          />
        ) : (
          <input
            id={id}
            type={type}
            placeholder={placeholder}
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              error ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            {...fieldProps}
          />
        )}
        {error && <p className="mt-1 text-xs text-red-600">{String(error)}</p>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Client Profiling</h1>
            <p className="text-sm text-gray-600 mt-1">
              Create comprehensive client profiles with company and stakeholder information
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add Client Profile
            </button>
          )}
        </div>

        {/* Form */}
        {showForm && (
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            
            {/* SECTION 1: BASIC INFORMATION */}
            <div className="bg-white rounded-lg shadow p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">Basic Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderField('client_name', 'Company Name', 'text', true, 'e.g., XYZ Manufacturing Ltd')}
                {renderField('company_registration_number', 'Company Registration Number', 'text', true, 'e.g., REG2025/001234')}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderField('tax_identification_number', 'Tax Identification Number (TIN)', 'text', true, 'e.g., 1234567890')}
                {renderField('date_of_incorporation', 'Date of Incorporation', 'date')}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                    Industry <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="industry"
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formik.touched.industry && formik.errors.industry
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-300'
                    }`}
                    {...formik.getFieldProps('industry')}
                  >
                    <option value="">Select Industry</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>{ind}</option>
                    ))}
                  </select>
                  {formik.touched.industry && formik.errors.industry && (
                    <p className="mt-1 text-xs text-red-600">{formik.errors.industry}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="incorporation_type" className="block text-sm font-medium text-gray-700 mb-1">
                    Incorporation Type
                  </label>
                  <select
                    id="incorporation_type"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    {...formik.getFieldProps('incorporation_type')}
                  >
                    <option value="">Select Type</option>
                    {INCORPORATION_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="ownership_nature" className="block text-sm font-medium text-gray-700 mb-1">
                    Nature of Ownership
                  </label>
                  <select
                    id="ownership_nature"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    {...formik.getFieldProps('ownership_nature')}
                  >
                    <option value="">Select Nature</option>
                    {OWNERSHIP_NATURES.map((nature) => (
                      <option key={nature} value={nature}>{nature}</option>
                    ))}
                  </select>
                </div>
                {renderField('company_secretaries', 'Company Secretaries', 'text', false, 'e.g., John Smith & Associates')}
              </div>
            </div>

            {/* SECTION 2: CONTACT INFORMATION */}
            <div className="bg-white rounded-lg shadow p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">Contact Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderField('contact_email', 'Contact Email', 'email', true, 'info@company.com')}
                {renderField('contact_phone', 'Contact Phone', 'tel', true, '+256700123456')}
              </div>
              
              {renderField('registered_office', 'Registered Office Address', 'text', false, 'Plot 123, Industrial Area, Kampala, Uganda', true)}
              {renderField('principal_office', 'Principal Office Location (if different)', 'text', false, 'Same as registered office or different location', true)}
            </div>

            {/* FORM ACTIONS */}
            <div className="flex items-center justify-end gap-4 pt-6 sticky bottom-0 bg-gray-50 py-4 border-t">
              <button
                type="button"
                onClick={() => {
                  formik.resetForm();
                  setShowForm(false);
                }}
                disabled={createClientMutation.isPending}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createClientMutation.isPending}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {createClientMutation.isPending ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Creating...
                  </>
                ) : (
                  'Create Client Profile'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ClientProfilingPage;
