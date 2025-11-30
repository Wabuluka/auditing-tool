import React, { useState,useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {engagementApi} from '../../lib/api';

interface PlanningPhase {
  id: string;
  name: string;
  progress: number;
  route: string;
  status: 'not-started' | 'in-progress' | 'completed';
}

/** ========================================================================== */

const PlanningDashboard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
      const [engagement, setEngagement] = useState<Record<string, unknown> | null>(null);
       const [searchTerm, setSearchTerm] = useState('');
  // Search only

  useEffect(() => {
      if (!id) return;
      setLoading(true);
      engagementApi.getEngagement(id)
        .then((data) => {
          setEngagement(data);
          setLoading(false);
        })
        .catch((err) => {
          setError('Failed to load engagement details');
          setLoading(false);
          return err;
        });
    }, [id]);
     if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }
  if (!engagement) {
    return <div className="p-8 text-center">No details found.</div>;
  }
 

  // Planning activities
  const planningPhases: PlanningPhase[] = [
    { id: '1',  name: 'Overall Audit Strategy & Plan',                    progress: 100, route: 'audit-strategy', status: 'completed' },
    { id: '2',  name: 'Audit Planning Checklist',                        progress: 100, route: 'planning-checklist', status: 'completed' },
    { id: '3',  name: 'Brought Forward Points',                          progress: 60,  route: 'brought-forward', status: 'in-progress' },
    { id: '4',  name: "Understanding the Entity's Business & Environment", progress: 0,   route: 'entity-business', status: 'not-started' },
    { id: '5',  name: 'Understanding the Entity & Its Internal Control',  progress: 0,   route: 'entity-internal-control', status: 'not-started' },
    { id: '6',  name: 'Understanding Entity Internal Control & Technology', progress: 0,  route: 'control-technology', status: 'not-started' },
    { id: '7',  name: 'Risk Assessment',                                  progress: 60,  route: 'risk-assessment', status: 'in-progress' },
    { id: '8',  name: 'Assessment of Fraud Risk',                         progress: 25,  route: 'fraud-risk', status: 'in-progress' },
    { id: '9',  name: 'Materiality',                                      progress: 50,  route: 'materiality', status: 'in-progress' },
    { id: '10', name: 'Sampling',                                         progress: 0,   route: 'sampling', status: 'not-started' },
    { id: '11', name: 'Analytical Review',                                progress: 0,   route: 'analytical-review', status: 'not-started' },
    { id: '12', name: 'Planning Meeting Agenda',                          progress: 0,   route: 'planning-meeting', status: 'not-started' },
    { id: '13', name: 'Team Briefing & Internal Planning',                progress: 0,   route: 'team-briefing', status: 'not-started' },
    { id: '14', name: 'Time Budgets',                                     progress: 0,   route: 'time-budgets', status: 'not-started' },
    { id: '15', name: 'Going Concern & Review Program',                   progress: 0,   route: 'going-concern', status: 'not-started' },
    { id: '16', name: 'Permanent Audit File Review Checklist',            progress: 0,   route: 'permanent-file-review', status: 'not-started' },
    { id: '17', name: 'System Notes',                                     progress: 0,   route: 'system-notes', status: 'not-started' }
  ];

  // Filter activities
  const filteredActivities = planningPhases.filter(phase => {
    const searchLower = searchTerm.toLowerCase();
    return phase.name.toLowerCase().includes(searchLower);
  });

  // Calculate overall progress
  const completedCount = planningPhases.filter(p => p.status === 'completed').length;
  const overallProgress = Math.round((completedCount / planningPhases.length) * 100);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  const handleNavigate = (route: string) => {
    navigate(`/admin/audit-planning/${route}`);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Engagement Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <span className="text-sm text-gray-500 block mb-2">Engagement</span>
            <h1 className="text-3xl font-semibold text-[#003057] mb-2">{String(engagement.name)}</h1>
            <p className="text-sm text-gray-600">
              Client: {String(engagement.client_name)} | Due Date: {String(engagement.end_date)}
            </p>
          </div>
          <button 
            onClick={() => navigate(`/admin/engagements`)}
            className="bg-[#003057] text-white px-6 py-2 rounded hover:bg-[#002040] transition-colors"
          >
            View Details
          </button>
        </div>
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Overall Planning Progress</span>
            <span className="text-base font-semibold text-[#003057]">{overallProgress}% ({completedCount}/{planningPhases.length} completed)</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#0066CC] rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Planning Activities */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-[#003057]">Planning Activities</h2>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
        {filteredActivities.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500">
              {searchTerm ? 'No activities found matching your search' : 'No activities found'}
            </p>
          </div>
        ) : (
          filteredActivities.map((phase) => (
            <div 
              key={phase.id}
              onClick={() => handleNavigate(phase.route)}
              className="bg-white rounded-lg border border-gray-200 p-5 cursor-pointer hover:border-[#003057] hover:shadow-md transition-all duration-200 group"
            >
              {/* Activity Name */}
              <h4 className="text-sm font-medium text-gray-900 mb-4 leading-snug group-hover:text-[#003057] transition-colors">
                {phase.name}
              </h4>
              
              {/* Bottom Section */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                {/* Status Badge */}
                <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded border ${getStatusColor(phase.status)}`}>
                  {getStatusText(phase.status)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PlanningDashboard;
