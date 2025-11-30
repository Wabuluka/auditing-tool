import  { useState } from 'react'
import Particulars from './Particulars'
// SectionCard and FormField are used in the Particulars component
import TabsBar from './TabsBar'
import TopNavBar from './TopNavBar'
import JobsPlaceholder from './JobsPlaceholder'
import FirmMatters from '../FirmMatters'
import type { CompanyState } from './types'

const initialState: CompanyState = {
  entityType: '',
  industry: '',
  parentCompany: '',
  licenseNumber: '',
  registrationNumber: '',
  taxRegNo: '',
  dateOfIncorporation: '',
  countryOfIncorporation: '',
  cityOfIncorporation: '',
  principalPlace: '',
  registeredAddress: '',
  postalAddress: '',
  reportingCurrency: '',
  businessDescription: '',
}

export default function CompanyDetails() {
  const [form, setForm] = useState<CompanyState>(initialState)
  const [activeTab, setActiveTab] = useState('particulars')
  const [topActive, setTopActive] = useState('permanent_file')

  const tabs = [
    { key: 'particulars', label: 'Particulars' },
    { key: 'cdd', label: 'CDD & KYC' },
    { key: 'shareholders', label: 'Shareholders' },
    { key: 'directors', label: 'Directors and Executives' },
    { key: 'relationships', label: 'Key Relationships' },
    { key: 'confidential', label: 'Confidential Information' },
    { key: 'documents', label: 'Important Documents' },
  ]

  const set = (key: keyof CompanyState) => (value: string) =>
    setForm((s) => ({ ...s, [key]: value }))

  return (
    <div className="p-6">
      <div>
        <TopNavBar active={topActive} onChange={setTopActive} />
        <div className="h-3" />
        {/* Keep a subtle separator */}
        <div className="border-b border-gray-100" />
        <div className="h-3" />
        {topActive === 'permanent_file' && (
          <TabsBar tabs={tabs} active={activeTab} onChange={setActiveTab} />
        )}
        <div className="h-6" />
        {topActive === 'permanent_file' && activeTab === 'particulars' && (
          <Particulars form={form} set={set} />
        )}
        {topActive === 'permanent_file' && activeTab === 'cdd' && (
          <FirmMatters />
        )}
        {/* For other top-level sections show placeholders */}
        {topActive === 'engagements' && <JobsPlaceholder />}
      </div>
    </div>
  )
}
