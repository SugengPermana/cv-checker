# Prompt: Halaman Analisis/Loading ATS Resume Checker
Buatkan saya sebuah halaman "AI Analysis / Loading" yang muncul segera setelah user menekan tombol "Check ATS" (atau "Scan Ulang"), sebelum halaman hasil (Laporan) ditampilkan. Halaman ini harus terasa seperti AI sedang benar-benar memproses resume yang diupload, bukan loading generik.

## Konteks Produk
Ini adalah bagian dari flow "AI CV Checker" (mirip produk bernama Cake) dengan brand hijau/teal, tipografi sans-serif bersih, dan gaya SaaS minimal. Halaman ini harus terasa satu keluarga visual dengan halaman upload sebelumnya dan halaman hasil (Laporan) sesudahnya — gunakan header/nav yang sama, warna aksen yang sama, radius sudut yang sama, dan jenis kartu putih rounded yang sama.

## Referensi Visual
Saya lampirkan screenshot halaman hasil (Laporan) sebagai referensi gaya: header dengan logo + stepper "Langkah 1/2/3", skor bulat besar berwarna, kartu putih rounded dengan shadow halus, aksen warna hijau untuk hal positif dan oranye/merah untuk yang perlu diperbaiki, background abu-abu sangat muda. Pertahankan bahasa visual ini di halaman loading.

## Layout

### Desktop
- Full viewport, dua kolom.
- Kolom kiri: ±25–30% lebar → "Preview Skor ATS".
- Kolom kanan: ±70–75% lebar → "Analisis AI".
- Kartu besar rounded (radius besar, mis. 16–20px), spacing generous, shadow lembut, tanpa gradient mencolok.

### Mobile
- Stack vertikal.
- Panel Analisis AI (kanan) dipindah ke ATAS, panel Skor (kiri) di bawahnya.
- Langkah-langkah progres tetap mudah dipindai, tanpa scroll horizontal, spacing tetap lega.

## Panel Kiri — Preview Skor ATS (kartu putih rounded)
- Judul kecil di atas: "Skor Kamu".
- Di bawahnya: lingkaran/ring skor besar, tapi **angka skornya masih disembunyikan** selama proses analisis berjalan. Gunakan efek skeleton/shimmer animasi halus di dalam ring (bukan angka kosong statis).
- Di bawah ring skor, tampilkan beberapa baris skeleton yang mewakili kategori penilaian yang akan muncul nanti:
  - Konten
  - Bagian/Struktur (Section)
  - Kelengkapan ATS (ATS Essentials)
  - Penyesuaian (Tailoring)
- Tiap baris: label kategori kecil di kiri, placeholder skeleton rounded (bar abu-abu shimmer) di kanan.
- Di bagian paling bawah kartu: tombol "Buka Laporan Lengkap" dalam kondisi **disabled/secondary** (warna pudar, cursor not-allowed, opacity rendah) karena analisis belum selesai.

## Panel Kanan — Analisis AI (kartu besar, background tinted sangat lembut, mis. hijau/teal pucat 3-5% opacity di atas putih)
Tampilkan daftar vertikal 4 langkah analisis, berurutan (sequential, bukan paralel):

1. Membaca resume kamu (Parsing your resume)
2. Menganalisis pengalaman kerja (Analyzing your experience)
3. Mengekstrak keahlian kamu (Extracting your skills)
4. Menyusun rekomendasi (Generating recommendations)

Tiap step berisi:
- Ikon status bulat di kiri (lingkaran outline kosong = belum diproses; spinner halus = sedang diproses; centang hijau solid = selesai).
- Judul step di sebelah ikon.
- Transisi antar state harus smooth (fade/scale ikon, bukan potong tiba-tiba).

### Logika animasi/progress
State awal (semua step belum mulai):
```
○ Membaca resume kamu
○ Menganalisis pengalaman kerja
○ Mengekstrak keahlian kamu
○ Menyusun rekomendasi
```
Setelah delay singkat (mis. 1.5–2 detik per step, real atau simulasi):
```
✓ Membaca resume kamu
○ Menganalisis pengalaman kerja   ← step aktif, pulse halus
○ Mengekstrak keahlian kamu
○ Menyusun rekomendasi
```
Lanjut satu per satu sampai:
```
✓ Membaca resume kamu
✓ Menganalisis pengalaman kerja
✓ Mengekstrak keahlian kamu
✓ Menyusun rekomendasi
```
- Step yang sedang aktif (belum centang, sedang diproses) boleh punya animasi pulse halus di ikonnya — jangan berlebihan/flashy, harus terasa tenang dan terpercaya (calm & sophisticated, bukan playful).
- Tambahkan progress indicator tipis (progress bar atau garis penghubung antar step yang terisi bertahap) untuk memperkuat kesan "sedang berjalan", supaya user tidak merasa aplikasi freeze.

## Transisi ke Halaman Hasil
- Setelah keempat step selesai (semua centang hijau), beri jeda singkat (±0.5–1 detik).
- Lakukan transisi halaman dengan fade + slide halus menuju halaman hasil/Laporan (bukan pindah halaman instan/hard cut).

## Gaya Visual
- Aesthetic: minimal AI SaaS, tenang dan profesional.
- Background utama: abu-abu/biru sangat muda dan dingin (cool-toned), bukan putih polos.
- Permukaan kartu: putih bersih, border tipis lembut, shadow halus (jangan shadow tebal/hitam pekat).
- Radius sudut besar dan konsisten di semua kartu.
- Tipografi: sans-serif modern, hierarki jelas (judul, label, body), tanpa huruf kapital semua untuk label kecuali memang jadi konvensi produk ini.
- Warna aksen: ikuti warna brand hijau/teal yang sudah dipakai di halaman Laporan (jangan pakai gradient mencolok, jangan tambah ilustrasi dekoratif yang tidak perlu).
- Tidak ada branding pihak ketiga, tidak ada iklan.
- Whitespace lega, tidak sesak.

## UX Penting
- Dalam 1 detik pertama, user harus langsung paham: "resume saya sedang dianalisis oleh AI", bukan sedang loading generik.
- Halaman tidak boleh terlihat freeze/hang — harus selalu ada motion halus yang menunjukkan proses aktif berjalan (shimmer, pulse, progress bar bergerak).
- Motion harus subtle dan tidak norak — tidak ada animasi bouncy, confetti, atau efek ramai.

## Konsistensi Lintas Halaman
- Gunakan komponen header/nav yang sama dengan halaman upload dan halaman Laporan (logo, stepper "Langkah 1/2/3", dropdown bahasa, tombol Masuk/Daftar) agar terasa satu alur produk yang sama, bukan halaman terpisah.

## Deliverable yang Diharapkan
- Kode komponen (sesuaikan dengan stack proyek saya) untuk halaman ini lengkap dengan:
  - State management untuk 4 step progress (bisa disimulasikan dengan timer, tapi buat mudah dihubungkan ke event nyata seperti response API per tahap).
  - Skeleton loading di panel kiri.
  - Animasi transisi step di panel kanan.
  - Responsive layout (desktop 2 kolom, mobile stack).
  - Trigger untuk pindah ke halaman hasil setelah semua step selesai.


# Prompt: Halaman Laporan Hasil ATS (Neo-Brutalism)

Lanjutan dari halaman loading/analisis sebelumnya. Setelah proses analisis selesai, user diarahkan ke halaman "Laporan" yang menampilkan hasil pengecekan CV secara detail per kategori. Tolong bangun halaman ini.

## Konteks & Referensi
Saya lampirkan 5 screenshot referensi struktur konten (gaya visual lama, SaaS soft) untuk kategori: Penulisan, Format, dan Gaya Bahasa. Gunakan itu HANYA sebagai referensi struktur informasi & interaksi (apa yang ditampilkan, bagaimana urutannya) — bukan referensi visual. **Visualnya harus di-redesign total ke gaya neo-brutalism**, bukan SaaS lembut seperti di screenshot.

## Struktur Kategori (Accordion)
Laporan terdiri dari 5 kategori, masing-masing berupa card yang bisa expand/collapse (accordion), dengan urutan:

1. **Penulisan** — mengecek kesesuaian isi CV dengan pekerjaan yang dilamar, ejaan, dan tata bahasa.
2. **Format** — mengecek format penulisan: penulisan tanggal, panjang CV, penulisan bullet points, agar ATS-friendly.
3. **Konten** — mengecek kelengkapan & validitas data diri: nama, posisi/jabatan yang dilamar, nomor telepon, email, dan data kontak lain.
4. **Skill** — mengecek hard skill dan soft skill yang tercatat di CV, apakah relevan dan cukup terwakili.
5. **Gaya Bahasa** — mengecek kesesuaian tone/pilihan kata di CV dengan deskripsi pekerjaan (mis. tag gaya seperti #Friendly #Supportive #Engaging), serta mendeteksi kata klise/istilah umum yang sebaiknya diganti.
s
Setiap kategori punya:
- Ikon kategori (bentuk ikon boleh sama seperti referensi: dokumen untuk Penulisan, list untuk Format, identitas/kontak untuk Konten, skill/badge untuk Skill, mic untuk Gaya Bahasa — tapi digambar ulang dengan style neo-brutalism: outline tebal, warna flat, tanpa gradient).
- Judul kategori.
- Deskripsi singkat 1 baris tentang fungsi kategori itu.
- Chevron untuk expand/collapse.

## Isi Setiap Kategori Saat Di-expand

### 1. Panel Ringkasan (Summary Banner)
Kotak besar berwarna flat solid (warna beda tiap kategori, konsisten dengan aksen kategori tersebut), berisi:
- Headline besar yang berubah tergantung status:
  - Jika ada banyak masalah: nada suportif tapi jujur, mis. "Masih ada ruang perbaikan untuk CV kamu. Yuk, kita perbaiki dulu!"
  - Jika sudah baik: nada apresiatif, mis. "Bagus! Format CV kamu sudah sesuai dengan ATS."
  - Jika hampir sempurna: mis. "Sedikit lagi! Kamu tinggal memperbaiki penulisan pada beberapa bagian."
- 2–3 kotak statistik kecil di tengah (di dalam kartu putih/kontras di atas banner), masing-masing berisi label metrik + nilai:
  - Nilai berupa angka (jumlah saran/masalah ditemukan) → warna kuning/oranye/tegas.
  - ATAU status "LOLOS" → warna hijau tegas, huruf besar/bold.
- Elemen dekoratif kecil di sisi kanan banner (ikon/bentuk sederhana terkait tema kategori) — buat versi flat/geometris neo-brutalism, bukan ilustrasi halus.

### 2. Daftar Temuan (Finding Cards)
Di bawah banner, list card vertikal, satu card per sub-topik temuan. Tiap card:
- Border tebal (bukan border tipis) dengan warna status:
  - Kuning/oranye tebal = ada catatan/perlu perbaikan.
  - Hijau tebal = lolos/sudah baik.
- Ikon status bulat di kiri atas: "!" untuk perlu perbaikan, centang untuk lolos — gambar dengan gaya solid/flat, outline tebal, warna kontras (bukan pastel lembut seperti referensi).
- Judul sub-topik (mis. "Pencapaian Terukur", "Ejaan & Tata Bahasa", "Penulisan Tanggal", "Kata-Kata Klise & Istilah Umum").
- Deskripsi singkat 1 baris di bawah judul menjelaskan apa yang dicek dan/atau saran umum.as
- Untuk kategori Gaya Bahasa: tampilkan tag pill kecil untuk gaya bahasa yang terdeteksi dari deskripsi pekerjaan (contoh: #Friendly #Supportive #Engaging) — desain sebagai chip dengan border tebal, bukan pill lembut berwarna pastel.
- Counter jumlah saran, mis. "2 saran", "15 saran", "20 saran".
- Untuk pro tips (di kategori Format, contoh "Panjang CV"): tampilkan sebagai catatan kecil dengan ikon info, tetap dengan border tebal khas neo-brutalism.

### 3. Item Saran (Suggestion List, di dalam Finding Card)
Untuk sub-topik yang punya saran perbaikan konkret (Pencapaian Terukur, Ejaan & Tata Bahasa, Gaya Bahasa):
- Tiap saran ditampilkan sebagai blok teks kutipan dari CV asli user.
- Bagian yang perlu diperbaiki ditandai dengan:
  - Teks asli yang salah/kurang tepat → coret (strikethrough).
  - Teks pengganti yang disarankan → warna berbeda (mis. merah untuk perbaikan tata bahasa, oranye untuk saran gaya bahasa) tepat di sebelahnya.
  - Anotasi penjelasan singkat didahului tanda "→", contoh: "→ inconsistent verb tense with other bullet points; should use past tense to match" atau "→ Replace formal metrics with welcoming, customer-focused wording".
- Untuk sub-topik yang sudah lolos (tidak ada saran), cukup tampilkan pesan pendek positif, tanpa list saran, mis. "CV kamu menonjol dan ditulis dengan gaya yang orisinal, menarik untuk dibaca."

### 4. Gating / Konten Terkunci (Paywall di Tengah List Saran)
- Untuk saran ke-3 dan seterusnya (user gratis hanya bisa lihat 2 saran pertama per sub-topik), item saran ditampilkan dalam kondisi **blur/tersamarkan**, dengan tombol CTA solid mengambang di tengah tumpukan blur bertuliskan "Lihat Selengkapnya".
- Tombol ini harus jadi elemen yang jelas paling menonjol secara visual (warna solid terang, border tebal, hard shadow, sedikit efek "terangkat" saat hover — khas tombol neo-brutalism).
- Setelah diklik, bisa membuka semua saran (atau memicu upgrade/paywall — sesuaikan dengan flow monetisasi produk kamu).

### 5. Aksi Feedback
- Di pojok kanan bawah tiap finding card: dua ikon kecil thumbs up / thumbs down untuk user menilai apakah saran ini membantu.

## Redesign Visual: Neo-Brutalism

Karena kamu ingin redesign penuh ke neo-brutalism (bukan sekadar reskin), berikut arahan token visual yang WAJIB diikuti AI agent:

**Warna dasar (contoh palet, boleh disesuaikan tapi harus flat & saturated, tidak pastel):**
- Background utama: putih atau off-white terang (#FFFFFF / #F5F3EF).
- Hitam pekat untuk semua border & teks utama: #111111.
- Aksen kategori (flat, tegas, bukan gradient):
  - Penulisan → biru terang (#3B6FE0 atau sejenis).
  - Format → oranye terang (#F97316 / #FF8A3D).
  - Konten → merah muda terang atau merah (#EF4444 / #FF5C7A) — sesuaikan agar beda dari status warning.
  - Skill → kuning terang (#FFD23F).
  - Gaya Bahasa → ungu/violet terang (#7C5CFC).
- Status: hijau terang solid untuk "lolos" (#2ECC71 / #22C55E), kuning/oranye solid untuk "perlu perbaikan".

**Karakteristik neo-brutalism yang harus terlihat jelas:**
- Border tebal 2–4px hitam solid di semua card, button, dan input.
- Hard shadow (offset shadow tanpa blur), contoh `box-shadow: 4px 4px 0px #111111` — bukan soft shadow blur seperti desain SaaS biasa.
- Radius sudut kecil (4–8px) atau bahkan tajam (0px) — hindari rounded besar ala SaaS lembut.
- Warna flat solid, tanpa gradient, tanpa efek glassmorphism.
- Tipografi tebal/heavy untuk judul (font weight 700–800), kontras tinggi dengan body text yang lebih ringan.
- Tombol punya efek "tekan": saat hover/klik, shadow mengecil dan elemen sedikit turun/bergeser seolah ditekan secara fisik.
- Ikon status & ilustrasi dekoratif digambar ulang jadi bentuk geometris flat dengan outline tebal, bukan ilustrasi gradient/halus seperti di referensi lama.
- Badge "LOLOS" ditulis besar, bold, warna solid terang dengan border tebal — bukan teks halus berwarna hijau muda.
- Boleh eksplorasi sedikit elemen miring/rotasi kecil (1–3 derajat) pada elemen dekoratif/badge untuk kesan "raw", tapi JANGAN dipakai di semua elemen sekaligus — pilih satu-dua titik fokus saja agar tidak berantakan.

**Yang harus dihindari:**
- Shadow blur lembut (soft shadow) khas SaaS.
- Warna pastel/lembut untuk background banner.
- Gradient di background atau tombol.
- Border tipis 1px yang nyaris tak terlihat.
- Ikon dengan gaya line-art halus atau ilustrasi gradient seperti di 5 screenshot referensi.

## Konsistensi dengan Halaman Lain
- Header/nav tetap sama seperti halaman loading & upload sebelumnya, tapi ikut disesuaikan ke gaya neo-brutalism (logo & stepper "Langkah 1/2/3" dengan border tebal, bukan garis halus).
- Skor total di sidebar kiri (yang di halaman loading masih skeleton) sekarang ditampilkan penuh sebagai ring/angka besar dengan gaya neo-brutalism (ring tebal, angka besar bold, warna solid sesuai level skor).

## Responsive
- Desktop: layout tetap dua kolom (sidebar kategori kiri ±25%, detail kanan ±75%) seperti referensi asal.
- Mobile: sidebar kategori pindah jadi tab horizontal scroll atau accordion di atas, detail kategori full width di bawahnya. Semua elemen border tebal & shadow tetap dipertahankan proporsinya (jangan terlalu tebal untuk layar kecil, sesuaikan skala).

## Deliverable yang Diharapkan
- Kode komponen (React/HTML+CSS, sesuaikan stack proyek saya) untuk halaman Laporan Hasil lengkap dengan:
  - 5 accordion kategori (Penulisan, Format, Konten, Skill, Gaya Bahasa) dengan expand/collapse.
  - Summary banner per kategori dengan statistik dinamis.
  - Finding card + suggestion list dengan strikethrough/anotasi.
  - Mekanisme gating/blur + tombol "Lihat Selengkapnya" setelah 2 saran pertama.
  - Semua elemen mengikuti token visual neo-brutalism di atas (border tebal, hard shadow, warna flat, tanpa gradient).
  - Responsive desktop & mobile.
