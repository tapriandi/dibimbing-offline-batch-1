# Mastering HTML Elements — Ringkas + Analogi
### Day 23 | Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Hari Ini

- List — ul, ol, dl
- Table — struktur, colspan, rowspan
- Form & Input — jenis input + atribut penting
- GET vs POST
- Kesalahan Umum Form
- HTML Entities
- Accessibility Dasar

---

## 1. List

> **Analogi:** Bayangkan tiga jenis daftar yang kamu buat di kehidupan sehari-hari:
> - **`<ul>`** = Daftar belanjaan — urutannya tidak penting, bisa beli mana dulu
> - **`<ol>`** = Resep masakan — langkahnya harus berurutan, tidak bisa diacak
> - **`<dl>`** = Label kemasan obat — ada istilah (nama bahan) + penjelasannya

```html
<!-- ul: urutan TIDAK penting (bullet) -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- ol: urutan PENTING (angka) -->
<ol>
  <li>Pelajari HTML</li>
  <li>Pelajari CSS</li>
  <li>Pelajari JavaScript</li>
</ol>

<!-- ol dengan tipe & start berbeda -->
<ol type="A">          <!-- A, B, C... -->
<ol type="i" start="3"> <!-- iii, iv, v... -->

<!-- Nested list -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
</ul>

<!-- dl: istilah + definisi -->
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language — bahasa markup untuk web.</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets — untuk styling tampilan web.</dd>
</dl>
```

**Kapan pakai yang mana?**

| Tag | Pakai saat... | Contoh |
|-----|--------------|--------|
| `<ul>` | Urutan tidak penting | Menu navigasi, daftar fitur |
| `<ol>` | Urutan penting | Langkah tutorial, ranking |
| `<dl>` | Ada pasangan istilah & definisi | Glossary, FAQ, spesifikasi |

---

## 2. Table

> **Analogi:** Table HTML = spreadsheet Excel yang dipasang ke halaman web.
> Setiap baris (`<tr>`) = row Excel. Setiap sel (`<td>`) = cell Excel.
>
> - **`colspan="2"`** = robohkan tembok ke kanan — satu sel menempati 2 kolom
> - **`rowspan="2"`** = robohkan tembok ke bawah — satu sel menempati 2 baris

### Struktur Table yang Benar

```html
<table>
  <caption>Data Siswa Bootcamp 2026</caption>

  <thead>                          <!-- baris header -->
    <tr>
      <th scope="col">No</th>
      <th scope="col">Nama</th>
      <th scope="col">Nilai</th>
    </tr>
  </thead>

  <tbody>                          <!-- isi data -->
    <tr>
      <td>1</td>
      <td>Andi Pratama</td>
      <td>92</td>
    </tr>
  </tbody>

  <tfoot>                          <!-- total / summary -->
    <tr>
      <td colspan="2">Rata-rata</td>
      <td>92</td>
    </tr>
  </tfoot>
</table>
```

### Merge Cell

```
colspan="2" — gabung ke KANAN:
  ┌─────────────────────┬───────────┐
  │  Sel merge 2 kolom  │  Kolom 3  │
  ├──────────┬──────────┼───────────┤
  │ Kolom 1  │ Kolom 2  │  Kolom 3  │
  └──────────┴──────────┴───────────┘

rowspan="2" — gabung ke BAWAH:
  ┌──────────┬──────────┬───────────┐
  │          │ Baris 1  │ Baris 1   │
  │ Merge    │ Kolom 2  │ Kolom 3   │
  │ 2 baris  ├──────────┼───────────┤
  │          │ Baris 2  │ Baris 2   │
  └──────────┴──────────┴───────────┘
```

```html
<td colspan="2">Sel merge 2 kolom ke kanan</td>
<td rowspan="2">Sel merge 2 baris ke bawah</td>
```

**Aturan:** Saat pakai `rowspan`, baris berikutnya cukup punya kolom sisanya saja.

**Gunakan table untuk:** data tabular, jadwal, perbandingan harga
**JANGAN untuk:** layout halaman (pakai CSS Flexbox/Grid)

---

## 3. Form & Input

> **Analogi:** Form HTML = formulir pendaftaran di kantor atau bank.
> - Setiap kotak isian = `<input>`
> - Label di sebelah kotak = `<label>` (wajib ada!)
> - Tombol "Kirim" = `<button type="submit">`
> - Kelompok pertanyaan = `<fieldset>` + `<legend>`

### Struktur Dasar Form

```html
<form action="/submit" method="POST">
  <fieldset>
    <legend>Informasi Pribadi</legend>

    <label for="nama">Nama Lengkap *</label>
    <input type="text" id="nama" name="nama"
           placeholder="Masukkan nama lengkap"
           required minlength="3">

    <label for="email">Email *</label>
    <input type="email" id="email" name="email" required>
  </fieldset>

  <button type="submit">Kirim</button>
  <button type="reset">Reset Form</button>
</form>
```

### Jenis-Jenis Input

```html
<!-- Teks -->
<input type="text">            <!-- teks bebas -->
<input type="email">           <!-- validasi format email -->
<input type="password">        <!-- teks tersembunyi -->
<input type="number" min="0" max="100">
<input type="tel">             <!-- nomor telepon -->
<input type="url">             <!-- URL -->

<!-- Tanggal & Waktu -->
<input type="date">            <!-- yyyy-mm-dd -->
<input type="time">            <!-- hh:mm -->
<input type="datetime-local">

<!-- Pilihan -->
<input type="checkbox" id="agree" name="agree">
<label for="agree">Saya setuju</label>

<input type="radio" id="pria" name="gender" value="pria">
<label for="pria">Pria</label>
<input type="radio" id="wanita" name="gender" value="wanita">
<label for="wanita">Wanita</label>

<!-- Dropdown -->
<select id="kota" name="kota">
  <option value="">-- Pilih Kota --</option>
  <optgroup label="Pulau Jawa">
    <option value="jakarta">Jakarta</option>
    <option value="bandung">Bandung</option>
  </optgroup>
</select>

<!-- Textarea -->
<textarea id="pesan" name="pesan" rows="5" 
    placeholder="Tulis pesan..."></textarea>

<!-- File upload -->
<input type="file" accept=".pdf,.jpg,.png" multiple>

<!-- Hidden (data tersembunyi, tetap terkirim) -->
<input type="hidden" name="userId" value="123">
```

### Atribut Input Penting

| Atribut | Fungsi | Contoh |
|---------|--------|--------|
| `required` | Wajib diisi | `required` |
| `placeholder` | Teks panduan (bukan pengganti label!) | `placeholder="08xx..."` |
| `value` | Nilai awal/default | `value="Andi"` |
| `disabled` | Tidak bisa diinteraksi | `disabled` |
| `readonly` | Bisa dibaca, tidak bisa diubah | `readonly` |
| `min` / `max` | Batas nilai (number/date) | `min="1" max="100"` |
| `minlength` / `maxlength` | Batas panjang teks | `minlength="3"` |
| `pattern` | Validasi dengan regex | `pattern="08[0-9]{8,11}"` |
| `autofocus` | Otomatis fokus saat halaman load | `autofocus` |

### GET vs POST

> **Analogi:**
> - **GET** = kartu pos — isi pesannya terlihat semua orang (tampil di URL)
> - **POST** = amplop tertutup — isi pesan hanya diketahui pengirim & penerima

```
GET  → data di URL: /search?q=html&page=1
       Pakai untuk: pencarian, filter, halaman yang bisa di-bookmark
       JANGAN untuk: password, data sensitif

POST → data di body request (tidak tampil di URL)
       Pakai untuk: login, register, form kontak, upload file
```

```html
<form action="/search" method="GET">   <!-- form pencarian ✓ -->
<form action="/login"  method="POST">  <!-- form login ✓ -->
```

---

## 4. Kesalahan Umum Form

```html
<!-- ✗ Input tanpa label -->
<input type="text" placeholder="Nama">

<!-- ✓ Benar -->
<label for="nama">Nama</label>
<input type="text" id="nama" placeholder="Masukkan nama">

---

<!-- ✗ for dan id tidak cocok -->
<label for="email">Email</label>
<input type="email" id="emailUser">  <!-- klik label tidak fokus ke input! -->

<!-- ✓ Benar: harus sama persis -->
<label for="email">Email</label>
<input type="email" id="email">

---

<!-- ✗ Input tanpa name (data tidak terkirim ke server!) -->
<input type="text" id="kota">

<!-- ✓ Benar -->
<input type="text" id="kota" name="kota">

---

<!-- ✗ Radio button dengan name berbeda (bisa dipilih keduanya!) -->
<input type="radio" name="jenis_kelamin" value="pria">
<input type="radio" name="gender"        value="wanita">

<!-- ✓ Benar: satu grup radio harus name yang sama -->
<input type="radio" name="gender" value="pria">
<input type="radio" name="gender" value="wanita">

---

<!-- ✗ Form login tanpa method="POST" (password tampil di URL!) -->
<form action="/login">
  <input type="password" name="pass">
</form>

<!-- ✓ Benar -->
<form action="/login" method="POST">
  <input type="password" name="pass">
</form>
```

---

## 5. HTML Entities

Karakter yang dipakai sebagai sintaks HTML tidak bisa langsung ditulis — harus pakai **entity code**.

```
Karakter Sintaks:
  &lt;    →  <        &gt;    →  >
  &amp;   →  &        &quot;  →  "

Spasi & Tipografi:
  &nbsp;  →  (spasi non-breaking)
  &mdash; →  —        &hellip;→  …

Simbol Umum:
  &copy;  →  ©        &reg;   →  ®
  &trade; →  ™        &euro;  →  €

Matematika:
  &times; →  ×        &divide;→  ÷
  &ne;    →  ≠        &le;    →  ≤
```

**Contoh nyata:**

```html
<!-- Tampilkan kode HTML di halaman -->
<p>Tag <code>&lt;div&gt;</code> adalah block element.</p>

<!-- Footer copyright -->
<p>&copy; 2026 Dibimbing.id. All rights reserved.</p>

<!-- Em dash penjelas -->
<p>JavaScript &mdash; bahasa pemrograman web &mdash; berjalan di browser.</p>
```

---

## 6. Accessibility Dasar

> **Analogi:** Bayangkan gedung mewah yang tidak punya lift, ramp, atau tanda braille.
> Secara fisik bagus — tapi jutaan orang tidak bisa masuk.
> Website tanpa accessibility = sama persis.
>
> 15% populasi dunia hidup dengan disabilitas.
> Membuat website accessible bukan charity — itu standar profesional.

### Alt Text

```html
<!-- ✗ Salah: tidak deskriptif -->
<img src="grafik.png" alt="gambar">

<!-- ✓ Benar: deskriptif dan informatif -->
<img src="grafik.png" alt="Grafik penjualan Q1 2026: naik 35% dari bulan sebelumnya">

<!-- Gambar dekoratif: alt="" (kosong, bukan dihapus!) -->
<img src="divider.svg" alt="">
```

### ARIA

```html
<!-- aria-label: beri label elemen yang tidak punya teks terlihat -->
<button aria-label="Tutup dialog">
  <img src="close.svg" alt="">
</button>

<!-- aria-describedby: deskripsi tambahan untuk input -->
<label for="password">Password</label>
<input type="password" id="password" aria-describedby="hint">
<p id="hint">Minimal 8 karakter, harus ada huruf besar dan angka.</p>

<!-- aria-hidden: sembunyikan elemen dekoratif dari screen reader -->
<span aria-hidden="true">★★★★☆</span>
<span class="sr-only">Rating: 4 dari 5 bintang</span>
```

### Navigasi Keyboard

```html
<!-- Elemen yang bisa difokus dengan Tab secara default: -->
<a href="...">  <button>  <input>  <select>  <textarea>

<!-- tabindex="0": buat elemen biasa bisa difokus via Tab -->
<div tabindex="0" role="button">Klik saya</div>

<!-- tabindex="-1": bisa difokus via JS, tidak via Tab -->
<div tabindex="-1" id="dialog">...</div>

<!-- JANGAN pakai tabindex > 0 — merusak urutan navigasi alami -->
```

### Checklist Accessibility

```
WAJIB (Level A):
  ✓ Semua <img> punya alt (boleh "" untuk dekoratif)
  ✓ Semua <input> punya <label> yang terhubung
  ✓ Hierarki heading benar: H1 → H2 → H3
  ✓ Link punya teks deskriptif (bukan "klik di sini")
  ✓ Halaman punya <title> yang bermakna

DISARANKAN (Level AA):
  ✓ Kontras warna cukup (4.5:1 untuk teks normal)
  ✓ Semua fungsi bisa diakses via keyboard
  ✓ Error form dijelaskan, bukan hanya warna merah
  ✓ Focus indicator terlihat (jangan hapus outline CSS!)
```

---

## Rangkuman Cepat

```
LIST:
  <ul>  → daftar tanpa urutan (bullet)
  <ol>  → daftar berurutan (angka/huruf)
  <dl>  → istilah + definisi

TABLE:
  <table> → <caption> → <thead> → <tbody> → <tfoot>
  colspan → merge ke kanan   |   rowspan → merge ke bawah
  ⚠ Hanya untuk data tabular, bukan untuk layout!

FORM:
  <form action method> → <fieldset> <legend>
  <label for="id"> ← WAJIB untuk setiap input!
  Atribut: required, placeholder, min/max, pattern, disabled, readonly
  GET = data di URL | POST = data tersembunyi di body

KESALAHAN UMUM:
  ✗ Input tanpa label  ✗ for ≠ id  ✗ Input tanpa name
  ✗ Radio beda name    ✗ Form login tanpa method="POST"

ENTITIES:
  &lt; &gt; &amp; → < > &  |  &nbsp; → spasi  |  &copy; → ©

ACCESSIBILITY:
  alt="" → wajib di semua <img>
  <label> → wajib untuk semua <input>
  aria-label → label untuk elemen tanpa teks terlihat
  tabindex → atur fokus keyboard (jangan > 0)
```

---

## Exercise — Day-22

Buat file `contact.html`:

**Bagian 1 — Form Kontak:**
- Nama Lengkap (text, required)
- Email (email, required)
- Nomor Telepon (tel)
- Subjek: dropdown (Pertanyaan Umum / Demo Produk / Keluhan / Lainnya)
- Pesan (textarea, required, rows=6)
- Upload Attachment (file, accept PDF/image)
- Tombol Kirim + Reset

**Bagian 2 — Tabel Client:**
- Kolom: No | Nama Client | Industri | Kota | Bergabung | Status
- Minimal 5 baris data
- Gunakan: caption, thead, tbody, tfoot
- tfoot: total client aktif
- Merge cell untuk industri yang sama (rowspan)

---

## Ada Pertanyaan?

---

## Terima Kasih.
