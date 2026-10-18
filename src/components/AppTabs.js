"use client";

export default function AppTabs({ activeTab, onChange }) {
  const tabs = [
    { id: "checker", label: "Resume Checker", short: "Checker" },
    { id: "builder", label: "Resume Builder", short: "Builder" },
  ];

  return (
    <nav
      className="w-full min-w-0 bg-neutral-100 p-1 border border-neutral-300 rounded-lg grid grid-cols-2 gap-1"
      aria-label="Navigasi utama"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`w-full min-w-0 py-2.5 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm transition-all flex items-center justify-center ${isActive
              ? "bg-white shadow-sm rounded-md text-black font-medium"
              : "text-neutral-500 hover:text-neutral-900 rounded-md font-medium"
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
