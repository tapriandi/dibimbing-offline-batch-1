# Assignment Guidance
## Live Coding Test — Easy JavaScript (8 Soal)
### Batch 1 | Bootcamp Full Stack Web Developer

---

## Objectives

Setelah menyelesaikan assignment ini, peserta diharapkan mampu:

1. Mengimplementasikan **manipulasi string** secara manual menggunakan karakter-per-karakter, charCodeAt, dan two-pointer tanpa bergantung pada built-in method tinggi
2. Menyelesaikan **masalah angka dan format** dengan logika aritmatika langsung (modulo, Math.round, String())
3. Menggunakan **loop manual** (for, while, for...of) sebagai pengganti .map(), .filter(), .reduce()
4. Menerapkan **rekursi** untuk menyelesaikan masalah array bersarang yang tidak bisa diselesaikan dengan loop biasa
5. Merancang **Class JavaScript** dengan private field, method chaining, dan getter sesuai prinsip OOP
6. Melatih **kemampuan berpikir algoritmik** — sebuah skill yang dinilai di technical interview

---

## Deskripsi Assignment

Assignment ini adalah **Live Coding Test** yang dikerjakan secara **real-time di kelas** selama **120 menit**.

Kamu akan mengerjakan **8 soal JavaScript** yang dibagi ke dalam 3 bagian:

| Bagian | Topik | Soal | Jumlah |
|--------|-------|------|--------|
| Bagian 1 | String & Number | 1, 2, 3, 4, 5 | 5 soal |
| Bagian 2 | Array & Object | 6, 7 | 2 soal |
| Bagian 3 | Class & OOP | 8 | 1 soal |

Setiap soal sudah disertakan **template kode** dan **test case** yang harus lolos semua. Kamu menulis kode di dalam template yang tersedia, lalu menjalankan test case untuk memverifikasi hasilnya.

> **Aturan penting:** Kamu **tidak boleh** menggunakan built-in method tingkat tinggi seperti `.reverse()`, `.flat()`, `.filter()`, `.reduce()`, `.map()`, dan sejenisnya. Tujuannya adalah melatih logika algoritmik — kemampuan yang paling sering diuji di technical interview.

---

## Detail Assignment

### Bagian 1 — String & Number (Soal 1–5)

**Soal 1 | Balik Kata** *(12 menit)*
- Fungsi `reverseWords(sentence)` yang membalik urutan kata dalam kalimat
- Harus menangani spasi berlebih di awal, akhir, maupun antar kata
- Teknik: `.trim()` → `.split(" ")` → buang elemen kosong → **two-pointer swap manual**
- Dilarang: `.reverse()`

**Soal 2 | Cek Palindrome** *(12 menit)*
- Fungsi `isPalindrome(str)` yang mengecek apakah string adalah palindrome
- Abaikan non-alfanumerik, case-insensitive
- Teknik: `charCodeAt()` untuk saring karakter valid (ASCII 97–122 dan 48–57) → **two-pointer tanpa membalik string**
- Dilarang: `.reverse()`, `.filter()`

**Soal 3 | Format Angka ke Rupiah** *(15 menit)*
- Fungsi `toRupiah(amount)` yang mengubah angka menjadi format `"Rp1.500.000,00"`
- Tangani angka negatif dan desimal
- Teknik: `Math.round(amount * 100)` untuk hindari floating point → **loop manual untuk pemisah ribuan**
- Dilarang: `.toLocaleString()`, `Intl.NumberFormat`, `.toFixed()`

**Soal 4 | Hitung Frekuensi Kata** *(12 menit)*
- Fungsi `wordCount(text)` yang menghitung frekuensi kemunculan setiap kata
- Bersihkan tanda baca yang menempel di awal/akhir kata
- Teknik: `charCodeAt()` untuk validasi karakter → **loop dua arah dari ujung token**
- Dilarang: `.replace()` dengan regex, `.match()`, `.filter()`

**Soal 5 | FizzBuzz Plus** *(10 menit)*
- Fungsi `fizzBuzzPlus(n)` yang mengembalikan array 1–n dengan aturan Fizz/Buzz/7
- Urutan pengecekan penting: 15 → 3 → 5 → cek 7
- Teknik: `for` loop biasa + `if-else` bertingkat + `String(val) + "!"`
- Dilarang: `.map()`, `.filter()`

---

### Bagian 2 — Array & Object (Soal 6–7)

**Soal 6 | Flatten Array** *(15 menit)*
- Fungsi `flattenArray(arr)` yang meratakan array bersarang ke satu level tanpa batas kedalaman
- Teknik: **rekursi** + `Array.isArray()` + `.push()` satu per satu
- Dilarang: `.flat()`, `.flatMap()`, `.reduce()`

**Soal 7 | Group By** *(15 menit)*
- Fungsi `groupBy(arr, key)` yang mengelompokkan array of objects berdasarkan nilai properti tertentu
- Tangani: key tidak ada → skip; array kosong → `{}`
- Teknik: `for...of` loop + akses properti dinamis `obj[key]`
- Dilarang: `.reduce()`, `.filter()`, `.map()`

---

### Bagian 3 — Class & OOP (Soal 8)

**Soal 8 | Calculator dengan Method Chaining** *(15 menit)*
- Class `Calculator` dengan private field, method chaining, dan getter
- Methods: `setValue`, `add`, `subtract`, `multiply`, `divide`, `power`, `reset`
- Getter: `result` (nilai saat ini), `history` (salinan array riwayat operasi)
- Aturan khusus: `divide(0)` → tampilkan warning, nilai tidak berubah, tetap catat di history
- Teknik: `#value`, `#history` (private field), `return this`, `get history()` return salinan

---

## Format Pengerjaan & Output

Kerjakan langsung di dalam **file template** yang disediakan:

```
10_lc-easy-js/
└── lc-easy-8soal.md     ← soal + petunjuk (baca di sini)
```

Buat file jawaban kamu sendiri dengan nama:
```
lc-easy-[nama].js
```
Contoh: `lc-easy-andi.js`

**Isi file jawaban:**
- Semua 8 fungsi/class dalam satu file `.js`
- Semua `console.log()` test case ikut disertakan
- Kode bisa dijalankan langsung dengan `node lc-easy-[nama].js` dan tidak ada error
- Berikan komentar singkat di atas setiap fungsi: teknik apa yang kamu gunakan

**Contoh struktur file jawaban:**
```javascript
// ==============================
// SOAL 1: Balik Kata
// Teknik: two-pointer swap + filter manual
// ==============================
function reverseWords(sentence) {
    // ...
}

console.log(reverseWords("Hello World")); // "World Hello"
// ...

// ==============================
// SOAL 2: Cek Palindrome
// Teknik: charCodeAt + two-pointer
// ==============================
// ...
```

---

## Tools

| Tool | Kegunaan |
|------|----------|
| **Node.js** (terminal) | Jalankan file: `node lc-easy-[nama].js` |
| **Browser Console** | Alternatif jika Node.js tidak tersedia |
| **VS Code** | Editor utama |
| **MDN Web Docs** | Boleh dibuka untuk referensi dokumentasi |
| **Codework** | Platform submit hasil akhir |

> Tidak boleh menggunakan: Stack Overflow, ChatGPT, GitHub Copilot, atau bertanya ke peserta lain.

---

## Pengumpulan Assignment

| Item | Detail |
|------|--------|
| **Platform submit** | Codework |
| **Nama file** | `lc-easy-[nama].js` |
| **Deadline** | Sebelum waktu 120 menit habis (mentor akan umumkan) |
| **Keterlambatan** | File yang disubmit setelah batas waktu mendapat **pengurangan 10 poin** |
| **Format** | File `.js` yang bisa dijalankan tanpa error |

Pastikan sebelum submit:
```
□ File bisa dijalankan: node lc-easy-[nama].js (tidak ada error/crash)
□ Semua test case disertakan di file
□ Soal 1: 4 test case lolos
□ Soal 2: 5 test case lolos
□ Soal 3: 5 test case lolos
□ Soal 4: 3 test case lolos
□ Soal 5: 3 test case lolos (termasuk i=21 → "FizzBuzz!")
□ Soal 6: 4 test case lolos (termasuk nesting dalam)
□ Soal 7: 3 test case lolos (termasuk array kosong)
□ Soal 8: 5 test case lolos (termasuk divide(0) & reset)
```

---

## Indikator Penilaian

| No. | Aspek Penilaian | Parameter | Bobot Maks |
|-----|-----------------|-----------|------------|
| 1 | **Kebenaran Output** | Semua test case yang disediakan menghasilkan output yang benar dan sesuai format | 40 |
| 2 | **Ketaatan Aturan Built-in** | Tidak menggunakan method yang dilarang (`.reverse()`, `.flat()`, `.filter()`, `.reduce()`, dll.) | 20 |
| 3 | **Logika & Algoritma** | Pendekatan yang digunakan benar secara algoritmik (two-pointer, rekursi, charCodeAt, loop manual) | 15 |
| 4 | **Penanganan Edge Case** | Menangani input tepi: string kosong, array kosong, angka negatif, spasi berlebih, divide by zero | 10 |
| 5 | **Implementasi OOP** | Class Calculator memiliki private field, method chaining (return this), dan getter yang benar | 10 |
| 6 | **Kualitas Kode** | Kode bisa dijalankan tanpa error, tidak ada syntax mistake, mudah dibaca | 5 |
| | | **Total** | **100** |

---

### Breakdown Nilai per Soal

| Soal | Topik | Nilai Maks | Catatan |
|------|-------|-----------|---------|
| Soal 1 | Balik Kata | 10 | +2 bonus: handle spasi berlebih |
| Soal 2 | Cek Palindrome | 12 | +3 bonus: handle tanda baca dan case |
| Soal 3 | Format Rupiah | 14 | Soal terpanjang, punya sub-langkah |
| Soal 4 | Frekuensi Kata | 12 | Teknik charCodeAt jadi penilaian khusus |
| Soal 5 | FizzBuzz Plus | 8 | Soal terpendek, tidak ada edge case rumit |
| Soal 6 | Flatten Array | 14 | Rekursi wajib; loop saja tidak cukup |
| Soal 7 | Group By | 14 | Dynamic key access jadi penilaian utama |
| Soal 8 | Calculator OOP | 16 | Method chaining + private field + getter |
| | **Total** | **100** | |

---

### Catatan untuk Mentor

- Nilai kebenaran output **dihitung per test case**, bukan per soal. Jika 3 dari 5 test case lolos, peserta tetap mendapat sebagian nilai.
- Pelanggaran aturan built-in **tidak otomatis 0** — mentor menilai apakah peserta memahami konsep meski menggunakan built-in. Kurangi 5–10 poin per pelanggaran tergantung tingkat ketergantungan.
- Soal 8 (Calculator) memiliki bobot tertinggi karena menguji konsep OOP yang lebih kompleks.
- Kode yang bisa dijalankan tanpa error adalah **syarat minimum** — jika file crash saat dijalankan, nilai aspek no. 6 adalah 0.
