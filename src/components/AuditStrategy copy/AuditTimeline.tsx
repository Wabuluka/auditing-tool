import { SubSection } from "../form/SubSection";
import { NestedSection } from "../form/NestedSection";
import { ContentBlock } from "../form/ContentBlock";
import { type UseFormRegister, type FieldValues } from "react-hook-form";

interface AuditTimelineProps {
  register: UseFormRegister<FieldValues>;
  getWatchString: (fieldName: string) => string;
}

interface PhaseContentProps {
  register: UseFormRegister<FieldValues>;
  phaseKey: string;
}

const PhaseContent = ({ register, phaseKey }: PhaseContentProps) => {
  return (
    <ContentBlock>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phase Title</label>
          <input 
            type="text" 
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder={`e.g., ${phaseKey.charAt(0).toUpperCase() + phaseKey.slice(1)}`}
            {...register(`${phaseKey}Title`)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Timeline</label>
          <input 
            type="text" 
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="e.g., September - October 2024"
            {...register(`${phaseKey}Timeline`)}
          />
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Activities (one per line)</label>
        <textarea 
          className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          rows={4}
          placeholder="Enter activities, one per line..."
          {...register(`${phaseKey}Activities`)}
        />
      </div>
      <div className="flex items-start gap-3">
        <input 
          type="checkbox" 
          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-1"
          {...register(`${phaseKey}Confirmed`)}
        />
        <span className="text-sm text-gray-700">Confirm this phase is complete</span>
      </div>
    </ContentBlock>
  );
};

interface TimelineFlowchartProps {
  phases: { key: string; title: string; defaultTimeline: string }[];
  getWatchString: (fieldName: string) => string;
  getPhaseColor: (index: number) => string;
}

const TimelineFlowchart = ({ phases, getWatchString, getPhaseColor }: TimelineFlowchartProps) => {
  const hasAnyPhaseData = phases.some(phase =>
    getWatchString(`${phase.key}Title`) || getWatchString(`${phase.key}Activities`)
  );

  return (
    <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm">
      <h4 className="font-semibold text-lg mb-3 text-blue-800">Audit Timeline Flowchart</h4>
      <p className="text-blue-700 mb-4">
        Your audit timeline will appear below as you fill in the phase details above.
      </p>

      <div className="mt-6">
        <div className="border-2 border-gray-300 rounded-lg p-6 bg-white shadow-inner">
          <div className="flex flex-row items-center justify-start space-x-8 overflow-x-auto pb-4">
            {phases.map((phase, index) => {
              const hasData = getWatchString(`${phase.key}Title`) || getWatchString(`${phase.key}Activities`);
              if (!hasData) return null;

              const color = getPhaseColor(index);
              const colorClasses: Record<string, string> = {
                blue: "bg-gradient-to-br from-blue-100 to-blue-200 border-blue-400 text-blue-900 shadow-blue-200",
                green: "bg-gradient-to-br from-green-100 to-green-200 border-green-400 text-green-900 shadow-green-200",
                yellow: "bg-gradient-to-br from-yellow-100 to-yellow-200 border-yellow-400 text-yellow-900 shadow-yellow-200",
                red: "bg-gradient-to-br from-red-100 to-red-200 border-red-400 text-red-900 shadow-red-200"
              };

              const activities = getWatchString(`${phase.key}Activities`);

              return (
                <div key={phase.key} className="flex flex-col items-center min-w-0">
                  <div className="text-center">
                    <div className={`${colorClasses[color]} border-2 rounded-xl p-4 mb-3 w-56 mx-auto shadow-lg transform hover:scale-105 transition-transform duration-200`}>
                      <h5 className="font-bold text-base">
                        {getWatchString(`${phase.key}Title`) || phase.title}
                      </h5>
                      <p className="text-sm font-medium mt-1">
                        {getWatchString(`${phase.key}Timeline`) || phase.defaultTimeline}
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3 w-64 mx-auto shadow-md">
                      <ul className="text-sm text-left space-y-1 max-h-32 overflow-y-auto">
                        {activities ? (
                          activities.split('\n')
                            .filter(activity => activity.trim())
                            .map((activity, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-blue-500 mr-2">•</span>
                                <span>{activity.trim()}</span>
                              </li>
                            ))
                        ) : (
                          <li className="text-gray-400 italic">• No activities specified</li>
                        )}
                      </ul>
                    </div>
                  </div>
                  {index < phases.length - 1 && (
                    <div className="flex items-center mt-4">
                      <div className="w-12 h-0.5 bg-gradient-to-r from-gray-300 to-gray-400"></div>
                      <svg className="w-4 h-4 text-gray-400 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}

            {!hasAnyPhaseData && (
              <div className="text-center py-8 w-full">
                <p className="text-gray-500 italic">
                  Fill in the phase details above to see your audit timeline flowchart here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AuditTimeline = ({ register, getWatchString }: AuditTimelineProps) => {
  const phases = [
    { key: "planning", title: "Planning and Risk Assessment", defaultTimeline: "September - October 2024" },
    { key: "interim", title: "Interim", defaultTimeline: "November - December 2024" },
    { key: "fieldwork", title: "Fieldwork", defaultTimeline: "January - February 2025" },
    { key: "completion", title: "Completion", defaultTimeline: "March 2025" }
  ];

  const getPhaseColor = (index: number): string => {
    const colors = ["blue", "green", "yellow", "red"];
    return colors[index];
  };

  return (
    <SubSection number="3.2" title="Audit Timelines">
      {phases.map((phase, index) => (
        <NestedSection key={phase.key} number={`3.2.${index + 1}`} title={`${phase.title} Phase`}>
          <PhaseContent register={register} phaseKey={phase.key} />
        </NestedSection>
      ))}

      <ContentBlock>
        <TimelineFlowchart 
          phases={phases} 
          getWatchString={getWatchString} 
          getPhaseColor={getPhaseColor}
        />
      </ContentBlock>
    </SubSection>
  );
};