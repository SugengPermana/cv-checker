"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import {
  Check,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  PenTool,
  FileText,
  UserCircle,
  Zap,
  RotateCcw,
  Languages,
} from "lucide-react";

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({
    penulisan: true,
    format: false,
    konten: false,
    skill: false,
    gaya_bahasa: false,
  });
  const [unlockedFindings, setUnlockedFindings] = useState({});
  const [feedback, setFeedback] = useState({}); // { findingId: 'up' | 'down' }

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("cvReviewResult");
      if (stored) {
        try {
          setData(JSON.parse(stored));
        } catch (e) {
          console.error("Error parsing stored result:", e);
        }
      }
    }
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Header currentStep={3} />
        <main className="max-w-2xl mx-auto px-3 sm:px-4 py-10 sm:py-16 text-center flex-1 flex flex-col justify-center min-w-0">
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-10 shadow-sm">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 mb-3 break-words">
              Tidak ada data hasil review CV.
            </h1>
            <p className="font-normal text-sm sm:text-base text-neutral-500 mb-6">
              Silakan upload CV kamu terlebih dahulu untuk melihat Laporan ATS.
            </p>
            <button
              onClick={() => router.push("/")}
              className="w-full sm:w-auto bg-black hover:bg-neutral-800 text-white font-medium px-6 py-3 rounded-lg text-sm transition-colors shadow-xs cursor-pointer"
            >
              Upload CV Sekarang
            </button>
          </div>
        </main>
      </div>
    );
  }

  const toggleCategory = (catKey) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catKey]: !prev[catKey],
    }));
  };

  const handleUnlock = (findingId) => {
    setUnlockedFindings((prev) => ({
      ...prev,
      [findingId]: true,
    }));
  };

  const handleFeedback = (findingId, type) => {
    setFeedback((prev) => ({
      ...prev,
      [findingId]: prev[findingId] === type ? null : type,
    }));
  };

  // Category Configuration with Clean Minimalism Colors and Icons
  const categoryConfig = {
    penulisan: {
      color: "bg-blue-50/70 border border-blue-200",
      textColor: "text-neutral-900",
      badgeBg: "bg-blue-50 border border-blue-200 text-blue-600",
      icon: "✍️",
      desc: "Mengecek kesesuaian isi CV dengan pekerjaan, ejaan, dan tata bahasa.",
    },
    format: {
      color: "bg-amber-50/70 border border-amber-200",
      textColor: "text-neutral-900",
      badgeBg: "bg-amber-50 border border-amber-200 text-amber-600",
      icon: "📄",
      desc: "Mengecek format penulisan tanggal, panjang CV, dan bullet points.",
    },
    konten: {
      color: "bg-rose-50/70 border border-rose-200",
      textColor: "text-neutral-900",
      badgeBg: "bg-rose-50 border border-rose-200 text-rose-600",
      icon: "📇",
      desc: "Mengecek kelengkapan & validitas data diri, kontak, dan target posisi.",
    },
    skill: {
      color: "bg-emerald-50/70 border border-emerald-200",
      textColor: "text-neutral-900",
      badgeBg: "bg-emerald-50 border border-emerald-200 text-emerald-600",
      icon: "⚡",
      desc: "Mengecek relevansi hard skill dan soft skill yang tercatat di CV.",
    },
    gaya_bahasa: {
      color: "bg-purple-50/70 border border-purple-200",
      textColor: "text-neutral-900",
      badgeBg: "bg-purple-50 border border-purple-200 text-purple-600",
      icon: <Languages size={18} className="text-purple-600" />,
      desc: "Mengecek tone/pilihan kata, tag gaya bahasa, serta mendeteksi kata klise.",
    },
  };

  const categories = data.categories || {};

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans pb-16">
      <Header currentStep={3} />

      <main className="max-w-full px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 md:pt-8 min-w-0">

        {/* Top Header Banner */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 font-medium text-xs px-2.5 py-0.5 rounded-full">
                Berhasil Diproses
              </span>
              <span className="text-xs font-normal text-neutral-500">
                Laporan Hasil Analisis AI
              </span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-neutral-900 break-words">
              Laporan Kualitas CV ATS
            </h1>
          </div>

          <button
            onClick={() => router.push("/")}
            className="w-full sm:w-auto bg-white border border-neutral-300 hover:bg-neutral-50 text-neutral-900 font-medium px-4 sm:px-5 py-2.5 text-xs sm:text-sm rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <RotateCcw size={15} strokeWidth={2} />
            <span>Upload CV Lain</span>
          </button>
        </div>

        {/* 2 Column Layout: Left Sidebar (~25%), Right Detail Accordions (~75%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 min-w-0">

          {/* Left Sidebar Score Card — inner sticky so the grid column can stretch with the right column */}
          <aside className="lg:col-span-4 min-w-0">
            <div className="space-y-4 sm:space-y-6 lg:sticky lg:top-24 lg:z-10">

              {/* Total Score Card */}
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-xs min-w-0">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                  Skor Keseluruhan
                </h2>

                <div className="flex items-center justify-center my-4 sm:my-6">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-neutral-200 bg-neutral-50 flex flex-col items-center justify-center shadow-xs relative">
                    <span className="text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900">
                      {data.overall_score ?? 82}
                    </span>
                    <span className="text-[10px] sm:text-xs font-medium text-neutral-500 bg-white border border-neutral-200 px-2.5 py-0.5 rounded-full mt-1">
                      / 100
                    </span>
                  </div>
                </div>

                {/* ATS Compatibility Badge */}
                <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3 sm:p-3.5 mb-4 flex items-center justify-between">
                  <span className="font-medium text-xs text-neutral-600">Skor ATS Friendly</span>
                  <span className="font-bold text-sm bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-1 rounded-md">
                    {data.ats_score ?? 85}%
                  </span>
                </div>

                {/* Summary Overview */}
                <p className="text-xs lg:text-sm font-normal leading-relaxed text-neutral-600 border-t border-neutral-100 pt-4">
                  {data.summary || "CV kamu sudah sangat baik dengan struktur rapi. Ada beberapa penyesuaian kata kunci dan tata bahasa untuk hasil optimal."}
                </p>
              </div>

              {/* Quick Category Jump List (Mobile / Desktop) */}
              <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 shadow-xs">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  Kategori Penilaian
                </h3>
                <div className="space-y-1.5">
                  {Object.keys(categoryConfig).map((catKey) => {
                    const cfg = categoryConfig[catKey];
                    const catData = categories[catKey] || {};
                    return (
                      <button
                        key={catKey}
                        onClick={() => toggleCategory(catKey)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg border font-medium text-xs text-left transition-all cursor-pointer ${expandedCategories[catKey]
                            ? "border-neutral-900 bg-neutral-900 text-white"
                            : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                          }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{cfg.icon}</span>
                          <span>{catData.title || catKey}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${expandedCategories[catKey]
                            ? "bg-neutral-800 text-neutral-200"
                            : "bg-neutral-100 text-neutral-600"
                          }`}>
                          {catData.score ?? "--"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Main Accordion Section */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-6 min-w-0">

            {Object.keys(categoryConfig).map((catKey) => {
              const cfg = categoryConfig[catKey];
              const catData = categories[catKey];
              if (!catData) return null;

              const isExpanded = expandedCategories[catKey];

              return (
                <div
                  key={catKey}
                  className="bg-white border border-neutral-200 rounded-2xl shadow-xs transition-all min-w-0 overflow-hidden"
                >

                  {/* Category Header (Clickable) */}
                  <div
                    onClick={() => toggleCategory(catKey)}
                    className="p-4 sm:p-5 flex items-center justify-between cursor-pointer transition-colors select-none min-w-0 hover:bg-neutral-50/50"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${cfg.badgeBg} flex items-center justify-center shrink-0`}>
                        <span className="text-lg sm:text-xl">{cfg.icon}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight break-words">
                            {catData.title}
                          </h2>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${catData.status === 'success' ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' : 'bg-neutral-100 border border-neutral-200 text-neutral-700'
                            }`}>
                            Skor: {catData.score}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-normal text-neutral-500 mt-0.5 line-clamp-2 sm:line-clamp-1">
                          {cfg.desc}
                        </p>
                      </div>
                    </div>

                    <div className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-lg border border-neutral-200 bg-white flex items-center justify-center font-normal text-xs text-neutral-500 transition-transform duration-200 ${isExpanded ? "rotate-180 bg-neutral-100" : ""
                      }`}>
                      ▼
                    </div>
                  </div>

                  {/* Accordion Expanded Content */}
                  {isExpanded && (
                    <div className="p-4 sm:p-5 space-y-4 sm:space-y-6 bg-white min-w-0 border-t border-neutral-100">

                      {/* 1. Summary Banner */}
                      <div className={`${cfg.color} rounded-xl p-4 sm:p-5 min-w-0`}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
                          <div className="max-w-xl min-w-0">
                            <span className="bg-white/90 text-neutral-800 font-medium text-[11px] uppercase px-2 py-0.5 rounded border border-neutral-200 tracking-wider inline-block">
                              Ringkasan Kategori
                            </span>
                            <h3 className="text-xs md:text-sm lg:text-base font-semibold text-neutral-900 mt-2 tracking-tight break-words">
                              {catData.banner_text}
                            </h3>
                          </div>

                          {/* Stat Metric Cards */}
                          <div className="flex flex-wrap gap-2">
                            {catData.stats && catData.stats.map((stat, sIdx) => (
                              <div
                                key={sIdx}
                                className="bg-white border border-neutral-200 rounded-lg p-2.5 min-w-[88px] sm:min-w-[100px] shadow-2xs"
                              >
                                <div className="text-[10px] font-medium uppercase text-neutral-500">
                                  {stat.label}
                                </div>
                                <div className={`text-xs sm:text-sm font-bold uppercase mt-0.5 break-words ${stat.type === 'success' ? 'text-emerald-700' : 'text-neutral-900'
                                  }`}>
                                  {stat.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 2. Finding Cards List */}
                      <div className="space-y-4 sm:space-y-5 min-w-0">
                        {catData.findings && catData.findings.map((finding) => {
                          const suggestions = finding.suggestions || [];
                          const hasIssues = suggestions.length > 0;
                          const isUnlocked = unlockedFindings[finding.id];
                          const visibleSuggestions = isUnlocked ? suggestions : suggestions.slice(0, 2);
                          const hasGating = suggestions.length > 2 && !isUnlocked;

                          return (
                            <div
                              key={finding.id}
                              className={`border border-neutral-200 rounded-xl p-4 sm:p-5 bg-white relative min-w-0 overflow-hidden ${hasIssues ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-emerald-500"
                                }`}
                            >
                              <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3 min-w-0">
                                <div className="flex items-start gap-2 sm:gap-3 min-w-0">
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${hasIssues ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                                    }`}>
                                    {hasIssues ? <AlertCircle size={15} strokeWidth={2} /> : <Check size={15} strokeWidth={2} />}
                                  </div>
                                  <div className="min-w-0">
                                    <h4 className="font-bold text-sm sm:text-base text-neutral-900 tracking-tight break-words">
                                      {finding.title}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 break-words">
                                      {finding.description}
                                    </p>
                                  </div>
                                </div>

                                <span className="text-xs font-medium uppercase px-2.5 py-1 bg-neutral-100 border border-neutral-200 text-neutral-700 rounded-md shrink-0">
                                  {finding.countText}
                                </span>
                              </div>

                              {/* Gaya Bahasa Tags if present */}
                              {finding.tags && (
                                <div className="flex flex-wrap gap-2 my-3">
                                  {finding.tags.map((tag, tIdx) => (
                                    <span
                                      key={tIdx}
                                      className="bg-purple-50 text-purple-700 border border-purple-200 text-xs font-medium px-2.5 py-0.5 rounded-md"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {/* 3. Suggestion Items */}
                              {suggestions.length > 0 ? (
                                <div className="mt-4 space-y-3 sm:space-y-3.5 min-w-0">
                                  {visibleSuggestions.map((sug, sIdx) => (
                                    <div
                                      key={sIdx}
                                      className="bg-neutral-50/80 border border-neutral-200 rounded-xl p-3 sm:p-4 space-y-2.5 min-w-0 overflow-hidden"
                                    >
                                      <div className="border border-red-200 bg-red-50/60 rounded-lg p-2.5 min-w-0">
                                        <span className="text-xs font-semibold text-red-600 tracking-wide block mb-1">✗ Text CV Asli</span>
                                        <p className="text-xs sm:text-sm font-sans text-red-800 line-through leading-relaxed break-words">
                                          {sug.original}
                                        </p>
                                      </div>
                                      <div className="border border-emerald-200 bg-emerald-50/60 rounded-lg p-2.5 min-w-0">
                                        <span className="text-xs font-semibold text-emerald-700 tracking-wide block mb-1">✓ Saran Perbaikan</span>
                                        <p className="text-xs sm:text-sm font-sans text-emerald-900 font-medium leading-relaxed break-words">
                                          {sug.suggested}
                                        </p>
                                      </div>
                                      <p className="text-xs sm:text-sm font-normal text-neutral-600 flex items-start gap-1.5 pt-0.5 break-words">
                                        <span className="text-neutral-400 font-normal shrink-0">→</span>
                                        {sug.reason}
                                      </p>
                                    </div>
                                  ))}

                                  {hasGating && (
                                    <div className="relative pt-2 min-w-0">
                                      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3.5 blur-xs opacity-50 select-none overflow-hidden">
                                        <div className="text-xs font-mono bg-white border border-neutral-200 rounded p-2 break-all">
                                          <span className="line-through text-red-600 font-medium mr-2">
                                            &quot;{suggestions[2]?.original || "Saran tersembunyi..."}&quot;
                                          </span>
                                        </div>
                                      </div>

                                      <div className="absolute inset-0 flex items-center justify-center p-2">
                                        <button
                                          onClick={() => handleUnlock(finding.id)}
                                          className="bg-black hover:bg-neutral-800 text-white font-medium text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg shadow-sm transition-colors text-center leading-snug cursor-pointer"
                                        >
                                          Lihat Selengkapnya ({suggestions.length - 2} Saran Lagi)
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="mt-3 bg-emerald-50/60 border border-emerald-200 rounded-lg p-3 text-xs font-medium text-emerald-900">
                                  CV kamu sudah sangat bagus pada sub-topik ini. Tidak ada perbaikan.
                                </div>
                              )}

                              <div className="flex flex-wrap items-center justify-end gap-2 mt-4 pt-3 border-t border-neutral-100">
                                <span className="text-xs font-normal text-neutral-400 mr-1">
                                  Apakah saran ini membantu?
                                </span>
                                <button
                                  onClick={() => handleFeedback(finding.id, "up")}
                                  className={`w-7 h-7 rounded-md border text-xs flex items-center justify-center transition-colors cursor-pointer ${feedback[finding.id] === "up" ? "bg-emerald-600 text-white border-transparent" : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50"
                                    }`}
                                  title="Membantu"
                                >
                                  <ThumbsUp size={12} strokeWidth={2} />
                                </button>
                                <button
                                  onClick={() => handleFeedback(finding.id, "down")}
                                  className={`w-7 h-7 rounded-md border text-xs flex items-center justify-center transition-colors cursor-pointer ${feedback[finding.id] === "down" ? "bg-red-600 text-white border-transparent" : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50"
                                    }`}
                                  title="Kurang membantu"
                                >
                                  <ThumbsDown size={12} strokeWidth={2} />
                                </button>
                              </div>

                            </div>
                          );
                        })}
                      </div>

                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>

      </main>
    </div>
  );
}
