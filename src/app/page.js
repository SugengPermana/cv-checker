"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan.");
      }

      sessionStorage.setItem("cvReviewResult", JSON.stringify(data.data));
      router.push("/results");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 border-b-4 border-black pb-4 inline-block bg-yellow-300 px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          AI CV Checker
        </h1>
        <p className="text-lg fon font-semibold mt-4">
          Cek Cv mu sebelum dilihat HRD
        </p>
      </div>

      <UploadZone selectedFile={file} onFileSelect={setFile} />

      {error && (
        <div className="mt-6 border-4 border-black bg-rose-200 p-4 font-bold text-rose-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {error}
        </div>
      )}

      {file && (
        <div className="mt-8 text-center">
          <button
            onClick={handleReview}
            disabled={loading}
            className="border-4 border-black bg-emerald-400 hover:bg-emerald-500 font-black px-8 py-4 text-xl uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50"
          >
            {loading ? "Menganalisis CV..." : "Mulai Review CV Sekarang"}
          </button>
        </div>
      )}
    </main>
  );
}
