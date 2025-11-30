interface ActionButtonsProps {
  onSaveDraft: () => void;
  onViewDraft: () => void;
}

export const ActionButtons = ({ onSaveDraft, onViewDraft }: ActionButtonsProps) => {
  return (
    <div className="flex justify-between items-center pt-8 border-t border-gray-200">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg transition-colors duration-200 font-medium"
      >
        Cancel
      </button>
      <div className="flex space-x-4">
        <button
          type="button"
          onClick={onSaveDraft}
          className="bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900 transition-colors duration-200 font-medium"
        >
          Save Form
        </button>
        <button
          type="button"
          onClick={onViewDraft}
          className="bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900 transition-colors duration-200 font-medium"
        >
          View Draft
        </button>
      </div>
    </div>
  );
};