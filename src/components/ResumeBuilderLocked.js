"use client";

export default function ResumeBuilderLocked() {
  return (
    <div className="w-full min-w-0 bg-white border-4 border-black rounded-xl shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] overflow-hidden text-black">
      {/* Header */}
      <div className="px-3 sm:px-6 lg:px-8 pt-4 sm:pt-5 pb-3 sm:pb-4 flex items-start justify-between gap-2 sm:gap-4 border-b-4 border-black bg-[#F5F3EF]">
        <div className="min-w-0">
          <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.15em] text-[#3B6FE0] mb-1">
            AI Resume Builder
          </p>
          <h2 className="text-base sm:text-xl lg:text-2xl font-black uppercase tracking-tight wrap-break-word">
            Bangun CV Profesional
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0 bg-white border-2 border-black px-2 sm:px-2.5 py-1 shadow-[2px_2px_0px_#111]">
          <span className="w-2 h-2 rounded-full bg-[#2ECC71]" />
          <span className="text-[10px] font-black uppercase tracking-wider text-gray-700">
            Soon
          </span>
        </div>
      </div>

      <div className="px-3 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6">
        {/* Mode toggle (visual only) */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 bg-[#F5F3EF] border-2 border-black p-1 sm:p-1.5 mb-4 max-w-xl">
          <div className="flex items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 bg-white border-2 border-transparent text-[10px] sm:text-xs font-black uppercase text-gray-500">
            <span>📄</span>
            Template
          </div>
          <div className="relative flex items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 bg-[#EF4444] border-2 border-black text-[10px] sm:text-xs font-black uppercase text-white shadow-[2px_2px_0px_#111]">
            <span>⚡</span>
            AI Draft
            <span className="absolute -top-2 -right-1 bg-[#FFD23F] text-black text-[7px] sm:text-[8px] font-black px-1 sm:px-1.5 py-0.5 border-2 border-black uppercase tracking-wider shadow-[1px_1px_0px_#111]">
              Soon
            </span>
          </div>
        </div>

        {/* Fake search */}
        <div className="bg-[#F5F3EF] border-2 border-black px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold text-gray-400 mb-4 sm:mb-5 shadow-[2px_2px_0px_#111]">
          Cari template CV...
        </div>

        {/* Locked panel */}
        <div className="bg-[#FFF1F0] border-4 border-black px-3 sm:px-6 py-10 sm:py-14 lg:py-16 flex flex-col items-center text-center shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111]">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EF4444] border-4 border-black flex items-center justify-center mb-4 shadow-[3px_3px_0px_#111] text-2xl sm:text-3xl">
            🔒
          </div>

          <span className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black mb-4 shadow-[2px_2px_0px_#111]">
            Feature Locked
          </span>

          <h3 className="text-lg sm:text-2xl lg:text-3xl font-black uppercase tracking-tight mb-3 max-w-2xl wrap-break-word">
            Resume Builder Coming Soon!
          </h3>

          <p className="text-xs sm:text-sm lg:text-base font-semibold text-gray-700 max-w-2xl leading-relaxed mb-6 px-1">
            Fitur AI Resume Builder sedang dalam pengembangan. Nanti kamu bisa
            membuat, mengedit, dan mengekspor CV ATS-friendly langsung dari sini.
          </p>

          <button
            type="button"
            disabled
            className="border-3 border-black bg-gray-200 text-gray-500 font-black text-[10px] sm:text-xs uppercase px-4 sm:px-5 py-2.5 cursor-not-allowed shadow-[2px_2px_0px_#111]"
          >
            Notify Me When Ready
          </button>
        </div>
      </div>
    </div>
  );
}
