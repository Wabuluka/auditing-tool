
type NavItem = { key: string; label: string }

type TopNavBarProps = {
  items?: NavItem[]
  active?: string
  onChange?: (key: string) => void
}

export default function TopNavBar({
  items = [
    { key: 'permanent_file', label: 'Permanent File' },
    { key: 'engagements', label: 'Engagements' }
  ],
  active = 'permanent_file',
  onChange,
}: TopNavBarProps) {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          {/* Brand on the left */}
          <div className="flex items-center">
            <div className="text-lg font-semibold text-gray-700 mr-4">mulanny</div>
          </div>
          {/* Nav centered */}
          <div className="flex-1 flex items-center justify-center overflow-x-auto">
                    <div className="flex items-center space-x-6">
          {items.map((item) => {
            const isActive = active === item.key
            return (
              <button
                key={item.key}
                onClick={() => onChange?.(item.key)}
                            className={`mx-4 py-3 text-sm font-semibold transition-colors focus:outline-none ${isActive ? 'text-blue-700 border-b-4 border-blue-700' : 'text-gray-600'}`}
                style={{ minWidth: 110 }}
              >
                {item.label}
              </button>
            )
          })}
            </div>
          </div>
          {/* User placeholder on right - small avatar */}
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">S</div>
          </div>
        </div>
      </div>
    </div>
  )
}
