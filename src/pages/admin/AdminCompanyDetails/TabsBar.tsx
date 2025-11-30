
type Tab = {
  label: string
  key: string
}

type TabsBarProps = {
  tabs: Tab[]
  active: string
  onChange: (key: string) => void
}

export default function TabsBar({ tabs, active, onChange }: TabsBarProps) {
  return (
    <nav className="flex bg-gray-50 overflow-x-auto">
      <ul className="flex w-full px-6">
        {tabs.map((tab) => (
            <li key={tab.key} className="mr-6">
            <button
              className={`px-3 py-3 font-medium text-sm focus:outline-none transition-colors ${
                active === tab.key
                  ? 'text-blue-700 border-b-4 border-blue-700 font-semibold'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => onChange(tab.key)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}