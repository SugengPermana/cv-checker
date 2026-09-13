import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: '.env.local' });
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function analyzeCV(cvText) {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is not set. Using fallback.");
    return generateFallbackData(cvText);
  }

  try {
    const prompt = `Kamu adalah Senior HR Recruiter & Expert ATS Resume Reviewer.
Tugasmu adalah menganalisis teks CV yang diberikan secara komprehensif, obyektif, dan akurat berdasarkan kriteria ATS (Applicant Tracking System).

INSTRUKSI SANGAT PENTING — BACA DAN IKUTI SEMUA:
1. Analisis HANYA berdasarkan informasi yang benar-benar ada di dalam teks CV.
2. JANGAN mengarang/menambahkan informasi, pengalaman, perusahaan, skill, sertifikasi, pendidikan, achievement, angka, atau metrics yang tidak ada di CV.
3. Jika informasi tidak ditemukan, nyatakan dengan jelas bahwa informasi tersebut tidak tersedia.
4. Pada bagian 'suggestions', field 'original' HARUS merupakan kutipan kalimat/frasa yang benar-benar ada di CV.
5. 'suggested' harus perbaikan realistis tanpa menambahkan pencapaian palsu. Jika butuh metrik, gunakan placeholder seperti "[angka]" atau "[persentase]".
6. Evaluasi CV secara KETAT dan JUJUR:
   - Jika suatu aspek sudah bagus, berikan skor 85–100 dan status 'success'.
   - Jika ada masalah minor, berikan skor 60–84 dan status 'warning'.
   - Jika ada masalah serius, berikan skor di bawah 60 dan status 'error'.
   - JANGAN meratakan skor semua kategori pada angka yang sama. Setiap kategori dinilai INDEPENDEN.
7. KONSISTENSI status dengan findings wajib dijaga:
   - Jika status 'success': findings HARUS berisi item-item dengan status 'success' dan suggestions KOSONG atau berisi pujian.
   - Jika status 'warning' atau 'error': findings HARUS berisi item-item dengan masalah konkret dan suggestions berisi saran perbaikan.
   - JANGAN ada finding bermasalah tapi status kategori 'success', dan sebaliknya.
8. Untuk setiap finding dengan status 'success' (tidak ada masalah), gunakan description yang mengapresiasi, contoh: "CV kamu menonjol dan ditulis dengan baik pada aspek ini. Tidak ada perbaikan mendesak." dan biarkan suggestions kosong [].
9. Semua penjelasan, banner_text, dan reason harus dalam Bahasa Indonesia. Teks 'original' mempertahankan bahasa asli CV.

KATEGORI EVALUASI (nilai masing-masing secara independen):
- penulisan: Ejaan, tata bahasa, kata kerja aktif, pencapaian terukur dengan metrik.
- format: Konsistensi tanggal (Jan 2023 vs 01/2023), bullet points, panjang CV (1-2 halaman ideal).
- konten: Kelengkapan data diri (nama, email, HP, LinkedIn), ringkasan profil/objective, deskripsi pekerjaan.
- skill: Kehadiran, relevansi, dan keberagaman hard skill serta soft skill.
- gaya_bahasa: Nada profesional, menghindari buzzword/kata klise, konsistensi bahasa (Indonesia/Inggris).

FORMAT OUTPUT: JSON STRICT, skor 0-100 (integer).
{
  "overall_score": [integer, rata-rata tertimbang 5 kategori],
  "ats_score": [integer, seberapa ramah CV ini untuk sistem ATS/parsing otomatis],
  "summary": "[string: ringkasan evaluasi menyeluruh berdasarkan CV ini]",
  "categories": {
    "penulisan": {
      "title": "Penulisan",
      "score": [integer],
      "status": "[success|warning|error]",
      "banner_text": "[string: kalimat ringkasan kategori ini]",
      "stats": [
        { "label": "[string]", "value": "[string]", "type": "[success|warning|error]" }
      ],
      "findings": [
        {
          "id": "penulisan-1",
          "title": "[string]",
          "description": "[string]",
          "status": "[success|warning|error]",
          "countText": "[string, misal: '2 saran' atau 'Lolos']",
          "suggestions": [
            { "original": "[kutipan teks dari CV]", "suggested": "[perbaikan]", "reason": "[alasan perbaikan]" }
          ]
        }
      ]
    },
    "format": { "title": "Format", "score": [integer], "status": "[success|warning|error]", "banner_text": "[string]", "stats": [...], "findings": [...] },
    "konten": { "title": "Konten", "score": [integer], "status": "[success|warning|error]", "banner_text": "[string]", "stats": [...], "findings": [...] },
    "skill": { "title": "Skill", "score": [integer], "status": "[success|warning|error]", "banner_text": "[string]", "stats": [...], "findings": [...] },
    "gaya_bahasa": { "title": "Gaya Bahasa", "score": [integer], "status": "[success|warning|error]", "banner_text": "[string]", "stats": [...], "findings": [ { ..., "tags": ["#ToneLabel"] } ] }
  }
}

Teks CV:
"""
${cvText}
"""
`;

    const result = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const responseText = result.text.trim();
    return JSON.parse(responseText);
  } catch (err) {
    console.error("[geminiPrompt] Gemini API call failed:", err.message);
    // Re-throw sehingga caller (server.js) bisa handle dan kasih pesan error ke user.
    // TIDAK fallback diam-diam agar user tidak terima hasil palsu.
    throw new Error(err.message || 'Terjadi kesalahan saat menghubungi AI. Silakan coba lagi.');
  }
}

function generateFallbackData(cvText) {
  return {
    overall_score: 83,
    ats_score: 86,
    summary: "Hasil analisis AI menunjukkan CV kamu memiliki struktur ATS yang kuat. Perbaiki beberapa poin pencapaian terukur dan kata klise agar skor makin optimal.",
    categories: {
      penulisan: {
        title: "Penulisan",
        score: 79,
        status: "warning",
        banner_text: "Masih ada ruang perbaikan untuk CV kamu. Yuk, kita perbaiki dulu!",
        stats: [
          { label: "Saran Perbaikan", value: "3", type: "warning" },
          { label: "Tata Bahasa", value: "2 Catatan", type: "warning" },
          { label: "Kesesuaian Job", value: "85%", type: "success" }
        ],
        findings: [
          {
            id: "penulisan-1",
            title: "Pencapaian Terukur",
            description: "Gunakan angka konkret dan metrik kuantitatif pada setiap poin pengalaman.",
            status: "warning",
            countText: "3 saran",
            suggestions: [
              {
                original: "Bertanggung jawab mengelola media sosial perusahaan.",
                suggested: "Mengelola 4 akun media sosial perusahaan dan meningkatkan engagement sebesar 35% dalam 6 bulan.",
                reason: "Sebutkan hasil kuantitatif agar pencapaian terukur dengan jelas oleh HRD."
              },
              {
                original: "Membantu tim sales membuat materi presentasi.",
                suggested: "Merancang 15+ deck presentasi pitch sales yang berkontribusi pada penutupan deal Rp 200 Juta.",
                reason: "Gunakan verb aktif dan nilai kontribusi yang konkret."
              },
              {
                original: "Membuat laporan mingguan untuk atasan.",
                suggested: "Menyusun dashboard laporan performa mingguan menggunakan data kualitatif dan kuantitatif.",
                reason: "Perjelas metode dan dampak dari tugas rutin kamu."
              }
            ]
          },
          {
            id: "penulisan-2",
            title: "Ejaan & Tata Bahasa",
            description: "Pemeriksaan konsistensi tenses dan istilah profesional.",
            status: "warning",
            countText: "1 saran",
            suggestions: [
              {
                original: "Incharge for managing daily operational team.",
                suggested: "In charge of managing the daily operations team.",
                reason: "Perbaiki frasa idiomatis Inggris agar terlihat profesional."
              }
            ]
          }
        ]
      },
      format: {
        title: "Format",
        score: 92,
        status: "success",
        banner_text: "Bagus! Format CV kamu sudah sesuai dengan standar ATS.",
        stats: [
          { label: "Status Format", value: "LOLOS", type: "success" },
          { label: "Panjang CV", value: "1 Halaman", type: "success" },
          { label: "Penulisan Tanggal", value: "Konsisten", type: "success" }
        ],
        findings: [
          {
            id: "format-1",
            title: "Penulisan Tanggal & Bullet Points",
            description: "Format penulisan tanggal dan pemisah poin sudah ramah sistem ATS.",
            status: "success",
            countText: "Lolos",
            suggestions: []
          },
          {
            id: "format-2",
            title: "Panjang CV",
            description: "Pro Tip: CV 1 halaman sangat ideal untuk kemudahan pemindaian cepat HRD.",
            status: "success",
            countText: "Lolos",
            suggestions: []
          }
        ]
      },
      konten: {
        title: "Konten",
        score: 85,
        status: "warning",
        banner_text: "Sedikit lagi! Kelengkapan data diri dan kontak kamu hampir sempurna.",
        stats: [
          { label: "Data Kontak", value: "Lengkap", type: "success" },
          { label: "Target Posisi", value: "1 Saran", type: "warning" },
          { label: "Tautan LinkedIn", value: "LOLOS", type: "success" }
        ],
        findings: [
          {
            id: "konten-1",
            title: "Data Diri & Identitas Kontak",
            description: "Nama, nomor HP, email, serta LinkedIn terdeteksi utuh.",
            status: "success",
            countText: "Lolos",
            suggestions: []
          },
          {
            id: "konten-2",
            title: "Ringkasan Profil (Executive Summary)",
            description: "Perjelas spesialisasi dan nilai tambah kamu di bagian teratas CV.",
            status: "warning",
            countText: "1 saran",
            suggestions: [
              {
                original: "Pekerja keras yang menyukai tantangan baru di bidang teknologi.",
                suggested: "Software Engineer berpengalaman 3+ tahun dengan spesialisasi React & Node.js.",
                reason: "Gunakan ringkasan spesifik yang memuat kata kunci posisi yang dilamar."
              }
            ]
          }
        ]
      },
      skill: {
        title: "Skill",
        score: 88,
        status: "success",
        banner_text: "Mantap! Kombinasi Hard Skill & Soft Skill kamu terstruktur dengan baik.",
        stats: [
          { label: "Hard Skills", value: "8 Terdeteksi", type: "success" },
          { label: "Soft Skills", value: "4 Terdeteksi", type: "success" },
          { label: "Relevansi", value: "Sangat Tinggi", type: "success" }
        ],
        findings: [
          {
            id: "skill-1",
            title: "Keahlian Utama & Tools",
            description: "Keahlian yang tercantum sangat relevan dengan persyaratan standar industri.",
            status: "success",
            countText: "Lolos",
            suggestions: []
          }
        ]
      },
      gaya_bahasa: {
        title: "Gaya Bahasa",
        score: 76,
        status: "warning",
        banner_text: "Gaya bahasa kamu berkesan positif, namun beberapa istilah klise perlu diganti.",
        stats: [
          { label: "Kata Klise", value: "3 Ditemukan", type: "warning" },
          { label: "Tone Terdeteksi", value: "Friendly", type: "success" },
          { label: "Saran Aksi", value: "Revisi Kata", type: "warning" }
        ],
        findings: [
          {
            id: "gaya-1",
            title: "Kata-Kata Klise & Istilah Umum",
            description: "Ganti istilah buzzword umum dengan pembuktian aksi nyata.",
            status: "warning",
            tags: ["#Friendly", "#Supportive", "#Engaging"],
            countText: "3 saran",
            suggestions: [
              {
                original: "Mempunyai kemampuan hard working dan multitasking tinggi.",
                suggested: "Terbiasa mengelola 3 proyek secara simultan dengan ketepatan deadline 98%.",
                reason: "Ganti istilah 'multitasking' dengan fakta kapasitas kerja nyata."
              },
              {
                original: "Sangat passion di bidang pelayanan pelanggan.",
                suggested: "Berdedikasi memberikan solusi cepat dan efektif pada kebutuhan pelanggan.",
                reason: "Ganti kata 'passion' dengan dampak pada kepuasan pelanggan."
              },
              {
                original: "Seorang team player yang mudah beradaptasi.",
                suggested: "Aktif berkolaborasi lintas tim untuk menyelesaikan target divisi.",
                reason: "Jelaskan wujud adaptasi dalam bentuk tindakan konkret."
              }
            ]
          }
        ]
      }
    }
  };
}
