import React, { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

interface FormData {
  name: string;
  description: string;
  permissions: string[];
}

interface FormErrors {
  name?: string;
  description?: string;
  permissions?: string;
}

const AddRolePage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    permissions: []
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available permissions grouped by categories
  const availablePermissions: Permission[] = [
    // User Management
    { id: 'user.view', name: 'View Users', description: 'View user profiles and information', category: 'User Management' },
    { id: 'user.create', name: 'Create Users', description: 'Create new user accounts', category: 'User Management' },
    { id: 'user.edit', name: 'Edit Users', description: 'Modify user profiles and settings', category: 'User Management' },
    { id: 'user.delete', name: 'Delete Users', description: 'Remove user accounts', category: 'User Management' },
    
    // Role Management
    { id: 'role.view', name: 'View Roles', description: 'View role definitions and permissions', category: 'Role Management' },
    { id: 'role.create', name: 'Create Roles', description: 'Create new roles and assign permissions', category: 'Role Management' },
    { id: 'role.edit', name: 'Edit Roles', description: 'Modify role permissions and settings', category: 'Role Management' },
    { id: 'role.delete', name: 'Delete Roles', description: 'Remove custom roles', category: 'Role Management' },
    
    // Audit Management
    { id: 'audit.view', name: 'View Audits', description: 'View audit engagements and reports', category: 'Audit Management' },
    { id: 'audit.create', name: 'Create Audits', description: 'Initiate new audit engagements', category: 'Audit Management' },
    { id: 'audit.edit', name: 'Edit Audits', description: 'Modify audit details and progress', category: 'Audit Management' },
    { id: 'audit.delete', name: 'Delete Audits', description: 'Remove audit engagements', category: 'Audit Management' },
    { id: 'audit.approve', name: 'Approve Audits', description: 'Approve and finalize audit reports', category: 'Audit Management' },
    
    // Client Management
    { id: 'client.view', name: 'View Clients', description: 'View client profiles and information', category: 'Client Management' },
    { id: 'client.create', name: 'Create Clients', description: 'Add new client profiles', category: 'Client Management' },
    { id: 'client.edit', name: 'Edit Clients', description: 'Modify client information', category: 'Client Management' },
    { id: 'client.delete', name: 'Delete Clients', description: 'Remove client profiles', category: 'Client Management' },
    
    // Reports & Analytics
    { id: 'report.view', name: 'View Reports', description: 'Access and view generated reports', category: 'Reports & Analytics' },
    { id: 'report.create', name: 'Generate Reports', description: 'Create custom reports and analytics', category: 'Reports & Analytics' },
    { id: 'report.export', name: 'Export Reports', description: 'Export reports to PDF/CSV formats', category: 'Reports & Analytics' },
    
    // System Settings
    { id: 'system.settings', name: 'System Settings', description: 'Access and modify system configuration', category: 'System Settings' },
    { id: 'system.logs', name: 'Activity Logs', description: 'View system activity and audit logs', category: 'System Settings' },
    { id: 'system.backup', name: 'Backup & Restore', description: 'Manage system backups and restoration', category: 'System Settings' }
  ];

  // Group permissions by category
  const permissionsByCategory = availablePermissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev.permissions, permissionId]
        : prev.permissions.filter(id => id !== permissionId)
    }));
  };

  const handleCategoryToggle = (category: string, checked: boolean) => {
    const categoryPermissions = permissionsByCategory[category].map(p => p.id);
    
    setFormData(prev => ({
      ...prev,
      permissions: checked
        ? [...new Set([...prev.permissions, ...categoryPermissions])]
        : prev.permissions.filter(id => !categoryPermissions.includes(id))
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Required field validation
    if (!formData.name.trim()) newErrors.name = 'Role name is required';
    if (!formData.description.trim()) newErrors.description = 'Role description is required';
    if (formData.permissions.length === 0) newErrors.permissions = 'At least one permission must be selected';

    // Role name validation (alphanumeric and spaces only)
    if (formData.name && !/^[a-zA-Z0-9\s]+$/.test(formData.name)) {
      newErrors.name = 'Role name can only contain letters, numbers, and spaces';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Role data to submit:', formData);
      
      // Reset form or redirect
      alert('Role created successfully!');
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        permissions: []
      });
      
    } catch (error) {
      console.error('Error creating role:', error);
      alert('Error creating role. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    // Navigate back to role management page
    window.history.back();
  };

  const isCategoryFullySelected = (category: string): boolean => {
    const categoryPermissions = permissionsByCategory[category].map(p => p.id);
    return categoryPermissions.every(id => formData.permissions.includes(id));
  };

  const isCategoryPartiallySelected = (category: string): boolean => {
    const categoryPermissions = permissionsByCategory[category].map(p => p.id);
    return categoryPermissions.some(id => formData.permissions.includes(id)) && !isCategoryFullySelected(category);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Add New Role</h2>
        <p className="text-gray-600">
          Create a new role and define its permissions within the audit management application.
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="name">Role Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? 'border-red-500' : ''}
                  placeholder="Enter role name (e.g., Senior Auditor)"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className={`w-full min-h-[100px] rounded-md border px-3 py-2 text-sm resize-none ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Describe the role's responsibilities and scope..."
                />
                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Permissions *</h3>
            {errors.permissions && <p className="text-red-500 text-sm mb-4">{errors.permissions}</p>}
            
            <div className="space-y-6">
              {Object.entries(permissionsByCategory).map(([category, permissions]) => (
                <div key={category} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <input
                      type="checkbox"
                      id={`category-${category}`}
                      checked={isCategoryFullySelected(category)}
                      ref={input => {
                        if (input) input.indeterminate = isCategoryPartiallySelected(category);
                      }}
                      onChange={(e) => handleCategoryToggle(category, e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor={`category-${category}`} className="ml-2 text-sm font-medium text-gray-900">
                      {category}
                    </label>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-6">
                    {permissions.map((permission) => (
                      <div key={permission.id} className="flex items-start space-x-2">
                        <input
                          type="checkbox"
                          id={permission.id}
                          checked={formData.permissions.includes(permission.id)}
                          onChange={(e) => handlePermissionChange(permission.id, e.target.checked)}
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
                        />
                        <div className="flex-1">
                          <label htmlFor={permission.id} className="text-sm font-medium text-gray-700">
                            {permission.name}
                          </label>
                          <p className="text-xs text-gray-500">{permission.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Permissions Summary */}
          {formData.permissions.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-900 mb-2">
                Selected Permissions ({formData.permissions.length})
              </h4>
              <div className="flex flex-wrap gap-1">
                {formData.permissions.map(permissionId => {
                  const permission = availablePermissions.find(p => p.id === permissionId);
                  return (
                    <span
                      key={permissionId}
                      className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                    >
                      {permission?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating Role...</span>
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Create Role</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddRolePage;