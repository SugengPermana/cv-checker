'use client';

import { useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';

export default function UploadZone({ onFileSelect, selectedFile }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSet(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSet(e.target.files[0]);
    }
  };

  const validateAndSet = (file) => {
    const name = file.name.toLowerCase();
    if (name.endsWith('.pdf') || name.endsWith('.docx')) {
      onFileSelect(file);
    } else {
      alert('Format file harus PDF atau DOCX.');
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dashed border-neutral-300 bg-neutral-50 hover:bg-neutral-100 transition-colors rounded-2xl p-4 sm:p-8 text-center cursor-pointer w-full min-w-0 min-h-[180px] sm:min-h-[220px] lg:min-h-0 h-full flex flex-col items-center justify-center ${isDragging ? 'border-neutral-500 bg-neutral-100' : ''
        }`}
    >
      <input
        type="file"
        id="cvFile"
        accept=".pdf,.docx"
        className="hidden"
        onChange={handleFileChange}
      />
      <label htmlFor="cvFile" className="cursor-pointer flex-1 flex flex-col items-center justify-center min-w-0 w-full px-1">
        {selectedFile ? (
          <div className="min-w-0 w-full flex flex-col items-center">
            <FileText size={44} strokeWidth={1.5} className="mb-3 text-neutral-800" />
            <p className="font-semibold text-neutral-800 text-sm sm:text-base mb-1">File Terpilih:</p>
            <p className="font-mono text-xs sm:text-sm text-neutral-700 bg-white border border-neutral-200 px-3 py-1.5 rounded-lg break-all max-w-full">{selectedFile.name}</p>
            <p className="text-xs text-neutral-400 mt-2">Klik atau drag untuk mengganti file</p>
          </div>
        ) : (
          <div className="min-w-0 flex flex-col items-center">
            <UploadCloud size={44} strokeWidth={1.5} className="mb-3 text-neutral-500" />
            <p className="font-semibold text-neutral-600 text-sm sm:text-base mb-1">Drag & Drop CV di sini</p>
            <p className="text-xs sm:text-sm text-neutral-500">atau Klik untuk Telusuri File</p>
            <p className="text-[11px] sm:text-xs text-neutral-400 mt-3 sm:mt-4">Mendukung format PDF & DOCX (Maks 5MB)</p>
          </div>
        )}
      </label>
    </div>
  );
}
