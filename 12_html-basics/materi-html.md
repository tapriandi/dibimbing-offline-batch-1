# Constructing Web Pages with HTML & Mastering HTML Elements
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Intro: HTML & Cara Kerja Web (10 menit)
- Struktur Dasar & Semantic HTML (25 menit)
- Block vs Inline, Heading, Text Elements (20 menit)
- Hyperlinks & Media (15 menit)
- List, Table, Form & Input (30 menit)
- Praktik: Company Homepage + Contact Page (30 menit)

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

## List

---

### Unordered, Ordered, dan Description List

```html
<!-- Unordered List (bullet) -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Ordered List (angka) -->
<ol>
  <li>Pelajari HTML</li>
  <li>Pelajari CSS</li>
  <li>Pelajari JavaScript</li>
</ol>

<!-- Ordered dengan tipe berbeda -->
<ol type="A">  <!-- A, B, C... -->
  <li>Item A</li>
  <li>Item B</li>
</ol>

<ol type="i" start="3">  <!-- mulai dari iii -->
  <li>Item iii</li>
  <li>Item iv</li>
</ol>

<!-- Nested List -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Python</li>
    </ul>
  </li>
</ul>

<!-- Description List -->
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language — bahasa markup untuk web.</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets — untuk styling tampilan web.</dd>
</dl>
```

---

## Table

---

### Membuat Table yang Benar

```html
<table>
  <!-- Caption: judul tabel -->
  <caption>Data Siswa Bootcamp 2026</caption>

  <!-- thead: header baris -->
  <thead>
    <tr>
      <th scope="col">No</th>
      <th scope="col">Nama</th>
      <th scope="col">Nilai</th>
      <th scope="col">Grade</th>
    </tr>
  </thead>

  <!-- tbody: isi data -->
  <tbody>
    <tr>
      <td>1</td>
      <td>Andi Pratama</td>
      <td>92</td>
      <td>A</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Budi Santoso</td>
      <td>85</td>
      <td>B</td>
    </tr>
  </tbody>

  <!-- tfoot: total/summary -->
  <tfoot>
    <tr>
      <td colspan="2">Rata-rata</td>
      <td>88.5</td>
      <td>A</td>
    </tr>
  </tfoot>
</table>

<!-- Merge cell: colspan & rowspan -->
<table>
  <tr>
    <td colspan="2">Sel yang merge 2 kolom</td>
    <td>Kolom 3</td>
  </tr>
  <tr>
    <td rowspan="2">Sel yang merge 2 baris</td>
    <td>Baris 2, Kolom 2</td>
    <td>Baris 2, Kolom 3</td>
  </tr>
  <tr>
    <td>Baris 3, Kolom 2</td>
    <td>Baris 3, Kolom 3</td>
  </tr>
</table>
```

---

## Form & Input

---

### Struktur Form

```html
<form action="/submit" method="POST">
<!--         ↑                ↑
        Ke mana data dikirim  GET/POST -->

  <!-- Fieldset untuk mengelompokkan field -->
  <fieldset>
    <legend>Informasi Pribadi</legend>

    <!-- Label WAJIB untuk setiap input! -->
    <label for="nama">Nama Lengkap *</label>
    <input type="text" id="nama" name="nama"
           placeholder="Masukkan nama lengkap"
           required
           minlength="3">

    <label for="email">Email *</label>
    <input type="email" id="email" name="email"
           placeholder="nama@domain.com"
           required>

    <label for="phone">Nomor Telepon</label>
    <input type="tel" id="phone" name="phone"
           pattern="08[0-9]{8,11}"
           placeholder="08xxxxxxxxxx">

  </fieldset>

  <!-- Tombol submit -->
  <button type="submit">Kirim</button>
  <button type="reset">Reset Form</button>

</form>
```

---

### Jenis-Jenis Input

```html
<!-- Teks -->
<input type="text">       <!-- Teks bebas -->
<input type="email">      <!-- Validasi format email -->
<input type="password">   <!-- Teks tersembunyi -->
<input type="number" min="0" max="100">  <!-- Angka -->
<input type="tel">        <!-- Nomor telepon -->
<input type="url">        <!-- URL -->
<input type="search">     <!-- Search box -->

<!-- Tanggal & Waktu -->
<input type="date">       <!-- yyyy-mm-dd -->
<input type="time">       <!-- hh:mm -->
<input type="datetime-local">
<input type="month">
<input type="week">

<!-- Pilihan -->
<input type="checkbox" id="agree" name="agree">
<label for="agree">Saya setuju dengan syarat & ketentuan</label>

<input type="radio" id="pria" name="gender" value="pria">
<label for="pria">Pria</label>
<input type="radio" id="wanita" name="gender" value="wanita">
<label for="wanita">Wanita</label>

<!-- Dropdown -->
<label for="kota">Kota</label>
<select id="kota" name="kota">
  <option value="">-- Pilih Kota --</option>
  <optgroup label="Pulau Jawa">
    <option value="jakarta">Jakarta</option>
    <option value="bandung">Bandung</option>
  </optgroup>
  <optgroup label="Pulau Sumatera">
    <option value="medan">Medan</option>
  </optgroup>
</select>

<!-- Textarea -->
<label for="pesan">Pesan</label>
<textarea id="pesan" name="pesan" rows="5" cols="40"
          placeholder="Tuliskan pesan kamu..."></textarea>

<!-- File upload -->
<input type="file" accept=".pdf,.jpg,.png" multiple>

<!-- Range slider -->
<input type="range" min="0" max="100" value="50" step="5">

<!-- Color picker -->
<input type="color" value="#3B82F6">

<!-- Hidden (tidak tampil, kirim data tersembunyi) -->
<input type="hidden" name="userId" value="123">
```

---

### Atribut Form yang Penting

```html
<!-- required: wajib diisi -->
<input type="text" required>

<!-- placeholder: teks panduan (BUKAN pengganti label!) -->
<input type="email" placeholder="nama@domain.com">

<!-- value: nilai awal/default -->
<input type="text" value="Andi">

<!-- disabled: tidak bisa diinteraksi -->
<input type="text" disabled>

<!-- readonly: bisa dibaca, tidak bisa diubah -->
<input type="text" value="ID-001" readonly>

<!-- autofocus: otomatis fokus saat halaman load -->
<input type="search" autofocus>

<!-- autocomplete -->
<input type="email" autocomplete="email">

<!-- min, max, step untuk number/range -->
<input type="number" min="1" max="10" step="1">

<!-- minlength, maxlength untuk text -->
<input type="text" minlength="3" maxlength="50">

<!-- pattern: validasi dengan regex -->
<input type="tel" pattern="08[0-9]{8,11}"
       title="Nomor harus dimulai 08 dan 10-13 digit">

<!-- multiple: untuk file & email -->
<input type="email" multiple>
<input type="file" multiple>
```

---

## Exercise — Praktik

---

### Exercise 1: Company Homepage (Day-21)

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

### Exercise 2: Contact Us Page & Client Table (Day-22)

```html
<!-- Buat file: contact.html -->

<!-- BAGIAN 1: Form Kontak -->
<!-- Buat form dengan field:
  - Nama Lengkap (text, required)
  - Email (email, required)
  - Nomor Telepon (tel)
  - Subjek: dropdown (Pertanyaan Umum / Demo Produk / Keluhan / Lainnya)
  - Pesan (textarea, required, rows=6)
  - Upload Attachment (file, accept PDF/image)
  - Tombol Kirim + Reset
  - Semua required field ditandai *
-->

<!-- BAGIAN 2: Tabel Client -->
<!-- Buat tabel data client dengan:
  Kolom: No | Nama Client | Industri | Kota | Bergabung | Status

  Data minimal 5 baris.
  Gunakan: caption, thead, tbody, tfoot
  tfoot: total client aktif
  Merge cell untuk industri yang sama (rowspan)
-->
```

---

## Rangkuman — Summary

```
STRUKTUR DASAR:
  <!DOCTYPE html> → <html> → <head> + <body>
  <meta charset> → <meta viewport> → <title> → <link>

SEMANTIC HTML:
  <header> <nav> <main> <section> <article> <aside> <footer>
  Penting untuk: Accessibility, SEO, Readability

BLOCK vs INLINE:
  Block: <div> <p> <h1-h6> <ul> <li> <section> dll.
  Inline: <span> <a> <strong> <em> <img> <input> dll.

TEXT:
  <h1>-<h6> → heading (H1 hanya satu!)
  <p> <strong> <em> <mark> <code> <blockquote>

LINK & MEDIA:
  <a href="..."> → link, email, tel, anchor, download
  <img src="..." alt="..."> → wajib alt text!
  <video> <audio> → pakai <source> di dalam
  <iframe> → embed YouTube, Maps, dll.

LIST:
  <ul> → unordered (bullet)
  <ol> → ordered (angka/huruf)
  <dl><dt><dd> → description list

TABLE:
  <table> <caption> <thead> <tbody> <tfoot>
  <tr> <th scope="col/row"> <td>
  colspan / rowspan untuk merge cell

FORM:
  <form action method> → <fieldset> <legend>
  <label for="id"> ← wajib untuk setiap input!
  <input type="text/email/password/number/tel/...">
  <select> <option> → dropdown
  <textarea> → multi-line
  Atribut: required, placeholder, min/max, pattern
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
