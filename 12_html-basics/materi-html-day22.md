# Constructing Web Pages with HTML
### Day 22 | Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Hari Ini (Day-21)

- Intro: HTML & Cara Kerja Web (10 menit)
- Struktur Dasar HTML & Meta Tags (20 menit)
- Semantic HTML (15 menit)
- Block vs Inline, Heading, Text Elements (15 menit)
- Path: Absolute vs Relative (10 menit)
- Hyperlinks & Media (15 menit)
- Kesalahan Umum Struktur HTML (10 menit)
- Praktik: Company Homepage (30 menit)

---

## Intro: Apa itu HTML?

---

### HTML adalah Kerangka Sebuah Website

```
ANALOGI MEMBANGUN RUMAH:

  HTML   = Struktur / Kerangka (tembok, lantai, pintu)
  CSS    = Tampilan / Cat (warna, dekorasi, gaya)
  JS     = Fungsi / Listrik (interaksi, animasi, logika)

Tanpa HTML → tidak ada halaman
Tanpa CSS  → halaman ada tapi jelek
Tanpa JS   → halaman ada & cantik tapi statis
```

---

### Cara Kerja Web — Request & Response

```
Browser                          Server
  │                                │
  │  GET /index.html               │
  │ ──────────────────────────────>│
  │                                │
  │  200 OK + HTML content         │
  │ <──────────────────────────────│
  │                                │
  │ [Parse HTML]                   │
  │ [Download CSS, JS, Images]     │
  │ [Render halaman]               │
  │                                │

URL: https://dibimbing.id/courses
  https    → Protocol (HTTPS = secure)
  dibimbing.id → Domain (server mana)
  /courses → Path (halaman mana)
```

---

## Struktur Dasar HTML

---

### Anatomi Dokumen HTML

```html
<!DOCTYPE html>
<!-- Deklarasi: "Ini adalah dokumen HTML5" -->

<html lang="id">
<!-- Root element, lang untuk accessibility -->

  <head>
  <!-- Metadata: tidak tampil di halaman -->

    <meta charset="UTF-8">
    <!-- Encoding karakter: bisa baca ä, é, ñ, dll. -->

    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Responsive: tampilan menyesuaikan ukuran layar -->

    <title>Judul Halaman</title>
    <!-- Tampil di tab browser & hasil pencarian Google -->

    <link rel="stylesheet" href="style.css">
    <!-- Hubungkan file CSS eksternal -->

  </head>

  <body>
  <!-- Konten yang tampil di browser -->

    <h1>Hello World!</h1>
    <p>Ini adalah paragraf pertama saya.</p>

    <script src="app.js"></script>
    <!-- Script di akhir body: HTML sudah dirender dulu -->

  </body>

</html>
```

---

### Anatomy of an HTML Element

```
    Opening tag   Content    Closing tag
        │            │            │
        ▼            ▼            ▼
    ┌───────┐   ┌─────────┐   ┌────────┐
    │ <h1>  │   │  Hello  │   │ </h1>  │
    └───────┘   └─────────┘   └────────┘

Dengan Attribute:
    ┌───────────────────────────────┐
    │ <a href="https://google.com"> │
    └───────────────────────────────┘
       ↑    ↑    ↑
    tag name  attr  value

Self-closing (tidak butuh closing tag):
    <img src="foto.jpg" alt="Foto saya">
    <br>
    <hr>
    <input type="text">
    <meta charset="UTF-8">
```

---

### Meta Tags Lengkap di `<head>`

```html
<head>
  <!-- WAJIB -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Halaman Produk | Dibimbing.id</title>

  <!-- SEO: deskripsi yang tampil di hasil pencarian Google -->
  <meta name="description" content="Bootcamp Full Stack Web Developer terbaik di Indonesia. Belajar HTML, CSS, JavaScript, dan React bersama mentor berpengalaman.">
  <meta name="keywords" content="bootcamp, web developer, HTML, CSS, JavaScript">
  <meta name="author" content="Dibimbing.id">

  <!-- Open Graph: preview saat link dibagikan di sosmed/WhatsApp -->
  <meta property="og:title" content="Bootcamp Full Stack | Dibimbing.id">
  <meta property="og:description" content="Belajar web development dari nol hingga siap kerja.">
  <meta property="og:image" content="https://dibimbing.id/preview.jpg">
  <meta property="og:url" content="https://dibimbing.id/courses/fullstack">
  <meta property="og:type" content="website">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Bootcamp Full Stack | Dibimbing.id">
  <meta name="twitter:image" content="https://dibimbing.id/preview.jpg">

  <!-- Favicon: ikon kecil di tab browser -->
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">

  <!-- CSS -->
  <link rel="stylesheet" href="style.css">
</head>
```

```
KENAPA INI PENTING?

Tanpa og:image:
  ┌─────────────────────────────┐
  │ 🔗 dibimbing.id             │  ← link tanpa preview
  │ Tidak ada gambar            │
  └─────────────────────────────┘

Dengan og:image:
  ┌─────────────────────────────┐
  │ [  Gambar preview keren   ] │
  │ Bootcamp Full Stack         │  ← link dengan preview menarik
  │ Belajar web dari nol...     │
  └─────────────────────────────┘
```

---

## Semantic HTML

---

### Semantic vs Non-Semantic

```html
<!-- NON-SEMANTIC: Tidak punya makna -->
<div id="header">...</div>
<div id="nav">...</div>
<div class="content">...</div>
<div id="footer">...</div>

<!-- SEMANTIC: Punya makna yang jelas -->
<header>...</header>
<nav>...</nav>
<main>...</main>
<footer>...</footer>
```

**Kenapa Semantic penting?**
- Screen reader bisa navigasi dengan benar
- Google/SEO memahami struktur konten
- Kode lebih mudah dibaca developer lain

---

### Elemen Semantic HTML5 — Layout Halaman

```html
<body>

  <header>
    <!-- Logo, navigasi utama, tagline -->
    <nav>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">Tentang</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <!-- Konten UTAMA halaman, hanya satu per halaman -->

    <section>
      <!-- Sekelompok konten yang terkait, punya heading -->
      <h2>Produk Kami</h2>
      <article>
        <!-- Konten mandiri: blog post, card produk, komentar -->
        <h3>Laptop Pro</h3>
        <p>Laptop terbaik untuk developer.</p>
      </article>
    </section>

    <aside>
      <!-- Konten sampingan: sidebar, related links -->
      <h2>Artikel Terkait</h2>
    </aside>

  </main>

  <footer>
    <!-- Copyright, link sosial, kontak -->
    <p>&copy; 2026 Dibimbing.id</p>
  </footer>

</body>
```

---

## Block vs Inline Elements

---

### Perbedaan Block dan Inline

```
BLOCK ELEMENTS:
  - Mulai dari baris baru
  - Mengambil lebar penuh yang tersedia
  - Bisa mengandung block & inline lain

  Contoh: <div>, <p>, <h1>-<h6>, <ul>, <ol>, <li>,
          <header>, <footer>, <section>, <article>,
          <main>, <nav>, <aside>, <table>, <form>

INLINE ELEMENTS:
  - Mengalir dalam baris teks
  - Hanya selebar kontennya
  - Hanya bisa mengandung inline lain (umumnya)

  Contoh: <span>, <a>, <strong>, <em>, <img>,
          <button>, <input>, <label>, <br>, <code>

VISUAL:
```
```html
  ┌──────────────────────────────────────────────────┐
  │ <p>Ini teks dengan <strong>bold</strong> dan     │  ← p (block)
  │ <em>italic</em> di dalamnya.</p>                 │    strong, em (inline)
  ├──────────────────────────────────────────────────┤
  │ <p>Paragraf kedua di baris baru.</p>             │  ← p (block) baris baru
  └──────────────────────────────────────────────────┘
```

---

## Heading & Text Elements

---

### Heading — Hierarki yang Benar

```html
<!-- BENAR: Hierarki urut, tidak skip -->
<h1>Nama Website (satu per halaman!)</h1>
  <h2>Bagian Utama</h2>
    <h3>Sub-bagian</h3>
    <h3>Sub-bagian lain</h3>
  <h2>Bagian Utama Lain</h2>
    <h3>Sub-bagian</h3>
      <h4>Detail</h4>

<!-- SALAH: Skip dari h1 langsung ke h3 -->
<h1>Judul</h1>
<h3>Sub-judul</h3>  <!-- ✗ Lewati h2! -->

<!-- SALAH: Pakai heading untuk styling, bukan struktur -->
<h4>Teks kecil</h4>  <!-- ✗ Kalau mau kecil, pakai CSS! -->
```

---

### Text Elements

```html
<!-- Paragraf -->
<p>Ini adalah sebuah paragraf. Gunakan <p> untuk blok teks.</p>

<!-- Penekanan & Pentingnya -->
<strong>Teks penting (bold, makna semantic)</strong>
<em>Teks penekanan (italic, makna semantic)</em>
<b>Teks tebal (hanya visual, tanpa makna)</b>
<i>Teks miring (hanya visual, tanpa makna)</i>

<!-- Lainnya -->
<mark>Teks di-highlight</mark>
<del>Teks dihapus / dicoret</del>
<ins>Teks baru ditambahkan</ins>
<sub>H<sub>2</sub>O</sub>   <!-- subscript -->
<sup>x<sup>2</sup></sup>   <!-- superscript -->
<code>console.log("Hello")</code>
<pre>
  Preformatted text
  Spasi   dipertahankan
</pre>
<blockquote cite="https://source.com">
  Kutipan dari sumber eksternal.
</blockquote>
<q>Kutipan pendek inline.</q>

<!-- Line break & horizontal rule -->
<br>   <!-- ganti baris dalam paragraf -->
<hr>   <!-- garis pemisah -->
```

---

## Path: Absolute vs Relative

---

### Tiga Jenis Path di HTML

```
1. ABSOLUTE PATH — URL lengkap dengan domain
   Gunakan untuk: link ke website lain

   <a href="https://google.com">Google</a>
   <img src="https://placehold.co/400x300" alt="...">

2. ROOT-RELATIVE PATH — mulai dari / (root domain)
   Gunakan untuk: link dalam website yang sama, tidak peduli lokasi file

   <a href="/about">Tentang</a>          → dibimbing.id/about
   <a href="/courses/html">HTML</a>      → dibimbing.id/courses/html
   <img src="/images/logo.png" alt="...">

3. RELATIVE PATH — relatif dari lokasi file saat ini
   Gunakan untuk: file yang saling berdekatan di folder yang sama

   <a href="about.html">Tentang</a>      → file about.html di folder yang sama
   <a href="../index.html">Home</a>      → naik satu folder, lalu index.html
   <a href="./images/foto.jpg">Foto</a>  → subfolder images di folder ini
```

---

### Visualisasi Struktur Folder

```
project/
├── index.html
├── about.html
├── images/
│   └── logo.png
└── pages/
    ├── contact.html
    └── blog/
        └── post.html
```

```html
<!-- Di dalam index.html: -->
<a href="about.html">About</a>              ✓ (sama folder)
<a href="pages/contact.html">Kontak</a>     ✓ (masuk subfolder)
<img src="images/logo.png" alt="Logo">      ✓ (masuk subfolder)

<!-- Di dalam pages/contact.html: -->
<a href="../index.html">Home</a>            ✓ (naik ke parent)
<a href="../about.html">About</a>           ✓ (naik ke parent)
<img src="../images/logo.png" alt="Logo">   ✓ (naik lalu masuk images)
<a href="blog/post.html">Blog</a>           ✓ (masuk subfolder blog)

<!-- Di dalam pages/blog/post.html: -->
<a href="../../index.html">Home</a>         ✓ (naik 2 level)
<img src="../../images/logo.png" alt="Logo"> ✓ (naik 2 level lalu masuk images)
```

---

### Mana yang Sebaiknya Dipakai?

```
ROOT-RELATIVE (/path)  → Paling aman untuk website multi-halaman
  ✓ Tidak berubah meskipun file dipindah ke folder lain
  ✓ Konsisten di semua halaman
  ✗ Tidak bekerja jika dibuka sebagai file lokal (file://)

RELATIVE (./path)  → Cocok untuk proyek kecil / latihan lokal
  ✓ Bekerja saat dibuka sebagai file lokal
  ✗ Bisa rusak jika file dipindah

ABSOLUTE (https://...)  → Wajib untuk link ke website lain
  ✓ Selalu bekerja
  ✗ Tidak efisien untuk link internal website sendiri
```

---

## Hyperlinks & Media

---

### Anchor / Link

```html
<!-- Link ke URL lain -->
<a href="https://dibimbing.id">Kunjungi Dibimbing</a>

<!-- Buka di tab baru -->
<a href="https://google.com" target="_blank" rel="noopener noreferrer">
  Google
</a>

<!-- Link ke halaman lain dalam website (relative) -->
<a href="/about">Tentang Kami</a>
<a href="../index.html">Kembali ke Home</a>

<!-- Link ke section dalam halaman (anchor) -->
<a href="#kontak">Ke bagian Kontak</a>
...
<section id="kontak">
  <h2>Kontak</h2>
</section>

<!-- Link ke email & telepon -->
<a href="mailto:hello@dibimbing.id">Kirim Email</a>
<a href="tel:+6281234567890">Telepon Kami</a>

<!-- Link tombol download -->
<a href="/file.pdf" download>Download PDF</a>
```

---

### Image

```html
<!-- Basic image -->
<img src="foto.jpg" alt="Deskripsi foto">

<!-- Dengan ukuran -->
<img src="logo.png" alt="Logo Dibimbing" width="200" height="60">

<!-- Gambar dari internet -->
<img
  src="https://placehold.co/400x300"
  alt="Placeholder image 400x300"
>

<!-- Figure dengan caption -->
<figure>
  <img src="grafik.png" alt="Grafik penjualan Q1 2026">
  <figcaption>Grafik Penjualan Kuartal 1 2026</figcaption>
</figure>

<!-- Responsive image -->
<img
  src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 1000px) 800px, 1200px"
  alt="Hero image"
>
```

---

### Video & Audio

```html
<!-- Video -->
<video controls width="640" height="360">
  <source src="video.mp4" type="video/mp4">
  <source src="video.webm" type="video/webm">
  Browser kamu tidak support video.
</video>

<!-- Autoplay (muted wajib untuk autoplay!) -->
<video autoplay muted loop>
  <source src="bg-video.mp4" type="video/mp4">
</video>

<!-- Audio -->
<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
  Browser kamu tidak support audio.
</audio>

<!-- Embed YouTube -->
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Judul Video"
  frameborder="0"
  allowfullscreen>
</iframe>
```

---

## Kesalahan Umum Struktur HTML

---

### Common Mistakes yang Sering Terjadi

```html
<!-- ✗ SALAH: <p> di dalam <p> -->
<p>
  Paragraf pertama.
  <p>Paragraf kedua di dalam!</p>  <!-- Tidak valid! -->
</p>

<!-- ✓ BENAR: <p> sejajar, bukan bersarang -->
<p>Paragraf pertama.</p>
<p>Paragraf kedua.</p>

---

<!-- ✗ SALAH: Block element di dalam <p> -->
<p>
  Ini teks.
  <div>Ini div di dalam p!</div>  <!-- Tidak valid! -->
  <h2>Heading di dalam p!</h2>    <!-- Tidak valid! -->
</p>

<!-- ✓ BENAR: <p> hanya boleh berisi inline element -->
<p>Ini teks dengan <strong>bold</strong> dan <a href="#">link</a>.</p>

---

<!-- ✗ SALAH: Pakai <br> untuk membuat spasi/jarak antar section -->
Nama: Andi<br><br><br>
Email: andi@email.com<br><br><br>
<!-- <br> bukan untuk layout! -->

<!-- ✓ BENAR: Pakai <p> atau elemen semantic yang tepat -->
<p>Nama: Andi</p>
<p>Email: andi@email.com</p>
<!-- Jarak antar elemen diatur dengan CSS margin/padding -->

---

<!-- ✗ SALAH: <h1> lebih dari satu per halaman -->
<h1>Judul Halaman</h1>
<section>
  <h1>Produk Kami</h1>  <!-- Harusnya h2! -->
</section>
<section>
  <h1>Tim Kami</h1>     <!-- Harusnya h2! -->
</section>

<!-- ✓ BENAR: H1 hanya satu, lanjut dengan H2 -->
<h1>Judul Halaman</h1>
<section>
  <h2>Produk Kami</h2>
</section>
<section>
  <h2>Tim Kami</h2>
</section>

---

<!-- ✗ SALAH: Menutup tag tidak sesuai urutan (nesting salah) -->
<div>
  <p>
    Teks
  </div>  <!-- ✗ div ditutup sebelum p! -->
</p>

<!-- ✓ BENAR: Tag yang dibuka terakhir harus ditutup pertama (LIFO) -->
<div>
  <p>
    Teks
  </p>   <!-- tutup p dulu -->
</div>  <!-- baru tutup div -->

---

<!-- ✗ SALAH: Atribut src/href dikosongkan atau salah format -->
<img src="" alt="Logo">          <!-- src kosong, gambar tidak muncul -->
<a href="#">Klik</a>             <!-- # saja = halaman tidak kemana-mana -->
<a href="www.google.com">Google</a>  <!-- tanpa https:// = relative path! -->

<!-- ✓ BENAR -->
<img src="/images/logo.png" alt="Logo Dibimbing">
<a href="#kontak">Ke Kontak</a>          <!-- anchor ke section -->
<a href="https://google.com">Google</a>  <!-- URL lengkap dengan https -->
```

---

## Exercise — Day-21

---

### Exercise: Company Homepage

```html
<!-- Buat file: homepage.html -->
<!-- Buat Company Homepage dengan struktur semantic:

Struktur:
  <header>
    - Logo (teks atau img)
    - <nav> dengan minimal 4 link

  <main>
    <section id="hero">
      - Heading H1 (tagline company)
      - Paragraf deskripsi
      - 2 tombol CTA (anchor)

    <section id="features">
      - H2 "Kenapa Pilih Kami?"
      - 3 <article> fitur (icon teks + deskripsi)

    <section id="stats">
      - H2 "Pencapaian Kami"
      - 3 stat (angka + label)

    <section id="team">
      - H2 "Tim Kami"
      - 3 anggota tim dengan gambar & nama

  <footer>
    - Copyright
    - Link sosial media

Requirement:
  ✓ Gunakan HANYA HTML (belum CSS)
  ✓ Semua semantic element yang tepat
  ✓ Semua gambar punya alt text
  ✓ Hierarki heading benar (H1 → H2 → H3)
  ✓ Navigation pakai <ul> + <li> + <a>
-->
```

---

## Rangkuman — Day-21

```
STRUKTUR DASAR:
  <!DOCTYPE html> → <html> → <head> + <body>
  <meta charset> → <meta viewport> → <title> → <link>

META TAGS:
  description  → tampil di hasil pencarian Google
  og:title/og:image → preview saat link dibagikan di sosmed
  favicon      → ikon di tab browser

SEMANTIC HTML:
  <header> <nav> <main> <section> <article> <aside> <footer>
  Penting untuk: Accessibility, SEO, Readability

BLOCK vs INLINE:
  Block: <div> <p> <h1-h6> <ul> <li> <section> dll.
  Inline: <span> <a> <strong> <em> <img> <input> dll.

TEXT:
  <h1>-<h6> → heading (H1 hanya satu!)
  <p> <strong> <em> <mark> <code> <blockquote>

PATH:
  https://...  → absolute (ke website lain)
  /path        → root-relative (dalam website, aman saat deploy)
  ./path atau ../path → relative (relatif dari file saat ini)

LINK & MEDIA:
  <a href="..."> → link, email, tel, anchor, download
  <img src="..." alt="..."> → wajib alt text!
  <video> <audio> → pakai <source> di dalam
  <iframe> → embed YouTube, Maps, dll.

KESALAHAN UMUM:
  ✗ <p> di dalam <p> atau block element di dalam <p>
  ✗ <br> untuk layout/spasi (pakai CSS margin/padding)
  ✗ Lebih dari satu <h1> per halaman
  ✗ Nesting tag tidak urut (buka div, tutup p duluan)
  ✗ href="www.google.com" tanpa https:// (jadi relative path!)
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
