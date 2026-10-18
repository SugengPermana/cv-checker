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
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans">
      <Header currentStep={2} />

      <main className="flex-1 max-w-full w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 flex flex-col justify-center min-w-0">

        {/* Responsive layout: Mobile stack (Right panel on top, Left panel on bottom), Desktop 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">

          {/* Panel Analisis AI (Right panel in prompt design -> Shown FIRST on mobile, RIGHT column on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-8 bg-white border border-neutral-200 p-4 sm:p-6 md:p-8 shadow-xs rounded-2xl relative overflow-hidden min-w-0">

            {/* Subtle tinted top stripe */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-neutral-900" />

            {/* Animated scan line across the panel */}
            {!error && (
              <div
                className="pointer-events-none absolute left-0 right-0 h-0.5 bg-neutral-900/15 shadow-[0_0_8px_rgba(0,0,0,0.1)] animate-loading-scan z-20"
                aria-hidden
              />
            )}

            <div className="flex items-center justify-between mb-6 pt-2 relative z-10">
              <div>
                <span className="inline-block bg-neutral-100 text-neutral-800 border border-neutral-200 text-[11px] font-semibold px-2.5 py-0.5 uppercase tracking-wider mb-2 rounded-full">
                  AI Processing Engine
                </span>
                <h2 className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 flex items-center gap-2 flex-wrap">
                  Analisis AI Sedang Berjalan
                  <span className="inline-flex gap-1 ml-1" aria-hidden>
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 animate-loading-dot" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 animate-loading-dot animate-loading-dot-delay-1" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 animate-loading-dot animate-loading-dot-delay-2" />
                  </span>
                </h2>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-neutral-50 border border-neutral-200 px-3 py-1 text-xs font-medium rounded-full text-neutral-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                ACTIVE
              </div>
            </div>

            {/* Overall animated progress connector bar */}
            <div className="w-full bg-neutral-100 h-2.5 rounded-full mb-3 overflow-hidden border border-neutral-200/60 relative z-10">
              <div
                className="bg-neutral-900 h-full transition-all duration-500 ease-out rounded-full relative overflow-hidden"
                style={{ width: `${progressPct}%` }}
              >
                {!error && activeStep < 4 && (
                  <div className="absolute inset-0 animate-loading-bar-stripe opacity-25" />
                )}
              </div>
            </div>

            <p className="text-xs font-medium text-neutral-500 mb-6 relative z-10 min-h-[1rem] transition-opacity duration-300">
              {error ? "Proses dihentikan" : liveStatus}
            </p>

            {/* 4 Sequential Steps */}
            <div className="space-y-3 sm:space-y-3.5 relative z-10">
              {steps.map((step, idx) => {
                const isDone = activeStep > idx;
                const isActive = activeStep === idx;
                const isPending = activeStep < idx;

                return (
                  <div
                    key={idx}
                    className={`relative z-10 flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border transition-all duration-300 min-w-0 ${isActive
                        ? "bg-neutral-50 border-neutral-900 shadow-xs"
                        : isDone
                          ? "bg-white border-neutral-200"
                          : "bg-neutral-50/40 border-neutral-200/60 opacity-60"
                      }`}
                  >
                    {/* Status Icon */}
                    <div className="shrink-0 mt-0.5">
                      {isDone ? (
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-2xs text-sm">
                          <Check size={16} strokeWidth={2.5} />
                        </div>
                      ) : isActive ? (
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs shadow-2xs text-sm">
                          <Settings size={16} strokeWidth={2.5} className="animate-spin" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 font-medium text-xs">
                          {idx + 1}
                        </div>
                      )}
                    </div>

                    {/* Step Title & Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-semibold text-sm sm:text-base break-words ${isActive ? "text-neutral-900" : isDone ? "text-neutral-900" : "text-neutral-400"
                          }`}>
                          {step.title}
                        </h3>
                        <span className="text-xs font-normal text-neutral-400 font-sans hidden sm:inline">
                          {step.sub}
                        </span>
                      </div>

                      {isActive && (
                        <p className="text-xs font-medium text-neutral-900 mt-1 flex items-center gap-1.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-neutral-900 animate-ping" />
                          Sedang mengevaluasi CV dengan algoritma ATS...
                        </p>
                      )}
                      {isDone && (
                        <p className="text-xs font-medium text-emerald-600 mt-0.5">
                          CV Berhasil diproses
                        </p>
                      )}
                      {isPending && (
                        <p className="text-xs font-normal text-neutral-400 mt-0.5">
                          Menunggu...
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {error && (
              <div className="bg-red-50/80 border border-red-200 rounded-2xl p-4 sm:p-6 mt-6 shadow-xs">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <AlertTriangle size={20} strokeWidth={2} className="text-red-700" />
                      <h3 className="font-bold text-red-900 text-base sm:text-lg">
                        Ada yang salah...
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-red-700 leading-relaxed break-words font-normal">
                      {error}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      sessionStorage.removeItem("cvReviewError");
                      sessionStorage.removeItem("cvReviewResult");
                      router.push("/");
                    }}
                    className="flex items-center gap-2 shrink-0 bg-white hover:bg-neutral-50 border border-neutral-300 px-4 py-2.5 font-medium text-xs sm:text-sm text-neutral-900 rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    <RotateCcw size={15} strokeWidth={2} /> Upload Ulang CV
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Panel Preview Skor ATS (Left panel in prompt -> Shown SECOND on mobile, LEFT column on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-4 bg-white border border-neutral-200 p-4 sm:p-6 shadow-xs rounded-2xl min-w-0">
            <span className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
              Preview Skor ATS
            </span>
            <h2 className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight mb-4">
              Skor Kamu
            </h2>

            {/* Skeleton Ring Score */}
            <div className="flex flex-col items-center justify-center py-6 bg-neutral-50/70 border border-neutral-200 rounded-xl mb-6 shadow-2xs">
              <div className="w-28 h-28 rounded-full border border-neutral-200 bg-white flex items-center justify-center relative shadow-xs">
                {/* Skeleton spinning ring */}
                <div className="absolute inset-[-2px] rounded-full border-2 border-transparent border-t-neutral-900 animate-spin" />
                <span className="relative z-10 font-bold text-2xl text-neutral-400 animate-pulse">
                  ???
                </span>
              </div>
              <p className="text-xs font-medium uppercase mt-3 text-neutral-500 tracking-wider flex items-center gap-1.5">
                Menghitung Skor
                <span className="inline-flex gap-0.5" aria-hidden>
                  <span className="w-1 h-1 rounded-full bg-neutral-400 animate-loading-dot" />
                  <span className="w-1 h-1 rounded-full bg-neutral-400 animate-loading-dot animate-loading-dot-delay-1" />
                  <span className="w-1 h-1 rounded-full bg-neutral-400 animate-loading-dot animate-loading-dot-delay-2" />
                </span>
              </p>
            </div>

            {/* Category Skeleton Bars */}
            <div className="space-y-3.5 mb-2">
              {[
                "Penulisan",
                "Format",
                "Konten",
                "Skill",
                "Gaya Bahasa"
              ].map((category, i) => (
                <div key={i} className="flex items-center justify-between text-xs font-medium">
                  <span className="text-neutral-700">{category}</span>
                  <div className="w-24 h-2.5 bg-neutral-100 rounded-full border border-neutral-200/50 overflow-hidden relative">
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-loading-shimmer"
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
