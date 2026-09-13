"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Header({ currentStep = 1 }) {
  const pathname = usePathname();
  const { user } = useAuth();

  // Determine active step from pathname if not passed
  let step = currentStep;
  if (pathname === "/") step = 1;
  else if (pathname === "/loading") step = 2;
  else if (pathname === "/results") step = 3;

  const showStepper = pathname === "/" || pathname === "/loading" || pathname === "/results";

  return (
    <header className="bg-white border-b-4 border-black sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-[#FFD23F] border-2 border-black px-2.5 py-1 font-black text-xl tracking-tight shadow-[2px_2px_0px_#111] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
            CV<span className="text-[#EF4444]">.</span>AI
          </div>
          <span className="font-extrabold text-base hidden sm:inline-block tracking-tight uppercase">
            ATS Checker
          </span>
        </Link>

          {/* Stepper Langkah 1/2/3 */}
          {showStepper && (
            <div className="flex items-center gap-1.5 sm:gap-3 bg-[#F5F3EF] border-2 border-black p-1.5 shadow-[2px_2px_0px_#111]">
              <div className={`flex items-center gap-1 px-2 py-0.5 text-xs sm:text-sm font-bold border-2 ${
                step === 1 ? 'bg-[#FFD23F] border-black shadow-[1px_1px_0px_#111]' : 'bg-white border-transparent text-gray-600'
              }`}>
                <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-black ${
                  step === 1 ? 'bg-black text-white' : 'bg-gray-200 text-black'
                }`}>1</span>
                <span className="hidden md:inline">Upload</span>
              </div>

              <span className="font-black text-xs text-gray-400">→</span>

              <div className={`flex items-center gap-1 px-2 py-0.5 text-xs sm:text-sm font-bold border-2 ${
                step === 2 ? 'bg-[#3B6FE0] text-white border-black shadow-[1px_1px_0px_#111]' : 'bg-white border-transparent text-gray-600'
              }`}>
                <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-black ${
                  step === 2 ? 'bg-white text-black' : 'bg-gray-200 text-black'
                }`}>2</span>
                <span className="hidden md:inline">Analisis</span>
              </div>

              <span className="font-black text-xs text-gray-400">→</span>

              <div className={`flex items-center gap-1 px-2 py-0.5 text-xs sm:text-sm font-bold border-2 ${
                step === 3 ? 'bg-[#2ECC71] text-black border-black shadow-[1px_1px_0px_#111]' : 'bg-white border-transparent text-gray-600'
              }`}>
                <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-black ${
                  step === 3 ? 'bg-black text-white' : 'bg-gray-200 text-black'
                }`}>3</span>
                <span className="hidden md:inline">Laporan</span>
              </div>
            </div>
          )}
        </div>
    </header>
  );
}
