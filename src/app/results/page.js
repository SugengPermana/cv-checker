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
      <div className="min-h-screen bg-[#F5F3EF] flex flex-col font-sans">
        <Header currentStep={3} />
        <main className="max-w-2xl mx-auto px-3 sm:px-4 py-10 sm:py-16 text-center flex-1 flex flex-col justify-center min-w-0">
          <div className="bg-white border-4 border-black p-4 sm:p-8 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111]">
            <h1 className="text-xl sm:text-2xl font-black uppercase mb-4 break-words">
              Tidak ada data hasil review CV.
            </h1>
            <p className="font-bold text-sm sm:text-base text-gray-700 mb-6">
              Silakan upload CV kamu terlebih dahulu untuk melihat Laporan ATS.
            </p>
            <button
              onClick={() => router.push("/")}
              className="w-full sm:w-auto border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black px-5 sm:px-6 py-3 uppercase text-sm sm:text-base shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111]"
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

  // Category Configuration with Neo-Brutalist Colors and Icons
  const categoryConfig = {
    penulisan: {
      color: "bg-[#3B6FE0]",
      textColor: "text-black",
      borderColor: "border-[#3B6FE0]",
      badgeBg: "bg-[#3B6FE0]",
      icon: "✍️",
      desc: "Mengecek kesesuaian isi CV dengan pekerjaan, ejaan, dan tata bahasa.",
    },
    format: {
      color: "bg-[#F97316]",
      textColor: "text-black",
      borderColor: "border-[#F97316]",
      badgeBg: "bg-[#F97316]",
      icon: "📄",
      desc: "Mengecek format penulisan tanggal, panjang CV, dan bullet points.",
    },
    konten: {
      color: "bg-[#EF4444]",
      textColor: "text-black",
      borderColor: "border-[#EF4444]",
      badgeBg: "bg-[#EF4444]",
      icon: "📇",
      desc: "Mengecek kelengkapan & validitas data diri, kontak, dan target posisi.",
    },
    skill: {
      color: "bg-[#FFD23F]",
      textColor: "text-black",
      borderColor: "border-[#FFD23F]",
      badgeBg: "bg-[#FFD23F]",
      icon: "⚡",
      desc: "Mengecek relevansi hard skill dan soft skill yang tercatat di CV.",
    },
    gaya_bahasa: {
      color: "bg-[#7C5CFC]",
      textColor: "text-black",
      borderColor: "border-[#7C5CFC]",
      badgeBg: "bg-[#7C5CFC]",
      icon: <Languages color="black"/>,
      desc: "Mengecek tone/pilihan kata, tag gaya bahasa, serta mendeteksi kata klise.",
    },
  };

  const categories = data.categories || {};

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-black font-sans pb-16">
      <Header currentStep={3} />

      <main className="max-w-full px-3 sm:px-4 pt-4 sm:pt-6 md:pt-10 min-w-0">
        
        {/* Top Header Banner */}
        <div className="bg-white border-4 border-black p-3 sm:p-6 mb-5 sm:mb-8 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="bg-[#2ECC71] border-2 border-black font-black text-[10px] sm:text-xs px-2 py-0.5 uppercase shadow-[2px_2px_0px_#111]">
                Berhasil Diproses
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-600">
                Laporan Hasil Analisis AI
              </span>
            </div>
            <h1 className="text-xl sm:text-4xl font-black uppercase tracking-tight break-words">
              Laporan Kualitas CV ATS
            </h1>
          </div>

          <button
            onClick={() => router.push("/")}
            className="w-full sm:w-auto border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black px-4 sm:px-5 py-2.5 text-xs sm:text-sm uppercase shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111] flex items-center justify-center gap-2"
          >
            <RotateCcw size={16} strokeWidth={3} />
            <span>Upload CV Lain</span>
          </button>
        </div>

        {/* 2 Column Layout: Left Sidebar (~25%), Right Detail Accordions (~75%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 min-w-0">
          
          {/* Left Sidebar Score Card — inner sticky so the grid column can stretch with the right column */}
          <aside className="lg:col-span-4 min-w-0">
            <div className="space-y-4 sm:space-y-6 lg:sticky lg:top-24 lg:z-10">
            
            {/* Total Score Card */}
            <div className="bg-white border-4 border-black p-4 sm:p-6 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] min-w-0">
              <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-gray-700 mb-1">
                Skor Keseluruhan
              </h2>
              
              <div className="flex items-center justify-center my-4 sm:my-6">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-black bg-[#FFD23F] flex flex-col items-center justify-center shadow-[4px_4px_0px_#111] relative">
                  <span className="text-4xl sm:text-5xl font-black tracking-tighter">
                    {data.overall_score ?? 82}
                  </span>
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest bg-black text-white px-2 py-0.5 mt-1 border border-black">
                    / 100
                  </span>
                </div>
              </div>

              {/* ATS Compatibility Badge */}
              <div className="bg-[#F5F3EF] border-2 border-black p-3 mb-4 shadow-[2px_2px_0px_#111] flex items-center justify-between">
                <span className="font-extrabold text-xs uppercase">Skor ATS Friendly</span>
                <span className="font-black text-base bg-[#2ECC71] border border-black px-2 py-0.5 shadow-[1px_1px_0px_#111]">
                  {data.ats_score ?? 85}%
                </span>
              </div>

              {/* Summary Overview */}
              <p className="text-xs lg:text-sm font-semibold leading-relaxed text-gray-800 border-t-2 border-black pt-4">
                {data.summary || "CV kamu sudah sangat baik dengan struktur rapi. Ada beberapa penyesuaian kata kunci dan tata bahasa untuk hasil optimal."}
              </p>
            </div>

            {/* Quick Category Jump List (Mobile / Desktop) */}
            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_#111]">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-600 mb-3">
                Kategori Penilaian
              </h3>
              <div className="space-y-2">
                {Object.keys(categoryConfig).map((catKey) => {
                  const cfg = categoryConfig[catKey];
                  const catData = categories[catKey] || {};
                  return (
                    <button
                      key={catKey}
                      onClick={() => toggleCategory(catKey)}
                      className={`w-full flex items-center justify-between p-2.5 border-2 border-black font-extrabold text-xs text-left shadow-[2px_2px_0px_#111] transition-all ${
                        expandedCategories[catKey]
                          ? `${cfg.color} ${cfg.textColor}`
                          : "bg-white hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-xl lg:text-xl">{cfg.icon}</span>
                        <span>{catData.title || catKey}</span>
                      </div>
                      <span className="font-black px-1.5 py-0.5 bg-black text-white border border-black text-[10px]">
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
                  className="bg-white border-4 border-black shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] transition-all min-w-0 overflow-hidden"
                >
                  
                  {/* Category Header (Clickable) */}
                  <div
                    onClick={() => toggleCategory(catKey)}
                    className={`p-3 sm:p-5 flex items-center justify-between cursor-pointer transition-colors select-none min-w-0 hover:brightness-95 ${cfg.textColor}`}
                  >
                    <div className={`flex items-center gap-3 sm:gap-4 min-w-0`}>
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 ${cfg.badgeBg} border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#111] text-black shrink-0`}>
                        <span className="text-xl sm:text-2xl lg:text-3xl">{cfg.icon}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base sm:text-xl font-black uppercase tracking-tight break-words">
                            {catData.title}
                          </h2>
                          <span className={`text-[10px] sm:text-xs font-black px-2 py-0.5 border border-black ${
                            catData.status === 'success' ? 'bg-[#2ECC71] text-black' : 'bg-[#FFD23F] text-black'
                          }`}>
                            Skor: {catData.score}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-sm font-medium text-gray-600 mt-0.5 line-clamp-2 sm:line-clamp-1">
                          {cfg.desc}
                        </p>
                      </div>
                    </div>

                    <div className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 border-2 border-black bg-[#F5F3EF] flex items-center justify-center font-black text-sm shadow-[2px_2px_0px_#111] transition-transform duration-200 ${
                      isExpanded ? "rotate-180 bg-[#FFD23F]" : ""
                    }`}>
                      ▼
                    </div>
                  </div>

                  {/* Accordion Expanded Content */}
                  {isExpanded && (
                    <div className="p-3 sm:p-5 space-y-4 sm:space-y-6 bg-white min-w-0">
                      
                      {/* 1. Summary Banner */}
                      <div className={`${cfg.color} border-3 border-black p-3 sm:p-5 shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111] text-black min-w-0`}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
                          <div className="max-w-xl min-w-0">
                            <span className="bg-black text-white font-black text-[10px] uppercase px-2 py-0.5 border border-black tracking-wider">
                              Ringkasan Kategori
                            </span>
                            <h3 className={`text-xs md:text-sm lg:text-lg font-semibold uppercase mt-2 tracking-tight break-words ${cfg.textColor}`}>
                              {catData.banner_text}
                            </h3>
                          </div>

                          {/* Stat Metric Cards */}
                          <div className="flex flex-wrap gap-2">
                            {catData.stats && catData.stats.map((stat, sIdx) => (
                              <div
                                key={sIdx}
                                className="bg-white border-2 border-black p-2 sm:p-2.5 min-w-[88px] sm:min-w-[100px] shadow-[2px_2px_0px_#111]"
                              >
                                <div className="text-[10px] font-black uppercase text-gray-600">
                                  {stat.label}
                                </div>
                                <div className={`text-xs sm:text-sm font-black uppercase mt-0.5 break-words ${
                                  stat.type === 'success' ? 'text-emerald-700' : 'text-amber-700'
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
                              className={`border-3 border-black p-3 sm:p-5 shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111] bg-white relative min-w-0 overflow-hidden ${
                                hasIssues ? "border-l-8 border-l-[#F97316]" : "border-l-8 border-l-[#2ECC71]"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3 min-w-0">
                                <div className="flex items-start gap-2 sm:gap-3 min-w-0">
                                  <div className={`w-7 h-7 rounded-full border-2 border-black flex items-center justify-center font-black text-xs shrink-0 mt-0.5 shadow-[1px_1px_0px_#111] ${
                                    hasIssues ? "bg-[#FFD23F] text-black" : "bg-[#2ECC71] text-black"
                                  }`}>
                                    {hasIssues ? <AlertCircle size={16} strokeWidth={3} /> : <Check size={16} strokeWidth={3} />}
                                  </div>
                                  <div className="min-w-0">
                                    <h4 className="font-black text-sm sm:text-lg uppercase tracking-tight break-words">
                                      {finding.title}
                                    </h4>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-700 mt-0.5 break-words">
                                      {finding.description}
                                    </p>
                                  </div>
                                </div>

                                <span className="text-[10px] sm:text-sm font-black uppercase px-2 sm:px-2.5 py-1 bg-[#F5F3EF] border-2 border-black shadow-[1px_1px_0px_#111] shrink-0">
                                  {finding.countText}
                                </span>
                              </div>

                              {/* Gaya Bahasa Tags if present */}
                              {finding.tags && (
                                <div className="flex flex-wrap gap-2 my-3">
                                  {finding.tags.map((tag, tIdx) => (
                                    <span
                                      key={tIdx}
                                      className="bg-[#7C5CFC] text-white border-2 border-black text-xs font-extrabold px-2.5 py-0.5 shadow-[2px_2px_0px_#111]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {/* 3. Suggestion Items */}
                              {suggestions.length > 0 ? (
                                <div className="mt-4 space-y-3 sm:space-y-4 min-w-0">
                                  {visibleSuggestions.map((sug, sIdx) => (
                                    <div
                                      key={sIdx}
                                      className="bg-[#F5F3EF] border-2 border-black p-2.5 sm:p-3.5 shadow-[2px_2px_0px_#111] space-y-2 min-w-0 overflow-hidden"
                                    >
                                      <div className="border-2 border-rose-400 bg-rose-50 p-2 sm:p-2.5 min-w-0">
                                        <span className="text-[10px] sm:text-sm font-black uppercase text-rose-600 tracking-wider block mb-1">✗ Text Cv Asli</span>
                                        <p className="text-xs sm:text-sm font-sans text-rose-800 line-through leading-relaxed break-words">
                                          {sug.original}
                                        </p>
                                      </div>
                                      <div className="border-2 border-emerald-400 bg-emerald-50 p-2 sm:p-2.5 min-w-0">
                                        <span className="text-[10px] sm:text-sm font-black uppercase text-emerald-700 tracking-wider block mb-1">✓ Saran Perbaikan</span>
                                        <p className="text-xs sm:text-sm font-sans text-emerald-900 font-bold leading-relaxed break-words">
                                          {sug.suggested}
                                        </p>
                                      </div>
                                      <p className="text-xs sm:text-sm font-extrabold text-gray-800 flex items-start gap-1.5 pt-0.5 break-words">
                                        <span className="text-[#3B6FE0] font-black shrink-0">→</span>
                                        {sug.reason}
                                      </p>
                                    </div>
                                  ))}

                                  {hasGating && (
                                    <div className="relative pt-2 min-w-0">
                                      <div className="bg-gray-100 border-2 border-black p-3.5 blur-sm opacity-50 select-none overflow-hidden">
                                        <div className="text-xs font-mono bg-white border border-black p-2 break-all">
                                          <span className="line-through text-rose-600 font-bold mr-2">
                                            &quot;{suggestions[2]?.original || "Saran tersembunyi..."}&quot;
                                          </span>
                                        </div>
                                      </div>

                                      <div className="absolute inset-0 flex items-center justify-center p-2">
                                        <button
                                          onClick={() => handleUnlock(finding.id)}
                                          className="border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black text-[10px] sm:text-sm uppercase px-3 sm:px-5 py-2 sm:py-2.5 shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111] transition-transform text-center leading-snug"
                                        >
                                          Lihat Selengkapnya ({suggestions.length - 2} Saran Lagi)
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="mt-3 bg-emerald-50 border-2 border-black p-3 text-xs font-bold text-emerald-900 shadow-[1px_1px_0px_#111]">
                                  CV kamu sudah sangat bagus pada sub-topik ini. Tidak ada perbaikan.
                                </div>
                              )}

                              <div className="flex flex-wrap items-center justify-end gap-2 mt-4 pt-3 border-t border-black">
                                <span className="text-[10px] font-bold uppercase text-gray-500 mr-1">
                                  Apakah saran ini membantu?
                                </span>
                                <button
                                  onClick={() => handleFeedback(finding.id, "up")}
                                  className={`w-7 h-7 border-2 border-black font-bold text-xs flex items-center justify-center shadow-[1px_1px_0px_#111] ${
                                    feedback[finding.id] === "up" ? "bg-[#2ECC71]" : "bg-white hover:bg-gray-100"
                                  }`}
                                  title="Membantu"
                                >
                                  <ThumbsUp size={12} strokeWidth={3} />
                                </button>
                                <button
                                  onClick={() => handleFeedback(finding.id, "down")}
                                  className={`w-7 h-7 border-2 border-black font-bold text-xs flex items-center justify-center shadow-[1px_1px_0px_#111] ${
                                    feedback[finding.id] === "down" ? "bg-[#EF4444] text-white" : "bg-white hover:bg-gray-100"
                                  }`}
                                  title="Kurang membantu"
                                >
                                  <ThumbsDown size={12} strokeWidth={3} />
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
