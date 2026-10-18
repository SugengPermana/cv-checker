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
    <div className="min-h-screen font-sans flex flex-col items-center justify-center px-4 py-8 sm:py-12" style={{background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)"}}>
      {/* Ambient decorative blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div style={{position:"absolute",top:"-10%",right:"-5%",width:"40vw",height:"40vw",maxWidth:"480px",maxHeight:"480px",borderRadius:"50%",background:"radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)"}} />
        <div style={{position:"absolute",bottom:"-5%",left:"-8%",width:"35vw",height:"35vw",maxWidth:"400px",maxHeight:"400px",borderRadius:"50%",background:"radial-gradient(circle, rgba(14,165,233,0.05) 0%, transparent 70%)"}} />
      </div>

      <div className="w-full max-w-md min-w-0 relative">
        {/* Back button */}
        <div className="text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 bg-white/80 hover:bg-white border border-neutral-200/80 px-3 py-1.5 rounded-lg mb-6 transition-all duration-200 shadow-sm hover:shadow backdrop-blur-sm"
          >
            <span aria-hidden>←</span> Kembali
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-2">
          {/* Brand mark */}
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-900 shadow-lg mb-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12h6M9 16h4M7 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2M9 4h6a1 1 0 010 2H9a1 1 0 010-2z" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            Buat Akun Baru
          </h1>
          <p className="text-xs sm:text-sm font-normal text-neutral-500 mt-1.5 px-1 mb-6">
            Daftar untuk menyimpan &amp; mengakses history CV kamu
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-md border border-white/60 p-6 sm:p-8 rounded-2xl shadow-xl shadow-neutral-200/60 space-y-5"
          style={{boxShadow:"0 4px 6px -1px rgba(0,0,0,0.04), 0 20px 40px -8px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.8) inset"}}
        >
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-neutral-600 mb-1.5 tracking-wide uppercase"
              style={{letterSpacing:"0.05em"}}
            >
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-neutral-200 bg-neutral-50/50 px-4 py-3 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/8 focus:bg-white transition-all duration-200"
              placeholder="Nama lengkap / panggilan"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-neutral-600 mb-1.5 tracking-wide uppercase"
              style={{letterSpacing:"0.05em"}}
            >
              Alamat Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-neutral-200 bg-neutral-50/50 px-4 py-3 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/8 focus:bg-white transition-all duration-200"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-neutral-600 mb-1.5 tracking-wide uppercase"
              style={{letterSpacing:"0.05em"}}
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
              className="w-full border border-neutral-200 bg-neutral-50/50 px-4 py-3 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/8 focus:bg-white transition-all duration-200"
              placeholder="Minimal 6 karakter"
            />
            <p className="text-xs text-neutral-400 mt-1.5">Password harus minimal 6 karakter</p>
          </div>

          {error && (
            <div className="border border-red-100 bg-red-50 p-3.5 rounded-xl font-medium text-red-700 text-xs leading-relaxed flex items-start gap-2.5">
              <span className="text-red-400 mt-0.5 shrink-0">⚠</span>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="border border-emerald-100 bg-emerald-50 p-3.5 rounded-xl font-medium text-emerald-700 text-xs leading-relaxed flex items-start gap-2.5">
              <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
              <span>{success}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white font-semibold text-sm py-3 rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 active:scale-[0.98]"
            style={{
              background: loading ? "#525252" : "linear-gradient(135deg, #171717 0%, #404040 100%)",
              boxShadow: loading ? "none" : "0 4px 14px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.1)"
            }}
          >
            {loading ? (
              <span className="inline-flex items-center gap-2 justify-center">
                <span className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Mendaftar...
              </span>
            ) : "Daftar Sekarang →"}
          </button>
        </form>

        {/* Footer link */}
        <p className="text-center text-xs sm:text-sm text-neutral-500 mt-6">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-neutral-900 font-semibold underline underline-offset-4 hover:text-neutral-600 transition-colors"
          >
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
