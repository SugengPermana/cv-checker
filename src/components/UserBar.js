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
      <div className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-4 animate-pulse">
        <div className="h-10 bg-neutral-200/60 rounded-lg" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full min-w-0 bg-neutral-50 border border-black rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-all duration-300">
        <div className="min-w-0">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-1.5">
            <UserCircle size={15} strokeWidth={2} /> Akun CV.AI
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
            Guest User
          </h2>
          <p className="text-xs text-neutral-500 mt-1">
            Login untuk simpan history CV kamu.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Link
            href="/login"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-black text-white hover:bg-neutral-800 rounded-md border-transparent font-medium text-xs uppercase px-4 py-2.5 transition-colors"
          >
            <LogIn size={15} strokeWidth={2} /> Masuk
          </Link>
          <Link
            href="/register"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-neutral-300 text-neutral-900 hover:bg-neutral-50 rounded-md font-medium text-xs uppercase px-4 py-2.5 transition-colors"
          >
            <UserPlus size={15} strokeWidth={2} /> Daftar
          </Link>
        </div>
      </div>
    );
  }

  const name = getDisplayName(user, profile);
  const isHistory = pathname === "/history";

  return (
    <div className="w-full min-w-0 bg-neutral-50 border border-neutral-300 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 transition-all duration-300">
      <div className="min-w-0">
        <p className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-1.5">
          <UserCircle size={15} strokeWidth={2} /> Profil Pengguna · CV.AI
        </p>
        <h2 className="text-lg sm:text-2xl font-bold text-neutral-900 tracking-tight truncate">
          {name}
        </h2>
        <p className="text-xs text-neutral-500 mt-1 truncate">
          {user.email}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
        {isHistory ? (
          <Link
            href="/"
            className="flex-1 sm:flex-none justify-center bg-white border border-neutral-300 text-neutral-900 hover:bg-neutral-50 rounded-md font-medium text-xs uppercase px-4 py-2.5 flex items-center gap-2 transition-colors"
          >
            <FileText size={15} strokeWidth={2} />
            <span className="md:hidden">ke Checker</span>
            <span className="hidden md:inline">Kembali ke Checker</span>
          </Link>
        ) : (
          <Link
            href="/history"
            className="flex-1 sm:flex-none justify-center bg-white border border-neutral-300 text-neutral-900 hover:bg-neutral-50 rounded-md font-medium text-xs uppercase px-4 py-2.5 flex items-center gap-2 transition-colors"
          >
            <Clock size={15} strokeWidth={2} />
            <span className="md:hidden">Riwayat</span>
            <span className="hidden md:inline">Riwayat CV</span>
          </Link>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex-1 sm:flex-none justify-center bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-md font-medium text-xs uppercase px-4 py-2.5 flex items-center gap-2 transition-colors cursor-pointer"
        >
          <LogOut size={15} strokeWidth={2} /> Logout
        </button>
      </div>

      {!configured && (
        <p className="text-[11px] font-medium text-amber-700 w-full">
          Supabase env belum diisi — auth belum aktif.
        </p>
      )}
    </div>
  );
}
