# Mastering HTML Elements
### Day 23 | Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Hari Ini (Day-22)

- Review Day-21: Semantic HTML & Media (10 menit)
- List — ul, ol, dl (15 menit)
- Table — thead, tbody, tfoot, colspan/rowspan (20 menit)
- Form & Input — semua jenis + atribut penting (25 menit)
- Kesalahan Umum Form (10 menit)
- HTML Entities — karakter khusus (10 menit)
- Accessibility Dasar — aria, alt, keyboard nav (20 menit)
- Praktik: Contact Page + Client Table (30 menit)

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

### Kapan Pakai List Mana?

```
<ul>  → Urutan tidak penting
        Contoh: daftar fitur, menu navigasi, daftar bahan

<ol>  → Urutan penting
        Contoh: langkah tutorial, ranking, instruksi

<dl>  → Pasangan istilah & definisi
        Contoh: glossary, FAQ, spesifikasi produk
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
```

---

### Merge Cell: colspan & rowspan

```html
<!-- colspan: merge ke kanan (gabung kolom) -->
<table>
  <tr>
    <td colspan="2">Sel yang merge 2 kolom</td>
    <td>Kolom 3</td>
  </tr>
  <tr>
    <td>Kolom 1</td>
    <td>Kolom 2</td>
    <td>Kolom 3</td>
  </tr>
</table>

<!-- rowspan: merge ke bawah (gabung baris) -->
<table>
  <tr>
    <td rowspan="2">Sel yang merge 2 baris</td>
    <td>Baris 1, Kolom 2</td>
    <td>Baris 1, Kolom 3</td>
  </tr>
  <tr>
    <!-- kolom 1 sudah diisi rowspan di atas -->
    <td>Baris 2, Kolom 2</td>
    <td>Baris 2, Kolom 3</td>
  </tr>
</table>
```

```
VISUALISASI colspan="2":
  ┌─────────────────────┬───────────┐
  │  Merge 2 kolom      │  Kolom 3  │
  ├──────────┬──────────┼───────────┤
  │ Kolom 1  │ Kolom 2  │  Kolom 3  │
  └──────────┴──────────┴───────────┘

VISUALISASI rowspan="2":
  ┌──────────┬──────────┬───────────┐
  │          │ Baris 1, │ Baris 1,  │
  │ Merge    │ Kolom 2  │ Kolom 3   │
  │ 2 baris  ├──────────┼───────────┤
  │          │ Baris 2, │ Baris 2,  │
  │          │ Kolom 2  │ Kolom 3   │
  └──────────┴──────────┴───────────┘
```

---

### Kapan Pakai Table?

```
GUNAKAN TABLE untuk:
  ✓ Data tabular (spreadsheet-like)
  ✓ Jadwal, kalender
  ✓ Perbandingan produk / harga
  ✓ Laporan dengan baris & kolom

JANGAN GUNAKAN TABLE untuk:
  ✗ Layout halaman (pakai CSS Flexbox/Grid)
  ✗ Menampung gambar berdampingan
  ✗ Navigasi menu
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

### GET vs POST — Kapan Pakai Mana?

```
GET:
  - Data dikirim via URL: /search?q=html&page=1
  - Cocok untuk: pencarian, filter, halaman yang bisa di-bookmark
  - TIDAK untuk: password, data sensitif

POST:
  - Data dikirim di body request (tidak tampil di URL)
  - Cocok untuk: login, register, kirim form kontak
  - GUNAKAN untuk: data sensitif, file upload

CONTOH:
  <form action="/search" method="GET">   ← form pencarian
  <form action="/login"  method="POST">  ← form login
```

---

## Kesalahan Umum Form

---

### Common Mistakes yang Sering Terjadi

```html
<!-- ✗ SALAH: Input tanpa label -->
<input type="text" placeholder="Nama">
<!-- placeholder bukan pengganti label — screen reader tidak bisa baca -->

<!-- ✓ BENAR -->
<label for="nama">Nama</label>
<input type="text" id="nama" placeholder="Masukkan nama">

---

<!-- ✗ SALAH: Label for tidak cocok dengan id input -->
<label for="email">Email</label>
<input type="email" id="emailUser">  <!-- id beda! klik label tidak fokus ke input -->

<!-- ✓ BENAR: for dan id harus sama persis -->
<label for="email">Email</label>
<input type="email" id="email">

---

<!-- ✗ SALAH: Input tanpa atribut name -->
<input type="text" id="kota">
<!-- Data tidak akan terkirim ke server karena tidak ada name! -->

<!-- ✓ BENAR -->
<input type="text" id="kota" name="kota">

---

<!-- ✗ SALAH: Radio button dengan name berbeda -->
<input type="radio" name="jenis_kelamin" value="pria">  Pria
<input type="radio" name="gender" value="wanita">       Wanita
<!-- Beda name = tidak saling exclusive, bisa dipilih keduanya! -->

<!-- ✓ BENAR: Semua radio dalam satu grup harus name yang sama -->
<input type="radio" name="gender" value="pria">   Pria
<input type="radio" name="gender" value="wanita"> Wanita

---

<!-- ✗ SALAH: Button di dalam <a> -->
<a href="/submit">
  <button type="submit">Kirim</button>
</a>
<!-- Tidak valid secara HTML — interactive element tidak boleh di dalam <a> -->

<!-- ✓ BENAR: Gunakan button di dalam form, atau <a> styling seperti button -->
<button type="submit">Kirim</button>

---

<!-- ✗ SALAH: Form tanpa method (default ke GET) -->
<form action="/login">
  <input type="password" name="pass">
  <!-- Password akan tampil di URL! -->
</form>

<!-- ✓ BENAR: Login selalu POST -->
<form action="/login" method="POST">
  <input type="password" name="pass">
</form>
```

---

## HTML Entities

---

### Karakter Khusus dengan HTML Entities

Beberapa karakter tidak bisa langsung ditulis di HTML karena sudah dipakai sebagai sintaks (seperti `<` dan `>`). Gunakan **entity** sebagai gantinya.

```html
<!-- Karakter yang konflik dengan sintaks HTML -->
&lt;    →  <   (less than)
&gt;    →  >   (greater than)
&amp;   →  &   (ampersand)
&quot;  →  "   (double quote)
&apos;  →  '   (apostrophe)

<!-- Spasi & tipografi -->
&nbsp;  →  non-breaking space (spasi yang tidak bisa diputus)
&mdash; →  —   (em dash, tanda pisah panjang)
&ndash; →  –   (en dash, tanda pisah pendek)
&hellip;→  …   (ellipsis / titik tiga)

<!-- Simbol umum -->
&copy;  →  ©   (copyright)
&reg;   →  ®   (registered trademark)
&trade; →  ™   (trademark)
&euro;  →  €   (Euro)
&pound; →  £   (Pound Sterling)

<!-- Matematika -->
&times; →  ×   (perkalian)
&divide;→  ÷   (pembagian)
&plusmn;→  ±   (plus minus)
&ne;    →  ≠   (not equal)
&le;    →  ≤   (less than or equal)
&ge;    →  ≥   (greater than or equal)
```

**Contoh penggunaan nyata:**

```html
<!-- Menampilkan kode HTML di dalam halaman -->
<p>Tag <code>&lt;div&gt;</code> adalah block element.</p>
<!-- Render: Tag <div> adalah block element. -->

<!-- Copyright di footer -->
<footer>
  <p>&copy; 2026 Dibimbing.id. All rights reserved.</p>
</footer>

<!-- Non-breaking space: nama tidak terpotong di ujung baris -->
<p>Hubungi&nbsp;Kami</p>

<!-- Em dash untuk kalimat penjelas -->
<p>JavaScript &mdash; bahasa pemrograman web &mdash; berjalan di browser.</p>
```

---

## Accessibility Dasar

---

### Kenapa Accessibility Penting?

```
FAKTA:
  - 15% populasi dunia hidup dengan disabilitas
  - Screen reader (NVDA, VoiceOver) membaca HTML untuk tunanetra
  - Google menggunakan accessibility signal untuk SEO ranking
  - Di beberapa negara, website tidak accessible bisa dituntut hukum

SIAPA YANG TERBANTU?
  - Tunanetra / low-vision  → screen reader
  - Pengguna keyboard-only  → tab navigation
  - Pengguna mobile         → touch target yang cukup besar
  - Semua orang             → struktur yang jelas = UX yang lebih baik
```

---

### Alt Text yang Bermakna

```html
<!-- ✗ SALAH: Alt kosong untuk gambar informatif -->
<img src="grafik-penjualan.png" alt="">

<!-- ✗ SALAH: Alt yang tidak deskriptif -->
<img src="grafik-penjualan.png" alt="gambar">
<img src="foto-tim.jpg" alt="foto">

<!-- ✓ BENAR: Deskriptif dan informatif -->
<img src="grafik-penjualan.png" alt="Grafik penjualan Q1 2026: naik 35% dari bulan sebelumnya">
<img src="foto-tim.jpg" alt="Tim developer Dibimbing — 8 orang berfoto di depan kantor">

<!-- PENGECUALIAN: Gambar dekoratif murni → alt="" (kosong, bukan tanpa alt!) -->
<img src="divider-wave.svg" alt="">
<!-- Screen reader akan skip gambar ini sepenuhnya -->
```

---

### ARIA — Accessible Rich Internet Applications

```html
<!-- aria-label: beri label pada elemen yang tidak punya teks terlihat -->
<button aria-label="Tutup dialog">
  <img src="close-icon.svg" alt="">
</button>
<!-- Screen reader: "Tutup dialog, tombol" — bukan hanya "tombol" -->

<!-- aria-labelledby: tunjuk elemen lain sebagai label -->
<h2 id="judul-form">Form Pendaftaran</h2>
<form aria-labelledby="judul-form">
  <!-- Screen reader tahu form ini bernama "Form Pendaftaran" -->
</form>

<!-- aria-describedby: deskripsi tambahan untuk input -->
<label for="password">Password</label>
<input type="password" id="password" aria-describedby="password-hint">
<p id="password-hint">Minimal 8 karakter, harus ada huruf besar dan angka.</p>

<!-- aria-required: untuk input yang wajib (selain atribut required) -->
<input type="text" aria-required="true" required>

<!-- aria-invalid: tandai input yang salah -->
<input type="email" aria-invalid="true">
<!-- Gunakan via JavaScript setelah validasi gagal -->

<!-- aria-hidden: sembunyikan elemen dekoratif dari screen reader -->
<span aria-hidden="true">★★★★☆</span>
<span class="sr-only">Rating: 4 dari 5 bintang</span>
```

---

### Navigasi Keyboard & Tab Order

```html
<!-- Semua elemen ini bisa difokus dengan Tab secara default: -->
<a href="...">Link</a>
<button>Tombol</button>
<input> <select> <textarea>

<!-- tabindex="0": buat elemen non-interaktif bisa difokus -->
<div tabindex="0" role="button">Klik saya</div>

<!-- tabindex="-1": bisa difokus via JS, tapi tidak via Tab keyboard -->
<div tabindex="-1" id="dialog">...</div>
<!-- Berguna untuk modal/dialog yang difokus saat dibuka -->

<!-- JANGAN gunakan tabindex > 0 — merusak urutan navigasi alami -->
<input tabindex="3">  <!-- ✗ Jangan! -->

<!-- role: beri tahu screen reader fungsi elemen -->
<div role="navigation" aria-label="Menu utama">...</div>
<div role="alert">Terjadi kesalahan pada form.</div>
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title">...</div>
```

---

### Checklist Accessibility Cepat

```
WAJIB (Level A — standar minimum):
  ✓ Semua <img> punya alt (boleh kosong untuk dekoratif)
  ✓ Semua <input> punya <label> yang terhubung
  ✓ Hierarki heading benar (H1 → H2 → H3)
  ✓ Link punya teks yang deskriptif (bukan "klik di sini")
  ✓ Halaman punya <title> yang bermakna

DISARANKAN (Level AA — standar industri):
  ✓ Kontras warna cukup (4.5:1 untuk teks normal)
  ✓ Semua fungsi bisa diakses dengan keyboard
  ✓ Error form dijelaskan, bukan hanya ditandai warna merah
  ✓ Focus indicator terlihat (jangan hilangkan outline CSS!)
```

---

## Exercise — Day-22

---

### Exercise: Contact Us Page & Client Table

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

## Rangkuman — Day-22

```
LIST:
  <ul> → unordered (bullet) — urutan tidak penting
  <ol> → ordered (angka/huruf) — urutan penting
  <dl><dt><dd> → description list (istilah + definisi)

TABLE:
  <table> <caption> <thead> <tbody> <tfoot>
  <tr> <th scope="col/row"> <td>
  colspan → merge ke kanan (gabung kolom)
  rowspan → merge ke bawah (gabung baris)
  Pakai untuk DATA TABULAR, bukan untuk layout!

FORM:
  <form action method> → <fieldset> <legend>
  <label for="id"> ← wajib untuk setiap input!
  <input type="text/email/password/number/tel/...">
  <select> <optgroup> <option> → dropdown
  <textarea> → multi-line teks
  Atribut: required, placeholder, min/max, pattern, disabled, readonly

GET vs POST:
  GET  → data di URL, untuk pencarian/filter
  POST → data di body, untuk login/register/form sensitif

KESALAHAN UMUM FORM:
  ✗ Input tanpa label (atau for/id tidak cocok)
  ✗ Input tanpa name (data tidak terkirim ke server)
  ✗ Radio button beda name (tidak saling exclusive)
  ✗ Button di dalam <a>
  ✗ Form login/password tanpa method="POST"

HTML ENTITIES:
  &lt; &gt; &amp; → < > &   (karakter sintaks HTML)
  &nbsp;          → spasi non-breaking
  &copy; &mdash;  → © —    (simbol umum)

ACCESSIBILITY:
  alt=""     → wajib di semua <img> (kosong untuk dekoratif)
  <label>    → wajib untuk semua <input>
  aria-label → beri label elemen tanpa teks terlihat
  tabindex   → atur urutan fokus keyboard (jangan > 0)
  role       → beri tahu screen reader fungsi elemen
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
