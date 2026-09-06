"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import UploadZone from "@/components/UploadZone";

export default function Home() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleReview = async () => {
    if (!file) return;

    setLoading(true);
    setError("");

    // Prepare review fetch
    const formData = new FormData();
    formData.append("file", file);

    // Save pending marker
    sessionStorage.setItem("pendingFileText", "1");
    sessionStorage.removeItem("cvReviewResult");
    sessionStorage.removeItem("cvReviewError");

    // Immediately navigate to loading screen for responsive UX
    router.push("/loading");

    try {
      const res = await fetch("http://localhost:5000/api/review", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan saat memproses CV.");
      }

      sessionStorage.setItem("cvReviewResult", JSON.stringify(data.data));
    } catch (err) {
      console.error(err);
      setError(err.message);
      setLoading(false);
      sessionStorage.setItem("cvReviewError", err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EF] font-sans flex flex-col">
      <Header currentStep={1} />

      <main className="max-w-4xl mx-auto px-4 py-10 flex-1 flex flex-col justify-center">
        
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-block bg-[#FFD23F] border-3 border-black px-4 py-1.5 shadow-[4px_4px_0px_#111] font-black text-xs uppercase tracking-wider mb-4">
            ⚡ AI-Powered ATS Resume Scanner
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4 text-black">
            Cek CV-mu Sebelum <br className="hidden sm:inline" /> Dilihat HRD
          </h1>
          <p className="text-base sm:text-lg font-bold text-gray-700 max-w-xl mx-auto">
            Dapatkan skor ATS instan, perbaiki tata bahasa, dan optimalkan pencapaian kerja dengan standar rekrutmen terbaru.
          </p>
        </div>

        {/* Upload Zone */}
        <div className="bg-white border-4 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#111] mb-6">
          <UploadZone selectedFile={file} onFileSelect={setFile} />

          {error && (
            <div className="mt-6 border-3 border-black bg-rose-200 p-4 font-black text-rose-900 shadow-[3px_3px_0px_#111] text-sm">
              ⚠️ {error}
            </div>
          )}

          {file && (
            <div className="mt-8 text-center">
              <button
                onClick={handleReview}
                disabled={loading}
                className="w-full sm:w-auto border-4 border-black bg-[#2ECC71] hover:bg-[#27ae60] text-black font-black px-8 py-4 text-lg sm:text-xl uppercase shadow-[6px_6px_0px_#111] transition-all active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_#111] disabled:opacity-50"
              >
                {loading ? "Memproses CV..." : "Check ATS & Review CV Sekarang →"}
              </button>
            </div>
          )}
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="bg-white border-2 border-black p-3 shadow-[2px_2px_0px_#111]">
            <span className="font-black text-xs uppercase text-gray-800">Skoring ATS Instan</span>
          </div>
          <div className="bg-white border-2 border-black p-3 shadow-[2px_2px_0px_#111]">
            <span className="font-black text-xs uppercase text-gray-800">5 Kategori Evaluasi</span>
          </div>
          <div className="bg-white border-2 border-black p-3 shadow-[2px_2px_0px_#111]">
            <span className="font-black text-xs uppercase text-gray-800">Privasi 100% Aman</span>
          </div>
        </div>

      </main>
    </div>
  );
}
