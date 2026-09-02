# AI CV Checker — Setup Implementation Plan

## Overview

Setup lengkap proyek Next.js AI CV/Resume Reviewer sesuai PRD. Fokus sesi ini: **setup semua dependencies, struktur folder, API route, dan kerangka komponen** — belum menyentuh visual/layout detail (akan dikerjakan di sesi berikutnya).

---

## Proposed Changes

### 1. Dependencies
Install packages yang dibutuhkan:
- `@google/generative-ai` — Gemini SDK (server-side)
- `pdf-parse` — ekstraksi teks dari PDF
- `mammoth` — ekstraksi teks dari DOCX

---

### 2. Environment Variables
#### [NEW] `.env.local`
```
GEMINI_API_KEY=your_api_key_here
```

---

### 3. Struktur Folder

```
src/
├── app/
│   ├── api/
│   │   └── review/
│   │       └── route.js        ← API Route (server-side, handle upload + Gemini call)
│   ├── results/
│   │   └── page.js             ← Halaman hasil review
│   ├── globals.css             ← Design system (Neobrutalism tokens)
│   ├── layout.js               ← Root layout + Google Fonts (Space Grotesk + Inter)
│   └── page.js                 ← Halaman upload CV
├── components/
│   ├── UploadZone.js           ← Drag & drop upload component
│   ├── ScoreCard.js            ← Hero skor (overall + ATS)
│   ├── StrengthWeakness.js     ← Card kelebihan & kelemahan
│   ├── RewriteSuggestions.js   ← Before/after saran perbaikan
│   └── ReviewSummary.js        ← Ringkasan di bawah
└── lib/
    ├── extractText.js          ← Logika ekstraksi PDF/DOCX
    └── geminiPrompt.js         ← System prompt & parsing response Gemini
```

---

### 4. File Changes

#### [MODIFY] `layout.js`
- Ganti font ke **Space Grotesk** + **Inter** via `next/font/google`
- Update metadata (title, description)
- Set `lang="id"`

#### [MODIFY] `globals.css`
- CSS custom properties untuk design tokens Neobrutalism
- Base styles (background, font-family, dll)

#### [MODIFY] `page.js`
- Halaman upload: `<UploadZone>` + state management
- Panggil API `/api/review` saat file dipilih & user klik tombol review
- Simpan result ke `sessionStorage` lalu redirect ke `/results`

#### [NEW] `src/app/api/review/route.js`
- Terima `multipart/form-data` dengan file
- Ekstrak teks via `extractText.js`
- Kirim ke Gemini via `geminiPrompt.js`
- Return JSON result

#### [NEW] `src/app/results/page.js`
- Ambil result dari `sessionStorage`
- Render `ScoreCard`, `StrengthWeakness`, `RewriteSuggestions`, `ReviewSummary`

#### [NEW] `src/lib/extractText.js`
- Handle PDF dengan `pdf-parse`
- Handle DOCX dengan `mammoth`
- Validasi MIME type

#### [NEW] `src/lib/geminiPrompt.js`
- System prompt persona Senior HR Recruiter
- Instruksi output JSON yang ketat
- Parse & validasi JSON response

#### [NEW] `src/components/UploadZone.js`
- Drag & drop + click to upload
- Preview nama file yang dipilih
- Validasi PDF/DOCX client-side

#### [NEW] `src/components/ScoreCard.js`
- Tampilkan `overall_score` & `ats_score` sebagai hero element

#### [NEW] `src/components/StrengthWeakness.js`
- Dua kolom: Kelebihan & Kelemahan

#### [NEW] `src/components/RewriteSuggestions.js`
- Before/after per saran perbaikan

#### [NEW] `src/components/ReviewSummary.js`
- Ringkasan teks di bagian bawah

---

## Tech Notes

- **State passing**: result disimpan di `sessionStorage` (cukup untuk MVP demo, tidak perlu DB)
- **API Route**: Next.js App Router `route.js` — `POST` handler
- **File size**: batasi maksimal 5MB di server
- **Error handling**: 3 skenario — file tidak valid, gagal parsing, Gemini API error

## Verification Plan
- `npm run dev` berjalan tanpa error
- Upload PDF → response JSON valid dari Gemini
- Upload DOCX → idem
- Upload file bukan PDF/DOCX → error message jelas
