import React from 'react';
import SectionCard from './SectionCard';
import FormField from './FormField';
import type { CompanyState } from './types';

interface ParticularsProps {
  form: CompanyState;
  set: (key: keyof CompanyState) => (value: string) => void;
}

const Particulars: React.FC<ParticularsProps> = ({ form, set }) => {
  return (
    <>
      <SectionCard title="Company Details">
        <div className="grid grid-cols-3 gap-6">
          <FormField label="Entity Type" value={form.entityType} onChange={set('entityType')} />
          <FormField label="Industry" value={form.industry} onChange={set('industry')} />
          <FormField label="Parent Company" value={form.parentCompany} onChange={set('parentCompany')} />
          <FormField label="Licensing Authority" value={form.licenseNumber} onChange={set('licenseNumber')} />
          <FormField label="Registration number" value={form.registrationNumber} onChange={set('registrationNumber')} />
          <FormField label="License Number" value={form.licenseNumber} onChange={set('licenseNumber')} />
          <FormField label="Tax Registration Number" value={form.taxRegNo} onChange={set('taxRegNo')} textarea />
        </div>
      </SectionCard>

      <div className="h-6" />

      <SectionCard title="Incorporation & Addresses">
        <div className="grid grid-cols-3 gap-6">
          <FormField label="Date of Incorporation" value={form.dateOfIncorporation} onChange={set('dateOfIncorporation')} />
          <FormField label="Country of Incorporation" value={form.countryOfIncorporation} onChange={set('countryOfIncorporation')} />
          <FormField label="City of Incorporation" value={form.cityOfIncorporation} onChange={set('cityOfIncorporation')} />
          <FormField label="Principal Place of Business" value={form.principalPlace} onChange={set('principalPlace')} textarea />
          <FormField label="Registered Address" value={form.registeredAddress} onChange={set('registeredAddress')} textarea />
          <FormField label="Postal Address" value={form.postalAddress} onChange={set('postalAddress')} textarea />
        </div>
      </SectionCard>

      <div className="h-6" />

      <SectionCard title="Other">
        <div className="grid grid-cols-3 gap-6">
          <FormField label="Reporting Currency" value={form.reportingCurrency} onChange={set('reportingCurrency')} />
          <div />
          <div />
          <FormField label="Business description" value={form.businessDescription} onChange={set('businessDescription')} textarea className="col-span-2" />
        </div>
      </SectionCard>

      <div className="h-6" />

      <SectionCard
        title="Applicable standards and regulations"
        icon={<svg className="w-5 h-5 text-primary mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 21h18" stroke="currentColor" strokeWidth="1.2" /><path d="M7 11l5 5 5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      >
        <div className="grid grid-cols-3 gap-6">
          <FormField label="Auditing Standards" value={''} onChange={() => {}} textarea />
          <FormField label="Accounting Standards" value={''} onChange={() => {}} textarea />
          <FormField label="Company Act" value={''} onChange={() => {}} textarea />
          <FormField label="Regulations" value={''} onChange={() => {}} textarea className="col-span-2" />
        </div>
      </SectionCard>

      <div className="h-6" />

      <SectionCard
        title="Client Contacts"
        icon={<svg className="w-5 h-5 text-primary mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.73 19.73 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.74 19.74 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12 1.04.43 2.05.93 3 .16.29.07.66-.2.86L9.91 10.09c1.19 2.32 3.2 4.34 5.52 5.53l1.58-1.9c.2-.27.57-.36.86-.2.95.5 1.96.81 3 .93A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      >
        <div className="px-2 text-gray-700">
          <div className="mb-3"><span className="font-medium mr-2">Name:</span>Steve</div>
          <div className="mb-3"><span className="font-medium mr-2">Email:</span>steve@example.com</div>
          <div className="mb-3"><span className="font-medium mr-2">Phone:</span>-</div>
          <div className="flex justify-end">
            <button className="text-primary text-sm">+ Add Contact</button>
          </div>
        </div>
      </SectionCard>

      <div className="h-6" />

      <SectionCard
        title="Other notes"
        icon={<svg className="w-5 h-5 text-primary mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 12h6M9 16h6M8 6h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2"/></svg>}
      >
        <div className="px-2 text-gray-700"> 
          <div className="flex justify-between">
            <div className="text-sm text-gray-600">No notes yet</div>
            <div>
              <button className="text-primary text-sm">+ Add Notes</button>
            </div>
          </div>
        </div>
      </SectionCard>

      <div className="flex justify-end mt-6">
        <button
          className="px-4 py-2  text-white rounded-md shadow-sm flex items-center space-x-2 bg-blue-600 hover:bg-blue-700  transition-colors hover:cursor-pointer"
        >
          Save
        </button>
      </div>
    </>
  )
}
export default Particulars
