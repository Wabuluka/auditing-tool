/**
 * File Validation Service
 * Handles validation logic for file uploads
 */

export class FileValidationService {
  private static readonly ALLOWED_TYPES = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  private static readonly ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
  private static readonly MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  /**
   * Validate a file for upload
   * @param file - The file to validate
   * @returns Error message if invalid, empty string if valid
   */
  static validate(file: File | null): string {
    if (!file) {
      return 'Certificate of incorporation is required.';
    }

    // Check file size
    if (file.size > this.MAX_FILE_SIZE) {
      return 'File size exceeds 10MB limit.';
    }

    // Check file type and extension
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    if (!this.ALLOWED_TYPES.includes(file.type) && !this.ALLOWED_EXTENSIONS.includes(fileExtension)) {
      return 'Invalid file format. Only PDF, DOC, and DOCX files are allowed.';
    }

    return '';
  }

  /**
   * Check if file is valid (no errors)
   */
  static isValid(file: File | null): boolean {
    return this.validate(file) === '';
  }

  /**
   * Get allowed file types for input accept attribute
   */
  static getAcceptedFileTypes(): string {
    return '.pdf,.doc,.docx';
  }
}
