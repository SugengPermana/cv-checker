"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import UserBar from "@/components/UserBar";
import AppTabs from "@/components/AppTabs";
import UploadZone from "@/components/UploadZone";
import ResumeBuilderLocked from "@/components/ResumeBuilderLocked";
import { useAuth } from "@/context/AuthContext";
import { saveCvCheckHistory } from "@/lib/saveHistory";

const TAB_STORAGE_KEY = "cvai_active_tab";
const GUEST_STORAGE_KEY = "cvai_guest_mode";

function getStoredTab() {
  if (typeof window === "undefined") return "checker";
  const stored = sessionStorage.getItem(TAB_STORAGE_KEY);
  return stored === "builder" || stored === "checker" ? stored : "checker";
}

function formatReviewError(err) {
  const message = err?.message || String(err) || "Terjadi kesalahan tidak dikenal.";

  if (message.includes("Failed to fetch") || message.includes("NetworkError") || message.includes("ECONNREFUSED")) {
    return {
      title: "Server analisis tidak bisa dihubungi",
      detail: message,
      action: "Pastikan backend jalan (npm run server / npm run dev), lalu coba lagi.",
    };
  }

  if (message.toLowerCase().includes("pdf") || message.toLowerCase().includes("docx") || message.toLowerCase().includes("format")) {
    return {
      title: "File CV tidak valid",
      detail: message,
      action: "Upload ulang file PDF atau DOCX (maks 5MB).",
    };
  }

  if (message.toLowerCase().includes("gemini") || message.toLowerCase().includes("api")) {
    return {
      title: "Gagal menghubungi AI",
      detail: message,
      action: "Coba beberapa saat lagi. Jika berulang, cek GEMINI_API_KEY di .env.local.",
    };
  }

  return {
    title: "Gagal memproses CV",
    detail: message,
    action: "Coba upload ulang CV atau refresh halaman, lalu ulangi proses.",
  };
}

function SkeletonBlock({ className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-gray-200 border-2 border-black/10 ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-loading-shimmer" />
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="w-full" aria-busy="true" aria-label="Memuat halaman">
      {/* UserBar skeleton */}
      <div className="mb-5 lg:mb-6 bg-white border-4 border-black rounded-xl p-4 sm:p-5 shadow-[4px_4px_0px_#111]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <SkeletonBlock className="h-3 w-28" />
            <SkeletonBlock className="h-8 w-48 sm:w-64" />
            <SkeletonBlock className="h-3 w-40" />
          </div>
          <div className="flex gap-2">
            <SkeletonBlock className="h-10 w-24" />
            <SkeletonBlock className="h-10 w-24" />
          </div>
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="mb-6 lg:mb-8 bg-[#F5F3EF] border-4 border-black rounded-xl p-1.5 shadow-[4px_4px_0px_#111] grid grid-cols-2 gap-1.5">
        <SkeletonBlock className="h-12 rounded-lg" />
        <SkeletonBlock className="h-12 rounded-lg" />
      </div>

      {/* Content skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-5 space-y-4">
          <SkeletonBlock className="h-7 w-56" />
          <SkeletonBlock className="h-12 w-full" />
          <SkeletonBlock className="h-12 w-4/5" />
          <SkeletonBlock className="h-16 w-full max-w-md" />
          <div className="hidden lg:grid gap-3 pt-4">
            <SkeletonBlock className="h-11 w-full" />
            <SkeletonBlock className="h-11 w-full" />
            <SkeletonBlock className="h-11 w-full" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white border-4 border-black p-5 sm:p-7 lg:p-8 shadow-[6px_6px_0px_#111] min-h-[280px] lg:min-h-[360px] flex flex-col">
            <div className="flex-1 border-4 border-black bg-amber-100 p-8 flex flex-col items-center justify-center gap-3">
              <SkeletonBlock className="h-6 w-48" />
              <SkeletonBlock className="h-4 w-40" />
              <SkeletonBlock className="h-3 w-52 mt-2" />
            </div>
            <SkeletonBlock className="h-14 w-full mt-6" />
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs font-black uppercase tracking-wider text-gray-500">
        Menyiapkan halaman...
      </p>
    </div>
  );
}

export default function Home() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState("checker");
  const [tabReady, setTabReady] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null);
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [guestMode, setGuestMode] = useState(false);

  // Restore tab + guest preference after refresh
  useEffect(() => {
    setActiveTab(getStoredTab());
    setGuestMode(sessionStorage.getItem(GUEST_STORAGE_KEY) === "1");
    setTabReady(true);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    sessionStorage.setItem(TAB_STORAGE_KEY, tab);
  };

  const runReview = async () => {
    if (!file) {
      setErrorInfo({
        title: "Belum ada file CV",
        detail: "Kamu belum memilih file untuk dianalisis.",
        action: "Drag & drop atau klik area upload untuk memilih PDF/DOCX.",
      });
      return;
    }

    setLoading(true);
    setErrorInfo(null);

    const formData = new FormData();
    formData.append("file", file);

    sessionStorage.setItem("pendingFileText", "1");
    sessionStorage.removeItem("cvReviewResult");
    sessionStorage.removeItem("cvReviewError");

    router.push("/loading");

    try {
      const res = await fetch("http://localhost:5000/api/review", {
        method: "POST",
        body: formData,
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        throw new Error("Respons server tidak valid (bukan JSON).");
      }

      if (!res.ok) {
        throw new Error(data?.error || `Server error (${res.status}).`);
      }

      if (!data?.data) {
        throw new Error("Hasil analisis kosong dari server.");
      }

      const result = data.data;
      sessionStorage.setItem("cvReviewResult", JSON.stringify(result));

      // Simpan ke history jika user login.
      // Guest mode hanya berlaku saat TIDAK ada user.
      if (user?.id) {
        const save = await saveCvCheckHistory({
          userId: user.id,
          file,
          result,
        });
        if (save.ok) {
          sessionStorage.setItem("cvHistorySavedId", save.id);
          sessionStorage.removeItem("cvHistorySaveError");
        } else if (!save.skipped) {
          console.warn("[history] gagal simpan:", save.error);
          sessionStorage.setItem(
            "cvHistorySaveError",
            save.error || "Gagal menyimpan history."
          );
        }
      } else {
        sessionStorage.removeItem("cvHistorySavedId");
      }
    } catch (err) {
      console.error(err);
      const formatted = formatReviewError(err);
      setErrorInfo(formatted);
      setLoading(false);
      sessionStorage.setItem("cvReviewError", `${formatted.title}: ${formatted.detail}`);
    }
  };

  const handleReviewClick = () => {
    if (!file) {
      setErrorInfo({
        title: "Belum ada file CV",
        detail: "Tombol review belum bisa dipakai tanpa file.",
        action: "Upload file PDF atau DOCX terlebih dahulu.",
      });
      return;
    }

    if (authLoading) {
      setErrorInfo({
        title: "Sedang memeriksa sesi login",
        detail: "Status akun masih dimuat.",
        action: "Tunggu sebentar, lalu klik review lagi.",
      });
      return;
    }

    // Logged in or already chose guest → proceed
    if (user || guestMode) {
      runReview();
      return;
    }

    // Not logged in → show gate
    setShowAuthGate(true);
  };

  const continueAsGuest = () => {
    sessionStorage.setItem(GUEST_STORAGE_KEY, "1");
    setGuestMode(true);
    setShowAuthGate(false);
    runReview();
  };

  const handleFileSelect = (nextFile) => {
    setFile(nextFile);
    setErrorInfo(null);
  };

  const pageLoading = !tabReady || authLoading;

  return (
    <div className="min-h-screen bg-[#F5F3EF] font-sans flex flex-col">
      <Header currentStep={1} />

      <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex-1 flex flex-col w-full">
        {pageLoading ? (
          <HomeSkeleton />
        ) : (
          <>
            <div className="mb-5 lg:mb-6">
              <UserBar />
            </div>

            <div className="mb-6 lg:mb-8">
              <AppTabs activeTab={activeTab} onChange={handleTabChange} />
            </div>

            {activeTab === "checker" ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-1 gap-6 lg:gap-8 lg:items-stretch">
                <div className="lg:col-span-5 flex">
                  <div className="flex flex-col w-full">
                    <div className="inline-block bg-[#FFD23F] border-3 border-black px-4 py-1.5 shadow-[4px_4px_0px_#111] font-black text-xs uppercase tracking-wider mb-4 self-start">
                      ⚡ AI-Powered ATS Resume Scanner
                    </div>
                    <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black uppercase tracking-tight mb-4 text-black leading-[1.05]">
                      Cek CV-mu Sebelum Dilihat HRD
                    </h1>
                    <p className="text-sm sm:text-base lg:text-lg font-bold text-gray-700 max-w-md mb-6">
                      Dapatkan skor ATS instan, perbaiki tata bahasa, dan optimalkan
                      pencapaian kerja dengan standar rekrutmen terbaru.
                    </p>

                    <div className="hidden lg:grid grid-cols-1 gap-3 mt-auto">
                      {[
                        "Skoring ATS Instan",
                        "5 Kategori Evaluasi",
                        "Privasi 100% Aman",
                      ].map((label) => (
                        <div
                          key={label}
                          className="bg-white border-2 border-black px-4 py-3 shadow-[2px_2px_0px_#111] font-black text-xs uppercase"
                        >
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex">
                  <div className="flex flex-col w-full min-h-0">
                    <div className="bg-white border-4 border-black p-5 sm:p-7 lg:p-8 w-full flex-1 flex flex-col min-h-0 shadow-[6px_6px_0px_#111]">
                      <div className="flex-1 min-h-0 flex flex-col">
                        <UploadZone selectedFile={file} onFileSelect={handleFileSelect} />
                      </div>

                      {errorInfo && (
                        <div className="mt-6 shrink-0 border-3 border-black bg-rose-200 p-4 shadow-[3px_3px_0px_#111]">
                          <p className="font-black text-rose-900 text-sm uppercase mb-1">
                            ⚠️ {errorInfo.title}
                          </p>
                          <p className="font-bold text-rose-800 text-xs leading-relaxed mb-2">
                            {errorInfo.detail}
                          </p>
                          <p className="font-extrabold text-rose-950 text-xs">
                            Yang harus dilakukan: {errorInfo.action}
                          </p>
                        </div>
                      )}

                      {!user && guestMode && (
                        <div className="mt-4 shrink-0 border-2 border-black bg-[#FFD23F]/40 px-3 py-2 text-xs font-bold">
                          Mode tamu aktif — hasil tidak tersimpan ke history akun.
                        </div>
                      )}

                      {file && (
                        <div className="mt-8 shrink-0">
                          <button
                            onClick={handleReviewClick}
                            disabled={loading}
                            className="w-full border-4 border-black bg-[#2ECC71] hover:bg-[#27ae60] text-black font-black px-6 py-4 text-base sm:text-lg uppercase shadow-[6px_6px_0px_#111] transition-all active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_#111] disabled:opacity-50"
                          >
                            {loading
                              ? "Memproses CV..."
                              : "Check ATS & Review CV Sekarang →"}
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center mt-5 lg:hidden">
                      {[
                        "Skoring ATS Instan",
                        "5 Kategori Evaluasi",
                        "Privasi 100% Aman",
                      ].map((label) => (
                        <div
                          key={label}
                          className="bg-white border-2 border-black p-3 shadow-[2px_2px_0px_#111]"
                        >
                          <span className="font-black text-xs uppercase text-gray-800">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full">
                <ResumeBuilderLocked />
              </div>
            )}
          </>
        )}
      </main>

      {/* Auth gate modal */}
      {showAuthGate && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_#111] p-6">
            <p className="text-[10px] font-black uppercase tracking-wider text-[#3B6FE0] mb-1">
              Login Diperlukan
            </p>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">
              Masuk dulu sebelum cek CV
            </h3>
            <p className="text-sm font-semibold text-gray-700 mb-5 leading-relaxed">
              Login supaya hasil review tersimpan di History agar penyimpanan tetap aman. Atau lanjut sebagai
              tamu hasil tetap bisa dilihat, tapi tidak tersimpan ke akun anda.
            </p>

            <div className="space-y-3">
              <Link
                href="/login"
                className="block w-full text-center border-3 border-black bg-[#3B6FE0] hover:bg-[#2f5cc4] text-white font-black uppercase py-3 shadow-[3px_3px_0px_#111]"
              >
                Login / Daftar
              </Link>
              <button
                type="button"
                onClick={continueAsGuest}
                className="w-full border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] text-black font-black uppercase py-3 shadow-[3px_3px_0px_#111]"
              >
                Lanjut sebagai Guest
              </button>
              <button
                type="button"
                onClick={() => setShowAuthGate(false)}
                className="w-full border-2 border-black bg-white hover:bg-gray-50 font-black uppercase text-xs py-2.5"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
