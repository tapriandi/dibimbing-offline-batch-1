# How to Create Accessible UI Design
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Apa itu Accessible UI Design? (10 menit)
- Heuristik Nielsen dalam UI Design (20 menit)
- Prinsip Accessible UI Design (25 menit)
- Hal-Hal Fundamental: Color, Typography, Layout (25 menit)
- Praktik di Figma: Buat Komponen Accessible (30 menit)
- Review & Exercise (20 menit)

---

## Apa itu Accessible UI Design?

---

### Accessible = Bisa Digunakan Oleh Semua Orang

```
ACCESSIBLE UI DESIGN

Tujuan: UI yang bisa digunakan oleh SEMUA orang,
        tanpa terkecuali.

Siapa "semua orang"?
  ✓ Pengguna dengan gangguan penglihatan (buta warna, low vision)
  ✓ Pengguna dengan gangguan pendengaran
  ✓ Pengguna dengan keterbatasan motorik
  ✓ Pengguna yang menggunakan screen reader
  ✓ Pengguna lanjut usia
  ✓ Pengguna dengan koneksi internet lambat
  ✓ Pengguna di layar kecil / besar

Singkatnya: Desain yang inklusif untuk semua kondisi.
```

---

### Fakta & Angka

```
Di Indonesia:
  ~22 juta orang hidup dengan disabilitas (BPS 2020)
  ~8% pria mengalami buta warna
  Jutaan pengguna internet usia 55+ (growing fast!)

Di Dunia:
  1.3 miliar orang memiliki disabilitas signifikan (WHO)
  Pasar global disabilitas: $13 triliun (spending power)

Hukum & Regulasi:
  WCAG 2.1 (Web Content Accessibility Guidelines) — standar internasional
  ADA (Amerika), EN 301 549 (Eropa), UU Disabilitas No.8/2016 (Indonesia)

Bottom line: Accessible = Lebih banyak pengguna + Lebih sedikit risiko hukum
```

---

### Kenapa Penting untuk Developer & Designer?

```
BUAT DEVELOPER:
  Kode yang accessible = kode yang lebih bersih & semantik
  Contoh: <button> vs <div onclick> -> screen reader hanya baca <button>
  SEO lebih baik (Google pakai screen reader logic!)

BUAT DESIGNER:
  Accessible design = design yang LEBIH BAIK untuk semua orang
  Contoh: Kontrast tinggi -> mudah dibaca di bawah terik matahari
  Mobile-friendly -> juga membantu pengguna motorik terbatas
```

---

## Heuristik Nielsen dalam UI Design

---

### 10 Heuristik Nielsen — Standar Emas UX

Jakob Nielsen (1994) mendefinisikan 10 prinsip evaluasi UI yang masih relevan hingga hari ini.

---

### Heuristik 1: Visibility of System Status

```
Selalu informasikan pengguna tentang APA YANG SEDANG TERJADI
melalui feedback yang tepat waktu.

CONTOH BAIK:                    CONTOH BURUK:
  [▓▓▓▓▓░░░░] 50%                 (loading tanpa indikasi)
  "Mengunggah... 3 dari 10"       Pengguna bingung: jalan atau tidak?
  ✓ File tersimpan                Klik tombol, tidak ada reaksi
  🔴 Tidak ada koneksi
```

---

### Heuristik 2: Match Between System & Real World

```
Gunakan bahasa & konsep yang FAMILIAR untuk pengguna,
bukan bahasa teknis internal.

CONTOH BAIK:                    CONTOH BURUK:
  "Hapus akun"                    "DELETE user record from DB"
  "Keranjang belanja"             "Shopping cart object"
  "Simpan ke favorit"             "Bookmark URL to local storage"
  Ikon folder = menyimpan file    Ikon abstrak yang tidak jelas
```

---

### Heuristik 3: User Control & Freedom

```
Pengguna sering salah pilih. Berikan "emergency exit" yang jelas.

CONTOH BAIK:                    CONTOH BURUK:
  Tombol Undo/Redo                Tidak ada cara kembali
  "Batalkan" di setiap proses     Konfirmasi langsung eksekusi
  Draft otomatis tersimpan        Form hilang jika navigasi
  Restore ke versi sebelumnya     Hapus permanen tanpa konfirmasi
```

---

### Heuristik 4: Consistency & Standards

```
Gunakan konvensi yang konsisten. Jangan buat pengguna
harus mempelajari ulang sesuatu yang sudah familiar.

CONTOH BAIK:                    CONTOH BURUK:
  Tombol "Simpan" selalu biru     Kadang hijau, kadang biru, kadang abu
  Ikon hamburger = menu           Ikon berbeda di tiap halaman
  Destructive action = merah      Tombol hapus berwarna hijau
  Link berwarna biru & underline  Link tampak seperti teks biasa
```

---

### Heuristik 5: Error Prevention

```
Lebih baik CEGAH error daripada hanya menampilkan pesan error.

CONTOH BAIK:                    CONTOH BURUK:
  Disable tombol submit           Biarkan submit dengan form kosong
  sampai form valid               lalu tampilkan error
  Konfirmasi sebelum hapus        Hapus langsung tanpa konfirmasi
  Autocomplete & suggestion       Pengguna harus tahu format persis
  Inline validation real-time     Validasi hanya saat submit
```

---

### Heuristik 6: Recognition Over Recall

```
Minimisasi beban memori pengguna. Tampilkan opsi,
jangan minta pengguna mengingat informasi antar layar.

CONTOH BAIK:                    CONTOH BURUK:
  Dropdown pilihan kota           Input text kosong untuk kota
  Riwayat pencarian               Pengguna harus ingat query lama
  Recently opened files           Harus ingat path file
  Tooltip on hover                Pengguna harus ingat semua shortcut
```

---

### Heuristik 7: Flexibility & Efficiency

```
Shortcuts untuk pengguna ahli, tanpa mengganggu pemula.

CONTOH BAIK:
  Keyboard shortcuts (Ctrl+S, Ctrl+Z)
  Bulk actions ("Pilih semua", "Hapus terpilih")
  Customizable dashboard
  Advanced filter tersembunyi (tapi bisa diakses)
```

---

### Heuristik 8: Aesthetic & Minimalist Design

```
Jangan tampilkan informasi yang tidak relevan.
Setiap elemen tambahan bersaing dengan elemen penting.

CONTOH BAIK:                    CONTOH BURUK:
  Tampilkan hanya info esensial   Semua info ditampilkan sekaligus
  Progressive disclosure          Form 20 field di satu halaman
  White space yang cukup          UI penuh sesak, tidak ada ruang
  Hierarki visual yang jelas      Semua teks ukuran dan warna sama
```

---

### Heuristik 9: Help Users Recognize & Recover From Errors

```
Pesan error harus: jelas, human-friendly, dan actionable.

CONTOH BAIK:                    CONTOH BURUK:
  "Email tidak valid. Contoh:     "Error 400: Bad Request"
   nama@domain.com"
  "Password minimal 8 karakter,   "Password invalid"
   termasuk huruf besar"
  "Koneksi terputus. Coba lagi"   "ERR_CONNECTION_REFUSED"
```

---

### Heuristik 10: Help & Documentation

```
Sistem idealnya tidak butuh penjelasan.
Tapi jika perlu, dokumentasi harus mudah ditemukan.

CONTOH BAIK:
  Tooltip informatif
  Onboarding walkthrough untuk fitur baru
  FAQ yang mudah dicari
  Kontekstual help (? icon di samping field yang kompleks)
```

---

## Prinsip Accessible UI Design (WCAG)

---

### POUR — 4 Prinsip Utama WCAG

```
P — PERCEIVABLE    Semua informasi bisa "dilihat/dirasakan"
O — OPERABLE       Semua UI bisa dioperasikan
U — UNDERSTANDABLE Konten & operasi mudah dipahami
R — ROBUST         Konten bisa dibaca berbagai teknologi
```

---

### P — Perceivable: Alt Text & Kontras

```
1. ALT TEXT untuk gambar
   ✓ <img src="logo.png" alt="Logo Dibimbing">
   ✗ <img src="logo.png" alt="image1">
   ✗ <img src="logo.png"> (tidak ada alt)

   Dekoratif: alt="" (kosong, bukan dihilangkan)

2. KONTRAS WARNA — Rasio minimum:
   Normal text:    4.5:1  (AA) / 7:1 (AAA)
   Large text:     3:1    (AA) / 4.5:1 (AAA)
   UI components:  3:1    (AA)

   CONTOH KONTRAS:
   ✓ Teks hitam (#000000) di bg putih (#FFFFFF) = 21:1
   ✓ Teks biru (#005FCC) di bg putih = 8.6:1 ✓
   ✗ Teks abu (#AAAAAA) di bg putih = 2.3:1 ✗ (GAGAL!)
   ✗ Kuning di putih = sangat rendah ✗
```

---

### O — Operable: Keyboard & Focus

```
1. KEYBOARD NAVIGATION
   Semua fitur harus bisa diakses tanpa mouse!
   - Tab: pindah ke element berikutnya
   - Shift+Tab: mundur
   - Enter/Space: aktivasi button/link
   - Arrow keys: navigasi dalam komponen

2. FOCUS INDICATOR yang jelas
   ✓ Outline biru tebal saat focus
   ✗ Jangan hilangkan outline default (*:focus { outline: none })
      Ini SANGAT MERUSAK accessibility!

3. TOUCH TARGET — Ukuran minimum:
   ✓ 44x44px (WCAG rekomendasi)
   ✓ 48x48px (Material Design)
   Tombol terlalu kecil susah dipencet, apalagi untuk motor impairment
```

---

### U — Understandable: Language & Predictability

```
1. BAHASA yang jelas
   - Gunakan bahasa sederhana
   - Jangan gunakan jargon tanpa penjelasan
   - Konsisten dalam penamaan

2. PREDICTABLE behavior
   - Jangan ubah context saat user belum siap
   - Modal/popup tidak boleh muncul tiba-tiba tanpa trigger
   - Form submit tidak langsung redirect tanpa konfirmasi

3. FORM LABELS yang jelas
   ✓ <label for="email">Email</label>
      <input id="email" type="email">
   ✗ Placeholder BUKAN pengganti label!
      Placeholder hilang saat user mengetik
```

---

### R — Robust: Semantic HTML

```
1. SEMANTIC HTML
   ✓ <header>, <nav>, <main>, <footer>
   ✓ <h1> -> <h2> -> <h3> (jangan skip)
   ✓ <button> untuk aksi (bukan <div>)
   ✓ <a> untuk navigasi
   ✓ <ul>/<ol> untuk list

2. ARIA (Accessible Rich Internet Applications)
   Tambahkan semantik ketika HTML saja tidak cukup:
   - aria-label="Tutup modal"
   - aria-expanded="true/false"
   - aria-live="polite" (untuk konten dinamis)
   - role="dialog", role="alert"
```

---

## Fundamental: Color, Typography, Layout

---

### Warna: Jangan Andalkan Warna Saja

```
SALAH: Hanya pakai warna untuk menyampaikan informasi
  🔴 Error   🟢 Sukses   🟡 Warning

BENAR: Tambahkan ikon + teks + bentuk
  ✗ Error    ✓ Sukses   ⚠ Warning
  (ikon)    (ikon)     (ikon)

Ingat: 8% pria buta warna tidak bisa bedakan merah dan hijau!
```

---

### Tipografi: Hierarki & Keterbacaan

```
UKURAN FONT:
  Minimum body text: 16px (mobile), 16-18px (desktop)
  Jangan pakai font < 12px untuk konten utama

LINE HEIGHT (jarak antar baris):
  Minimum: 1.5x ukuran font
  Contoh: font 16px -> line-height minimal 24px

LINE LENGTH (panjang baris):
  Optimal: 60-80 karakter per baris
  Terlalu panjang: mata capek mengikuti
  Terlalu pendek: terlalu sering pindah baris

FONT WEIGHT:
  Jangan pakai font terlalu tipis (< 400 weight) untuk body
  Regular (400) untuk body, Bold (600-700) untuk heading

HURUF KAPITAL:
  Jangan ALL CAPS untuk paragraf panjang (susah dibaca)
  ALL CAPS OK untuk label pendek, tombol, badge
```

---

### Layout & Spacing: White Space adalah Teman

```
PRINSIP SPACING:
  Elemen yang berhubungan: lebih dekat
  Elemen berbeda grup: lebih jauh
  (Law of Proximity)

  8px Grid System:
  Gunakan kelipatan 8 untuk semua spacing
  4px, 8px, 16px, 24px, 32px, 48px, 64px

VISUAL HIERARCHY:
  Paling penting -> paling besar & paling kontras
  Kurang penting -> lebih kecil & lebih subtle
  Gunakan max 3 level hierarki per halaman

RESPONSIVE:
  Mobile-first design
  Touch target 44px minimum di mobile
  Font tidak boleh zoom-lock (user harus bisa perbesar)
```

---

### Studi Kasus: Login Form Accessible vs Tidak Accessible

```
TIDAK ACCESSIBLE:                    ACCESSIBLE:
┌─────────────────────┐              ┌─────────────────────────┐
│                     │              │ Email *                 │
│  [email@mail.com  ] │              │ ┌─────────────────────┐ │
│  [password        ] │              │ │ email@mail.com      │ │
│  [    Login    ]    │              │ └─────────────────────┘ │
└─────────────────────┘              │ Password *              │
                                     │ ┌─────────────────────┐ │
Masalah:                             │ │ ••••••••            │ │
✗ Tidak ada label (hanya             │ └─────────────────────┘ │
  placeholder)                       │ ┌── Tampilkan ─┐        │
✗ Placeholder hilang saat            │ └──────────────┘        │
  mengetik                           │                         │
✗ Tombol tidak deskriptif            │ [   Masuk ke Akun   ]   │
✗ Tidak ada error message            │                         │
✗ Kontras mungkin rendah             │ Lupa password?          │
✗ Field terlalu kecil                └─────────────────────────┘

                                     Baik karena:
                                     ✓ Label yang jelas
                                     ✓ Tanda * untuk required
                                     ✓ Tombol deskriptif
                                     ✓ Link "Lupa password" jelas
                                     ✓ Spacing cukup (min 48px height)
```

---

## Exercise — Praktik di Figma

---

### Exercise 1: Audit Komponen

```
Buka Figma, buat frame 375x812px (iPhone 14).
Audit komponen berikut dan perbaiki:

SEBELUM (yang harus diperbaiki):
┌─────────────────────────────┐
│  search...                  │  <- placeholder bukan label
│                             │
│  [button]  [btn2]  [btn3]   │  <- tombol terlalu kecil & tidak deskriptif
│                             │
│  ● ○ ○  Option 1            │  <- radio button hanya indikator warna
│                             │
│  Error!                     │  <- pesan error tidak jelas
└─────────────────────────────┘

Perbaiki:
1. Tambah label eksplisit di atas search
2. Perbesar tombol min 48px height, beri label deskriptif
3. Tambah ikon + teks di radio button
4. Buat error message yang actionable
```

---

### Exercise 2: Color Contrast Checker

```
Test pasangan warna berikut di Figma Color Contrast plugin:
(Target: AA = 4.5:1 untuk normal text)

Warna yang dites:
  1. Teks #6B7280 di bg #FFFFFF  -> Berapa rasionya? Pass/Fail?
  2. Teks #FFFFFF di bg #3B82F6  -> Berapa rasionya? Pass/Fail?
  3. Teks #1F2937 di bg #F9FAFB  -> Berapa rasionya? Pass/Fail?
  4. Teks #EF4444 di bg #FEF2F2  -> Berapa rasionya? Pass/Fail?

Untuk yang FAIL: cari kombinasi warna alternatif yang PASS
tapi tetap sesuai design system.
```

---

### Exercise 3: Buat Komponen Accessible

```
Buat Card Produk yang fully accessible di Figma:

┌───────────────────────────────┐
│ [Gambar Produk]               │
│ alt: "Laptop Pro 15 inch"     │
├───────────────────────────────┤
│ Laptop Pro                    │ <- Heading H3
│ Category: Electronics         │ <- Secondary text, kontrast 4.5:1
│                               │
│ ⭐⭐⭐⭐⭐ 4.8 (128 ulasan)  │ <- Bintang + angka + label
│                               │
│ Rp15.000.000                  │ <- Font bold, prominent
│ ~~Rp18.000.000~~ -17%         │ <- Coret + persen
│                               │
│ ✓ Tersedia (Stok: 15)         │ <- Ikon + teks (bukan warna saja!)
│                               │
│ [  Tambah ke Keranjang  ]     │ <- Button 48px, kontras, deskriptif
└───────────────────────────────┘

Checklist:
□ Semua warna lulus kontras 4.5:1
□ Font size minimum 14px (label), 16px (body)
□ Spacing menggunakan 8px grid
□ Touch target minimum 48x48px
□ Informasi tidak hanya mengandalkan warna
□ Label yang jelas dan deskriptif
```

---

## Rangkuman — Summary

```
WCAG POUR:
  Perceivable   -> Alt text, kontras warna 4.5:1+
  Operable      -> Keyboard nav, touch target 44-48px
  Understandable-> Label jelas, error actionable
  Robust        -> Semantic HTML, ARIA

NIELSEN'S 10 HEURISTICS:
  1. Visibility of system status (feedback)
  2. Match system & real world (bahasa user)
  3. User control & freedom (undo, cancel)
  4. Consistency & standards
  5. Error prevention
  6. Recognition over recall
  7. Flexibility & efficiency
  8. Aesthetic & minimalist design
  9. Help recover from errors
  10. Help & documentation

FUNDAMENTAL RULES:
  Warna     -> Jangan andalkan warna saja, tambah ikon+teks
  Tipografi -> Min 16px body, line-height 1.5x, max 80 char/baris
  Layout    -> 8px grid, white space, max 3 level hierarki
  Kontras   -> Min 4.5:1 untuk teks normal (cek dengan plugin!)

TOOLS:
  Figma: Color Contrast plugin, Accessibility Checker
  Web:   axe DevTools, WAVE, Chrome Lighthouse
  WCAG Checker: webaim.org/resources/contrastchecker
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
