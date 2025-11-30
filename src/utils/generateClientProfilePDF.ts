import jsPDF from 'jspdf';
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: Record<string, unknown>) => void;
    lastAutoTable: {
      finalY: number;
    };
  }
}

type ClientProfileFormData = {
  client_name?: string;
  registration_number?: string;
  contact_person?: string;
  email?: string;
  phone?: string;
  ownership_type?: string;
  business_sector?: string;
  // Add more fields as needed
};

export function generateClientProfilePDF(formData: ClientProfileFormData): void {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Client Profiling Form', 14, 18);
  doc.setFontSize(12);

  doc.text('General Information', 14, 30);
  doc.autoTable({
    startY: 34,
    head: [['Field', 'Value']],
    body: [
      ['Client Name', formData.client_name || ''],
      ['Registration Number', formData.registration_number || ''],
      ['Contact Person', formData.contact_person || ''],
      ['Email', formData.email || ''],
      ['Phone', formData.phone || ''],
    ],
    theme: 'grid',
  });

  const y = doc.lastAutoTable.finalY + 10;
  doc.text('Business Information', 14, y);
  doc.autoTable({
    startY: y + 4,
    head: [['Field', 'Value']],
    body: [
      ['Ownership Type', formData.ownership_type || ''],
      ['Business Sector', formData.business_sector || ''],
    ],
    theme: 'grid',
    headStyles: { fillColor: [30, 58, 138] },
  });

  doc.save(`${formData.client_name || 'client-profile'}.pdf`);
}