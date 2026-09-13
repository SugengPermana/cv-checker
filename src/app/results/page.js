"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";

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
        <main className="max-w-2xl mx-auto px-4 py-16 text-center flex-1 flex flex-col justify-center">
          <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_#111]">
            <h1 className="text-2xl font-black uppercase mb-4">
              Tidak ada data hasil review CV.
            </h1>
            <p className="font-bold text-gray-700 mb-6">
              Silakan upload CV kamu terlebih dahulu untuk melihat Laporan ATS.
            </p>
            <button
              onClick={() => router.push("/")}
              className="border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black px-6 py-3 uppercase text-base shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111]"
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
      textColor: "text-white",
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
      textColor: "text-white",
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
      textColor: "text-white",
      borderColor: "border-[#7C5CFC]",
      badgeBg: "bg-[#7C5CFC]",
      icon: "🎙️",
      desc: "Mengecek tone/pilihan kata, tag gaya bahasa, serta mendeteksi kata klise.",
    },
  };

  const categories = data.categories || {};

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-black font-sans pb-16">
      <Header currentStep={3} />

      <main className="max-w-full px-4 pt-6 md:pt-10">
        
        {/* Top Header Banner */}
        <div className="bg-white border-4 border-black p-4 sm:p-6 mb-8 shadow-[6px_6px_0px_#111] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-[#2ECC71] border-2 border-black font-black text-xs px-2 py-0.5 uppercase shadow-[2px_2px_0px_#111]">
                Berhasil Diproses
              </span>
              <span className="text-xs font-bold text-gray-600">
                Laporan Hasil Analisis AI
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              Laporan Kualitas CV ATS
            </h1>
          </div>

          <button
            onClick={() => router.push("/")}
            className="border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black px-5 py-2.5 text-sm uppercase shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111] flex items-center gap-2"
          >
            <span>↺</span>
            <span>Scan CV Lain</span>
          </button>
        </div>

        {/* 2 Column Layout: Left Sidebar (~25%), Right Detail Accordions (~75%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar Score Card */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Total Score Card */}
            <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_#111]">
              <h2 className="text-lg font-black uppercase tracking-tight text-gray-700 mb-1">
                Skor Keseluruhan
              </h2>
              
              <div className="flex items-center justify-center my-6">
                <div className="w-36 h-36 rounded-full border-4 border-black bg-[#FFD23F] flex flex-col items-center justify-center shadow-[4px_4px_0px_#111] relative">
                  <span className="text-5xl font-black tracking-tighter">
                    {data.overall_score ?? 82}
                  </span>
                  <span className="text-xs font-black uppercase tracking-widest bg-black text-white px-2 py-0.5 mt-1 border border-black">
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
                        <span>{cfg.icon}</span>
                        <span className="uppercase">{catData.title || catKey}</span>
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

          {/* Right Main Accordion Section */}
          <div className="lg:col-span-8 space-y-6">
            
            {Object.keys(categoryConfig).map((catKey) => {
              const cfg = categoryConfig[catKey];
              const catData = categories[catKey];
              if (!catData) return null;

              const isExpanded = expandedCategories[catKey];

              return (
                <div
                  key={catKey}
                  className="bg-white border-4 border-black shadow-[6px_6px_0px_#111] transition-all"
                >
                  
                  {/* Accordion Header */}
                  <button
                    onClick={() => toggleCategory(catKey)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 border-b-2 border-black hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-none border-2 border-black ${cfg.color} flex items-center justify-center text-2xl shadow-[2px_2px_0px_#111]`}>
                        {cfg.icon}
                      </div>
                      <div>
                        {/* Title setiap kategori */}
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-black uppercase tracking-tight">
                            {catData.title}
                          </h2>
                          {/* Skor setiap kategori */}
                          <span className={`text-xs font-black px-2 py-0.5 border border-black ${
                            catData.status === 'success' ? 'bg-[#2ECC71] text-black' : 'bg-[#FFD23F] text-black'
                          }`}>
                            Skor: {catData.score}
                          </span>
                        </div>
                        {/* Deskripsi singkat setiap kategori */}
                        <p className="text-xs lg:text-sm font-medium text-gray-600 mt-0.5 line-clamp-1">
                          {cfg.desc}
                        </p>
                      </div>
                    </div>

                    <div className={`w-8 h-8 border-2 border-black bg-[#F5F3EF] flex items-center justify-center font-black text-sm shadow-[2px_2px_0px_#111] transition-transform duration-200 ${
                      isExpanded ? "rotate-180 bg-[#FFD23F]" : ""
                    }`}>
                      ▼
                    </div>
                  </button>

                  {/* Accordion Expanded Content */}
                  {isExpanded && (
                    <div className="p-5 space-y-6 bg-white">
                      
                      {/* 1. Summary Banner */}
                      <div className={`${cfg.color} border-3 border-black p-5 shadow-[4px_4px_0px_#111] text-black`}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="max-w-xl">
                            <span className="bg-black text-white font-black text-[10px] uppercase px-2 py-0.5 border border-black tracking-wider">
                              Ringkasan Kategori
                            </span>
                            <h3 className={`text-xs md:text-sm lg:text-lg font-semibold uppercase mt-2 tracking-tight ${cfg.textColor}`}>
                              {catData.banner_text}
                            </h3>
                          </div>

                          {/* Stat Metric Cards */}
                          <div className="flex flex-wrap gap-2.5">
                            {catData.stats && catData.stats.map((stat, sIdx) => (
                              <div
                                key={sIdx}
                                className="bg-white border-2 border-black p-2.5 min-w-[100px] shadow-[2px_2px_0px_#111]"
                              >
                                {/* label */}
                                <div className="text-[10px] font-black uppercase text-gray-600">
                                  {stat.label}
                                </div>
                                {/* value */}
                                <div className={`text-sm lg:text-md text-semibold font-black uppercase mt-0.5 ${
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
                      <div className="space-y-5">
                        {catData.findings && catData.findings.map((finding) => {
                          const suggestions = finding.suggestions || [];
                          const hasIssues = suggestions.length > 0; // If there are suggestions, it means there are issues (!)
                          const isUnlocked = unlockedFindings[finding.id];
                          const visibleSuggestions = isUnlocked ? suggestions : suggestions.slice(0, 2);
                          const hasGating = suggestions.length > 2 && !isUnlocked;

                          return (
                            <div
                              key={finding.id}
                              className={`border-3 border-black p-5 shadow-[4px_4px_0px_#111] bg-white relative ${
                                hasIssues ? "border-l-8 border-l-[#F97316]" : "border-l-8 border-l-[#2ECC71]"
                              }`}
                            >
                              {/* Header penemuan tanda seru */}
                              <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="flex items-start gap-3">
                                  <div className={`w-7 h-7 rounded-full border-2 border-black flex items-center justify-center font-black text-xs shrink-0 mt-0.5 shadow-[1px_1px_0px_#111] ${
                                    hasIssues ? "bg-[#FFD23F] text-black" : "bg-[#2ECC71] text-black"
                                  }`}>
                                    {hasIssues ? "!" : "✓"}
                                  </div>
                                  {/* title finding */}
                                  <div>
                                    <h4 className="font-black text-base lg:text-lg uppercase tracking-tight">
                                      {finding.title}
                                    </h4>
                                    {/* description finding */}
                                    <p className="text-xs md:text-sm lg:text-md font-semibold text-gray-700 mt-0.5">
                                      {finding.description}
                                    </p>
                                  </div>
                                </div>

                                <span className="text-xs md:text-sm lg:text-md font-black uppercase px-2.5 py-1 bg-[#F5F3EF] border-2 border-black shadow-[1px_1px_0px_#111] shrink-0">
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
                                <div className="mt-4 space-y-4">
                                  {visibleSuggestions.map((sug, sIdx) => (
                                    <div
                                      key={sIdx}
                                      className="bg-[#F5F3EF] border-2 border-black p-3.5 shadow-[2px_2px_0px_#111] space-y-2"
                                    >
                                      {/* Blok Sebelum (Salah) */}
                                      <div className="border-2 border-rose-400 bg-rose-50 p-2.5">
                                        <span className="text-xs md:text-sm lg:text-md font-black uppercase text-rose-600 tracking-wider block mb-1">✗ Text Cv Asli</span>
                                        <p className="text-xs md:text-sm lg:text-md font-sans text-rose-800 line-through leading-relaxed">
                                          {sug.original}
                                        </p>
                                      </div>
                                      {/* Blok Sesudah (Benar) */}
                                      <div className="border-2 border-emerald-400 bg-emerald-50 p-2.5">
                                        <span className="text-xs md:text-sm lg:text-md font-black uppercase text-emerald-700 tracking-wider block mb-1">✓ Saran Perbaikan</span>
                                        <p className="text-xs md:text-sm lg:text-md font-sans text-emerald-900 font-bold leading-relaxed">
                                          {sug.suggested}
                                        </p>
                                      </div>
                                      <p className="text-xs md:text-sm lg:text-md font-extrabold text-gray-800 flex items-start gap-1.5 pt-0.5">
                                        <span className="text-[#3B6FE0] font-black shrink-0">→</span>
                                        {sug.reason}
                                      </p>
                                    </div>
                                  ))}

                                  {/* 4. Gating / Paywall for 3rd suggestion onwards */}
                                  {hasGating && (
                                    <div className="relative pt-2">
                                      {/* Blurred preview item */}
                                      <div className="bg-gray-100 border-2 border-black p-3.5 blur-sm opacity-50 select-none">
                                        <div className="text-xs font-mono bg-white border border-black p-2">
                                          <span className="line-through text-rose-600 font-bold mr-2">
                                            "{suggestions[2]?.original || "Saran tersembunyi..."}"
                                          </span>
                                        </div>
                                      </div>

                                      {/* Floating CTA button */}
                                      <div className="absolute inset-0 flex items-center justify-center">
                                        <button
                                          onClick={() => handleUnlock(finding.id)}
                                          className="border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black text-xs md:text-sm lg:text-md uppercase px-5 py-2.5 shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111] transition-transform"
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

                              {/* 5. Feedback Actions (Thumbs Up / Down) */}
                              <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-black">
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
                                  👍
                                </button>
                                <button
                                  onClick={() => handleFeedback(finding.id, "down")}
                                  className={`w-7 h-7 border-2 border-black font-bold text-xs flex items-center justify-center shadow-[1px_1px_0px_#111] ${
                                    feedback[finding.id] === "down" ? "bg-[#EF4444] text-white" : "bg-white hover:bg-gray-100"
                                  }`}
                                  title="Kurang membantu"
                                >
                                  👎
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
