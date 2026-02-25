# Mastering Searching and Sorting Algorithms in JavaScript
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Intro & Kenapa Algoritma? (10 menit)
- Searching Algorithms (35 menit)
- Sorting Algorithms (40 menit)
- Big O Notation - Sekilas (15 menit)
- Praktik & Exercise (20 menit)

---

## Kenapa Algoritma?

---

### Dari "Asal Jalan" ke "Efisien"

```javascript
// ASAL JALAN: Cari nilai terbesar
let numbers = [3, 7, 2, 9, 1, 5];
let max = 0;

for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
        if (numbers[j] > max) max = numbers[j];
    }
}
// Loop 36 kali untuk 6 elemen? Boros!

// EFISIEN: Satu loop sudah cukup
let max2 = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max2) max2 = numbers[i];
}
// Loop 5 kali. Sama hasilnya, jauh lebih cepat!
```

---

### Algoritma di Kehidupan Nyata

```
SEARCHING (Pencarian)
  Google Search -> Cari dokumen dari miliaran halaman
  Shopee Search -> Cari produk dari jutaan item
  Ctrl+F        -> Cari teks dalam dokumen

SORTING (Pengurutan)
  Tokopedia     -> Sort produk by harga/rating
  Email         -> Sort by tanggal terbaru
  Ranking       -> Sort siswa by nilai
  Playlist      -> Sort lagu by judul/artis
```

**Fakta:** Sorting dan searching adalah dua operasi paling sering dilakukan di dunia programming. Memahaminya = kode kamu lebih cepat dan lebih profesional.

---

## SEARCHING

---

### Dua Jenis Utama Searching

```
LINEAR SEARCH          BINARY SEARCH
  [1, 5, 3, 9, 2]       [1, 2, 3, 5, 9] <- HARUS SORTED!
   ^
   cek satu-satu          cek tengah dulu
   dari kiri ke kanan     buang setengah yang salah

  O(n) - lambat           O(log n) - cepat
  Cocok untuk array kecil Cocok untuk array besar
```

---

## Linear Search

---

### Cara Kerja Linear Search

```
Array: [5, 3, 8, 1, 9, 2, 7]
Target: 9

Step 1: Cek index 0 -> 5 == 9? NO
Step 2: Cek index 1 -> 3 == 9? NO
Step 3: Cek index 2 -> 8 == 9? NO
Step 4: Cek index 3 -> 1 == 9? NO
Step 5: Cek index 4 -> 9 == 9? YES! -> return 4
```

**Worst case:** Target ada di akhir atau tidak ada -> cek semua elemen.

---

### Implementasi Linear Search

```javascript
// Linear Search - versi sederhana
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; // return index
        }
    }
    return -1; // tidak ditemukan
}

// Test:
let numbers = [5, 3, 8, 1, 9, 2, 7];
console.log(linearSearch(numbers, 9));  // 4
console.log(linearSearch(numbers, 10)); // -1

// Linear Search untuk array of objects
function searchByProperty(arr, key, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i][key] === value) {
            return arr[i];
        }
    }
    return null;
}

let products = [
    { id: 1, name: "Laptop", price: 15000000 },
    { id: 2, name: "Mouse", price: 250000 },
    { id: 3, name: "Keyboard", price: 500000 }
];

let found = searchByProperty(products, "name", "Mouse");
console.log(found); // { id: 2, name: "Mouse", price: 250000 }
```

---

### Linear Search - Varian Berguna

```javascript
// Cari SEMUA yang cocok (bukan hanya yang pertama)
function findAll(arr, target) {
    let results = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            results.push(i);
        }
    }
    return results;
}

console.log(findAll([1, 3, 1, 5, 1], 1)); // [0, 2, 4]

// Cari dengan kondisi (menggunakan callback)
function findWhere(arr, predicate) {
    for (let i = 0; i < arr.length; i++) {
        if (predicate(arr[i])) {
            return arr[i];
        }
    }
    return null;
}

let students = [
    { name: "Andi", score: 85 },
    { name: "Budi", score: 92 },
    { name: "Citra", score: 78 }
];

// Cari siswa pertama dengan nilai >= 90
let topStudent = findWhere(students, s => s.score >= 90);
console.log(topStudent); // { name: "Budi", score: 92 }
```

---

### Mini Quiz - Linear Search

```javascript
// Apa output dari kode berikut?
function mystery(arr, target) {
    let count = 0;
    for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] > target) count++;
        else break;
    }
    return count;
}

console.log(mystery([1, 3, 5, 7, 9], 5)); // ???
console.log(mystery([2, 4, 6, 8, 10], 7)); // ???
```

**Jawaban:**
- Output 1: `2` (9 dan 7 lebih besar dari 5, tapi 5 tidak, lalu break)
- Output 2: `3` (10, 8, 6 lebih besar dari 7, tapi 4 tidak, lalu break)

---

## Binary Search

---

### Cara Kerja Binary Search

```
Array SORTED: [1, 2, 3, 5, 7, 9, 11, 13, 15]
Target: 7

Step 1: left=0, right=8, mid=4 -> arr[4]=7 == 7? YES! -> return 4

Array SORTED: [1, 2, 3, 5, 7, 9, 11, 13, 15]
Target: 13

Step 1: left=0, right=8, mid=4 -> arr[4]=7 < 13? -> cari kanan
Step 2: left=5, right=8, mid=6 -> arr[6]=11 < 13? -> cari kanan
Step 3: left=7, right=8, mid=7 -> arr[7]=13 == 13? YES! -> return 7

Hanya 3 langkah untuk 9 elemen!
Linear search butuh 8 langkah.
```

---

### Implementasi Binary Search

```javascript
// Binary Search - Iteratif (versi standar)
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid; // KETEMU!
        } else if (arr[mid] < target) {
            left = mid + 1; // Cari di kanan
        } else {
            right = mid - 1; // Cari di kiri
        }
    }

    return -1; // Tidak ditemukan
}

// Test:
let sorted = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log(binarySearch(sorted, 7));   // 3
console.log(binarySearch(sorted, 13));  // 6
console.log(binarySearch(sorted, 4));   // -1

// Catatan penting:
// Binary search HANYA bekerja di array yang sudah SORTED!
let unsorted = [5, 3, 8, 1, 9];
console.log(binarySearch(unsorted, 8)); // Bisa ERROR / wrong result!
```

---

### Binary Search - Rekursif

```javascript
// Binary Search - Rekursif
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    // Base case: tidak ditemukan
    if (left > right) return -1;

    let mid = Math.floor((left + right) / 2);

    // Base case: ketemu!
    if (arr[mid] === target) return mid;

    // Rekursif: cari di kiri atau kanan
    if (arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    } else {
        return binarySearchRecursive(arr, target, left, mid - 1);
    }
}

let data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
console.log(binarySearchRecursive(data, 23)); // 5
console.log(binarySearchRecursive(data, 50)); // -1
```

---

### Studi Kasus: Search Engine Sederhana

```javascript
class SearchEngine {
    constructor() {
        this.data = [];
    }

    addItem(item) {
        this.data.push(item);
    }

    // Linear search - cocok untuk small dataset
    linearSearch(query) {
        return this.data.filter(item =>
            item.toLowerCase().includes(query.toLowerCase())
        );
    }

    // Binary search - butuh data sorted & exact match
    binarySearch(sortedData, query) {
        let left = 0;
        let right = sortedData.length - 1;

        while (left <= right) {
            let mid = Math.floor((left + right) / 2);
            if (sortedData[mid] === query) return sortedData[mid];
            else if (sortedData[mid] < query) left = mid + 1;
            else right = mid - 1;
        }
        return null;
    }

    // Auto-complete dengan linear search
    suggest(prefix) {
        return this.data.filter(item =>
            item.toLowerCase().startsWith(prefix.toLowerCase())
        ).slice(0, 5); // Limit 5 suggestions
    }
}

let engine = new SearchEngine();
["apple", "banana", "apricot", "blueberry", "avocado", "blackberry"].forEach(
    item => engine.addItem(item)
);

console.log(engine.linearSearch("berry")); // ["blueberry", "blackberry"]
console.log(engine.suggest("a"));          // ["apple", "apricot", "avocado"]
```

---

## SORTING

---

### Kenapa Sorting Penting?

```
TANPA SORTING:                  DENGAN SORTING:
  [3, 1, 4, 1, 5, 9, 2, 6]      [1, 1, 2, 3, 4, 5, 6, 9]

  Cari nilai terbesar:            Nilai terbesar: elemen terakhir
  -> Loop semua = O(n)            -> O(1) langsung!

  Binary search?                  Binary search bekerja!
  -> TIDAK BISA                   -> O(log n)

  Tampilkan rangking?             Tampilkan rangking:
  -> Harus sort dulu              -> Sudah siap
```

---

## Bubble Sort

---

### Cara Kerja Bubble Sort

```
Array: [5, 3, 8, 1, 2]

Pass 1: Nilai terbesar "gelembung" ke atas
  [5, 3, 8, 1, 2]  -> 5 > 3? swap -> [3, 5, 8, 1, 2]
  [3, 5, 8, 1, 2]  -> 5 < 8? ok  -> [3, 5, 8, 1, 2]
  [3, 5, 8, 1, 2]  -> 8 > 1? swap -> [3, 5, 1, 8, 2]
  [3, 5, 1, 8, 2]  -> 8 > 2? swap -> [3, 5, 1, 2, 8] ✓ 8 di posisi benar

Pass 2:
  3 < 5? ok -> 5 > 1? swap -> 5 > 2? swap -> [3, 1, 2, 5, 8] ✓ 5 di posisi benar

Pass 3:
  3 > 1? swap -> 3 > 2? swap -> [1, 2, 3, 5, 8] ✓

Pass 4:
  1 < 2? ok -> [1, 2, 3, 5, 8] -> SELESAI!
```

---

### Implementasi Bubble Sort

```javascript
// Bubble Sort - Basic
function bubbleSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap!
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

// Modern: Swap dengan destructuring
function bubbleSortModern(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; // ES6 swap
            }
        }
    }

    return arr;
}

// Test:
console.log(bubbleSortModern([64, 34, 25, 12, 22, 11, 90]));
// [11, 12, 22, 25, 34, 64, 90]

// Bubble Sort - Optimized (berhenti jika sudah sorted)
function bubbleSortOptimized(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false; // Flag

        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }

        // Jika tidak ada swap, array sudah sorted!
        if (!swapped) break;
    }

    return arr;
}

console.log(bubbleSortOptimized([1, 2, 3, 4, 5])); // [1,2,3,4,5] - 1 pass saja!
```

---

## Selection Sort

---

### Cara Kerja Selection Sort

```
Array: [5, 3, 8, 1, 2]

Pass 1: Cari MINIMUM dari index 0 sampai akhir
  Min = 1 (index 3) -> swap dengan index 0
  [1, 3, 8, 5, 2]

Pass 2: Cari minimum dari index 1 sampai akhir
  Min = 2 (index 4) -> swap dengan index 1
  [1, 2, 8, 5, 3]

Pass 3: Cari minimum dari index 2 sampai akhir
  Min = 3 (index 4) -> swap dengan index 2
  [1, 2, 3, 5, 8]  wait... [1, 2, 3, 8, 5]

Pass 4: Cari minimum dari index 3 sampai akhir
  Min = 5 (index 4) -> swap dengan index 3
  [1, 2, 3, 5, 8] ✓ SELESAI!
```

---

### Implementasi Selection Sort

```javascript
// Selection Sort
function selectionSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i; // Asumsikan min ada di i

        // Cari index minimum dari i+1 sampai akhir
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Swap jika ada yang lebih kecil
        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }

    return arr;
}

// Test:
console.log(selectionSort([64, 25, 12, 22, 11]));
// [11, 12, 22, 25, 64]

// Contoh: Selection Sort untuk objects
function selectionSortByKey(arr, key) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j][key] < arr[minIndex][key]) {
                minIndex = j;
            }
        }

        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }

    return arr;
}

let students = [
    { name: "Citra", score: 78 },
    { name: "Andi", score: 92 },
    { name: "Budi", score: 85 }
];

console.log(selectionSortByKey(students, "score"));
// [{ name: "Citra", score: 78 }, { name: "Budi", score: 85 }, 
// { name: "Andi", score: 92 }]
```

---

## Insertion Sort

---

### Cara Kerja Insertion Sort

```
Array: [5, 3, 8, 1, 2]
         |
         Mulai dari index 1

Step 1: key=3, [5,_,8,1,2] -> 5 > 3? shift 5 ke kanan
        [_, 5, 8, 1, 2] -> insert 3 -> [3, 5, 8, 1, 2]

Step 2: key=8, [3,5,_,1,2] -> 5 < 8? STOP
        [3, 5, 8, 1, 2] (tidak berubah)

Step 3: key=1, [3,5,8,_,2] -> 8>1 shift, 5>1 shift, 3>1 shift
        [_, 3, 5, 8, 2] -> insert 1 -> [1, 3, 5, 8, 2]

Step 4: key=2, [1,3,5,8,_] -> 8>2 shift, 5>2 shift, 3>2 shift
        [1, _, 3, 5, 8] -> insert 2 -> [1, 2, 3, 5, 8] ✓
```

---

### Implementasi Insertion Sort

```javascript
// Insertion Sort
function insertionSort(arr) {
    let n = arr.length;

    for (let i = 1; i < n; i++) {
        let key = arr[i];   // Elemen yang akan diinsert
        let j = i - 1;

        // Geser elemen yang lebih besar dari key ke kanan
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key; // Insert di posisi yang benar
    }

    return arr;
}

// Test:
console.log(insertionSort([12, 11, 13, 5, 6]));
// [5, 6, 11, 12, 13]

// Insertion Sort sangat efisien untuk data yang hampir sorted!
let almostSorted = [1, 2, 3, 5, 4]; // hanya 1 elemen tidak di tempat
console.log(insertionSort(almostSorted)); // [1, 2, 3, 4, 5] - sangat cepat!
```

---

## Merge Sort

---

### Cara Kerja Merge Sort

```
Array: [5, 3, 8, 1]

DIVIDE (bagi):
  [5, 3, 8, 1]
  /           \
[5, 3]       [8, 1]
 /   \        /   \
[5]  [3]    [8]   [1]

CONQUER (gabung sambil sort):
[5] + [3] -> [3, 5]
[8] + [1] -> [1, 8]
[3, 5] + [1, 8] -> [1, 3, 5, 8] ✓

Merge step:
  [3, 5] vs [1, 8]
  3 > 1? ambil 1 -> [1, ...]
  3 < 8? ambil 3 -> [1, 3, ...]
  5 < 8? ambil 5 -> [1, 3, 5, ...]
  sisa: 8         -> [1, 3, 5, 8] ✓
```

---

### Implementasi Merge Sort

```javascript
// Merge Sort - Rekursif (Divide & Conquer)
function mergeSort(arr) {
    // Base case: array 0 atau 1 elemen sudah sorted
    if (arr.length <= 1) return arr;

    // Divide: bagi dua
    let mid = Math.floor(arr.length / 2);
    let left = mergeSort(arr.slice(0, mid));   // Sort kiri
    let right = mergeSort(arr.slice(mid));      // Sort kanan

    // Conquer: merge dua array sorted
    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0; // pointer untuk left
    let j = 0; // pointer untuk right

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    // Tambahkan sisa elemen
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Test:
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
// [3, 9, 10, 27, 38, 43, 82]

// Merge Sort untuk objects
function mergeSortByKey(arr, key) {
    if (arr.length <= 1) return arr;

    let mid = Math.floor(arr.length / 2);
    let left = mergeSortByKey(arr.slice(0, mid), key);
    let right = mergeSortByKey(arr.slice(mid), key);

    return mergeByKey(left, right, key);
}

function mergeByKey(left, right, key) {
    let result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i][key] <= right[j][key]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}

let products = [
    { name: "Laptop", price: 15000000 },
    { name: "Mouse", price: 250000 },
    { name: "Monitor", price: 3000000 },
    { name: "Keyboard", price: 500000 }
];

console.log(mergeSortByKey(products, "price"));
// Sorted by price: Mouse, Keyboard, Monitor, Laptop
```

---

### Studi Kasus: Sorting di Aplikasi Nyata

```javascript
class ProductCatalog {
    constructor() {
        this.products = [];
    }

    addProduct(name, price, rating, stock) {
        this.products.push({ name, price, rating, stock });
    }

    // Sort by price (ascending)
    sortByPriceAsc() {
        return [...this.products].sort((a, b) => a.price - b.price);
    }

    // Sort by price (descending)
    sortByPriceDesc() {
        return [...this.products].sort((a, b) => b.price - a.price);
    }

    // Sort by rating (highest first)
    sortByRating() {
        return [...this.products].sort((a, b) => b.rating - a.rating);
    }

    // Sort by name (A-Z)
    sortByName() {
        return [...this.products].sort((a, b) => a.name.localeCompare(b.name));
    }

    // Multi-sort: by rating desc, then by price asc
    sortByRatingThenPrice() {
        return [...this.products].sort((a, b) => {
            if (b.rating !== a.rating) return b.rating - a.rating;
            return a.price - b.price;
        });
    }

    // Search by name (linear search)
    search(query) {
        return this.products.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase())
        );
    }
}

let catalog = new ProductCatalog();
catalog.addProduct("Laptop Gaming", 20000000, 4.8, 5);
catalog.addProduct("Laptop Office", 10000000, 4.5, 10);
catalog.addProduct("Mouse Wireless", 350000, 4.7, 50);
catalog.addProduct("Mechanical Keyboard", 800000, 4.9, 20);
catalog.addProduct("Monitor 4K", 5000000, 4.6, 8);

console.log("=== Sort by Price (Murah -> Mahal) ===");
catalog.sortByPriceAsc().forEach(p => console.log(`${p.name}: Rp${p.price.toLocaleString("id-ID")}`));

console.log("\n=== Sort by Rating (Tertinggi) ===");
catalog.sortByRating().forEach(p => console.log(`${p.name}: ⭐${p.rating}`));

console.log("\n=== Search 'laptop' ===");
catalog.search("laptop").forEach(p => console.log(p.name));
```

---

## Big O Notation - Sekilas

---

### Apa Itu Big O Notation?

```
Big O Notation adalah bahasa universal untuk mengukur EFISIENSI algoritma.
Bukan mengukur waktu dalam detik (karena tergantung hardware),
melainkan mengukur SEBERAPA CEPAT PERTUMBUHAN operasi
ketika ukuran data (n) bertambah.

Analoginya: kamu punya toko dengan n produk.
  - Cari produk satu per satu              -> O(n)     linear
  - Langsung ambil produk dari rak tertentu -> O(1)     konstan
  - Buka katalog yang sudah diurutkan      -> O(log n)  logaritmik

Big O mengukur WORST CASE (kondisi terburuk),
bukan rata-rata atau terbaik.
```

---

### Mengapa Big O Penting?

```
SKENARIO NYATA: Kamu punya fitur "cari user" di aplikasi.

  Jika ada 100 user:
    O(n²)  = 10,000 operasi  -> OK, masih cepat
    O(n)   = 100 operasi     -> Cepat
    O(1)   = 1 operasi       -> Instan

  Jika ada 1,000,000 user (startup sukses!):
    O(n²)  = 1,000,000,000,000 operasi -> SERVER MATI
    O(n)   = 1,000,000 operasi          -> Lambat
    O(n log n) = ~20,000,000 operasi    -> Bisa ditoleransi
    O(log n)   = ~20 operasi            -> Cepat banget!

Big O membantu kamu PREDIKSI performa sebelum kode masuk production.
Algoritma yang "oke" di 100 data bisa jadi BENCANA di 1 juta data.
```

---

### Mengukur Efisiensi Algoritma

```
Big O = Ukuran seberapa cepat algoritma bertumbuh
        ketika data semakin besar

O(1)       - Constant: selalu sama cepatnya
O(log n)   - Logarithmic: makin besar data, sedikit lebih lama
O(n)       - Linear: proporsional dengan jumlah data
O(n log n) - Linearithmic: sedikit lebih lambat dari linear
O(n²)      - Quadratic: makin besar data, jauh lebih lambat

CONTOH (n = 1000 data):
  O(1)       = 1 operasi
  O(log n)   = ~10 operasi
  O(n)       = 1,000 operasi
  O(n log n) = ~10,000 operasi
  O(n²)      = 1,000,000 operasi <- 1000x lebih lambat dari O(n)!
```

```javascript
// O(1) - Constant: tidak peduli data sebesar apapun
function getFirst(arr) {
    return arr[0]; // Langsung akses index
}

// O(n) - Linear: makin banyak data, makin lama proporsional
function findItem(arr, target) {
    for (let i = 0; i < arr.length; i++) { // 1 loop
        if (arr[i] === target) return i;
    }
}

// O(n²) - Quadratic: makin banyak data, JAUH makin lama
function findDuplicates(arr) {
    for (let i = 0; i < arr.length; i++) {     // loop 1
        for (let j = 0; j < arr.length; j++) { // loop 2 di dalam
            if (i !== j && arr[i] === arr[j]) console.log("Duplikat!");
        }
    }
}
// Untuk 1000 data: O(n²) = 1,000,000 iterasi!
```

---

### Perbandingan Algoritma Kita

```
SEARCHING:
  Linear Search    O(n)       - cek satu-satu
  Binary Search    O(log n)   - belah dua setiap step

SORTING:
  Bubble Sort      O(n²)      - double loop
  Selection Sort   O(n²)      - double loop
  Insertion Sort   O(n²)      - worst case
                   O(n)       - best case (sudah sorted!)
  Merge Sort       O(n log n) - divide & conquer
  Array.sort()     O(n log n) - built-in JS (TimSort)

KAPAN PAKAI APA:
  Data kecil (< 100)    -> Simple: Bubble/Insertion Sort
  Data besar (> 1000)   -> Efficient: Merge Sort / Array.sort()
  Array tidak sorted    -> Linear Search
  Array sudah sorted    -> Binary Search
```

---

### Kenapa Belajar Sorting Manual Kalau Production Pakai Array.sort()?

```
Pertanyaan bagus! Jawabannya ada beberapa alasan:

1. MEMAHAMI "DI BALIK LAYAR"
   Array.sort() itu ada algoritma di dalamnya (TimSort).
   Kalau kamu tidak paham sorting, kamu tidak tahu KENAPA
   Array.sort() butuh comparator function, atau kenapa
   hasilnya bisa berbeda tanpa comparator.

2. INTERVIEW & ASSESSMENT
   Perusahaan tech (Google, Tokopedia, GoJek, dll) menguji
   pemahaman algoritma, BUKAN "apakah kamu hafal Array.sort()".
   Mereka ingin tahu: apakah kamu bisa berpikir algoritmik?

3. MEMAHAMI KOMPLEKSITAS
   Tanpa belajar sorting manual, kamu tidak akan paham
   kenapa O(n²) itu berbahaya di data besar.
   Belajar Bubble Sort = belajar merasakan langsung
   betapa lambatnya double loop.

4. KASUS KHUSUS YANG TIDAK BISA PAKAI Array.sort()
   - Sorting stream data (data terus masuk, tidak bisa
     tunggu semua data terkumpul)
   - Sorting di environment tanpa built-in (embedded systems)
   - Custom sorting dengan constraint tertentu
   - Optimasi sorting untuk tipe data spesifik

5. DEBUGGING & CODE REVIEW
   Kalau rekan kerjamu menulis sorting yang buruk (O(n²)
   di data 1 juta), kamu perlu paham untuk bisa
   menjelaskan MENGAPA itu masalah dan solusinya apa.
```

```javascript
// Contoh: TANPA paham sorting, kamu bisa salah pakai Array.sort()

let numbers = [10, 9, 2, 1, 100];

// SALAH - Default sort by string, bukan number!
console.log(numbers.sort());
// [1, 10, 100, 2, 9] <- BUKAN [1, 2, 9, 10, 100]!

// BENAR - Gunakan comparator function
console.log(numbers.sort((a, b) => a - b));
// [1, 2, 9, 10, 100] ✓

// Kalau kamu paham sorting manual, kamu paham KENAPA
// comparator (a, b) => a - b itu diperlukan.
// Negatif = a sebelum b, Positif = b sebelum a, 0 = sama.
```

---

### JavaScript Built-in: Array.sort()

```
Array.sort() adalah implementasi sorting bawaan JavaScript.
Di balik layar, V8 engine (Node.js/Chrome) menggunakan TimSort,
yaitu kombinasi Merge Sort + Insertion Sort, dengan kompleksitas O(n log n).

Gunakan ini di production — tidak perlu implementasi manual!

Cara kerja comparator (a, b) => a - b:
  - Negatif  -> a diletakkan SEBELUM b
  - Positif  -> b diletakkan SEBELUM a (swap)
  - 0        -> urutan tidak berubah

PENTING: Array.sort() MENGUBAH array aslinya (in-place)!
Gunakan spread [...arr] atau .slice() untuk menjaga array asli.
```

```javascript
// ============================================
// Array.sort() - SORTING
// ============================================

let numbers = [5, 2, 8, 1, 9, 3];

// Ascending (kecil ke besar)
let sortedAsc = [...numbers].sort((a, b) => a - b);
console.log(sortedAsc); // [1, 2, 3, 5, 8, 9]

// Descending (besar ke kecil)
let sortedDesc = [...numbers].sort((a, b) => b - a);
console.log(sortedDesc); // [9, 8, 5, 3, 2, 1]

// Tanpa comparator -> sort by STRING (jebakan!)
console.log([10, 9, 2, 1, 100].sort());
// [1, 10, 100, 2, 9] <- SALAH untuk angka!

// Sort array of objects by property
let users = [
    { name: "Citra", age: 25 },
    { name: "Andi", age: 30 },
    { name: "Budi", age: 22 }
];

let byAge = [...users].sort((a, b) => a.age - b.age);
console.log(byAge[0].name); // "Budi" (termuda)

// Sort by string (nama A-Z)
let byName = [...users].sort((a, b) => a.name.localeCompare(b.name));
console.log(byName.map(u => u.name)); // ["Andi", "Budi", "Citra"]

// Multi-sort: by age asc, jika sama -> by name A-Z
let multiSort = [...users].sort((a, b) => {
    if (a.age !== b.age) return a.age - b.age; // sort by age dulu
    return a.name.localeCompare(b.name);        // jika sama, sort by name
});
```

---

### JavaScript Built-in: Array.find() & Array.findIndex()

```
Array.find() dan Array.findIndex() adalah implementasi linear search
bawaan JavaScript. Kompleksitas O(n) — sama seperti linear search manual.

Array.find()      -> return ELEMEN pertama yang cocok (atau undefined)
Array.findIndex() -> return INDEX pertama yang cocok (atau -1)

Gunakan ini di production untuk menggantikan linear search manual!
```

```javascript
// ============================================
// Array.find() - SEARCHING (return elemen)
// ============================================

let products = [
    { id: 1, name: "Laptop", price: 15000000, inStock: true },
    { id: 2, name: "Mouse", price: 250000, inStock: false },
    { id: 3, name: "Monitor", price: 3000000, inStock: true },
    { id: 4, name: "Keyboard", price: 500000, inStock: true }
];

// Cari produk by id
let found = products.find(p => p.id === 3);
console.log(found); // { id: 3, name: "Monitor", ... }

// Cari produk yang tersedia dengan harga < 1 juta
let affordable = products.find(p => p.inStock && p.price < 1000000);
console.log(affordable.name); // "Keyboard" (pertama yang cocok)

// Jika tidak ditemukan -> undefined
let notFound = products.find(p => p.id === 99);
console.log(notFound); // undefined

// ============================================
// Array.findIndex() - SEARCHING (return index)
// ============================================

// Cari INDEX produk by name
let idx = products.findIndex(p => p.name === "Mouse");
console.log(idx); // 1

// Berguna untuk UPDATE atau DELETE by index
let mouseIdx = products.findIndex(p => p.name === "Mouse");
if (mouseIdx !== -1) {
    products[mouseIdx].inStock = true; // update
}

// Jika tidak ditemukan -> -1
let missing = products.findIndex(p => p.name === "Tablet");
console.log(missing); // -1

// ============================================
// BONUS: Array.filter() - Cari SEMUA yang cocok
// ============================================

// Berbeda dengan find() yang return SATU, filter() return ARRAY semua
let inStockItems = products.filter(p => p.inStock);
console.log(inStockItems.length); // 3 (Laptop, Monitor, Keyboard)

let expensive = products.filter(p => p.price > 1000000);
console.log(expensive.map(p => p.name)); // ["Laptop", "Monitor"]
```

---

## Rangkuman - Summary

```
    SEARCHING:
    |-- Linear Search
    |     O(n) | Array tidak perlu sorted
    |     Cocok: data kecil, tidak sorted, search parsial
    |
    |-- Binary Search
            O(log n) | Array HARUS sorted
            Cocok: data besar, sorted, exact match

    SORTING:
    |-- Bubble Sort   O(n²) | Mudah dipahami, lambat
    |-- Selection Sort O(n²) | Min swaps, mudah
    |-- Insertion Sort O(n²)/O(n) | Bagus untuk nearly-sorted
    |-- Merge Sort    O(n log n) | Efisien, divide & conquer
    |-- Array.sort()  O(n log n) | Gunakan di production!

    RULES OF THUMB:
    Perlu bisa menjelaskan -> Implementasi manual
    Kode production        -> Gunakan Array.sort() / Array.find()
    Data sudah sorted      -> Binary Search
    Data belum sorted      -> Linear Search atau Sort dulu
```

---

## Exercise - Practice Time!

```javascript
// Implementasikan sistem perpustakaan:

// 1. function searchBook(books, query)
//    - Linear search by title (case-insensitive, partial match)
//    - Return array buku yang cocok

// 2. function sortBooks(books, by)
//    - Sort by: "title" (A-Z), "year" (terlama), "rating" (tertinggi)
//    - Return array buku yang sudah sorted (jangan ubah original!)

// 3. function binarySearchBook(sortedBooks, title)
//    - Binary search untuk exact match by title (case-sensitive)
//    - Return index atau -1

// Test data:
let books = [
    { title: "Clean Code", author: "Robert Martin", year: 2008, rating: 4.7 },
    { title: "JavaScript: The Good Parts", author: "Douglas Crockford", year: 2008, rating: 4.4 },
    { title: "You Don't Know JS", author: "Kyle Simpson", year: 2015, rating: 4.8 },
    { title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: 2018, rating: 4.6 },
    { title: "Design Patterns", author: "Gang of Four", year: 1994, rating: 4.5 }
];
```

---

## Agenda Kita Hari Ini (Completed)

- Intro & Kenapa Algoritma? (10 menit) ✓
- Searching Algorithms (35 menit) ✓
- Sorting Algorithms (40 menit) ✓
- Big O Notation - Sekilas (15 menit) ✓
- Praktik & Exercise (20 menit) ✓

---

## Ada Pertanyaan?

---

## Terima Kasih.
