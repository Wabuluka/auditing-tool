import { FormSection } from "../form/FormSection";
import { ContentBlock } from "../form/ContentBlock";

interface UploadedFile {
  file: File;
  name: string;
  size: number;
  type: string;
  uploadDate: string;
}

interface AdditionalDocumentsSectionProps {
  uploadedFiles: UploadedFile[];
  handleFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveFile: (index: number) => void;
}

export const AdditionalDocumentsSection = ({
  uploadedFiles,
  handleFileUpload,
  handleRemoveFile
}: AdditionalDocumentsSectionProps) => {
  return (
    <FormSection number="10" title="Additional Supporting Documents">
      <ContentBlock>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-gray-800">Upload Supporting Documents</h4>
            <p className="text-gray-600 mb-4">
              Upload any additional documents that support your audit strategy, such as previous audit reports, 
              internal control documentation, or other relevant files.
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium inline-block"
              >
                Choose Files
              </label>
              <p className="text-gray-500 mt-2">PDF, DOC, DOCX, XLS, XLSX files (Max 10MB each)</p>
            </div>
          </div>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <div>
              <h5 className="font-semibold text-md mb-3 text-gray-700">Uploaded Files</h5>
              <div className="space-y-2">
                {uploadedFiles.map((file: UploadedFile, index: number) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded border">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                        <span className="text-blue-600 text-sm font-semibold">
                          {file.name.split('.').pop()?.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-700">{file.name}</p>
                        <p className="text-sm text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB • {file.uploadDate}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ContentBlock>
    </FormSection>
  );
};