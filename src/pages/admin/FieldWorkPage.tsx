import React from 'react';

const FieldWorkPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">Field Work</h2>
        <p className="text-gray-600 mt-1">Manage on-site audit activities and field work documentation</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">Field Work Plans</h3>
          <p className="text-blue-700 text-sm">Plan and schedule field activities</p>
        </div>
        
        <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
          <h3 className="font-semibold text-orange-900 mb-2">On-site Activities</h3>
          <p className="text-orange-700 text-sm">Track current field work progress</p>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <h3 className="font-semibold text-green-900 mb-2">Field Documentation</h3>
          <p className="text-green-700 text-sm">Store field work findings and notes</p>
        </div>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Field Work Management</h3>
        <p className="text-gray-600">Field work planning and documentation features will be implemented here.</p>
      </div>
    </div>
  );
};

export default FieldWorkPage;