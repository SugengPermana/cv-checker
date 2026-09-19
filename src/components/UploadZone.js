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
      className={`border-4 border-black p-4 sm:p-8 text-center rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer bg-amber-100 w-full min-w-0 min-h-[180px] sm:min-h-[220px] lg:min-h-0 h-full flex flex-col ${
        isDragging ? 'bg-amber-200 border-dashed' : ''
      }`}
    >
      <input
        type="file"
        id="cvFile"
        accept=".pdf,.docx"
        className="hidden"
        onChange={handleFileChange}
      />
      <label htmlFor="cvFile" className="cursor-pointer flex-1 flex flex-col items-center justify-center min-w-0 px-1">
        {selectedFile ? (
          <div className="min-w-0 w-full flex flex-col items-center">
            <FileText size={48} strokeWidth={2} className="mb-3 text-emerald-600" />
            <p className="font-bold text-base sm:text-lg mb-2">File Terpilih:</p>
            <p className="underline font-mono text-sm sm:text-xl break-all">{selectedFile.name}</p>
            <p className="text-xs sm:text-sm mt-2 text-gray-600">Klik atau drag untuk mengganti file</p>
          </div>
        ) : (
          <div className="min-w-0 flex flex-col items-center">
            <UploadCloud size={48} strokeWidth={2} className="mb-3 text-black" />
            <p className="font-bold text-base sm:text-xl mb-2">Drag & Drop CV di sini</p>
            <p className="text-xs sm:text-sm font-semibold">atau Klik untuk Telusuri File</p>
            <p className="text-[11px] sm:text-xs text-gray-500 mt-3 sm:mt-4">Mendukung format PDF & DOCX (Maks 5MB)</p>
          </div>
        )}
      </label>
    </div>
  );
}
