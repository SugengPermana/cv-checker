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
    <div className="min-h-screen bg-[#F5F3EF] font-sans flex flex-col">
      <Header currentStep={1} />

      <main className="w-full lg:max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 flex-1 min-w-0 animate-page-enter">
        <div className="mb-5 sm:mb-6">
          <UserBar />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#3B6FE0] mb-1 flex items-center gap-1">
              <FileText size={14} strokeWidth={3} /> Riwayat Analisis
            </p>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              History CV
            </h1>
          </div>
        </div>

        {saveHint && (
          <div className="mb-4 border-3 border-black bg-amber-100 p-4 font-bold text-amber-950 text-sm shadow-[3px_3px_0px_#111]">
            Review berhasil, tapi history gagal disimpan: {saveHint}
          </div>
        )}

        {error && (
          <div className="mb-4 border-3 border-black bg-rose-200 p-4 font-bold text-rose-900 text-sm shadow-[3px_3px_0px_#111]">
            {error}
          </div>
        )}

        {loading || authLoading ? (
          <div className="bg-white border-4 border-black p-8 shadow-[4px_4px_0px_#111] space-y-4">
            <div className="h-4 w-40 bg-gray-200 border border-black/10 animate-pulse" />
            <div className="h-24 bg-gray-200 border border-black/10 animate-pulse" />
            <div className="h-24 bg-gray-200 border border-black/10 animate-pulse" />
            <p className="text-center text-xs font-black uppercase text-gray-500">
              Memuat history...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border-4 border-black p-5 sm:p-10 shadow-[4px_4px_0px_#111] sm:shadow-[6px_6px_0px_#111] text-center">
            <Search size={48} strokeWidth={2} className="mx-auto mb-4 text-gray-400" />
            <p className="text-lg sm:text-xl font-black uppercase mb-2">Belum ada history</p>
            <p className="text-sm font-bold text-gray-600 mb-2">
              Review CV saat login — hasilnya akan tersimpan di sini.
            </p>
            <p className="text-xs font-semibold text-gray-500 mb-6">
              Mode guest tidak menyimpan history.
            </p>
            <Link
              href="/"
              className="inline-block border-3 border-black bg-[#2ECC71] font-black text-sm uppercase px-5 py-3 shadow-[3px_3px_0px_#111]"
            >
              Mulai Review CV
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 relative">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col bg-white border-4 border-black shadow-[3px_3px_0px_#111] sm:shadow-[4px_4px_0px_#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#111] transition-all min-w-0 overflow-hidden"
              >
                <div 
                  role="button" 
                  tabIndex={0} 
                  onClick={() => openResult(item.id)} 
                  onKeyDown={(e) => e.key === 'Enter' && openResult(item.id)}
                  className="p-3 sm:p-5 flex-1 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-black uppercase text-sm truncate pr-2">
                        {item.file_name || "CV Check"}
                      </p>
                      <p className="text-[11px] font-bold text-gray-500 mt-0.5">
                        {new Date(item.created_at).toLocaleString("id-ID")}
                      </p>
                    </div>
                    <span className="shrink-0 bg-[#FFD23F] border-2 border-black px-2 py-0.5 font-black text-sm shadow-[1px_1px_0px_#111]">
                      {item.overall_score ?? "--"}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-700 line-clamp-2 mb-3">
                    {item.summary || "Tidak ada ringkasan."}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase">
                    <span className="bg-[#F5F3EF] border border-black px-2 py-0.5">
                      ATS {item.ats_score ?? "--"}%
                    </span>
                    <span className="bg-[#2ECC71]/30 border border-black px-2 py-0.5">
                      {item.status}
                    </span>
                  </div>
                </div>
                
                {/* Delete button positioned independently */}
                <div className="border-t-2 border-black p-2 flex justify-end bg-gray-50">
                  <button
                    onClick={(e) => { e.stopPropagation(); setDeleteId(item.id); }}
                    className="flex items-center justify-center gap-1.5 border-2 border-black bg-white hover:bg-rose-100 text-rose-600 font-bold text-[10px] uppercase px-3 py-1.5 shadow-[1px_1px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                  >
                    <Trash2 size={12} strokeWidth={3} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border-4 border-black p-6 w-full max-w-sm shadow-[8px_8px_0px_#111] animate-loading-step-in">
              <div className="flex items-center gap-3 mb-4 text-rose-600">
                <AlertCircle size={28} strokeWidth={2.5} />
                <h3 className="text-lg font-black uppercase text-black">Hapus History?</h3>
              </div>
              <p className="text-sm font-bold text-gray-700 mb-6">
                Riwayat CV ini akan dihapus permanen dan tidak bisa dikembalikan. Yakin?
              </p>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setDeleteId(null)}
                  disabled={isDeleting}
                  className="border-3 border-black bg-white hover:bg-gray-100 font-black text-xs uppercase px-4 py-2.5 shadow-[2px_2px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111] disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="flex items-center gap-2 border-3 border-black bg-rose-500 hover:bg-rose-600 text-white font-black text-xs uppercase px-4 py-2.5 shadow-[2px_2px_0px_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111] disabled:opacity-50"
                >
                  {isDeleting ? "Menghapus..." : <><Trash2 size={14} strokeWidth={3} /> Hapus</>}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
