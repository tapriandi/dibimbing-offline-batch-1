# Live Coding Test — Easy JavaScript (8 Soal)
Batch 1 | Bootcamp Full Stack Web Developer

---

## Petunjuk

- Waktu: **120 menit** (±15 menit per soal)
- Kerjakan soal secara **individual**
- Boleh buka dokumentasi (MDN) — **tidak boleh tanya sesama peserta**
- Setiap soal punya **test case** yang harus lolos semua
- Submit via Codework sebelum waktu habis

---

### Aturan Penggunaan Built-in JavaScript

```
TUJUAN ATURAN INI:
Supaya kamu benar-benar melatih LOGIKA, bukan hafalan method.
Di interview kerja, interviewer ingin lihat cara kamu berpikir,
bukan seberapa banyak method yang kamu hafal.

DILARANG menggunakan (kecuali soal menyebut boleh):
  Array  : .reverse(), .flat(), .flatMap(), .sort(),
           .filter(), .map(), .reduce(), .findIndex()
  String : .replace(), .match(), .split() kecuali split(" ")
  Object : Object.keys(), Object.values(), Object.entries()

BOLEH digunakan bebas:
  Loop       : for, for...of, while
  Array      : .push(), .pop(), .length, arr[i], Array.isArray()
  String     : .length, str[i], .toLowerCase(), .toUpperCase(),
               .trim(), .charCodeAt(), .split(" ")
  Math       : Math.abs(), Math.floor(), Math.ceil(),
               Math.round(), Math.pow()
  Kondisi    : if, else, ternary operator, switch
  Lain-lain  : typeof, instanceof, rekursi
```

---

## BAGIAN 1 — String & Number (Soal 1–5)

---

### SOAL 1: Balik Kata
**Easy | 12 menit**

```
DESKRIPSI:
Buat fungsi reverseWords(sentence) yang membalik URUTAN KATA
dalam kalimat — bukan membalik hurufnya, tapi posisi kata-katanya.

ATURAN:
  1. Urutan kata dibalik: kata terakhir jadi pertama
  2. Bersihkan spasi berlebih:
       - spasi di awal dan akhir kalimat → hapus
       - dua spasi atau lebih antar kata → jadikan satu spasi
  3. Kapitalisasi kata dipertahankan persis seperti aslinya

LANGKAH YANG DISARANKAN:
  1. Bersihkan spasi berlebih di awal/akhir (.trim())
  2. Pecah kalimat menjadi array kata dengan .split(" ")
     lalu buang elemen kosong "" yang mungkin muncul
  3. Balik urutan array SECARA MANUAL (tanpa .reverse()):
       → Gunakan two-pointer: tukar elemen index 0 dengan index terakhir,
         lalu index 1 dengan index kedua dari belakang, dst.
         while (kiri < kanan) { tukar; kiri++; kanan--; }
  4. Gabungkan kata-kata dengan spasi satu

DILARANG: .reverse()
```

```javascript
function reverseWords(sentence) {
    // Code here
}

// Test:
console.log(reverseWords("Hello World"));
// Output: "World Hello"

console.log(reverseWords("Saya suka JavaScript"));
// Output: "JavaScript suka Saya"

console.log(reverseWords("  banyak   spasi  "));
// Output: "spasi banyak"   ← spasi berlebih dibersihkan

console.log(reverseWords("satu"));
// Output: "satu"   ← satu kata, tidak berubah
```

---

### SOAL 2: Cek Palindrome
**Easy | 12 menit**

```
DESKRIPSI:
Buat fungsi isPalindrome(str) yang mengecek apakah sebuah string
adalah palindrome — teks yang dibaca sama dari depan maupun belakang.

ATURAN:
  1. Case-insensitive: "Racecar" == "racecar" (keduanya palindrome)
  2. Abaikan semua karakter yang bukan huruf atau angka:
       spasi, koma, titik, apostrof, tanda seru, dll.
  3. Hanya huruf (a–z) dan angka (0–9) yang dihitung

CARA CEK KARAKTER VALID (tanpa regex):
  Gunakan charCodeAt(i) untuk mendapat kode ASCII karakter:
    Huruf kecil a–z : kode 97–122
    Huruf besar A–Z : kode 65–90  (setelah toLowerCase jadi a–z)
    Angka 0–9       : kode 48–57
  Jadi karakter valid jika: (kode >= 97 && kode <= 122)
                          || (kode >= 48 && kode <= 57)

LANGKAH YANG DISARANKAN:
  1. Ubah str ke lowercase seluruhnya
  2. Buat string baru hanya dari karakter valid
     (loop satu per satu, cek dengan charCodeAt)
  3. Bandingkan karakter dari DEPAN dan BELAKANG (two-pointer):
       left = 0, right = panjang - 1
       while (left < right):
         jika str[left] != str[right] → return false
         left++, right--
       return true
     (tidak perlu buat string terbalik)

DILARANG: .reverse(), .filter()
```

```javascript
function isPalindrome(str) {
    // Code here
}

// Test:
console.log(isPalindrome("racecar"));
// Output: true

console.log(isPalindrome("A man a plan a canal Panama"));
// Output: true   → bersih: "amanaplanacanalpanama"

console.log(isPalindrome("hello"));
// Output: false

console.log(isPalindrome("Was it a car or a cat I saw"));
// Output: true

console.log(isPalindrome("No lemon no melon"));
// Output: true
```

---

### SOAL 3: Format Angka ke Rupiah
**Easy | 15 menit**

```
DESKRIPSI:
Buat fungsi toRupiah(amount) yang mengubah angka menjadi
format string mata uang Rupiah Indonesia.

FORMAT OUTPUT YANG DIHARAPKAN:
  Awalan     : "Rp"
  Ribuan     : dipisah dengan titik "."
  Desimal    : dipisah dengan koma ","
  Desimal    : selalu 2 angka di belakang koma
  Negatif    : "Rp-" diikuti angka (bukan "Rp"-angka)

CONTOH:
   1500000  →  "Rp1.500.000,00"
       500  →  "Rp500,00"
      99.5  →  "Rp99,50"
   -250000  →  "Rp-250.000,00"

LANGKAH YANG DISARANKAN:
  1. Tangani tanda negatif:
       isNegative = amount < 0
       amount = Math.abs(amount)

  2. Pisahkan bagian bulat dan desimal:
       total sen = Math.round(amount * 100)   ← hindari floating point
       bulat     = Math.floor(total sen / 100)
       sisa sen  = total sen % 100            ← ini bagian desimal (0–99)

  3. Tambahkan pemisah ribuan pada bagian bulat:
       Ubah bulat ke string → str = String(bulat)
       Loop dari BELAKANG, setiap 3 digit tambahkan "." di depannya:
         hasil = ""
         for i dari str.length-1 sampai 0:
           hasil = str[i] + hasil
           if sudah 3 digit dari belakang dan i != 0: hasil = "." + hasil

  4. Format desimal menjadi 2 digit:
       desStr = String(sisa sen)
       if desStr.length === 1: desStr = "0" + desStr

  5. Gabungkan: "Rp" + (isNegative ? "-" : "") + bulat + "," + desStr

DILARANG: .toLocaleString(), Intl.NumberFormat, .toFixed()
BOLEH: Math.abs(), Math.round(), Math.floor(), String(), %
```

```javascript
function toRupiah(amount) {
    // Code here
}

// Test:
console.log(toRupiah(1500000));
// Output: "Rp1.500.000,00"

console.log(toRupiah(500));
// Output: "Rp500,00"

console.log(toRupiah(1000000000));
// Output: "Rp1.000.000.000,00"

console.log(toRupiah(-250000));
// Output: "Rp-250.000,00"

console.log(toRupiah(99.5));
// Output: "Rp99,50"
```

---

### SOAL 4: Hitung Frekuensi Kata
**Easy | 12 menit**

```
DESKRIPSI:
Buat fungsi wordCount(text) yang menghitung seberapa sering
setiap kata muncul dalam teks, dan mengembalikan hasilnya
sebagai object.

ATURAN:
  1. Case-insensitive: "Hello" dan "hello" adalah kata yang sama
  2. Tanda baca yang menempel di AWAL atau AKHIR kata harus diabaikan:
       "fox."  → kata "fox"
       "satu," → kata "satu"
       "jumps!"→ kata "jumps"
  3. Semua key di object result harus LOWERCASE
  4. Jika text kosong atau tidak ada kata, return {}

CARA BERSIHKAN TANDA BACA (tanpa regex):
  Karakter valid = huruf (a–z setelah lowercase) dan angka (0–9)
  Cek dengan charCodeAt(i):
    a–z: 97–122  |  0–9: 48–57
  Untuk bersihkan awal kata: loop dari index 0 maju,
    skip karakter tidak valid
  Untuk bersihkan akhir kata: loop dari index akhir mundur,
    skip karakter tidak valid

LANGKAH YANG DISARANKAN:
  1. Lowercase seluruh text
  2. Pecah dengan .split(" ") → array token
  3. Untuk setiap token, bersihkan karakter tidak valid
     di awal dan akhir (loop manual dari depan dan belakang)
  4. Jika token hasil bersih tidak kosong, tambahkan ke object:
       result[kata] = (result[kata] || 0) + 1
  5. Return result

DILARANG: .replace() dengan regex, .match(), .filter()
BOLEH: .split(" "), .trim(), .toLowerCase(), charCodeAt()
```

```javascript
function wordCount(text) {
    // Code here
}

// Test:
console.log(wordCount("hello world hello"));
// Output: { hello: 2, world: 1 }

console.log(wordCount("The quick brown fox. The fox jumps!"));
// Output: { the: 2, quick: 1, brown: 1, fox: 2, jumps: 1 }

console.log(wordCount("satu, dua, tiga. Satu dua!"));
// Output: { satu: 2, dua: 2, tiga: 1 }
```

---

### SOAL 5: FizzBuzz Plus
**Easy | 10 menit**

```
DESKRIPSI:
Buat fungsi fizzBuzzPlus(n) yang return array berisi angka
1 sampai n, dengan beberapa angka diganti sesuai aturan.

ATURAN — cek setiap angka i dari 1 sampai n:
  1. Jika i habis dibagi 3 DAN 5 → simpan "FizzBuzz"
  2. Jika i habis dibagi 3 saja  → simpan "Fizz"
  3. Jika i habis dibagi 5 saja  → simpan "Buzz"
  4. Selain itu                  → simpan angka i
  5. Jika i juga habis dibagi 7  → tambahkan "!" di akhir
       Jika sudah string: tambah "!" langsung → "Fizz!"
       Jika masih angka: ubah ke string dulu  → "7!"

URUTAN PENTING — cek 7 SETELAH keputusan Fizz/Buzz:
  i=7  : bukan 3/5, tapi habis 7 → "7!"
  i=14 : bukan 3/5, tapi habis 7 → "14!"
  i=21 : habis 3 DAN 5 DAN 7    → "FizzBuzz!"

LANGKAH YANG DISARANKAN:
  1. Buat array result = []
  2. for loop dari i = 1 sampai n
  3. Tentukan nilai dengan if-else (cek 15 dulu, lalu 3, lalu 5, lalu angka)
  4. Jika i % 7 === 0: nilai = String(nilai) + "!"
  5. result.push(nilai)
  6. return result

DILARANG: .map(), .filter()
GUNAKAN: for loop biasa, .push()
```

```javascript
function fizzBuzzPlus(n) {
    // Code here
}

// Test:
console.log(fizzBuzzPlus(15));
// Output: [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!", 8, "Fizz", "Buzz",
//          11, "Fizz", 13, "14!", "FizzBuzz"]

console.log(fizzBuzzPlus(7));
// Output: [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!"]

console.log(fizzBuzzPlus(21));
// Output: [..., 19, "Buzz", "FizzBuzz!"]
//                                  ↑ i=21 habis 3, 5, dan 7
```

---

## BAGIAN 2 — Array & Object (Soal 6–7)

---

### SOAL 6: Flatten Array
**Medium | 15 menit**

```
DESKRIPSI:
Buat fungsi flattenArray(arr) yang "meratakan" array bersarang
menjadi satu level.

CONTOH:
  [1, [2, 3], [4, [5, 6]]]       →  [1, 2, 3, 4, 5, 6]
  [1, [2, [3, [4, [5]]]]]        →  [1, 2, 3, 4, 5]
  [[1, 2], [3, 4], [5, 6]]       →  [1, 2, 3, 4, 5, 6]
  [1, 2, 3]                      →  [1, 2, 3]  (sudah flat)

ATURAN:
  - Harus bisa menangani array bersarang berapa pun dalamnya
  - Urutan elemen harus tetap sama persis
  - Array original TIDAK boleh diubah

PENDEKATAN — REKURSI (disarankan):
  function flattenArray(arr):
    buat result = []
    for setiap item di arr:
      if item adalah Array (cek dengan Array.isArray(item)):
        panggil flattenArray(item) → dapat array flat
        push semua isinya ke result satu per satu:
          for setiap el di flattenArray(item): result.push(el)
      else:
        result.push(item)
    return result

CARA KERJA REKURSI untuk [1, [2, [3]]]:
  flattenArray([1, [2, [3]]])
    → 1 bukan array → push 1
    → [2, [3]] adalah array → rekursi: flattenArray([2, [3]])
        → 2 bukan array → push 2
        → [3] adalah array → rekursi: flattenArray([3])
            → 3 bukan array → push 3
            → return [3]
        → push 3 dari [3]
        → return [2, 3]
    → push 2, 3 dari [2, 3]
    → return [1, 2, 3]

DILARANG: .flat(), .flatMap(), .reduce()
BOLEH: Array.isArray(), .push(), for loop, rekursi
```

```javascript
function flattenArray(arr) {
    // Code here
}

// Test:
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));
// Output: [1, 2, 3, 4, 5, 6]

console.log(flattenArray([1, [2, [3, [4, [5]]]]]));
// Output: [1, 2, 3, 4, 5]

console.log(flattenArray([[1, 2], [3, 4], [5, 6]]));
// Output: [1, 2, 3, 4, 5, 6]

console.log(flattenArray([1, 2, 3]));
// Output: [1, 2, 3]
```

---

### SOAL 7: Group By
**Medium | 15 menit**

```
DESKRIPSI:
Buat fungsi groupBy(arr, key) yang mengelompokkan array of objects
berdasarkan nilai dari properti (key) tertentu.

CONTOH:
  arr = [ {name:"Andi", grade:"A"}, {name:"Budi", grade:"B"},
          {name:"Citra", grade:"A"} ]
  key = "grade"

  Hasil:
  {
    "A": [ {name:"Andi", grade:"A"}, {name:"Citra", grade:"A"} ],
    "B": [ {name:"Budi", grade:"B"} ]
  }

ATURAN:
  - Urutan item dalam setiap grup = urutan kemunculan di array asli
  - Jika array kosong → return {}
  - Jika item tidak punya key tersebut → skip item itu
  - Jangan modifikasi object di dalam array

LANGKAH YANG DISARANKAN:
  1. Buat object result = {}
  2. for...of loop setiap item di arr
  3. Ambil nilai group: const groupName = item[key]
  4. Jika groupName undefined atau null → skip (continue)
  5. Jika result[groupName] belum ada:
       result[groupName] = []   ← buat array baru
  6. result[groupName].push(item)
  7. return result

VISUALISASI PROSES untuk key="grade":
  item {Andi, A}  → result["A"] belum ada → buat [] → push Andi
  item {Budi, B}  → result["B"] belum ada → buat [] → push Budi
  item {Citra, A} → result["A"] sudah ada           → push Citra
  → result = { A: [Andi, Citra], B: [Budi] }

DILARANG: .reduce(), .filter(), .map()
BOLEH: for loop, for...of, obj[key], .push()
```

```javascript
function groupBy(arr, key) {
    // Code here
}

// Test:
let students = [
    { name: "Andi",  grade: "A", city: "Jakarta"  },
    { name: "Budi",  grade: "B", city: "Bandung"  },
    { name: "Citra", grade: "A", city: "Jakarta"  },
    { name: "Deni",  grade: "B", city: "Surabaya" },
    { name: "Eva",   grade: "A", city: "Bandung"  }
];

console.log(groupBy(students, "grade"));
// Output:
// {
//   A: [ {Andi}, {Citra}, {Eva} ],
//   B: [ {Budi}, {Deni} ]
// }

console.log(groupBy(students, "city"));
// Output:
// {
//   Jakarta:  [ {Andi}, {Citra} ],
//   Bandung:  [ {Budi}, {Eva}  ],
//   Surabaya: [ {Deni} ]
// }

console.log(groupBy([], "grade"));
// Output: {}
```

---

## BAGIAN 3 — Class & OOP (Soal 8)

---

### SOAL 8: Calculator dengan Method Chaining
**Medium | 15 menit**

```
DESKRIPSI:
Buat class Calculator yang mendukung "method chaining" —
setiap operasi bisa dirantai langsung satu per satu.

APA ITU METHOD CHAINING?
  Biasanya:
    calc.setValue(10);
    calc.add(5);
    calc.multiply(2);

  Dengan method chaining:
    calc.setValue(10).add(5).multiply(2)
    ← bisa disambung karena setiap method return `this`

METHODS YANG HARUS DIBUAT:
  setValue(n)  → set nilai = n                      return this
  add(n)       → nilai = nilai + n                  return this
  subtract(n)  → nilai = nilai - n                  return this
  multiply(n)  → nilai = nilai * n                  return this
  divide(n)    → nilai = nilai / n                  return this
                 KHUSUS: jika n === 0:
                   tampilkan warning ke console
                   JANGAN ubah nilai (tetap)
                   tetap return this
  power(n)     → nilai = nilai pangkat n            return this
  reset()      → nilai = 0, kosongkan history       return this

GETTERS (diakses tanpa tanda kurung: calc.result bukan calc.result()):
  get result   → return nilai saat ini
  get history  → return SALINAN array history
                 (gunakan [...this.#history] bukan this.#history langsung)

FORMAT PENCATATAN HISTORY:
  Setiap kali method dipanggil, catat string ke array history:
    setValue(10) → catat "setValue(10)"
    add(5)       → catat "add(5)"
    divide(0)    → catat "divide(0)" JUGA (meski tidak jadi dibagi)
    reset()      → kosongkan history LALU catat "reset()" di history baru

TIPS IMPLEMENTASI:
  class Calculator {
    #value   = 0;   // nilai saat ini
    #history = [];  // catatan semua operasi

    setValue(n) {
      this.#value = n;
      this.#history.push(`setValue(${n})`);
      return this;   // ← KUNCI method chaining!
    }
    // ... method lainnya sama polanya
  }

  Untuk power: gunakan Math.pow(this.#value, n)
  atau loop manual: let hasil = 1; for n kali: hasil *= nilai
```

```javascript
class Calculator {
    // Code here
}

// Test 1: Method chaining dan kalkulasi
let calc = new Calculator();
let result = calc
    .setValue(10)
    .add(5)
    .multiply(2)
    .subtract(3)
    .result;

console.log(result);
// Output: 27    → ((10 + 5) × 2) - 3 = 27

// Test 2: History mencatat semua operasi
console.log(calc.history);
// Output: ["setValue(10)", "add(5)", "multiply(2)", "subtract(3)"]

// Test 3: reset() mengosongkan history, lalu bisa chain lagi
calc.reset().setValue(4).power(3);
console.log(calc.result);
// Output: 64    → 4³ = 64

// Test 4: divide(0) tidak mengubah nilai
calc.divide(0);
// Output ke console: "Warning: tidak bisa dibagi nol!"
console.log(calc.result);
// Output: 64    ← nilai tidak berubah

// Test 5: history setelah reset hanya mencatat sejak reset
console.log(calc.history);
// Output: ["setValue(4)", "power(3)", "divide(0)"]
// ← tidak ada history sebelum reset()
```

---

## Selesai — Submit via Codework

```
Checklist sebelum submit:
  □ Soal 1: 4 test case lolos (termasuk spasi berlebih)
  □ Soal 2: 5 test case lolos (termasuk kalimat panjang)
  □ Soal 3: 5 test case lolos (termasuk negatif & desimal)
  □ Soal 4: 3 test case lolos (termasuk tanda baca)
  □ Soal 5: 3 test case lolos (termasuk i=21 → "FizzBuzz!")
  □ Soal 6: 4 test case lolos (termasuk nesting dalam)
  □ Soal 7: 3 test case lolos (termasuk array kosong)
  □ Soal 8: 5 test case lolos (termasuk divide(0) & reset)
```
