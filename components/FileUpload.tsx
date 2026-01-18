
import React, { useRef } from 'react';
import { FileData } from '../types';

interface FileUploadProps {
  onFilesSelected: (files: FileData[]) => void;
  isLoading: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesSelected, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    // Added explicit type annotation (file: File) to prevent 'unknown' type errors during mapping.
    const filePromises = Array.from(selectedFiles).map((file: File) => {
      return new Promise<FileData>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve({
            name: file.name,
            type: file.type,
            base64: reader.result as string,
          });
        };
        reader.readAsDataURL(file);
      });
    });

    const results = await Promise.all(filePromises);
    onFilesSelected(results);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-cloud-upload-alt text-3xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload Assessment Evidence</h2>
          <p className="text-slate-500 text-sm">
            Select student reports, specialist assessments (Form 8), or teacher evidence files. 
            Supported formats: PDF, Text, and Images.
          </p>
        </div>

        <input
          type="file"
          multiple
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.txt,image/*"
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-lg font-bold text-white transition-all transform active:scale-95 flex items-center justify-center gap-3 ${
            isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200'
          }`}
        >
          {isLoading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Analyzing Documents...
            </>
          ) : (
            <>
              <i className="fas fa-file-upload"></i>
              Select Documents
            </>
          )}
        </button>
        
        <p className="mt-4 text-xs text-slate-400">
          Your files are processed securely using high-accuracy AI analysis.
        </p>
      </div>
    </div>
  );
};

export default FileUpload;
