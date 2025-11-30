import React from 'react'

type SectionCardProps = {
  title: string
  children?: React.ReactNode
  icon?: React.ReactNode
}

export default function SectionCard({ title, children, icon }: SectionCardProps) {
  return (
    <section className="bg-white rounded-lg shadow-sm border border-gray-100 p-6"> 
      <div className="flex items-center mb-4">
        {icon ?? (
          <svg className="w-5 h-5 text-primary mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <h3 className="text-lg font-medium text-gray-800">{title}</h3>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}
