# Live Coding Class
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Warm-up: Searching Basics (20 menit)
- Core: Sorting Algorithms (35 menit)
- Core: Binary Search & Combined (30 menit)
- Advanced: Real-World Systems (35 menit)
- Challenge: Mini Project (25 menit)
- Review & Wrap-up (5 menit)

---

## Warm-up: Searching Basics

---

### SOAL 1: Linear Search Dasar

**Easy | 5 menit**

```javascript
// Buat 3 fungsi linear search:
//
// 1. linearSearch(arr, target)
//    -> Return INDEX pertama yang cocok, atau -1 jika tidak ada
//
// 2. findAll(arr, target)
//    -> Return ARRAY semua INDEX yang cocok
//
// 3. searchObjects(arr, key, value)
//    -> Cari dalam array of objects berdasarkan key
//    -> Return OBJECT pertama yang cocok, atau null

function linearSearch(arr, target) {
    // Code here
}

function findAll(arr, target) {
    // Code here
}

function searchObjects(arr, key, value) {
    // Code here
}

// Test:
console.log(linearSearch([5, 3, 8, 1, 9, 3], 3));  // 1 (index pertama)
console.log(linearSearch([5, 3, 8, 1, 9, 3], 10)); // -1

console.log(findAll([5, 3, 8, 3, 9, 3], 3)); // [1, 3, 5]
console.log(findAll([1, 2, 3], 10));          // []

let users = [
    { id: 1, name: "Andi", city: "Jakarta" },
    { id: 2, name: "Budi", city: "Bandung" },
    { id: 3, name: "Citra", city: "Jakarta" }
];
console.log(searchObjects(users, "city", "Bandung")); 
// { id: 2, name: "Budi", ... }
console.log(searchObjects(users, "name", "Deni"));    
// null
```

---

### SOAL 2: String Search

**Easy | 5 menit**

```javascript
// Buat fungsi untuk mencari dalam array of strings:
//
// 1. searchExact(arr, query)
//    -> Case-insensitive exact match
//    -> Return array semua elemen yang cocok
//
// 2. searchPartial(arr, query)
//    -> Case-insensitive partial match (contains)
//    -> Return array semua elemen yang mengandung query
//
// 3. searchStartsWith(arr, prefix)
//    -> Return array elemen yang DIMULAI dengan prefix (case-insensitive)

function searchExact(arr, query) {
    // Code here
}

function searchPartial(arr, query) {
    // Code here
}

function searchStartsWith(arr, prefix) {
    // Code here
}

// Test:
let fruits = ["apple", "Apricot", "banana", "blueberry", "AVOCADO", "cherry"];

console.log(searchExact(fruits, "apple"));       // ["apple"]
console.log(searchExact(fruits, "APPLE"));       // ["apple"]

console.log(searchPartial(fruits, "berry"));     
// ["blueberry", "cherry"] - wait, cherry? no!
// ["blueberry"] <- "cherry" tidak mengandung "berry"
// Koreksi: searchPartial(fruits, "an") -> ["banana", "Apricot"]? no...
// searchPartial(fruits, "ap")  -> ["apple", "Apricot"]

console.log(searchStartsWith(fruits, "a"));      // ["apple", "Apricot", "AVOCADO"]
console.log(searchStartsWith(fruits, "b"));      // ["banana", "blueberry"]
```

---

### SOAL 3: Find Min, Max, dan Index-nya

**Easy | 5 menit**

```javascript
// Buat class ArrayAnalyzer dengan:
// - Constructor: menerima array of numbers
// - Method: findMin() -> return { value, index }
// - Method: findMax() -> return { value, index }
// - Method: findKthSmallest(k) -> return nilai terkecil ke-k (1-based)
//   Contoh: [3, 1, 4, 1, 5, 9] -> kth=2 -> return 1 (terkecil ke-2)
// - Method: findKthLargest(k) -> return nilai terbesar ke-k
// - Getter: range -> selisih max - min

class ArrayAnalyzer {
    // Code here
}

// Test:
let analyzer = new ArrayAnalyzer([3, 1, 4, 1, 5, 9, 2, 6]);

console.log(analyzer.findMin());          // { value: 1, index: 1 }
console.log(analyzer.findMax());          // { value: 9, index: 5 }
console.log(analyzer.findKthSmallest(3)); // 2 (1, 1, 2, 3, 4, 5, 6, 9)
console.log(analyzer.findKthLargest(2));  // 6 (9, 6, 5, 4, ...)
console.log(analyzer.range);             // 8 (9 - 1)
```

---

### SOAL 4: Search dengan Kondisi

**Medium | 5 menit**

```javascript
// Buat class ProductSearch dengan:
// - Constructor: menerima array products
//   Format: { id, name, price, category, rating, inStock }
//
// - Method: findById(id) -> binary-search-style tapi dengan find
// - Method: searchByName(query) -> partial, case-insensitive
// - Method: filterByCategory(category) -> exact match
// - Method: filterByPriceRange(min, max) -> harga antara min dan max
// - Method: filterByRating(minRating) -> rating >= minRating
// - Method: filterInStock() -> hanya yang inStock: true
// - Method: advancedSearch({ category, maxPrice, minRating, inStock })
//   -> Gabungkan semua filter sekaligus (optional: skip jika undefined)

class ProductSearch {
    // Code here
}

// Test data:
let products = [
    { id: 1, name: "Laptop Gaming", price: 20000000, category: "Electronics", rating: 4.8, inStock: true },
    { id: 2, name: "Mouse Wireless", price: 350000, category: "Electronics", rating: 4.5, inStock: true },
    { id: 3, name: "Meja Kerja", price: 1500000, category: "Furniture", rating: 4.3, inStock: false },
    { id: 4, name: "Kursi Gaming", price: 3000000, category: "Furniture", rating: 4.7, inStock: true },
    { id: 5, name: "Headphone BT", price: 800000, category: "Electronics", rating: 4.4, inStock: false },
    { id: 6, name: "Webcam HD", price: 600000, category: "Electronics", rating: 4.6, inStock: true }
];

let ps = new ProductSearch(products);

console.log(ps.findById(3)?.name);                          // "Meja Kerja"
console.log(ps.searchByName("lap").map(p => p.name));       // ["Laptop Gaming"]
console.log(ps.filterByCategory("Furniture").map(p => p.name)); // ["Meja Kerja", "Kursi Gaming"]
console.log(ps.filterByPriceRange(500000, 1000000).map(p => p.name)); 
// ["Mouse Wireless"... wait, 350k is outside, "Headphone BT", "Webcam HD"]
console.log(ps.filterInStock().length);                     // 4

const result = ps.advancedSearch({ category: "Electronics", maxPrice: 1000000, inStock: true });
console.log(result.map(p => p.name)); // ["Mouse Wireless", "Webcam HD"]
```

---

## CORE — SORTING ALGORITHMS

---

### SOAL 5: Implementasi Bubble Sort

**Medium | 7 menit**

```javascript
// Implementasikan Bubble Sort:
//
// 1. bubbleSort(arr) -> sort ascending, ubah LANGSUNG (in-place), return arr
//    - Gunakan optimized version (flag swapped, early exit)
//    - Gunakan destructuring swap: [a, b] = [b, a]
//
// 2. bubbleSortDesc(arr) -> sort descending
//
// 3. bubbleSortBy(arr, key) -> sort array of objects by key (ascending)
//
// Catatan: semua fungsi mengubah array asli (in-place) DAN return array

function bubbleSort(arr) {
    // Code here
}

function bubbleSortDesc(arr) {
    // Code here
}

function bubbleSortBy(arr, key) {
    // Code here
}

// Test:
let nums1 = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSort(nums1));     // [11, 12, 22, 25, 34, 64, 90]

let nums2 = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSortDesc(nums2)); // [90, 64, 34, 25, 22, 12, 11]

let people = [
    { name: "Citra", age: 25 },
    { name: "Andi", age: 30 },
    { name: "Budi", age: 22 }
];
console.log(bubbleSortBy(people, "age").map(p => `${p.name}(${p.age})`));
// ["Budi(22)", "Citra(25)", "Andi(30)"]

// Test early exit: sudah sorted -> seharusnya hanya 1 pass
let alreadySorted = [1, 2, 3, 4, 5];
console.log(bubbleSort(alreadySorted)); // [1, 2, 3, 4, 5]
```

---

### SOAL 6: Implementasi Selection Sort

**Medium | 7 menit**

```javascript
// Implementasikan Selection Sort:
//
// 1. selectionSort(arr) -> sort ascending, in-place
//    - Setiap pass, cari MINIMUM dari unsorted portion
//    - Swap dengan elemen pertama unsorted
//
// 2. selectionSortDesc(arr) -> cari MAXIMUM setiap pass
//
// 3. Counting: tambahkan counter untuk hitung jumlah swap
//    selectionSortCount(arr) -> return { sorted: arr, swaps: count }

function selectionSort(arr) {
    // Code here
}

function selectionSortDesc(arr) {
    // Code here
}

function selectionSortCount(arr) {
    // Code here - return { sorted: [...], swaps: number }
}

// Test:
let nums1 = [64, 25, 12, 22, 11];
console.log(selectionSort(nums1));     // [11, 12, 22, 25, 64]

let nums2 = [64, 25, 12, 22, 11];
console.log(selectionSortDesc(nums2)); // [64, 25, 22, 12, 11]

let nums3 = [64, 25, 12, 22, 11];
console.log(selectionSortCount(nums3));
// { sorted: [11, 12, 22, 25, 64], swaps: 4 }

let nums4 = [1, 2, 3, 4, 5];
console.log(selectionSortCount(nums4));
// { sorted: [1, 2, 3, 4, 5], swaps: 0 } <- tidak ada swap jika sudah sorted!
```

---

### SOAL 7: Implementasi Insertion Sort

**Medium | 7 menit**

```javascript
// Implementasikan Insertion Sort:
//
// 1. insertionSort(arr) -> sort ascending, in-place
//    - Anggap elemen pertama sudah sorted
//    - Ambil elemen berikutnya, sisipkan di posisi yang benar
//
// 2. insertionSortStrings(arr) -> sort array of strings (A-Z)
//    Gunakan localeCompare untuk perbandingan
//
// 3. insertionSortObjects(arr, compareFn)
//    -> Generic: terima compareFn untuk menentukan urutan
//    compareFn(a, b) -> negative jika a sebelum b

function insertionSort(arr) {
    // Code here
}

function insertionSortStrings(arr) {
    // Code here
}

function insertionSortObjects(arr, compareFn) {
    // Code here
}

// Test:
let nums = [12, 11, 13, 5, 6];
console.log(insertionSort(nums)); // [5, 6, 11, 12, 13]

let words = ["banana", "Apple", "cherry", "Date"];
console.log(insertionSortStrings(words)); // ["Apple", "banana", "cherry", "Date"]

let students = [
    { name: "Citra", gpa: 3.2 },
    { name: "Andi", gpa: 3.8 },
    { name: "Budi", gpa: 3.5 }
];

// Sort by GPA descending
let sorted = insertionSortObjects([...students], (a, b) => b.gpa - a.gpa);
console.log(sorted.map(s => `${s.name}:${s.gpa}`));
// ["Andi:3.8", "Budi:3.5", "Citra:3.2"]
```

---

## CORE — BINARY SEARCH & COMBINED

---

### SOAL 8: Binary Search

**Medium | 8 menit**

```javascript
// Implementasikan Binary Search:
//
// 1. binarySearch(arr, target) -> return INDEX atau -1
//    Array sudah sorted ascending!
//
// 2. binarySearchFirst(arr, target)
//    -> Return index PERTAMA jika ada duplikat
//    -> Contoh: [1, 2, 2, 2, 3] search 2 -> return 1 (bukan 2 atau 3)
//
// 3. binarySearchInsertPosition(arr, target)
//    -> Return index WHERE target should be inserted to keep sorted
//    -> Jika target ada: return index-nya
//    -> Jika tidak ada: return index untuk insert
//    Contoh: [1, 3, 5, 7] target=4 -> return 2 (insert sebelum index 2)

function binarySearch(arr, target) {
    // Code here
}

function binarySearchFirst(arr, target) {
    // Code here
}

function binarySearchInsertPosition(arr, target) {
    // Code here
}

// Test:
let sorted = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

console.log(binarySearch(sorted, 7));   // 3
console.log(binarySearch(sorted, 13));  // 6
console.log(binarySearch(sorted, 4));   // -1

let withDups = [1, 2, 2, 2, 3, 4, 4, 5];
console.log(binarySearchFirst(withDups, 2)); // 1 (index pertama yang bernilai 2)
console.log(binarySearchFirst(withDups, 4)); // 5 (index pertama yang bernilai 4)

let positions = [1, 3, 5, 7, 9];
console.log(binarySearchInsertPosition(positions, 4)); 
// 2 (insert di index 2: [1,3,4,5,7,9])
console.log(binarySearchInsertPosition(positions, 5)); // 2 (sudah ada di index 2)
console.log(binarySearchInsertPosition(positions, 0)); // 0 (insert di awal)
console.log(binarySearchInsertPosition(positions, 10));// 5 (insert di akhir)
```

---

### SOAL 9: Sort + Search - Leaderboard System

**Medium | 8 menit**

```javascript
// Buat class Leaderboard untuk game:
//
// - Constructor: ()
// - Method: addPlayer(name, score)
//   -> Jika nama sudah ada, update score jika lebih tinggi
// - Method: getRanking()
//   -> Return array sorted by score DESC, tambah rank
//   -> Format: [{ rank, name, score }, ...]
// - Method: getTopN(n) -> return top N pemain
// - Method: findPlayer(name) -> linear search by name, return { rank, name, score } atau null
//   -> Rank dihitung dari sorted leaderboard
// - Method: getPlayerRank(name) -> return angka rank saja (1-based) atau -1
// - Method: getScoreForRank(rank) -> return score untuk rank ke-n (1-based)
// - Getter: totalPlayers

class Leaderboard {
    // Code here
}

// Test:
let board = new Leaderboard();
board.addPlayer("Andi", 1500);
board.addPlayer("Budi", 2300);
board.addPlayer("Citra", 1800);
board.addPlayer("Deni", 2100);
board.addPlayer("Andi", 1200);  // Update? Tidak, 1200 < 1500
board.addPlayer("Budi", 2500);  // Update! 2500 > 2300

console.log(board.totalPlayers); // 4

let ranking = board.getRanking();
console.log(ranking);
// [
//   { rank: 1, name: "Budi", score: 2500 },
//   { rank: 2, name: "Deni", score: 2100 },
//   { rank: 3, name: "Citra", score: 1800 },
//   { rank: 4, name: "Andi", score: 1500 }
// ]

console.log(board.getTopN(2));          // Top 2: Budi, Deni
console.log(board.getPlayerRank("Citra")); // 3
console.log(board.getPlayerRank("Zara"));  // -1
console.log(board.getScoreForRank(1));   // 2500
```

---

### SOAL 10: Sort Stabil - Order Data

**Medium | 7 menit**

```javascript
// Buat fungsi multiSort yang mendukung sorting multi-kolom:
//
// multiSort(arr, sortKeys)
// sortKeys = array of { key, order } -> order: "asc" atau "desc"
//
// Contoh:
// multiSort(data, [{ key: "department", order: "asc" }, { key: "salary", order: "desc" }])
// -> Sort by department A-Z, jika sama sort by salary terbesar dulu
//
// Buat juga:
// groupAndSort(arr, groupKey, sortKey)
// -> Kelompokkan data by groupKey, dalam tiap grup sort by sortKey (ascending)
// -> Return: { [groupKey]: [...sorted items] }

function multiSort(arr, sortKeys) {
    // Code here
}

function groupAndSort(arr, groupKey, sortKey) {
    // Code here
}

// Test:
let employees = [
    { name: "Andi", department: "Engineering", salary: 12000000 },
    { name: "Budi", department: "Marketing", salary: 8000000 },
    { name: "Citra", department: "Engineering", salary: 15000000 },
    { name: "Deni", department: "Marketing", salary: 9500000 },
    { name: "Eva", department: "Engineering", salary: 12000000 },
    { name: "Fajar", department: "HR", salary: 7000000 }
];

let sorted = multiSort([...employees], [
    { key: "department", order: "asc" },
    { key: "salary", order: "desc" }
]);
console.log(sorted.map(e => `${e.department} - ${e.name}: ${e.salary}`));
// Engineering - Citra: 15000000
// Engineering - Andi: 12000000  (sama salary dengan Eva, tapi sort stable)
// Engineering - Eva: 12000000
// HR - Fajar: 7000000
// Marketing - Deni: 9500000
// Marketing - Budi: 8000000

let grouped = groupAndSort(employees, "department", "salary");
console.log(Object.keys(grouped)); // ["Engineering", "HR", "Marketing"]
console.log(grouped["Engineering"].map(e => e.name)); // dari gaji terendah ke tertinggi
```

---

## ADVANCED — REAL-WORLD SYSTEMS

---

### SOAL 11: Inventory Management System
**Hard | 12 menit**

```javascript
// Buat class InventorySystem yang menggabungkan Search + Sort:
//
// class InventorySystem
//   - #items (Map: id -> item)
//   - addItem(id, name, category, price, stock)
//   - updateStock(id, delta) -> tambah/kurangi stock
//   - updatePrice(id, newPrice)
//
//   SEARCHING:
//   - findById(id) -> O(1) karena pakai Map
//   - searchByName(query) -> linear, partial, case-insensitive
//   - filterByCategory(category)
//   - filterLowStock(threshold = 10) -> stock <= threshold
//   - filterByPriceRange(min, max)
//
//   SORTING:
//   - getSortedByPrice(order = "asc")
//   - getSortedByStock(order = "asc")
//   - getSortedByName()
//
//   ANALYTICS:
//   - getTotalValue() -> sum(price * stock) semua item
//   - getMostExpensive(n = 5) -> top n termahal
//   - getLowStockAlert() -> items dengan stock <= 5, sorted by stock asc
//   - getReport() -> { totalItems, totalValue, lowStockCount, categories: [...] }

class InventorySystem {
    // Code here
}

// Test:
let inv = new InventorySystem();
inv.addItem(1, "Laptop Pro", "Electronics", 18000000, 15);
inv.addItem(2, "Mouse Gaming", "Electronics", 450000, 50);
inv.addItem(3, "Kursi Ergonomis", "Furniture", 3500000, 8);
inv.addItem(4, "Meja Standing", "Furniture", 5000000, 3);
inv.addItem(5, "Webcam 4K", "Electronics", 1200000, 4);
inv.addItem(6, "Headset Pro", "Electronics", 2500000, 20);

inv.updateStock(4, -1); // Meja tersisa 2
inv.updatePrice(1, 17000000);

console.log(inv.findById(3)?.name);      // "Kursi Ergonomis"
console.log(inv.searchByName("pro").map(i => i.name)); // ["Laptop Pro", "Headset Pro"]
console.log(inv.filterLowStock(5).map(i => `${i.name}(${i.stock})`));
// ["Meja Standing(2)", "Webcam 4K(4)"]

console.log(inv.getMostExpensive(3).map(i => i.name));
// ["Laptop Pro", "Meja Standing", "Kursi Ergonomis"]

let report = inv.getReport();
console.log(report);
// { totalItems: 6, totalValue: ..., lowStockCount: 2, categories: ["Electronics", "Furniture"] }
```

---

### SOAL 12: Data Analytics Pipeline
**Hard | 12 menit**

```javascript
// Buat class DataPipeline untuk analisis data penjualan:
//
// class DataPipeline
//   - Constructor: (data) -> data array of transactions
//     Format: { id, product, category, price, qty, date, region }
//
//   SEARCHING:
//   - findById(id)
//   - searchByProduct(query) -> partial, case-insensitive
//   - filterByRegion(region)
//   - filterByDateRange(startDate, endDate) -> string "YYYY-MM-DD"
//   - filterByCategory(category)
//
//   SORTING & AGGREGATION:
//   - getTopProducts(n = 5) -> top n produk by total revenue (price * qty)
//   - getSalesByRegion() -> { region: totalRevenue }, sorted by revenue desc
//   - getSalesByCategory() -> { category: { totalRevenue, totalQty } }
//   - getMonthlyTrend() -> [{ month: "YYYY-MM", revenue }], sorted by month
//
//   ANALYTICS:
//   - getTotalRevenue()
//   - getAverageOrderValue()
//   - getBestSellingDay() -> return date dengan revenue tertinggi

class DataPipeline {
    // Code here
}

// Test data:
let transactions = [
    { id: 1, product: "Laptop", category: "Electronics", price: 15000000, qty: 2, date: "2026-01-15", region: "Jakarta" },
    { id: 2, product: "Mouse", category: "Electronics", price: 350000, qty: 10, date: "2026-01-20", region: "Bandung" },
    { id: 3, product: "Kursi", category: "Furniture", price: 2500000, qty: 3, date: "2026-02-05", region: "Jakarta" },
    { id: 4, product: "Laptop", category: "Electronics", price: 15000000, qty: 1, date: "2026-02-10", region: "Surabaya" },
    { id: 5, product: "Meja", category: "Furniture", price: 4000000, qty: 2, date: "2026-02-15", region: "Bandung" },
    { id: 6, product: "Monitor", category: "Electronics", price: 3500000, qty: 5, date: "2026-02-20", region: "Jakarta" }
];

let pipeline = new DataPipeline(transactions);

console.log(pipeline.getTotalRevenue());
// Total semua: (15M*2) + (350K*10) + ... = ?

console.log(pipeline.getTopProducts(3));
// Top 3 by revenue

console.log(pipeline.getSalesByRegion());
// { Jakarta: ..., Bandung: ..., Surabaya: ... } sorted by revenue

console.log(pipeline.filterByDateRange("2026-02-01", "2026-02-28").length);
// 4 transaksi di bulan Februari

console.log(pipeline.getMonthlyTrend());
// [{ month: "2026-01", revenue: ... }, { month: "2026-02", revenue: ... }]
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
