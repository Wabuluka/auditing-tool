import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { engagementApi, clientApi, userApi } from '../../lib/api';
import { Loader2, Plus, Trash2, ArrowLeft } from 'lucide-react';
import type { Client } from '../../Types/client';

interface TeamMember {
  user_username: string;
  role: 'Preparer' | 'Reviewer' | 'QA Reviewer' | 'Engagement Partner' | 'Manager' | 'Senior' | 'Assistant' | 'Specialist';
  is_primary: boolean;
  budgeted_hours?: number;
  responsibility_areas?: string;
}

interface EngagementFormValues {
  client: number | string;
  name: string;
  engagement_type: string;
  description: string;
  start_date: string;
  end_date: string;
  materiality_consideration: string;
  team: TeamMember[];
}

const validationSchema = Yup.object({
  client: Yup.number()
    .required('Client is required')
    .typeError('Please select a valid client'),
  name: Yup.string().required('Engagement name is required'),
  engagement_type: Yup.string().required('Engagement type is required'),
  description: Yup.string(),
  start_date: Yup.date()
    .required('Start date is required')
    .typeError('Please enter a valid date'),
  end_date: Yup.date()
    .required('End date is required')
    .min(Yup.ref('start_date'), 'End date must be after start date')
    .typeError('Please enter a valid date'),
  materiality_consideration: Yup.string(),
  team: Yup.array()
    .of(
      Yup.object({
        user_username: Yup.string().required('Username is required'),
        role: Yup.string().required('Role is required'),
        is_primary: Yup.boolean().required(),
        budgeted_hours: Yup.number().min(0, 'Hours must be positive'),
        responsibility_areas: Yup.string(),
      })
    )
    .min(1, 'At least one team member is required'),
});

const AddEngagementPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch clients for dropdown
  const { data: clientsData, isLoading: clientsLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: clientApi.getClients,
  });

  // Fetch users for team member dropdown
  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['users'],
    queryFn: userApi.getUsers,
  });

  // Filter clients to only show approved ones
  const allClients = clientsData?.results || [];
  const clients = allClients.filter((client: Client) => 
    client.acceptance?.status === 'Approved'
  );

  // Get users list
  const users = usersData?.results || [];

  // Create engagement mutation
  const createEngagementMutation = useMutation({
    mutationFn: engagementApi.createEngagement,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['engagements'] });
      toast.success('Engagement created successfully!', {
        description: `Engagement number: ${data.engagement_number || 'N/A'}`,
      });
      navigate('/admin/engagements');
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      console.error('Error creating engagement:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create engagement';
      toast.error('Error', {
        description: errorMessage,
      });
    },
  });

  const formik = useFormik<EngagementFormValues>({
    initialValues: {
      client: '' as number | string,
      name: '',
      engagement_type: '',
      description: '',
      start_date: '',
      end_date: '',
      materiality_consideration: '',
      team: [],
    },
    validationSchema,
    onSubmit: (values) => {
      // Prevent multiple submissions
      if (createEngagementMutation.isPending) {
        return;
      }
      
      // Ensure client is a number
      const payload = {
        ...values,
        client: Number(values.client),
      };
      createEngagementMutation.mutate(payload);
    },
  });

  const engagementTypes = [
    'Financial Audit',
    'Internal Audit',
    'Tax Advisory',
    'Forensic Audit',
    'Management Consulting',
    'Compilation',
    'Review',
    'Agreed Upon Procedures',
  ];


  const handleAddTeamMember = () => {
    formik.setFieldValue('team', [
      ...formik.values.team,
      {
        user_username: '',
        role: 'Preparer',
        is_primary: formik.values.team.length === 0, // First member is primary by default
        budgeted_hours: 0,
        responsibility_areas: '',
      },
    ]);
  };

  const handleRemoveTeamMember = (index: number) => {
    const newTeam = formik.values.team.filter((_, i) => i !== index);
    formik.setFieldValue('team', newTeam);
  };

  const handleTeamMemberChange = (index: number, field: keyof TeamMember, value: string | number | boolean) => {
    const newTeam = [...formik.values.team];
    newTeam[index] = { ...newTeam[index], [field]: value };
    formik.setFieldValue('team', newTeam);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Create New Engagement</h2>
          <p className="text-gray-600">
            Set up engagement details and assign team members
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/admin/engagements')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Engagements
        </Button>
      </div>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Client */}
            <div>
              <Label htmlFor="client">Client *</Label>
              <select
                id="client"
                name="client"
                value={formik.values.client}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`h-10 w-full rounded-md border px-3 text-sm ${
                  formik.touched.client && formik.errors.client
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
                disabled={clientsLoading}
              >
                <option value="">
                  {clientsLoading 
                    ? 'Loading clients...' 
                    : clients.length === 0 
                      ? 'No approved clients available' 
                      : 'Select client'}
                </option>
                {clients.map((client: Client) => (
                  <option key={client.id} value={client.id}>
                    {client.client_name}
                  </option>
                ))}
              </select>
              {formik.touched.client && formik.errors.client && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.client}</p>
              )}
              {!clientsLoading && clients.length === 0 && (
                <p className="text-amber-600 text-sm mt-1">
                  No approved clients found. Please ensure clients have completed and approved their acceptance forms.
                </p>
              )}
            </div>

            {/* Engagement Name */}
            <div>
              <Label htmlFor="name">Engagement Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={
                  formik.touched.name && formik.errors.name ? 'border-red-500' : ''
                }
                placeholder="e.g., 2024 Annual Audit"
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
              )}
            </div>

            {/* Engagement Type */}
            <div>
              <Label htmlFor="engagement_type">Engagement Type *</Label>
              <select
                id="engagement_type"
                name="engagement_type"
                value={formik.values.engagement_type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`h-10 w-full rounded-md border px-3 text-sm ${
                  formik.touched.engagement_type && formik.errors.engagement_type
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
              >
                <option value="">Select engagement type</option>
                {engagementTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {formik.touched.engagement_type && formik.errors.engagement_type && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.engagement_type}</p>
              )}
            </div>

            {/* Start Date */}
            <div>
              <Label htmlFor="start_date">Start Date *</Label>
              <Input
                id="start_date"
                name="start_date"
                type="date"
                value={formik.values.start_date}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={
                  formik.touched.start_date && formik.errors.start_date
                    ? 'border-red-500'
                    : ''
                }
              />
              {formik.touched.start_date && formik.errors.start_date && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.start_date}</p>
              )}
            </div>

            {/* End Date */}
            <div>
              <Label htmlFor="end_date">End Date *</Label>
              <Input
                id="end_date"
                name="end_date"
                type="date"
                value={formik.values.end_date}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={
                  formik.touched.end_date && formik.errors.end_date ? 'border-red-500' : ''
                }
              />
              {formik.touched.end_date && formik.errors.end_date && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.end_date}</p>
              )}
            </div>

            {/* Materiality Consideration */}
            <div>
              <Label htmlFor="materiality_consideration">Materiality Consideration</Label>
              <Input
                id="materiality_consideration"
                name="materiality_consideration"
                type="text"
                value={formik.values.materiality_consideration}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="e.g., UGX 5M"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                rows={3}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Brief description of the engagement..."
              />
            </div>
          </div>
        </Card>

        {/* Team Assignment */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Team Assignment *</h3>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddTeamMember}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Team Member
            </Button>
          </div>

          {formik.touched.team && typeof formik.errors.team === 'string' && (
            <p className="text-red-500 text-sm mb-4">{formik.errors.team}</p>
          )}

          {formik.values.team.length === 0 ? (
            <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
              <p className="mb-2">No team members assigned yet</p>
              <p className="text-sm">Click "Add Team Member" to assign team members to this engagement</p>
            </div>
          ) : (
            <div className="space-y-4">
              {formik.values.team.map((member, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    {/* Username */}
                    <div className="md:col-span-2">
                      <Label htmlFor={`team.${index}.user_username`}>Team Member *</Label>
                      <select
                        id={`team.${index}.user_username`}
                        name={`team.${index}.user_username`}
                        value={member.user_username}
                        onChange={(e) => {
                          const selectedUsername = e.target.value;
                          
                          // Auto-populate role based on selected user
                          const selectedUser = users.find(u => u.username === selectedUsername);
                          
                          // Update both username and role in a single operation
                          const newTeam = [...formik.values.team];
                          newTeam[index] = {
                            ...newTeam[index],
                            user_username: selectedUsername,
                            role: selectedUser?.role as TeamMember['role'] || newTeam[index].role
                          };
                          formik.setFieldValue('team', newTeam);
                        }}
                        onBlur={formik.handleBlur}
                        disabled={usersLoading}
                        className={`h-10 w-full rounded-md border px-3 text-sm ${
                          formik.touched.team?.[index]?.user_username &&
                          (formik.errors.team?.[index] as Partial<Record<keyof TeamMember, string>>)?.user_username
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      >
                        <option value="">
                          {usersLoading ? 'Loading users...' : 'Select a team member'}
                        </option>
                        {users.map((user) => (
                          <option key={user.username} value={user.username}>
                            {user.first_name} {user.last_name} ({user.role})
                          </option>
                        ))}
                      </select>
                      {formik.touched.team?.[index]?.user_username &&
                        (formik.errors.team?.[index] as Partial<Record<keyof TeamMember, string>>)?.user_username && (
                          <p className="text-red-500 text-xs mt-1">
                            {(formik.errors.team?.[index] as Partial<Record<keyof TeamMember, string>>)?.user_username}
                          </p>
                        )}
                      {users.length === 0 && !usersLoading && (
                        <p className="text-yellow-600 text-xs mt-1">
                          No users available in your firm
                        </p>
                      )}
                    </div>

                    {/* Role */}
                    <div>
                      <Label htmlFor={`team.${index}.role`}>Role *</Label>
                      <Input
                        id={`team.${index}.role`}
                        name={`team.${index}.role`}
                        type="text"
                        value={member.role}
                        disabled
                        className="bg-gray-100 cursor-not-allowed"
                        placeholder="Auto-populated"
                      />
                    </div>

                    {/* Budgeted Hours */}
                    <div>
                      <Label htmlFor={`team.${index}.budgeted_hours`}>Hours</Label>
                      <Input
                        id={`team.${index}.budgeted_hours`}
                        name={`team.${index}.budgeted_hours`}
                        type="number"
                        min="0"
                        value={member.budgeted_hours || ''}
                        onChange={(e) =>
                          handleTeamMemberChange(
                            index,
                            'budgeted_hours',
                            e.target.value ? parseFloat(e.target.value) : 0
                          )
                        }
                        placeholder="0"
                      />
                    </div>

                    {/* Is Primary */}
                    <div className="flex items-center pt-6">
                      <input
                        id={`team.${index}.is_primary`}
                        name={`team.${index}.is_primary`}
                        type="checkbox"
                        checked={member.is_primary}
                        onChange={(e) =>
                          handleTeamMemberChange(index, 'is_primary', e.target.checked)
                        }
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <Label
                        htmlFor={`team.${index}.is_primary`}
                        className="ml-2 text-sm text-gray-700"
                      >
                        Primary
                      </Label>
                    </div>

                    {/* Remove Button */}
                    <div className="flex items-end">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveTeamMember(index)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 w-full"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>

                  {/* Responsibility Areas */}
                  <div className="mt-3">
                    <Label htmlFor={`team.${index}.responsibility_areas`}>
                      Responsibility Areas
                    </Label>
                    <Input
                      id={`team.${index}.responsibility_areas`}
                      name={`team.${index}.responsibility_areas`}
                      type="text"
                      value={member.responsibility_areas || ''}
                      onChange={(e) =>
                        handleTeamMemberChange(index, 'responsibility_areas', e.target.value)
                      }
                      placeholder="e.g., Cash, Receivables, Inventory"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/admin/engagements')}
            disabled={createEngagementMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={createEngagementMutation.isPending || !formik.isValid || formik.isSubmitting}
          >
            {createEngagementMutation.isPending && (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            )}
            {createEngagementMutation.isPending ? 'Creating...' : 'Create Engagement'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddEngagementPage;
