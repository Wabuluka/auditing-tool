
export default function JobsPlaceholder() {
  const columns = [
    'TO START',
    'IN PROGRESS',
    'UNDER REVIEW',
    'COMPLETED',
    'ARCHIVED',
  ]
  
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-700">engagements</h2>
        <div>
          <button className="inline-flex items-center px-3 py-2 bg-primary text-white rounded-md text-sm">+ Create new job</button>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto py-4">
        {columns.map((name) => (
          <div key={name} className="w-72 bg-white border border-gray-100 rounded-md p-4 shadow-sm">
            <h4 className="font-semibold text-sm text-gray-700 mb-3">{name}</h4>
            <div className="space-y-4">
              {/* Dummy cards */}
              <div className="bg-gray-50 rounded-md p-3 shadow-sm h-20" />
              <div className="bg-gray-50 rounded-md p-3 shadow-sm h-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
