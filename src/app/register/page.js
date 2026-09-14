"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { signUp, user, loading: authLoading } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/");
    }
  }, [authLoading, user, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    setLoading(true);
    try {
      const data = await signUp({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      // Jika email confirmation aktif, session bisa null
      if (data?.session) {
        router.push("/");
      } else {
        setSuccess(
          "Akun berhasil dibuat. Cek email untuk konfirmasi, lalu login.",
        );
      }
    } catch (err) {
      setError(err.message || "Gagal mendaftar. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EF] font-sans flex flex-col items-center justify-center px-3 sm:px-4 py-8 sm:py-10">
      <div className="w-full max-w-md min-w-0">
        <div className="text-left">
        <Link
            href="/"
            className="inline-block bg-[#FFD23F] border-3 border-black px-3 py-1 font-black text-sm sm:text-base tracking-tight shadow-[3px_3px_0px_#111] mb-4 hover:bg-[#ffe066]"
          >
            <span aria-hidden>←</span> Kembali
          </Link>
          </div>
          <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Daftar
          </h1>
          <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1 px-1 mb-4">
            Buat akun untuk menyimpan history CV Kamu.
          </p>
          </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border-4 border-black p-4 sm:p-8 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] space-y-4"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-black uppercase mb-1.5"
            >
              Nama
            </label>
            <input
              id="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-3 border-black bg-[#F5F3EF] px-3 py-2.5 font-semibold text-sm outline-none focus:bg-white focus:shadow-[3px_3px_0px_#111]"
              placeholder="Nama lengkap / panggilan"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-black uppercase mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-3 border-black bg-[#F5F3EF] px-3 py-2.5 font-semibold text-sm outline-none focus:bg-white focus:shadow-[3px_3px_0px_#111]"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-black uppercase mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-3 border-black bg-[#F5F3EF] px-3 py-2.5 font-semibold text-sm outline-none focus:bg-white focus:shadow-[3px_3px_0px_#111]"
              placeholder="Minimal 6 karakter"
            />
          </div>

          {error && (
            <div className="border-3 border-black bg-rose-200 p-3 font-bold text-rose-900 text-xs shadow-[2px_2px_0px_#111]">
              {error}
            </div>
          )}

          {success && (
            <div className="border-3 border-black bg-emerald-100 p-3 font-bold text-emerald-900 text-xs shadow-[2px_2px_0px_#111]">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full border-4 border-black bg-[#2ECC71] hover:bg-[#27ae60] text-black font-black uppercase py-3 shadow-[4px_4px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#111] disabled:opacity-50"
          >
            {loading ? "Mendaftar..." : "Buat Akun"}
          </button>
        </form>

        <p className="text-center text-sm font-bold text-gray-700 mt-5">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-[#3B6FE0] underline underline-offset-2"
          >
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
