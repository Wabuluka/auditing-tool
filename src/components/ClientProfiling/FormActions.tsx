/**
 * Form Actions Component
 * Displays save status and form action buttons (Clear, Save)
 */


import React from 'react';
import { Button } from '../ui/button';
import { generateClientProfilePDF } from '../../utils/generateClientProfilePDF';

interface FormActionsProps {
  saveStatus: 'idle' | 'saving' | 'saved';
  onClear: () => void;
  onSubmit: () => void;
  formData?: Record<string, unknown>;
}

export const FormActions: React.FC<FormActionsProps> = ({
  saveStatus,
  onClear,
  onSubmit
  ,formData
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 pt-4 border-t-[0.5px] border-gray-200">
      <div className="flex items-center space-x-2 mb-2 sm:mb-0">
        {saveStatus === 'saving' && <span className="text-blue-600 text-xs">Saving...</span>}
        {saveStatus === 'saved' && <span className="text-green-600 text-xs">Saved!</span>}
      </div>
      <div className="flex flex-row space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={onClear}
        >
          Clear Form
        </Button>
        <Button
          type="button"
          onClick={onSubmit}
          className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white"
        >
          Save Client Profile
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => formData && generateClientProfilePDF(formData)}
          className="border-blue-700 text-blue-700 hover:bg-blue-50"
        >
          Save as PDF
        </Button>
      </div>
    </div>
  );
};
