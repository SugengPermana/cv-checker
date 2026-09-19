"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { Check, Settings, AlertTriangle, RotateCcw } from "lucide-react";

export default function LoadingPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0); // 0, 1, 2, 3, 4 (4 = all complete)
  const [apiDone, setApiDone] = useState(false);
  const [error, setError] = useState(null);

  const steps = [
    { title: "Membaca resume kamu", sub: "Parsing your resume" },
    { title: "Menganalisis pengalaman kerja", sub: "Analyzing your experience" },
    { title: "Mengekstrak keahlian kamu", sub: "Extracting your skills" },
    { title: "Menyusun rekomendasi", sub: "Generating recommendations" },
  ];

  const stepStatus = [
    "Memindai struktur dokumen dan mengekstrak teks CV...",
    "Mengevaluasi tata bahasa, format, dan pencapaian terukur...",
    "Mencocokkan keyword hard skill dan soft skill dengan standar ATS...",
    "Menyusun laporan skor akhir dan saran perbaikan...",
    "Finalisasi laporan..."
  ];

  useEffect(() => {
    // Check if direct navigation with no stored file/data
    const fileData = sessionStorage.getItem("pendingFileText");
    const existing = sessionStorage.getItem("cvReviewResult");
    
    if (!existing && !fileData) {
      router.push("/");
      return;
    }

    if (existing) {
      setApiDone(true);
    }

    // Poll for API completion
    const checkStatus = setInterval(() => {
      const result = sessionStorage.getItem("cvReviewResult");
      const err = sessionStorage.getItem("cvReviewError");
      
      if (result) {
        setApiDone(true);
        clearInterval(checkStatus);
      } else if (err) {
        setError(err);
        clearInterval(checkStatus);
      }
    }, 500);

    // Step sequence timer
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        // Jika ada error, hentikan animasi
        if (sessionStorage.getItem("cvReviewError")) {
          return prev;
        }
        // Tahan di step ke-3 (index 2) jika API belum selesai
        const isApiNotDone = !sessionStorage.getItem("cvReviewResult");
        if (prev === 2 && isApiNotDone) {
          return prev;
        }
        if (prev < steps.length) {
          return prev + 1;
        }
        return prev;
      });
    }, 1600);

    return () => {
      clearInterval(interval);
      clearInterval(checkStatus);
    };
  }, [router, steps.length]);

  // When step reaches 4 and API is done, redirect to results with transition
  useEffect(() => {
    if (activeStep < 4) return;
    if (apiDone && !error) {
      const timeout = setTimeout(() => {
        router.push("/results");
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [activeStep, apiDone, error, router]);

  const progressPct = Math.min((activeStep / 4) * 100, 100);
  const liveStatus = stepStatus[Math.min(activeStep, 4)];

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-black flex flex-col font-sans">
      <Header currentStep={2} />

      <main className="flex-1 max-w-full w-full mx-auto p-3 sm:p-4 md:p-8 flex flex-col justify-center min-w-0">
        
        {/* Responsive layout: Mobile stack (Right panel on top, Left panel on bottom), Desktop 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
          
          {/* Panel Analisis AI (Right panel in prompt design -> Shown FIRST on mobile, RIGHT column on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-8 bg-white border-4 border-black p-3 sm:p-6 md:p-8 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] rounded-lg relative overflow-hidden min-w-0">
            
            {/* Subtle tinted top stripe */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-[#3B6FE0]" />

            {/* Animated scan line across the panel */}
            {!error && (
              <div
                className="pointer-events-none absolute left-0 right-0 h-0.5 bg-[#3B6FE0]/70 shadow-[0_0_12px_#3B6FE0] animate-loading-scan z-20"
                aria-hidden
              />
            )}

            <div className="flex items-center justify-between mb-6 pt-2 relative z-10">
              <div>
                <span className="inline-block bg-[#FFD23F] text-black border-2 border-black text-[10px] sm:text-xs font-extrabold px-2 sm:px-2.5 py-0.5 uppercase tracking-wider mb-2 shadow-[2px_2px_0px_#111]">
                  AI Processing Engine
                </span>
                <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-2 flex-wrap">
                  Analisis AI Sedang Berjalan
                  <span className="inline-flex gap-1 ml-1" aria-hidden>
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-loading-dot" />
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-loading-dot animate-loading-dot-delay-1" />
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-loading-dot animate-loading-dot-delay-2" />
                  </span>
                </h2>
              </div>
              <div className="hidden sm:flex items-center gap-2 bg-[#F5F3EF] border-2 border-black px-3 py-1 text-xs font-black">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                ACTIVE
              </div>
            </div>

            {/* Overall animated progress connector bar */}
            <div className="w-full bg-gray-200 border-2 border-black h-4 mb-3 overflow-hidden shadow-[2px_2px_0px_#111] relative z-10">
              <div
                className="bg-[#3B6FE0] h-full transition-all duration-500 ease-out border-r-2 border-black relative overflow-hidden animate-loading-progress-glow"
                style={{ width: `${progressPct}%` }}
              >
                {!error && activeStep < 4 && (
                  <div className="absolute inset-0 animate-loading-bar-stripe" />
                )}
              </div>
            </div>

            <p className="text-xs font-bold text-[#3B6FE0] mb-8 relative z-10 min-h-[1rem] transition-opacity duration-300">
              {error ? "Proses dihentikan" : liveStatus}
            </p>

            {/* 4 Sequential Steps */}
            <div className="space-y-3 sm:space-y-6 relative z-10">
              {steps.map((step, idx) => {
                const isDone = activeStep > idx;
                const isActive = activeStep === idx;
                const isPending = activeStep < idx;

                return (
                  <div
                    key={idx}
                    className={`relative z-10 flex items-start gap-2.5 sm:gap-4 p-2.5 sm:p-4 border-2 transition-all duration-300 min-w-0 ${
                      isActive
                        ? "bg-[#3B6FE0]/10 border-black shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111] sm:translate-x-1 animate-loading-step-in"
                        : isDone
                        ? "bg-white border-black"
                        : "bg-gray-50 border-gray-300 opacity-60"
                    }`}
                  >
                    {/* Status Icon */}
                    <div className="shrink-0 mt-0.5">
                      {isDone ? (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#2ECC71] border-2 border-black flex items-center justify-center font-black text-black shadow-[2px_2px_0px_#111] animate-loading-step-in text-sm">
                          <Check size={16} strokeWidth={3} />
                        </div>
                      ) : isActive ? (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FFD23F] border-2 border-black flex items-center justify-center font-black text-black shadow-[2px_2px_0px_#111] text-sm">
                          <Settings size={16} strokeWidth={3} className="animate-spin" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-gray-400 flex items-center justify-center text-gray-400 font-bold text-sm">
                          {idx + 1}
                        </div>
                      )}
                    </div>

                    {/* Step Title & Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-black text-sm sm:text-base md:text-lg uppercase break-words ${
                          isActive ? "text-black" : isDone ? "text-gray-900" : "text-gray-500"
                        }`}>
                          {step.title}
                        </h3>
                        <span className="text-xs font-bold text-gray-500 font-mono hidden sm:inline">
                          {step.sub}
                        </span>
                      </div>
                      
                      {isActive && (
                        <p className="text-xs font-bold text-[#3B6FE0] mt-1 flex items-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-[#3B6FE0] animate-ping" />
                          Sedang mengevaluasi CV dengan algoritma ATS...
                        </p>
                      )}
                      {isDone && (
                        <p className="text-xs font-bold text-emerald-700 mt-0.5">
                          CV Berhasil diproses
                        </p>
                      )}
                      {isPending && (
                        <p className="text-xs font-bold text-gray-400 mt-0.5">
                          Menunggu...
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {error && (
              <div className="bg-rose-200 border-4 border-black p-4 sm:p-6 md:p-8 mt-6 shadow-[6px_6px_0px_#111]">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle size={24} strokeWidth={2.5} className="text-rose-900" />
                      <h3 className="font-black uppercase text-rose-900 text-lg sm:text-xl">
                        Ada yang salah...
                      </h3>
                    </div>
                    <p className="font-bold text-rose-800 text-sm sm:text-base leading-relaxed break-words">
                      {error}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => {
                      sessionStorage.removeItem("cvReviewError");
                      sessionStorage.removeItem("cvReviewResult");
                      router.push("/");
                    }}
                    className="flex items-center gap-2 shrink-0 bg-white hover:bg-gray-100 border-3 border-black px-4 sm:px-6 py-3 font-black text-xs sm:text-sm uppercase text-black shadow-[3px_3px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#333] transition-all cursor-pointer"
                  >
                    <RotateCcw size={16} strokeWidth={3} /> Upload Ulang CV
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Panel Preview Skor ATS (Left panel in prompt -> Shown SECOND on mobile, LEFT column on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-4 bg-white border-4 border-black p-3 sm:p-6 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] rounded-lg min-w-0">
            <span className="text-[10px] sm:text-xs font-black uppercase text-gray-500 tracking-wider">
              Preview Skor ATS
            </span>
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-4">
              Skor Kamu
            </h2>

            {/* Skeleton Ring Score */}
            <div className="flex flex-col items-center justify-center py-6 bg-[#F5F3EF] border-2 border-black mb-6 shadow-[3px_3px_0px_#111]">
              <div className="w-28 h-28 rounded-full border-4 border-black bg-gray-200 flex items-center justify-center relative shadow-[2px_2px_0px_#111]">
                {/* Skeleton spinning ring */}
                <div className="absolute inset-[-4px] rounded-full border-4 border-transparent border-t-[#3B6FE0] animate-spin" />
                <span className="relative z-10 font-black text-2xl text-gray-400 animate-pulse">
                  ???
                </span>
              </div>
              <p className="text-xs font-extrabold uppercase mt-3 text-gray-600 tracking-wider flex items-center gap-1.5">
                Menghitung Skor
                <span className="inline-flex gap-0.5" aria-hidden>
                  <span className="w-1 h-1 rounded-full bg-gray-500 animate-loading-dot" />
                  <span className="w-1 h-1 rounded-full bg-gray-500 animate-loading-dot animate-loading-dot-delay-1" />
                  <span className="w-1 h-1 rounded-full bg-gray-500 animate-loading-dot animate-loading-dot-delay-2" />
                </span>
              </p>
            </div>

            {/* Category Skeleton Bars */}
            <div className="space-y-4 mb-6">
              {[
                "Penulisan",
                "Format",
                "Konten",
                "Skill",
                "Gaya Bahasa"
              ].map((category, i) => (
                <div key={i} className="flex items-center justify-between text-xs font-bold">
                  <span className="uppercase text-gray-700">{category}</span>
                  <div className="w-24 h-4 bg-gray-200 border border-black shadow-[1px_1px_0px_#111] overflow-hidden relative">
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-loading-shimmer"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
