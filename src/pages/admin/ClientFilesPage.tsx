import React, { useEffect, useState } from 'react';

type ClientFileType = {
  name_of_company: string;
  certificate_of_incorporation: string;
};

const ClientFilesPage: React.FC = () => {
  const [clientFiles, setClientFiles] = useState<ClientFileType[]>([]);

  useEffect(() => {
    try {
      const files = localStorage.getItem('client_files');
      if (files) {
        setClientFiles(JSON.parse(files));
      }
    } catch {
      setClientFiles([]);
    }
  }, []);

  // Only show clients with uploaded documents (certificate_of_incorporation not null)
  const clientsWithDocs = clientFiles.filter(
    (file) => file.certificate_of_incorporation && typeof file.certificate_of_incorporation === 'string' && file.certificate_of_incorporation !== ''
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">Client Files</h2>
        <p className="text-gray-600 mt-1">Uploaded client documents</p>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Uploaded Documents</h3>
        {clientsWithDocs.length === 0 ? (
          <p className="text-gray-600">No uploaded client documents found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Client Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Document</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {clientsWithDocs.map((file, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2 whitespace-nowrap">{file.name_of_company}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      {/* If the document is a base64 string or URL, provide a download/view link */}
                      {file.certificate_of_incorporation ? (
                        <a
                          href={file.certificate_of_incorporation}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline"
                        >
                          View Document
                        </a>
                      ) : (
                        <span className="text-gray-400">No document</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientFilesPage;