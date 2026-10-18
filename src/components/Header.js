"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header({ currentStep = 1 }) {
  const pathname = usePathname();

  let step = currentStep;
  if (pathname === "/") step = 1;
  else if (pathname === "/loading") step = 2;
  else if (pathname === "/results") step = 3;

  const showStepper = pathname === "/" || pathname === "/loading" || pathname === "/results";

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <Link href="/" className="flex items-center gap-2 group min-w-0">
          <div className="bg-black text-white px-2 sm:px-2.5 py-1 font-bold text-base sm:text-lg tracking-tight rounded-lg shrink-0">
            CV
          </div>
          <span className="font-semibold text-neutral-900 text-base hidden sm:inline-block tracking-tight">
            ATS Checker
          </span>
        </Link>

        {showStepper && (
          <div className="flex items-center gap-1 sm:gap-2 bg-neutral-100 rounded-lg p-1 max-w-full">
            <div className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-all ${step === 1 ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"
              }`}>
              <span className={`w-4 h-4 sm:w-4.5 sm:h-4.5 flex items-center justify-center rounded-full text-[10px] font-semibold ${step === 1 ? "bg-black text-white" : "bg-neutral-200 text-neutral-600"
                }`}>1</span>
              <span className="hidden md:inline">Upload</span>
            </div>

            <span className="text-neutral-400 text-xs font-normal">→</span>

            <div className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-all ${step === 2 ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"
              }`}>
              <span className={`w-4 h-4 sm:w-4.5 sm:h-4.5 flex items-center justify-center rounded-full text-[10px] font-semibold ${step === 2 ? "bg-black text-white" : "bg-neutral-200 text-neutral-600"
                }`}>2</span>
              <span className="hidden md:inline">Analisis</span>
            </div>

            <span className="text-neutral-400 text-xs font-normal">→</span>

            <div className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-all ${step === 3 ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"
              }`}>
              <span className={`w-4 h-4 sm:w-4.5 sm:h-4.5 flex items-center justify-center rounded-full text-[10px] font-semibold ${step === 3 ? "bg-black text-white" : "bg-neutral-200 text-neutral-600"
                }`}>3</span>
              <span className="hidden md:inline">Laporan</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
