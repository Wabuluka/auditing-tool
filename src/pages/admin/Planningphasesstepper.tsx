import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface PlanningPhase {
  id: string;
  name: string;
  shortName: string;
  route: string;
  status: 'not-started' | 'in-progress' | 'completed';
}

const VisualScrollStepper: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ⚠️ IMPORTANT: All activities start as 'not-started'
  // Update these statuses from your backend/API when forms are actually completed
  const planningPhases: PlanningPhase[] = [
    { id: '1',  name: 'Overall Audit Strategy & Plan', shortName: 'Audit Strategy', route: '/admin/audit-planning/audit-strategy', status: 'not-started' },
    { id: '2',  name: 'Audit Planning Checklist', shortName: 'Planning Checklist', route: '/admin/audit-planning/planning-checklist', status: 'not-started' },
    { id: '3',  name: 'Brought Forward Points', shortName: 'Brought Forward Points', route: '/admin/audit-planning/brought-forward', status: 'not-started' },
    { id: '4',  name: "Understanding Entity's Business", shortName: 'Understanding Entity Business', route: '/admin/audit-planning/entity-business', status: 'not-started' },
    { id: '5',  name: 'Understanding Internal Control', shortName: 'Understanding Entity Internal Controls', route: '/admin/audit-planning/entity-internal-control', status: 'not-started' },
    { id: '6',  name: 'Internal Control & Technology', shortName: 'Understanding Entity Technology', route: '/admin/audit-planning/control-technology', status: 'not-started' },
    { id: '7',  name: 'Risk Assessment', shortName: 'Risk Assessments', route: '/admin/audit-planning/risk-assessment', status: 'not-started' },
    { id: '8',  name: 'Assessment of Fraud Risk', shortName: 'Fraud Risk', route: '/admin/audit-planning/fraud-risk', status: 'not-started' },
    { id: '9',  name: 'Materiality', shortName: 'Materiality', route: '/admin/audit-planning/materiality', status: 'not-started' },
    { id: '10', name: 'Sampling', shortName: 'Sampling', route: '/admin/audit-planning/sampling', status: 'not-started' },
    { id: '11', name: 'Analytical Review', shortName: 'Analytical Review', route: '/admin/audit-planning/analytical-review', status: 'not-started' },
    { id: '12', name: 'Planning Meeting Agenda', shortName: 'Planning Meeting', route: '/admin/audit-planning/planning-meeting', status: 'not-started' },
    { id: '13', name: 'Team Briefing & Internal Planning', shortName: 'Team Briefing', route: '/admin/audit-planning/team-briefing', status: 'not-started' },
    { id: '14', name: 'Time Budgets', shortName: 'Time Budgets', route: '/admin/audit-planning/time-budgets', status: 'not-started' },
    { id: '15', name: 'Going Concern & Review', shortName: 'Going Concern', route: '/admin/audit-planning/going-concern', status: 'not-started' },
    { id: '16', name: 'Permanent File Review', shortName: 'Permanent File Review', route: '/admin/audit-planning/permanent-file-review', status: 'not-started' },
    { id: '17', name: 'System Notes', shortName: 'System Notes', route: '/admin/audit-planning/system-notes', status: 'not-started' }
  ];

  const currentIndex = planningPhases.findIndex(p => p.route === location.pathname);
  const currentPhase = planningPhases[currentIndex];

  // Determine how many items to show based on screen width
  const getItemsToShow = () => {
    // Show all items if we have 10 or fewer, otherwise show 10
    return Math.min(10, planningPhases.length);
  };

  const itemsToShow = getItemsToShow();

  // State to track which set of items we're viewing
  const [viewStartIndex, setViewStartIndex] = useState(() => {
    // Initialize to show current activity
    const start = Math.max(0, Math.min(currentIndex - Math.floor(itemsToShow / 2), planningPhases.length - itemsToShow));
    return start;
  });

  // Get items starting from viewStartIndex
  const getVisibleItems = () => {
    const end = Math.min(viewStartIndex + itemsToShow, planningPhases.length);
    return planningPhases.slice(viewStartIndex, end);
  };

  const visibleItems = getVisibleItems();
  const canScrollLeft = viewStartIndex > 0;
  const canScrollRight = viewStartIndex + itemsToShow < planningPhases.length;

  const getStatusIcon = (phase: PlanningPhase, isActive: boolean) => {
    // Current activity - Blue solid circle with white dot
    if (isActive) {
      return (
        <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-sm">
          <div className="w-3 h-3 bg-white rounded-full" />
        </div>
      );
    }
    
    // Completed activity - Blue solid with checkmark
    if (phase.status === 'completed') {
      return (
        <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-sm">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      );
    }
    
    // Not started - White circle with blue border and blue dot
    return (
      <div className="w-12 h-12 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center shadow-sm">
        <div className="w-3 h-3 bg-blue-600 rounded-full" />
      </div>
    );
  };

  // Navigate to any activity - ALL CIRCLES ARE CLICKABLE
  const handleNavigate = (route: string) => {
    navigate(route);
  };

  // Scroll left - show previous activities
  const handleScrollLeft = () => {
    if (canScrollLeft) {
      setViewStartIndex(prev => Math.max(0, prev - 1));
    }
  };

  // Scroll right - show next activities
  const handleScrollRight = () => {
    if (canScrollRight) {
      setViewStartIndex(prev => Math.min(planningPhases.length - itemsToShow, prev + 1));
    }
  };

  const completedCount = planningPhases.filter(p => p.status === 'completed').length;
  const progressPercentage = Math.round((completedCount / planningPhases.length) * 100);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-8 py-6">
        {/* Top Section: Step Counter */}
        <div className="flex items-center justify-between mb-6">
          {/* Step Counter - Left Side */}
          <div className="text-sm text-gray-600">
            <span className="font-normal">Step</span>
            <span className="font-semibold text-gray-900 mx-1.5">{currentIndex + 1}</span>
            <span className="font-normal">of {planningPhases.length}</span>
          </div>

          {/* View indicator - shows which activities are visible */}
          <div className="text-xs text-gray-500">
            Viewing {viewStartIndex + 1}-{Math.min(viewStartIndex + itemsToShow, planningPhases.length)} of {planningPhases.length}
          </div>
        </div>

        {/* Main Stepper Section */}
        <div className="flex items-center justify-between gap-3 mb-6 w-full">
          {/* Left Arrow - Scrolls view */}
          <button
            onClick={handleScrollLeft}
            disabled={!canScrollLeft}
            className={`
              flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all
              ${canScrollLeft
                ? 'text-blue-600 hover:bg-blue-50' 
                : 'text-gray-300 cursor-not-allowed'
              }
            `}
            title="Scroll to previous activities"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Center: Activities - ALL CLICKABLE */}
          <div className="flex items-center flex-1 justify-between px-4">
            {visibleItems.map((phase, idx) => {
              const isActive = phase.id === currentPhase?.id;
              
              return (
                <React.Fragment key={phase.id}>
                  {/* Connecting Line - Gray horizontal line */}
                  {idx > 0 && (
                    <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
                  )}
                  
                  {/* Activity Button - ALL are clickable */}
                  <button
                    onClick={() => handleNavigate(phase.route)}
                    className="flex flex-col items-center gap-3 transition-all cursor-pointer hover:scale-105 group flex-shrink-0"
                    title={phase.name}
                  >
                    {/* Circle */}
                    {getStatusIcon(phase, isActive)}
                    
                    {/* Label */}
                    <div className="text-center min-w-[85px] max-w-[85px]">
                      <span className={`text-xs font-medium leading-tight block ${
                        isActive ? 'text-blue-600' : 'text-gray-600'
                      } group-hover:text-blue-600 transition-colors`}>
                        {phase.shortName}
                      </span>
                    </div>
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Right Arrow - Scrolls view */}
          <button
            onClick={handleScrollRight}
            disabled={!canScrollRight}
            className={`
              flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all
              ${canScrollRight
                ? 'text-blue-600 hover:bg-blue-50' 
                : 'text-gray-300 cursor-not-allowed'
              }
            `}
            title="Scroll to next activities"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom: Progress Bar */}
        <div>
          <div className="flex justify-between items-center text-xs text-gray-600 mb-1.5">
            <span>Overall Progress</span>
            <span className="font-medium">{progressPercentage}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualScrollStepper;