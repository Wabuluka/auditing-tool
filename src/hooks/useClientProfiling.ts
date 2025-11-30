/**
 * useClientProfiling Hook
 * Manages client profiling form state and operations
 */

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ClientProfilingService, type ClientProfileFormData } from '../Services/ClientProfilingService';
import { ClientDataAdapter } from '../adapters/ClientDataAdapter';
import type { Client } from '../Types/client';
import type { ClientFileType } from '../adapters/ClientDataAdapter';

export const useClientProfiling = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get edit/view data from navigation state
  const editData = location.state as { client?: Client | ClientFileType; isEdit?: boolean; isView?: boolean } | null;
  const isEditing = editData?.isEdit || false;
  const isViewing = editData?.isView || false;
  const clientToEdit = editData?.client;

  const [formData, setFormData] = useState<ClientProfileFormData>(() => {
    // Initialize with edit/view data if available
    if ((isEditing || isViewing) && clientToEdit) {
      return ClientDataAdapter.toFormData(clientToEdit);
    }
    return ClientProfilingService.getEmptyFormData();
  });

  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Load saved draft on mount (only if not editing or viewing)
  useEffect(() => {
    if (!isEditing && !isViewing) {
      const draft = ClientProfilingService.loadDraft();
      if (draft) {
        setFormData(prev => ({ ...prev, ...draft }));
      }
    }
  }, [isEditing, isViewing]);

  // Auto-save to localStorage (excluding file objects, only if not editing or viewing)
  useEffect(() => {
    if (!isEditing && !isViewing) {
      ClientProfilingService.saveDraft(formData);
    }
  }, [formData, isEditing, isViewing]);

  const handleInputChange = (field: keyof ClientProfileFormData, value: string | File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setSaveStatus('idle');
  };

  const handleSubmit = async (): Promise<void> => {
    setSaveStatus('saving');
    
    try {
      await ClientProfilingService.saveProfile(formData);
      setSaveStatus('saved');
      
      // Clear the form
      setFormData(ClientProfilingService.getEmptyFormData());
      
      // Clear draft
      ClientProfilingService.clearDraft();
      
      // Show success message and redirect to clients page
      console.log('✅ Client profile saved successfully! Client will now appear in workspace.');
      
      setTimeout(() => {
        navigate('/admin/clients');
      }, 500);
    } catch (error) {
      console.error('Failed to save client profile:', error);
      setSaveStatus('idle');
      throw error;
    }
  };

  const handleClearForm = () => {
    setFormData(ClientProfilingService.getEmptyFormData());
    ClientProfilingService.clearDraft();
    setSaveStatus('idle');
  };

  return {
    formData,
    saveStatus,
    isEditing,
    isViewing,
    handleInputChange,
    handleSubmit,
    handleClearForm
  };
};
