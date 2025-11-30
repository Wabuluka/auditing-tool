import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

interface BroughtForwardPoint {
  id: string;
  point: string;
  wpReference: string;
  clearanceInitials: string;
  clearanceDate: string;
  fromPreviousYear?: boolean;
}

const BroughtForwardPoints: React.FC = () => {
  const { engagementId } = useParams<{ engagementId: string }>();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    engagementId: engagementId || '',
    clientName: '',
    periodEnded: '',
    preparedBy: '',
    preparedDate: new Date().toISOString().split('T')[0],
    reviewedBy: '',
    reviewedDate: '',
  });
  
  const [points, setPoints] = useState<BroughtForwardPoint[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const addPoint = () => {
    setPoints([...points, {
      id: Date.now().toString(),
      point: '',
      wpReference: '',
      clearanceInitials: '',
      clearanceDate: '',
      fromPreviousYear: false
    }]);
  };
  
  const updatePoint = (id: string, field: keyof BroughtForwardPoint, value: string | boolean) => {
    setPoints(points.map(p => p.id === id ? { ...p, [field]: value } : p));
  };
  
  const removePoint = (id: string) => {
    setPoints(points.filter(p => p.id !== id));
  };

  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };
  
  const handleSave = () => {
    console.log('Saving brought forward points:', { ...formData, points, uploadedFiles });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };
  
  return (
    <div className="min-h-screen bg-white">
      <VisualScrollStepper />

      <div className="bg-white">
        <div className="px-8 py-8">
          <button onClick={() => navigate(-1)} className="text-[#0066CC] hover:text-[#003057] mb-4 flex items-center">
            <span className="mr-2">←</span> Back to Planning
          </button>
          <h1 className="text-3xl font-semibold text-[#003057]">Brought Forward Points</h1>
          <p className="text-gray-600 mt-2">Points from previous audit and new points to carry forward</p>
        </div>

        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-green-800 font-medium">Brought forward points saved successfully!</span>
          </div>
        )}

        {/* Client Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Client Name</label>
              <input type="text" value={formData.clientName}
                onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                placeholder="Enter client name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Period Ended</label>
              <input type="date" value={formData.periodEnded}
                onChange={(e) => setFormData({...formData, periodEnded: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]" />
            </div>
          </div>
        </div>

        {/* Objectives Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">OBJECTIVES</h2>
          <div className="bg-blue-50 border-l-4 border-[#0066CC] p-4 mb-4">
            <p className="text-gray-800">
              To bring forward from the last year's audit file and to carry forward to next year's audit file items which may affect the conduct or cost of the audit and which might otherwise be overlooked.
            </p>
          </div>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> Points brought forward must not include work still outstanding or not completed if these were planned to be audit evidence for the current year.
            </p>
          </div>
        </div>

        {/* Procedure Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4">PROCEDURE</h2>
          <div className="space-y-3">
            <div className="flex items-start">
              <span className="text-[#0066CC] mr-2">•</span>
              <p className="text-gray-800">Ensure that the points forward schedule from the previous year is brought forward and properly dealt with.</p>
            </div>
            <div className="flex items-start">
              <span className="text-[#0066CC] mr-2">•</span>
              <p className="text-gray-800">Throughout the audit process, record any points to be carried forward.</p>
            </div>
            <div className="flex items-start">
              <span className="text-[#0066CC] mr-2">•</span>
              <p className="text-gray-800">The left-hand side should record the points and the right-hand side its eventual clearance during the following year's audit.</p>
            </div>
            <div className="flex items-start">
              <span className="text-[#0066CC] mr-2">•</span>
              <p className="text-gray-800">Use additional schedules where required.</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-3">Consider:</h3>
            <div className="space-y-2 ml-4">
              <div className="flex items-start">
                <span className="text-[#0066CC] mr-2">1.</span>
                <p className="text-gray-800">New information / developments / procedures which have no material bearing on the current year's financial statements but might be helpful in future years.</p>
              </div>
              <div className="flex items-start">
                <span className="text-[#0066CC] mr-2">2.</span>
                <p className="text-gray-800">Alternative sources of evidence that might provide better audit assurance or reduced costs.</p>
              </div>
              <div className="flex items-start">
                <span className="text-[#0066CC] mr-2">3.</span>
                <p className="text-gray-800">Ideas for improving efficiency.</p>
              </div>
              <div className="flex items-start">
                <span className="text-[#0066CC] mr-2">4.</span>
                <p className="text-gray-800">Requests from the client.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Points Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[#003057]">Brought Forward Points</h2>
            <button onClick={addPoint}
              className="px-4 py-2 bg-[#0066CC] text-white rounded-lg hover:bg-[#003057] transition-colors text-sm font-medium">
              + Add Point
            </button>
          </div>

          {points.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">#</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">POINTS</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">W/P REF</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">CLEARANCE<br/>Initial/Date</th>
                    <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {points.map((point, index) => (
                    <tr key={point.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 text-sm">{index + 1}</td>
                      <td className="border border-gray-300 px-2 py-2">
                        <textarea value={point.point}
                          onChange={(e) => updatePoint(point.id, 'point', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                          placeholder="Describe the point to be carried forward..." />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input type="text" value={point.wpReference}
                          onChange={(e) => updatePoint(point.id, 'wpReference', e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                          placeholder="W/P" />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <div className="space-y-2">
                          <input type="text" value={point.clearanceInitials}
                            onChange={(e) => updatePoint(point.id, 'clearanceInitials', e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                            placeholder="Initials" />
                          <input type="date" value={point.clearanceDate}
                            onChange={(e) => updatePoint(point.id, 'clearanceDate', e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]" />
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-2 text-center">
                        <button onClick={() => removePoint(point.id)} className="text-red-600 hover:text-red-800">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-600">No brought forward points yet. Click "Add Point" to begin.</p>
            </div>
          )}
        </div>

        {/* Prepared and Reviewed By */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#003057] mb-4 pb-3 border-b">Prepared and Reviewed By</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Prepared By</label>
                <input type="text" value={formData.preparedBy}
                  onChange={(e) => setFormData({...formData, preparedBy: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  placeholder="Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input type="date" value={formData.preparedDate}
                  onChange={(e) => setFormData({...formData, preparedDate: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reviewed By</label>
                <input type="text" value={formData.reviewedBy}
                  onChange={(e) => setFormData({...formData, reviewedBy: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                  placeholder="Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input type="date" value={formData.reviewedDate}
                  onChange={(e) => setFormData({...formData, reviewedDate: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]" />
              </div>
            </div>
          </div>
        </div>

        {/* File Upload Component - Supporting Documents */}
        <div className="mb-6">
          <FileUpload
            title="Supporting Documents & Evidence"
            description="Word (.doc, .docx), Excel (.xls, .xlsx), or PDF files"
            isOptional={true}
            maxFiles={10}
            onFilesChange={handleFilesChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button onClick={() => navigate(-1)}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors">
            Cancel
          </button>
          <button onClick={handleSave}
            className="px-8 py-3 bg-[#003057] text-white rounded-lg hover:bg-[#002040] font-medium transition-colors shadow-sm">
            Save Brought Forward Points
          </button>
        </div>
      </div>
    </div>
  );
};

export default BroughtForwardPoints;