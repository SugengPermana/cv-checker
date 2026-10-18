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
      action: "Coba beberapa saat lagi atau refresh halaman, lalu ulangi lagi prosesnya.",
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
    <div className={`relative overflow-hidden bg-neutral-200/70 rounded-md ${className}`}>
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/60 to-transparent animate-loading-shimmer" />
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="w-full min-w-0" aria-busy="true" aria-label="Memuat halaman">
      {/* UserBar skeleton */}
      <div className="mb-5 lg:mb-6 bg-neutral-50 border border-neutral-200 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <SkeletonBlock className="h-3 w-24 sm:w-28" />
            <SkeletonBlock className="h-7 sm:h-8 w-40 sm:w-64 max-w-full" />
            <SkeletonBlock className="h-3 w-32 sm:w-40" />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <SkeletonBlock className="h-10 flex-1 sm:w-24 rounded-md" />
            <SkeletonBlock className="h-10 flex-1 sm:w-24 rounded-md" />
          </div>
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="mb-6 lg:mb-8 bg-neutral-100 rounded-lg p-1 grid grid-cols-2 gap-1">
        <SkeletonBlock className="h-10 sm:h-11 rounded-md" />
        <SkeletonBlock className="h-10 sm:h-11 rounded-md" />
      </div>

      {/* Content skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
        <div className="lg:col-span-5 space-y-3 sm:space-y-4">
          <SkeletonBlock className="h-6 sm:h-7 w-44 sm:w-56 max-w-full" />
          <SkeletonBlock className="h-10 sm:h-12 w-full" />
          <SkeletonBlock className="h-10 sm:h-12 w-4/5" />
          <SkeletonBlock className="h-14 sm:h-16 w-full max-w-md" />
          <div className="hidden lg:grid gap-3 pt-4">
            <SkeletonBlock className="h-11 w-full rounded-lg" />
            <SkeletonBlock className="h-11 w-full rounded-lg" />
            <SkeletonBlock className="h-11 w-full rounded-lg" />
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6 lg:p-8 min-h-55 sm:min-h-72 lg:min-h-96 flex flex-col">
            <div className="flex-1 border-2 border-dashed border-neutral-300 rounded-2xl bg-neutral-50 p-4 sm:p-8 flex flex-col items-center justify-center gap-3">
              <SkeletonBlock className="h-5 sm:h-6 w-36 sm:w-48 max-w-full" />
              <SkeletonBlock className="h-4 w-32 sm:w-40 max-w-full" />
              <SkeletonBlock className="h-3 w-40 sm:w-52 max-w-full mt-2" />
            </div>
            <SkeletonBlock className="h-12 sm:h-14 w-full mt-4 sm:mt-6 rounded-xl" />
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs font-medium text-neutral-400">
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
      const res = await fetch("/api/review", {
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
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Header currentStep={1} />

      <main className="max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-10 flex-1 flex flex-col w-full min-w-0">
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

            <div key={activeTab} className="animate-page-enter">
              {activeTab === "checker" ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-1 gap-6 lg:gap-8 lg:items-stretch">
                  <div className="lg:col-span-5 flex">
                    <div className="flex flex-col w-full">
                      <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-3 sm:mb-4 text-neutral-900 leading-[1.1] wrap-break-word">
                        Cek CV-mu Sebelum Dilihat HRD
                      </h1>
                      <p className="text-sm sm:text-base lg:text-lg font-normal text-neutral-500 max-w-md mb-5 sm:mb-6 leading-relaxed">
                        Dapatkan skor ATS Instan, perbaiki tata bahasa, dan optimalkan pencapaian kerja dengan standar rekrutmen terbaru agar Cv mu bisa di Lirik oleh HRD.
                      </p>
                      <div className="hidden lg:grid grid-cols-1 gap-3 mt-auto">
                        {[
                          "Skoring ATS Instan",
                          "5 Kategori Evaluasi",
                          "Privasi 100% Aman",
                        ].map((label) => (
                          <div
                            key={label}
                            className="border border-neutral-200 rounded-lg bg-white p-4 hover:border-neutral-300 transition-colors font-medium text-sm text-neutral-800"
                          >
                            {label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex">
                    <div className="flex flex-col w-full min-h-0">
                      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6 lg:p-8 w-full flex-1 flex flex-col min-h-0 min-w-0 shadow-xs">
                        <div className="flex-1 min-h-0 flex flex-col">
                          <UploadZone selectedFile={file} onFileSelect={handleFileSelect} />
                        </div>

                        {errorInfo && (
                          <div className="mt-6 shrink-0 border border-red-200 bg-red-50/70 rounded-xl p-4">
                            <p className="font-semibold text-red-900 text-sm mb-1">
                              ⚠️ {errorInfo.title}
                            </p>
                            <p className="text-red-700 text-xs leading-relaxed mb-2">
                              {errorInfo.detail}
                            </p>
                            <p className="font-medium text-red-800 text-xs">
                              Yang harus dilakukan: {errorInfo.action}
                            </p>
                          </div>
                        )}

                        {!user && guestMode && (
                          <div className="mt-4 shrink-0 border border-amber-200 bg-amber-50 text-amber-800 rounded-lg px-3.5 py-2.5 text-xs font-medium">
                            Kamu Berada di mode Tamu, Silahkan Login atau Daftar untuk menyimpan history
                          </div>
                        )}

                        {file && (
                          <div className="mt-6 shrink-0">
                            <button
                              onClick={handleReviewClick}
                              disabled={loading}
                              className="w-full bg-black hover:bg-neutral-800 text-white font-medium px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base rounded-xl transition-all shadow-xs disabled:opacity-50 disabled:cursor-not-allowed leading-snug cursor-pointer"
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
                            className="border border-neutral-200 rounded-lg bg-white p-4 hover:border-neutral-300 transition-colors"
                          >
                            <span className="font-medium text-xs text-neutral-800">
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
            </div>
          </>
        )}
      </main>

      {/* Auth gate modal */}
      {showAuthGate && (
        <div className="fixed inset-0 z-100 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-md bg-white border border-neutral-200 rounded-2xl shadow-xl p-5 sm:p-6 my-auto">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
              Login Diperlukan
            </p>
            <h3 className="text-xl font-bold tracking-tight text-neutral-900 mb-2">
              Masuk dulu sebelum cek CV
            </h3>
            <p className="text-xs sm:text-sm font-normal text-neutral-500 mb-5 leading-relaxed">
              Kami sarankan Login terlebih dahulu supaya hasil review tersimpan di Riwayat CV agar bisa dicek ulang kapan saja. Ataupun lanjut sebagai Guest, hasil akan tetap tersimpan tapi tidak tersimpan di Riwayat CV.
            </p>

            <div className="space-y-2.5">
              <Link
                href="/login"
                className="block w-full text-center bg-black hover:bg-neutral-800 text-white font-medium text-xs sm:text-sm uppercase py-3 rounded-md transition-colors"
              >
                Login / Daftar
              </Link>
              <button
                type="button"
                onClick={continueAsGuest}
                className="w-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-900 font-medium text-xs sm:text-sm uppercase py-3 rounded-md transition-colors cursor-pointer"
              >
                Lanjut sebagai Guest
              </button>
              <button
                type="button"
                onClick={() => setShowAuthGate(false)}
                className="w-full text-neutral-500 hover:text-neutral-900 font-medium uppercase text-xs py-2 transition-colors cursor-pointer"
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
