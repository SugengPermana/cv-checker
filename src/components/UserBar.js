"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LogOut, Clock, FileText, UserCircle, LogIn, UserPlus } from "lucide-react";

function getDisplayName(user, profile) {
  if (profile?.display_name) return profile.display_name;
  if (user?.user_metadata?.display_name) return user.user_metadata.display_name;
  if (user?.email) return user.email.split("@")[0];
  return "User";
}

export default function UserBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, profile, loading, signOut, configured } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      router.push("/");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="w-full bg-white border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_#111] animate-pulse">
        <div className="h-10 bg-gray-200 border-2 border-black/10 rounded" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full min-w-0 bg-white border-4 border-black rounded-xl p-3 sm:p-5 shadow-[4px_4px_0px_#111] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-all duration-300">
        <div className="min-w-0">
          <p className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#3B6FE0] mb-1 flex items-center gap-1">
            <UserCircle size={14} strokeWidth={3} /> Akun CV.AI
          </p>
          <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight">
            Guest User
          </h2>
          <p className="text-[11px] sm:text-xs font-bold text-gray-600 mt-1">
            Login untuk simpan history CV kamu.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Link
            href="/login"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black text-xs uppercase px-3 sm:px-4 py-2.5 shadow-[3px_3px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111]"
          >
            <LogIn size={16} strokeWidth={3} /> Masuk
          </Link>
          <Link
            href="/register"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 border-3 border-black bg-white hover:bg-gray-50 font-black text-xs uppercase px-3 sm:px-4 py-2.5 shadow-[3px_3px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111]"
          >
            <UserPlus size={16} strokeWidth={3} /> Daftar
          </Link>
        </div>
      </div>
    );
  }

  const name = getDisplayName(user, profile);
  const isHistory = pathname === "/history";

  return (
    <div className="w-full min-w-0 bg-white border-4 border-black rounded-xl p-3 sm:p-5 shadow-[4px_4px_0px_#111] flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 transition-all duration-300">
      <div className="min-w-0">
        <p className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#3B6FE0] mb-1 flex items-center gap-1">
          <UserCircle size={14} strokeWidth={3} /> Profil Pengguna · CV.AI
        </p>
        <h2 className="text-xl sm:text-3xl font-black uppercase tracking-tight truncate">
          {name}
        </h2>
        <p className="text-[11px] sm:text-xs font-bold text-gray-600 mt-1 truncate">
          {user.email}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
        {isHistory ? (
          <Link
            href="/"
            className="flex-1 sm:flex-none justify-center border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black text-xs uppercase px-3 sm:px-4 py-2.5 shadow-[3px_3px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111] flex items-center gap-2"
          >
            <FileText size={16} strokeWidth={3} />
            <span className="md:hidden">ke Checker</span>
            <span className="hidden md:inline">Kembali ke Checker</span>
          </Link>
        ) : (
          <Link
            href="/history"
            className="flex-1 sm:flex-none justify-center border-3 border-black bg-[#FFD23F] hover:bg-[#ffe066] font-black text-xs uppercase px-3 sm:px-4 py-2.5 shadow-[3px_3px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111] flex items-center gap-2"
          >
            <Clock size={16} strokeWidth={3} />
            <span className="md:hidden">Riwayat</span>
            <span className="hidden md:inline">Riwayat CV</span>
          </Link>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex-1 sm:flex-none justify-center border-3 border-black bg-[#EF4444] hover:bg-[#dc2626] text-white font-black text-xs uppercase px-3 sm:px-4 py-2.5 shadow-[3px_3px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111] flex items-center gap-2 cursor-pointer"
        >
          <LogOut size={16} strokeWidth={3} /> Logout
        </button>
      </div>

      {!configured && (
        <p className="text-[10px] font-bold text-amber-700 w-full">
          Supabase env belum diisi — auth belum aktif.
        </p>
      )}
    </div>
  );
}
