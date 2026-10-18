"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import UserBar from "@/components/UserBar";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { Trash2, AlertCircle, FileText, Search } from "lucide-react";

export default function HistoryPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveHint, setSaveHint] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saveErr = sessionStorage.getItem("cvHistorySaveError");
    if (saveErr) {
      setSaveHint(saveErr);
      sessionStorage.removeItem("cvHistorySaveError");
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        if (!supabase) {
          throw new Error(
            "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan ANON_KEY di .env.local."
          );
        }
        const { data, error: qErr } = await supabase
          .from("cv_check_history")
          .select("id, file_name, overall_score, ats_score, summary, status, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (qErr) throw qErr;
        if (!cancelled) setItems(data || []);
      } catch (err) {
        if (!cancelled) {
          const msg = err.message || "Gagal memuat history.";
          if (msg.toLowerCase().includes("relation") || msg.includes("does not exist")) {
            setError(
              "Tabel history belum ada. Jalankan supabase/schema.sql di SQL Editor Supabase."
            );
          } else if (msg.toLowerCase().includes("policy") || msg.includes("RLS")) {
            setError(
              "Akses ditolak (RLS). Pastikan schema.sql sudah dijalankan dan kamu login dengan akun yang benar."
            );
          } else {
            setError(msg);
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [user, authLoading, router]);

  const openResult = async (id) => {
    if (!supabase) return;
    const { data, error: qErr } = await supabase
      .from("cv_check_history")
      .select("result")
      .eq("id", id)
      .single();

    if (qErr || !data?.result) {
      setError(qErr?.message || "Hasil tidak ditemukan.");
      return;
    }

    sessionStorage.setItem("cvReviewResult", JSON.stringify(data.result));
    router.push("/results");
  };

  const confirmDelete = async () => {
    if (!deleteId || !supabase) return;
    setIsDeleting(true);
    try {
      const { error: delErr } = await supabase
        .from("cv_check_history")
        .delete()
        .eq("id", deleteId);

      if (delErr) throw delErr;

      setItems((prev) => prev.filter((item) => item.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      setError("Gagal menghapus history.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Header currentStep={1} />

      <main className="w-full lg:max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 flex-1 min-w-0 animate-page-enter">
        <div className="mb-5 sm:mb-6">
          <UserBar />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-1.5">
              <FileText size={14} strokeWidth={2} /> Riwayat Analisis
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              History CV
            </h1>
          </div>
        </div>

        {saveHint && (
          <div className="mb-4 border border-amber-200 bg-amber-50 rounded-xl p-4 font-medium text-amber-900 text-sm">
            Review berhasil, tapi history gagal disimpan: {saveHint}
          </div>
        )}

        {error && (
          <div className="mb-4 border border-red-200 bg-red-50 rounded-xl p-4 font-medium text-red-900 text-sm">
            {error}
          </div>
        )}

        {loading || authLoading ? (
          <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="h-4 w-40 bg-neutral-200/70 rounded-md animate-pulse" />
            <div className="h-20 bg-neutral-200/70 rounded-xl animate-pulse" />
            <div className="h-20 bg-neutral-200/70 rounded-xl animate-pulse" />
            <p className="text-center text-xs font-medium text-neutral-400">
              Memuat history...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 sm:p-12 text-center shadow-xs">
            <Search size={44} strokeWidth={1.5} className="mx-auto mb-4 text-neutral-400" />
            <p className="text-lg sm:text-xl font-bold text-neutral-900 mb-1">Belum ada history</p>
            <p className="text-sm font-normal text-neutral-500 mb-1">
              Review CV saat login — hasilnya akan tersimpan di sini.
            </p>
            <p className="text-xs text-neutral-400 mb-6">
              Mode guest tidak menyimpan history.
            </p>
            <Link
              href="/"
              className="inline-block bg-black hover:bg-neutral-800 text-white font-medium text-sm rounded-lg px-5 py-2.5 transition-colors shadow-xs"
            >
              Mulai Review CV
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 relative">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col bg-white border border-neutral-200 hover:border-neutral-300 rounded-xl shadow-xs hover:shadow-md transition-all min-w-0 overflow-hidden group"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openResult(item.id)}
                  onKeyDown={(e) => e.key === 'Enter' && openResult(item.id)}
                  className="p-4 sm:p-5 flex-1 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-neutral-900 text-sm truncate pr-2">
                        {item.file_name || "CV Check"}
                      </p>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        {new Date(item.created_at).toLocaleString("id-ID")}
                      </p>
                    </div>
                    <span className="shrink-0 bg-neutral-900 text-white px-2.5 py-1 rounded-md font-bold text-xs">
                      {item.overall_score ?? "--"}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 line-clamp-2 mb-3 leading-relaxed">
                    {item.summary || "Tidak ada ringkasan."}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className="bg-neutral-100 border border-neutral-200 rounded-md px-2 py-0.5 text-neutral-700">
                      ATS {item.ats_score ?? "--"}%
                    </span>
                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md px-2 py-0.5">
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Delete button positioned independently */}
                <div className="border-t border-neutral-100 p-2.5 flex justify-end bg-neutral-50/50">
                  <button
                    onClick={(e) => { e.stopPropagation(); setDeleteId(item.id); }}
                    className="flex items-center justify-center gap-1.5 bg-white border border-neutral-200 hover:border-red-200 hover:bg-red-50 text-neutral-500 hover:text-red-600 font-medium text-xs rounded-md px-3 py-1.5 transition-all cursor-pointer"
                  >
                    <Trash2 size={12} strokeWidth={2} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteId && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 w-full max-w-sm shadow-xl animate-loading-step-in">
              <div className="flex items-center gap-3 mb-4 text-red-600">
                <AlertCircle size={24} strokeWidth={2} />
                <h3 className="text-base font-bold text-neutral-900">Hapus History?</h3>
              </div>
              <p className="text-xs sm:text-sm font-normal text-neutral-500 mb-6 leading-relaxed">
                Riwayat CV ini akan dihapus permanen dan tidak bisa dikembalikan. Yakin?
              </p>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  onClick={() => setDeleteId(null)}
                  disabled={isDeleting}
                  className="border border-neutral-300 bg-white hover:bg-neutral-50 font-medium text-xs rounded-lg px-4 py-2 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium text-xs rounded-lg px-4 py-2 transition-colors cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {isDeleting ? "Menghapus..." : <><Trash2 size={13} strokeWidth={2} /> Hapus</>}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
