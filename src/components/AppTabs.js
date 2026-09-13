"use client";

export default function AppTabs({ activeTab, onChange }) {
  const tabs = [
    { id: "checker", label: "Resume Checker", short: "Checker" },
    { id: "builder", label: "Resume Builder", short: "Builder" },
  ];

  return (
    <nav
      className="w-full min-w-0 bg-[#F5F3EF] border-4 border-black rounded-xl p-1 sm:p-1.5 shadow-[4px_4px_0px_#111] grid grid-cols-2 gap-1 sm:gap-1.5"
      aria-label="Navigasi utama"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`w-full min-w-0 py-2.5 sm:py-3.5 px-1.5 sm:px-3 rounded-lg border-3 border-black font-black text-[10px] sm:text-sm uppercase tracking-wide transition-all ${
              isActive
                ? "bg-[#FFD23F] text-black shadow-[3px_3px_0px_#111]"
                : "bg-white text-gray-500 hover:text-black hover:bg-gray-50"
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            <span className="sm:hidden">{tab.short}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
