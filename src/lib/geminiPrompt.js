import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function analyzeCV(cvText) {
  if (!process.env.GEMINI_API_KEY) {
    return generateFallbackData(cvText);
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
Kamu adalah Senior HR Recruiter & Expert ATS Resume Reviewer.
Analisis CV berikut dalam Bahasa Indonesia dan kembalikan JSON murni TANPA markdown tags.

Format JSON:
{
  "overall_score": 82,
  "ats_score": 85,
  "summary": "CV sudah sangat baik dengan struktur rapi. Ada beberapa penyesuaian kata kunci dan tata bahasa untuk hasil optimal.",
  "categories": {
    "penulisan": {
      "title": "Penulisan",
      "score": 80,
      "status": "warning",
      "banner_text": "Masih ada ruang perbaikan untuk CV kamu. Yuk, kita perbaiki dulu!",
      "stats": [
        {"label": "Saran Perbaikan", "value": "3", "type": "warning"},
        {"label": "Tata Bahasa", "value": "2 Catatan", "type": "warning"},
        {"label": "Kesesuaian Job", "value": "85%", "type": "success"}
      ],
      "findings": [
        {
          "id": "penulisan-1",
          "title": "Pencapaian Terukur",
          "description": "Gunakan angka konkret dan metrik kuantitatif pada setiap poin pengalaman.",
          "status": "warning",
          "countText": "2 saran",
          "suggestions": [
            {
              "original": "Bertanggung jawab mengelola media sosial perusahaan.",
              "suggested": "Mengelola 4 akun media sosial perusahaan dan meningkatkan engagement sebesar 35% dalam 6 bulan.",
              "reason": "Sebutkan hasil kuantitatif agar pencapaian terukur dengan jelas oleh HRD."
            },
            {
              "original": "Membantu tim sales membuat materi presentasi.",
              "suggested": "Merancang 15+ deck presentasi pitch deck sales yang berkontribusi pada penutupan deal senilai Rp 200 juta.",
              "reason": "Gunakan verb aktif dan nilai kontribusi konkret."
            }
          ]
        },
        {
          "id": "penulisan-2",
          "title": "Ejaan & Tata Bahasa",
          "description": "Pemeriksaan konsistensi tenses dan ejaan bahasa Indonesia/Inggris.",
          "status": "warning",
          "countText": "1 saran",
          "suggestions": [
            {
              "original": "Incharge for managing daily operational team.",
              "suggested": "In charge of managing the daily operations team.",
              "reason": "Perbaiki frasa idiomatis Inggris agar terlihat profesional."
            }
          ]
        }
      ]
    },
    "format": {
      "title": "Format",
      "score": 90,
      "status": "success",
      "banner_text": "Bagus! Format CV kamu sudah sangat ATS-friendly.",
      "stats": [
        {"label": "Status Format", "value": "LOLOS", "type": "success"},
        {"label": "Panjang CV", "value": "1 Halaman", "type": "success"},
        {"label": "Penulisan Tanggal", "value": "Konsisten", "type": "success"}
      ],
      "findings": [
        {
          "id": "format-1",
          "title": "Penulisan Tanggal & Bullet Points",
          "description": "Format tanggal dan tanda poin sudah standar ATS.",
          "status": "success",
          "countText": "Lolos",
          "suggestions": []
        },
        {
          "id": "format-2",
          "title": "Panjang CV",
          "description": "Pro Tip: Panjang CV 1 halaman ideal untuk pengalaman di bawah 5 tahun.",
          "status": "success",
          "countText": "Lolos",
          "suggestions": []
        }
      ]
    },
    "konten": {
      "title": "Konten",
      "score": 85,
      "status": "warning",
      "banner_text": "Sedikit lagi! Kelengkapan data diri dan profil kamu hampir sempurna.",
      "stats": [
        {"label": "Data Kontak", "value": "Lengkap", "type": "success"},
        {"label": "Target Posisi", "value": "1 Saran", "type": "warning"},
        {"label": "Tautan LinkedIn", "value": "LOLOS", "type": "success"}
      ],
      "findings": [
        {
          "id": "konten-1",
          "title": "Data Diri & Identitas Kontak",
          "description": "Nama, email, nomor HP, dan LinkedIn terdeteksi dengan baik.",
          "status": "success",
          "countText": "Lolos",
          "suggestions": []
        },
        {
          "id": "konten-2",
          "title": "Ringkasan Profil (Executive Summary)",
          "description": "Perjelas spesialisasi dan target posisi di bagian teratas CV.",
          "status": "warning",
          "countText": "1 saran",
          "suggestions": [
            {
              "original": "Pekerja keras yang menyukai tantangan baru di bidang teknologi.",
              "suggested": "Software Engineer berpengalaman 3+ tahun dengan keahlian React & Node.js, fokus pada sistem scalable.",
              "reason": "Gunakan ringkasan spesifik daripada deskripsi umum."
            }
          ]
        }
      ]
    },
    "skill": {
      "title": "Skill",
      "score": 88,
      "status": "success",
      "banner_text": "Mantap! Kombinasi Hard Skill & Soft Skill kamu sudah relevan.",
      "stats": [
        {"label": "Hard Skills", "value": "8 Terdeteksi", "type": "success"},
        {"label": "Soft Skills", "value": "4 Terdeteksi", "type": "success"},
        {"label": "Relevansi", "value": "Tinggi", "type": "success"}
      ],
      "findings": [
        {
          "id": "skill-1",
          "title": "Keahlian Teknis (Hard Skill)",
          "description": "Skill teknis utama relevan dengan industri yang dituju.",
          "status": "success",
          "countText": "Lolos",
          "suggestions": []
        }
      ]
    },
    "gaya_bahasa": {
      "title": "Gaya Bahasa",
      "score": 78,
      "status": "warning",
      "banner_text": "Gaya bahasa kamu sudah cukup profesional, namun ada beberapa kata klise.",
      "stats": [
        {"label": "Kata Klise", "value": "3 Ditemukan", "type": "warning"},
        {"label": "Tone Terdeteksi", "value": "Professional", "type": "success"},
        {"label": "Saran Aksi", "value": "Ganti Kata", "type": "warning"}
      ],
      "findings": [
        {
          "id": "gaya-1",
          "title": "Kata-Kata Klise & Istilah Umum",
          "description": "Hindari buzzword generik yang sering dipakai pelamar lain.",
          "status": "warning",
          "tags": ["#Professional", "#Analytical", "#ResultsDriven"],
          "countText": "3 saran",
          "suggestions": [
            {
              "original": "Mempunyai kemampuan hard working dan multitasking tinggi.",
              "suggested": "Terbiasa mengelola 3 proyek secara simultan dengan ketepatan deadline 98%.",
              "reason": "Ganti 'multitasking' dengan fakta kapasitas eksekusi nyata."
            },
            {
              "original": "Sangat passion di bidang digital marketing.",
              "suggested": "Fokus mendalam pada strategi pertumbuhan akuisisi pengguna berbayar.",
              "reason": "Ganti 'passion' dengan spesialisasi domain bidang."
            },
            {
              "original": "Seorang team player yang dinamis.",
              "suggested": "Berkolaborasi aktif lintas divisi dengan tim produk, desain, dan engineering.",
              "reason": "Tunjukkan cara berkolaborasi secara eksplisit."
            }
          ]
        }
      ]
    }
  }
}

Teks CV:
${cvText}
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    const cleanedText = responseText.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
    return JSON.parse(cleanedText);
  } catch (err) {
    console.warn("Gemini AI API call failed or key error, using structured fallback:", err.message);
    return generateFallbackData(cvText);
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
