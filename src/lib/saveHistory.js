import { supabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Simpan hasil review CV ke tabel cv_check_history.
 * Hanya untuk user yang sudah login (bukan guest).
 * Return { ok, id?, error? }
 */
export async function saveCvCheckHistory({ userId, file, result }) {
  if (!userId) {
    return { ok: false, skipped: true, reason: "no_user" };
  }

  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, skipped: true, reason: "supabase_not_configured" };
  }

  if (!result || typeof result !== "object") {
    return { ok: false, error: "Hasil analisis kosong." };
  }

  const categories = result.categories || {};

  const payload = {
    user_id: userId,
    file_name: file?.name || "CV Check",
    file_type: file?.type || null,
    file_size_bytes: typeof file?.size === "number" ? file.size : null,
    overall_score: result.overall_score ?? null,
    ats_score: result.ats_score ?? null,
    summary: result.summary ?? null,
    score_penulisan: categories.penulisan?.score ?? null,
    score_format: categories.format?.score ?? null,
    score_konten: categories.konten?.score ?? null,
    score_skill: categories.skill?.score ?? null,
    score_gaya_bahasa: categories.gaya_bahasa?.score ?? null,
    result,
    status: "completed",
  };

  const { data, error } = await supabase
    .from("cv_check_history")
    .insert(payload)
    .select("id")
    .single();

  if (error) {
    console.error("[saveCvCheckHistory]", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, id: data.id };
}
