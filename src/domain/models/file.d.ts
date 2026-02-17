export type CsvFile = {
  file: File;
  isValid: boolean;
  error?: string;
  isLoading?: boolean;
  isUploaded?: boolean;
};