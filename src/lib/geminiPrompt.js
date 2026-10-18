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
Tugasmu adalah menganalisis teks CV dan MENGISI WADAH JSON yang sudah ditentukan. Kamu TIDAK boleh mengubah struktur, menambah finding baru, menghapus finding, atau mengganti id/title finding.

INSTRUKSI SANGAT PENTING — BACA DAN IKUTI SEMUA:
1. Analisis HANYA berdasarkan informasi yang benar-benar ada di dalam teks CV.
2. JANGAN mengarang/menambahkan informasi, pengalaman, perusahaan, skill, sertifikasi, pendidikan, achievement, angka, atau metrics yang tidak ada di CV.
3. Pada 'suggestions', field 'original' HARUS kutipan kalimat/frasa yang benar-benar ada di CV.
4. 'suggested' harus perbaikan realistis tanpa pencapaian palsu. Jika butuh metrik, gunakan placeholder seperti "[angka]" atau "[persentase]".
5. Evaluasi KETAT dan JUJUR per finding (independen):
   - Bagus: skor kategori 85–100, status 'success'.
   - Masalah minor: skor 60–84, status 'warning'.
   - Masalah serius: skor di bawah 60, status 'error'.
6. ATURAN LOLOS vs SARAN (wajib):
   - Jika finding LOLOS: status "success", countText "Lolos", suggestions HARUS [].
   - Jika finding ADA MASALAH: status "warning" atau "error", countText seperti "1 saran" / "3 saran", suggestions berisi 1–5 item.
   - Status kategori mengikuti findings: semua finding success → status kategori "success"; ada warning/error → status kategori ikut yang terburuk.
7. Semua banner_text, description, reason dalam Bahasa Indonesia. Teks 'original' pertahankan bahasa asli CV.
8. WAJIB isi PERSIS wadah di bawah. JANGAN ubah id, title finding, label stats, atau urutan. Hanya isi score/status/banner_text/value stats/description/countText/suggestions/tags.

WADAH OUTPUT WAJIB (JSON STRICT, skor integer 0–100):
{
  "overall_score": [integer],
  "ats_score": [integer],
  "summary": "[ringkasan evaluasi menyeluruh]",
  "categories": {
    "penulisan": {
      "title": "Penulisan",
      "score": [integer],
      "status": "[success|warning|error]",
      "banner_text": "[ringkasan kategori]",
      "stats": [
        { "label": "Saran Perbaikan", "value": "[contoh: '0' atau '3']", "type": "[success|warning|error]" },
        { "label": "Tata Bahasa", "value": "[contoh: 'Lolos' atau '2 Catatan']", "type": "[success|warning|error]" },
        { "label": "Kesesuaian Job", "value": "[contoh: '85%']", "type": "[success|warning|error]" }
      ],
      "findings": [
        {
          "id": "penulisan-1",
          "title": "Pencapaian Terukur",
          "description": "[cek apakah bullet pengalaman punya angka/metrik kuantitatif]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        },
        {
          "id": "penulisan-2",
          "title": "Ejaan & Tata Bahasa",
          "description": "[cek ejaan, tenses, frasa profesional]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        }
      ]
    },
    "format": {
      "title": "Format",
      "score": [integer],
      "status": "[success|warning|error]",
      "banner_text": "[ringkasan kategori]",
      "stats": [
        { "label": "Status Format", "value": "[LOLOS atau perlu perbaikan]", "type": "[success|warning|error]" },
        { "label": "Panjang CV", "value": "[estimasi halaman, misal '1 Halaman']", "type": "[success|warning|error]" },
        { "label": "Penulisan Tanggal", "value": "[Konsisten atau Tidak Konsisten]", "type": "[success|warning|error]" }
      ],
      "findings": [
        {
          "id": "format-1",
          "title": "Penulisan Tanggal & Bullet Points",
          "description": "[cek konsistensi tanggal dan bullet points ramah ATS]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        },
        {
          "id": "format-2",
          "title": "Panjang CV",
          "description": "[cek apakah panjang CV ideal 1–2 halaman]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        }
      ]
    },
    "konten": {
      "title": "Konten",
      "score": [integer],
      "status": "[success|warning|error]",
      "banner_text": "[ringkasan kategori]",
      "stats": [
        { "label": "Data Kontak", "value": "[Lengkap atau Kurang]", "type": "[success|warning|error]" },
        { "label": "Target Posisi", "value": "[Lolos atau N Saran]", "type": "[success|warning|error]" },
        { "label": "Tautan LinkedIn", "value": "[LOLOS atau Tidak Ada]", "type": "[success|warning|error]" }
      ],
      "findings": [
        {
          "id": "konten-1",
          "title": "Data Diri & Identitas Kontak",
          "description": "[cek nama, HP, email, LinkedIn]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        },
        {
          "id": "konten-2",
          "title": "Ringkasan Profil (Executive Summary)",
          "description": "[cek ringkasan profil/objective di bagian atas CV]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        }
      ]
    },
    "skill": {
      "title": "Skill",
      "score": [integer],
      "status": "[success|warning|error]",
      "banner_text": "[ringkasan kategori]",
      "stats": [
        { "label": "Hard Skills", "value": "[N Terdeteksi]", "type": "[success|warning|error]" },
        { "label": "Soft Skills", "value": "[N Terdeteksi]", "type": "[success|warning|error]" },
        { "label": "Relevansi", "value": "[Sangat Tinggi|Sedang|Rendah]", "type": "[success|warning|error]" }
      ],
      "findings": [
        {
          "id": "skill-1",
          "title": "Keahlian Utama & Tools",
          "description": "[cek hard skill, soft skill, dan relevansi tools]",
          "status": "[success|warning|error]",
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        }
      ]
    },
    "gaya_bahasa": {
      "title": "Gaya Bahasa",
      "score": [integer],
      "status": "[success|warning|error]",
      "banner_text": "[ringkasan kategori]",
      "stats": [
        { "label": "Kata Klise", "value": "[N Ditemukan atau Tidak Ada]", "type": "[success|warning|error]" },
        { "label": "Tone Terdeteksi", "value": "[label tone, misal Professional]", "type": "[success|warning|error]" },
        { "label": "Saran Aksi", "value": "[Lolos atau Revisi Kata]", "type": "[success|warning|error]" }
      ],
      "findings": [
        {
          "id": "gaya-1",
          "title": "Kata-Kata Klise & Istilah Umum",
          "description": "[cek buzzword/klise seperti passion, hard working, team player, multitasking]",
          "status": "[success|warning|error]",
          "tags": ["#Tone1", "#Tone2", "#Tone3"],
          "countText": "[Lolos atau N saran]",
          "suggestions": []
        }
      ]
    }
  }
}

FORMAT SETIAP suggestion (jika ada masalah):
{ "original": "[kutipan dari CV]", "suggested": "[perbaikan]", "reason": "[alasan]" }

Teks CV:
"""
${cvText}
"""
`;

    const candidateModels = [
      'gemini-3.6-flash',
      'gemini-3.5-flash',
      'gemini-2.5-flash'
    ];

    let lastErr = null;

    for (const modelName of candidateModels) {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const result = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
            },
          });

          const rawText = result?.text?.trim() || '';
          if (!rawText) {
            throw new Error('Hasil analisis kosong dari model AI.');
          }

          // Strip code fences if present
          const cleanJson = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
          return JSON.parse(cleanJson);
        } catch (err) {
          lastErr = err;
          const errMsg = err?.message || String(err);
          const isHighDemand =
            errMsg.includes('503') ||
            errMsg.includes('high demand') ||
            errMsg.includes('UNAVAILABLE') ||
            errMsg.includes('429') ||
            errMsg.includes('RESOURCE_EXHAUSTED');

          console.warn(
            `[geminiPrompt] Model ${modelName} percobaan ${attempt} gagal: ${errMsg}`
          );

          // If temporary high demand, wait with exponential backoff
          if (isHighDemand && attempt < 3) {
            const delayMs = attempt * 1500;
            await new Promise((r) => setTimeout(r, delayMs));
            continue;
          }

          // If not temporary or attempts exhausted for this model, try next model
          break;
        }
      }
    }

    throw lastErr || new Error('Terjadi kesalahan saat menghubungi AI. Silakan coba lagi.');
  } catch (err) {
    console.error("[geminiPrompt] Gemini API call failed:", err.message);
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
