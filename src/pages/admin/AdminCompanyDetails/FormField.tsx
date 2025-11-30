

type FormFieldProps = {
  label: string
  placeholder?: string
  value?: string
  onChange?: (v: string) => void
  textarea?: boolean
  className?: string
}

export default function FormField({
  label,
  placeholder = '',
  value = '',
  onChange,
  textarea = false,
  className = '',
}: FormFieldProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <label className="text-sm text-gray-600 mb-1">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="resize-none rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
          rows={3}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      )}
    </div>
  )
}
