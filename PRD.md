# Product Requirements Document (PRD)

## AI CV/Resume Checker

|             |                      |
| ----------- | -------------------- |
| **Versi**   | 1.0                  |
| **Tanggal** | September 2026       |
| **Status**  | Draft — Tugas Kuliah |
| **Penulis** | Sugeng               |

---

## 1. Executive Summary

AI CV/Resume Checker adalah aplikasi web yang memungkinkan pengguna meng-upload CV/resume mereka dan menerima review otomatis dari sistem AI yang berperan sebagai HR Recruiter berpengalaman. Sistem memberikan skor penilaian, analisis kekuatan/kelemahan, dan saran perbaikan konkret untuk setiap bagian CV, sehingga pengguna dapat meningkatkan kualitas CV mereka sebelum melamar pekerjaan.

---

## 2. Latar Belakang & Masalah

Banyak pencari kerja kesulitan menilai kualitas CV mereka secara objektif. Feedback dari HRD profesional umumnya tidak dapat diakses secara langsung dan cepat oleh individu, terutama fresh graduate atau job seeker yang belum familiar dengan standar penulisan CV modern (ATS-friendly, quantifiable achievement, dsb).

**Masalah yang ingin diselesaikan:**

- Pengguna tidak tahu apakah CV mereka sudah cukup baik secara struktur maupun konten.
- Tidak ada akses cepat dan gratis ke feedback dari sudut pandang perekrut profesional.
- Proses revisi CV dilakukan tanpa panduan yang jelas dan actionable.

---

## 3. Tujuan (Goals)

1. Menyediakan platform yang dapat mereview CV secara otomatis menggunakan AI.
2. Memberikan feedback yang meniru perspektif HRD/recruiter profesional.
3. Menghasilkan output yang actionable — bukan hanya skor, tapi juga saran perbaikan konkret.
4. Menjadi proof-of-concept implementasi AI generatif (LLM) dalam use case dunia nyata, sebagai bagian dari tugas kuliah.

### Non-Goals (Di Luar Cakupan)

- Tidak menangani traffic skala besar / multi-user production.
- Tidak menyediakan fitur job-matching, cover letter generator, atau interview prep pada versi 1.0.
- Tidak menyimpan/mengelola data sensitif pengguna dalam skala besar (cukup untuk demo/penggunaan pribadi).

---

## 4. Target Pengguna

| Persona                            | Kebutuhan                                                     |
| ---------------------------------- | ------------------------------------------------------------- |
| Fresh Graduate                     | Butuh panduan menulis CV pertama yang sesuai standar industri |
| Job Seeker Aktif                   | Ingin mengoptimalkan CV sebelum melamar ke posisi tertentu    |
| Mahasiswa (dosen sebagai reviewer) | Menilai implementasi teknis dan kegunaan aplikasi             |

---

## 5. Lingkup Fitur (Scope)

### 5.1 Fitur Inti (MVP — Wajib Ada)

| #   | Fitur                   | Deskripsi                                                                                           |
| --- | ----------------------- | --------------------------------------------------------------------------------------------------- |
| F1  | Upload CV               | Pengguna dapat meng-upload file CV dalam format PDF atau DOCX                                       |
| F2  | Ekstraksi Teks          | Sistem mengekstrak isi CV menjadi teks yang dapat diproses AI                                       |
| F3  | AI Review (Persona HRD) | Teks CV dikirim ke Gemini API dengan prompt yang memposisikan AI sebagai HR recruiter berpengalaman |
| F4  | Skor & Feedback         | Sistem menampilkan skor keseluruhan, kekuatan, kelemahan, dan saran perbaikan per bagian            |
| F5  | Tampilan Hasil          | Hasil review ditampilkan dalam UI yang jelas dan mudah dibaca (skor visual, list feedback)          |

### 5.2 Fitur Tambahan (Bonus, jika waktu memungkinkan)

- Riwayat review (menyimpan hasil review sebelumnya via Supabase)
- Mode perbandingan CV dengan Job Description

---

## 6. User Flow

1. Pengguna membuka halaman utama aplikasi.
2. Pengguna meng-upload file CV (PDF/DOCX).
3. Sistem mengekstrak teks dari file.
4. Sistem mengirim teks ke Gemini API dengan system prompt persona HRD.
5. AI mengembalikan hasil analisis dalam format terstruktur (JSON).
6. Sistem menampilkan hasil: skor keseluruhan, ATS score, strengths, weaknesses, dan saran perbaikan.
7. (Opsional) Pengguna dapat mengunduh atau menyimpan hasil review.

---

## 7. Functional Requirements

| ID   | Requirement                                                                                  |
| ---- | -------------------------------------------------------------------------------------------- |
| FR-1 | Sistem harus dapat menerima input file berformat PDF dan DOCX                                |
| FR-2 | Sistem harus dapat mengekstrak teks dari file yang diunggah                                  |
| FR-3 | Sistem harus mengirim teks CV ke Gemini API dengan prompt terstruktur                        |
| FR-4 | Sistem harus menerima dan memvalidasi output AI dalam format JSON                            |
| FR-5 | Sistem harus menampilkan hasil review dalam antarmuka yang informatif                        |
| FR-6 | Sistem harus menangani error (file tidak valid, API gagal merespons) dengan pesan yang jelas |

## 8. Non-Functional Requirements

| ID    | Requirement                                                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------- |
| NFR-1 | API key Gemini disimpan sebagai environment variable, tidak pernah diekspos ke client-side                                |
| NFR-2 | Waktu proses review maksimal berada dalam rentang wajar untuk pengalaman pengguna yang baik (bergantung pada respons API) |
| NFR-3 | Aplikasi harus dapat diakses melalui browser modern tanpa instalasi tambahan                                              |
| NFR-4 | Kode terstruktur rapi agar mudah dijelaskan/didemonstrasikan saat presentasi                                              |

---

## 9. Tech Stack

| Layer               | Teknologi                         |
| ------------------- | --------------------------------- |
| Frontend            | Next.js, JavaScript, Tailwind CSS |
| Backend             | Next.js API Routes                |
| Database (opsional) | Supabase                          |
| AI Engine           | Google AI Studio (Gemini API)     |
| Deployment          | Vercel                            |

---

## 10. Output Format AI (Contoh Struktur JSON)

```json
{
  "overall_score": 78,
  "ats_score": 65,
  "strengths": ["..."],
  "weaknesses": ["..."],
  "rewrite_suggestions": [
    { "original": "...", "improved": "...", "reason": "..." }
  ],
  "summary": "..."
}
```

---

## 11. Success Metrics

Karena skala proyek adalah tugas kuliah (bukan produk produksi), metrik keberhasilan difokuskan pada:

- Fungsionalitas: seluruh fitur MVP (F1–F5) berjalan tanpa error saat didemokan.
- Kualitas Output: hasil review AI relevan, konsisten, dan actionable.
- Kejelasan Presentasi: alur aplikasi mudah dipahami dan didemonstrasikan.

---

## 12. Risiko & Mitigasi

| Risiko                                       | Mitigasi                                                                                  |
| -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Output AI tidak konsisten format JSON-nya    | Tambahkan validasi/parsing yang robust, gunakan prompt dengan instruksi format yang tegas |
| Parsing PDF/DOCX gagal untuk format tertentu | Uji dengan berbagai contoh CV sebelum demo, siapkan fallback pesan error                  |
| Rate limit API Gemini tercapai saat demo     | Gunakan API key dengan free tier yang cukup, uji beban ringan sebelum presentasi          |

---
