"use client";

export default function ResumeBuilderLocked() {
  return (
    <div className="w-full min-w-0 bg-white border border-neutral-200 rounded-2xl shadow-xs overflow-hidden text-neutral-900">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-start justify-between gap-2 sm:gap-4 border-b border-neutral-200 bg-neutral-50">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 mb-1">
            AI Resume Builder
          </p>
          <h2 className="text-base sm:text-xl font-bold text-neutral-900 tracking-tight wrap-break-word">
            Bangun CV Profesional
          </h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-white border border-neutral-200 rounded-full px-2.5 py-1 text-xs text-neutral-600 font-medium shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
            Soon
          </span>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        {/* Mode toggle (visual only) */}
        <div className="grid grid-cols-2 gap-1 bg-neutral-100 rounded-lg p-1 mb-4 max-w-md border border-neutral-200/60">
          <div className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-neutral-500">
            <span>📄</span>
            Template
          </div>
          <div className="relative flex items-center justify-center gap-1.5 py-2 bg-white rounded-md text-xs font-medium text-neutral-900 shadow-xs">
            <span>⚡</span>
            AI Draft
            <span className="absolute -top-2 -right-1 bg-neutral-900 text-white text-[9px] font-medium px-1.5 py-0.5 rounded-full">
              Soon
            </span>
          </div>
        </div>

        {/* Fake search */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-neutral-400 mb-5">
          Cari template CV...
        </div>

        {/* Locked panel */}
        <div className="bg-neutral-50/60 border border-neutral-200 rounded-2xl px-4 sm:px-6 py-12 sm:py-16 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center mb-4 text-xl text-neutral-700">
            🔒
          </div>

          <span className="bg-neutral-900 text-white text-[10px] font-medium uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Feature Locked
          </span>

          <h3 className="text-lg sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2 max-w-xl wrap-break-word">
            Resume Builder Coming Soon!
          </h3>

          <p className="text-xs sm:text-sm text-neutral-500 max-w-lg leading-relaxed mb-6 px-1">
            Fitur AI Resume Builder sedang dalam pengembangan. Nanti kamu bisa
            membuat, mengedit, dan mengekspor CV ATS-friendly langsung dari sini.
          </p>

          <button
            type="button"
            disabled
            className="bg-neutral-100 border border-neutral-200 text-neutral-400 font-medium text-xs rounded-lg px-4 py-2.5 cursor-not-allowed"
          >
            Notify Me When Ready
          </button>
        </div>
      </div>
    </div>
  );
}
